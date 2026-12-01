import { TRAIL_IDS, fetchTrail } from './api.js';
import { uiState } from './app.js';

const panels = Object.fromEntries(['loading', 'error', 'empty', 'loaded'].map(name => [name, document.getElementById(`state-${name}`)]));
const form = document.getElementById('filters');
let request = 0;

function show(state) {
  for (const [name, panel] of Object.entries(panels)) {
    panel.classList.toggle('d-none', name !== state);
  }
}

function card(trail) {
  const col = document.createElement('div');
  col.className = 'col';
  col.innerHTML = '<div class="card h-100"><div class="card-body"><h2 class="card-title h5"></h2><p class="card-text"></p></div></div>';
  col.querySelector('h2').textContent = trail.name;
  col.querySelector('p').textContent = `${trail.km} km · ${trail.rating}`;
  return col;
}

async function load() {
  const current = ++request;
  const search = document.getElementById('search').value.trim().toLowerCase();
  const rating = document.getElementById('rating').value;
  show(uiState({ loading: true }));
  try {
    const results = await Promise.allSettled(TRAIL_IDS.map(id => fetchTrail(id)));
    if (current !== request) return;
    const trails = results.filter(r => r.status === 'fulfilled').map(r => r.value);
    if (!trails.length && results.length) throw results[0].reason;
    const items = trails.filter(t => t.name.toLowerCase().includes(search) && (!rating || t.rating === rating));
    panels.loaded.replaceChildren(...items.map(card));
    show(uiState({ items }));
  } catch (error) {
    if (current !== request) return;
    panels.error.textContent = error.message;
    show(uiState({ error }));
  }
}
form.addEventListener('submit', event => { event.preventDefault(); load(); });
load();
