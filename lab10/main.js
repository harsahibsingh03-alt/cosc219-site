import { withState } from './api.js';
const panels = Object.fromEntries(['loading','loaded','empty','error'].map(state => [state, document.querySelector(`#state-${state}`)]));
function show(state) {
  for (const [name, panel] of Object.entries(panels)) panel.classList.toggle('d-none', name !== state);
}
function card(trail) {
  const col = document.createElement('div');
  col.className = 'col';
  const box = document.createElement('div');
  box.className = 'card h-100';
  const body = document.createElement('div');
  body.className = 'card-body';
  const title = document.createElement('h2');
  title.className = 'card-title h5';
  title.textContent = trail.name;
  const desc = document.createElement('p');
  desc.className = 'card-text';
  desc.textContent = `${trail.km} km · ${trail.rating} · ${trail.gain} m elevation gain`;
  body.append(title, desc); box.append(body); col.append(box);
  return col;
}
let request = 0;
async function load(url) {
  const current = ++request;
  const search = document.querySelector('#search').value.trim().toLowerCase();
  const rating = document.querySelector('#rating').value;
  await withState(url, {
    onLoading: () => { panels.loaded.replaceChildren(); show('loading'); },
    onLoaded: trails => {
      if (current !== request) return;
      const matches = trails.filter(t => t.name.toLowerCase().includes(search) && (rating === 'all' || t.rating === rating));
      panels.loaded.replaceChildren(...matches.map(card));
      show(matches.length ? 'loaded' : 'empty');
    },
    onEmpty: () => { if (current === request) show('empty'); },
    onError: message => {
      if (current !== request) return;
      document.querySelector('#error-message').textContent = message;
      show('error');
    }
  });
}
document.querySelector('#load').addEventListener('click', () => load(document.querySelector('#source').value));
load('data/trails.json');
