import { createCounter } from './counter.js';

const counter = createCounter(0);
const countEl = document.getElementById('count');

function render(value) {
  countEl.textContent = value;
  countEl.classList.toggle('negative', value < 0);
}

document.getElementById('increase').addEventListener('click', () => {
  render(counter.increment());
});

document.getElementById('decrease').addEventListener('click', () => {
  render(counter.decrement());
});

document.getElementById('reset').addEventListener('click', () => {
  render(counter.reset());
});
