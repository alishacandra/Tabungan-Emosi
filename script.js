// script.js
// Mengelola tabungan emosi

const form = document.getElementById('emotionForm');
const entries = document.getElementById('entries');
const totalEl = document.getElementById('total');
const liquid = document.getElementById('liquid');

let total = 0;
const GOAL = 100;

function updateUI() {
  totalEl.textContent = `Saldo: ${total}`;
  const pct = Math.min(100, Math.round((total / GOAL) * 100));
  liquid.style.height = pct + '%';
}

form.addEventListener('submit', e => {
  e.preventDefault();

  const emotion = document.getElementById('emotion').value;
  const value = parseInt(document.getElementById('value').value, 10) || 0;
  if (value <= 0) return;

  total += value;

  const li = document.createElement('li');
  li.className = 'entry';
  li.innerHTML = `<strong>${emotion}</strong> — +${value}`;
  entries.prepend(li);

  updateUI();
  form.reset();
  document.getElementById('value').value = 5;
});

// animasi wajah kecil
setInterval(() => {
  const face = document.querySelector('.jar .face');
  if (face) {
    face.style.transform = `translateY(${Math.sin(Date.now()/600)*6}px)`;
  }
}, 50);

updateUI();
