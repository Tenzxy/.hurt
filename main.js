document.addEventListener('DOMContentLoaded', function () {
  // Floating hearts
  const heartsContainer = document.querySelector('.floating-hearts');
  function createHeart() {
    const heart = document.createElement('div');
    heart.classList.add('heart');
    heart.style.left = Math.random() * 100 + 'vw';
    heart.style.animationDuration = 3 + Math.random() * 3 + 's';
    heartsContainer.appendChild(heart);
    setTimeout(() => heart.remove(), 6000);
  }
  setInterval(createHeart, 500);

  // Love message modal
  const loveButton = document.querySelector('[aria-label="Mood"]');
  const loveModal = document.getElementById('loveMessage');
  const closeLove = loveModal.querySelector('.close-message');
  loveButton.addEventListener('click', () => loveModal.classList.add('active'));
  closeLove.addEventListener('click', () => loveModal.classList.remove('active'));
  loveModal.addEventListener('click', e => { if(e.target === loveModal) loveModal.classList.remove('active'); });

  // Quotes array
  const quotes = [
    "I miss you every moment 💖",
    "Even in silence, I think of you ❤️",
    "You are my everything 🌹",
    "No distance can weaken my love 💞",
    "Forever and always, you are mine 💌"
  ];
  const quotesButton = document.querySelector('[aria-label="Quotes"]');
  const quotesModal = document.getElementById('quotesMessage');
  const quoteText = document.getElementById('quoteText');
  const closeQuotes = quotesModal.querySelector('.close-message');
  quotesButton.addEventListener('click', () => {
    const randomIndex = Math.floor(Math.random() * quotes.length);
    quoteText.textContent = quotes[randomIndex];
    quotesModal.classList.add('active');
  });
  closeQuotes.addEventListener('click', () => quotesModal.classList.remove('active'));
  quotesModal.addEventListener('click', e => { if(e.target === quotesModal) quotesModal.classList.remove('active'); });

  // Feelings card hover popups
  document.querySelectorAll('.feeling-card').forEach(card => {
    card.addEventListener('click', () => {
      const msg = card.dataset.message || "I love you ❤️";
      alert(msg);
    });
  });
});
