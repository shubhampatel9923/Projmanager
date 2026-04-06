const COLORS = ['#4f46e5', '#7c3aed', '#a78bfa', '#c4b5fd', '#818cf8', '#fbbf24', '#34d399', '#f472b6'];

export function triggerConfetti() {
  const count = 40;
  for (let i = 0; i < count; i++) {
    const piece = document.createElement('div');
    piece.className = 'confetti';
    piece.style.left = `${45 + Math.random() * 10}%`;
    piece.style.top = `${30 + Math.random() * 10}%`;
    piece.style.backgroundColor = COLORS[Math.floor(Math.random() * COLORS.length)];
    piece.style.width = `${6 + Math.random() * 6}px`;
    piece.style.height = `${6 + Math.random() * 6}px`;
    piece.style.setProperty('--x', `${(Math.random() - 0.5) * 350}px`);
    piece.style.setProperty('--fall', `${200 + Math.random() * 300}px`);
    piece.style.setProperty('--r', `${Math.random() * 720 - 360}deg`);
    piece.style.animationDelay = `${Math.random() * 0.4}s`;
    document.body.appendChild(piece);
    piece.addEventListener('animationend', () => piece.remove());
  }
}
