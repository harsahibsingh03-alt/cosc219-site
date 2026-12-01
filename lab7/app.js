import { loadTrails, saveTrails, clearTrails } from "./storage.js";
import { renderTrails, summaryText } from "./render.js";
import { makeTrail, isValidTrail, addTrail, removeTrail, toggleTrail, findAction } from "./trails.js";

let trails = loadTrails();
const form = document.querySelector("#add-form");
const name = document.querySelector("#name");
const km = document.querySelector("#km");
const error = document.querySelector("#error");
const summary = document.querySelector("#summary");
const list = document.querySelector("#trail-list");

function update() {
  renderTrails(trails, list);
  summary.textContent = summaryText(trails);
  saveTrails(trails);
}

form.addEventListener("submit", event => {
  event.preventDefault();
  if (!isValidTrail(name.value, km.value)) {
    error.textContent = "Give the trail a name and a distance above zero.";
    name.focus();
    return;
  }
  error.textContent = "";
  trails = addTrail(trails, makeTrail(name.value, km.value));
  form.reset();
  update();
});

list.addEventListener("click", event => {
  error.textContent = "";
  const action = findAction(event.target);
  if (!action) return;
  if (action.action === "toggle") trails = toggleTrail(trails, action.id);
  else if (action.action === "delete") trails = removeTrail(trails, action.id);
  else return;
  update();
});

document.querySelector("#clear").addEventListener("click", () => {
  trails = [];
  error.textContent = "";
  clearTrails();
  update();
});

update();
