// Envelope click to show the letter
const envelope = document.getElementById('envelope');
const letter = document.getElementById('letter');
const h2 = document.querySelector('h2');

envelope.addEventListener('click', () => {
  envelope.style.display = 'none';
  letter.classList.remove('hidden');
  // Fade out the h2
  h2.style.transition = 'opacity 0.7s';
  h2.style.opacity = '0';
  setTimeout(() => {
    h2.style.display = 'none';
  }, 700);
});

// Petal animation function
function createPetal() {
  const petal = document.createElement('div');
  petal.classList.add('petal');

  petal.style.left = Math.random() * 100 + 'vw';

  // Custom CSS variable for horizontal drift
  const drift = Math.random() * 40 - 20; // -20px to +20px
  petal.style.setProperty('--drift', `${drift}px`);

  petal.style.animationDuration = 3 + Math.random() * 2 + 's';
  petal.style.opacity = Math.random() * 0.7 + 0.3;

  document.querySelector('.petal-container').appendChild(petal);

  setTimeout(() => {
    petal.remove();
  }, 5000);
}

// Continuously generate petals
setInterval(createPetal, 300);
