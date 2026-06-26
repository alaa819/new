/*
  Script for Mar's comforting interactive page.
  It handles typing animation, buttons, bubbles, music, and gentle effects.
*/

const beginBtn = document.getElementById('beginBtn');
const warmHugText = document.getElementById('warmHugText');
const bloomBtn = document.getElementById('bloomBtn');
const flower = document.getElementById('flower');
const bloomMessage = document.getElementById('bloomMessage');
const openHeartBtn = document.getElementById('openHeartBtn');
const heartLocket = document.getElementById('heartLocket');
const smileBtn = document.getElementById('smileBtn');
const smileMessage = document.getElementById('smileMessage');
const hugBtn = document.getElementById('hugBtn');
const hugFrame = document.querySelector('.hug-frame');
const reasonBtn = document.getElementById('reasonBtn');
const reasonBox = document.getElementById('reasonBox');
const galleryItems = document.querySelectorAll('.gallery-item');
const overlay = document.getElementById('imageOverlay');
const overlayImage = document.getElementById('overlayImage');
const overlayClose = document.getElementById('overlayClose');
const musicToggle = document.getElementById('musicToggle');
const musicHint = document.querySelector('.music-hint');
const cursorSparkle = document.getElementById('cursorSparkle');
const starField = document.getElementById('starField');
const finalSection = document.getElementById('finalSection');
const sections = document.querySelectorAll('.section');

const typingText = "Mar, I wish I could be there to hug you right now. Since I can’t, I made this little place just for you. I hope every click reminds you that you’re never alone.";

const encouragements = [
  'Mar, you’re enough.',
  'I’m so proud of you.',
  'You’re stronger than you think.',
  'Your smile is my favorite.',
  'Better days are coming.',
  'I’m always on your team.',
  'You never have to face anything alone.',
  'You make my world brighter.',
  'You deserve happiness.',
  'I believe in you.',
  'You are kind, gentle, and brave.',
  'Your heart is beautiful.',
  'You are a light in my life.',
  'I love the way you care.',
  'You are enough exactly as you are.',
  'You bring warmth to everyone around you.',
  'You are worthy of kindness and rest.',
  'You are never alone in this.',
  'Your courage inspires me.',
  'You are cherished more than you know.'
];

const loveReasons = [
  'I love your laughter and how it softens my day.',
  'I love your courage when things feel hard.',
  'I love the way you make ordinary moments feel magical.',
  'I love your gentle heart and quiet strength.',
  'I love every time you choose kindness.',
  'I love your beautiful honesty and your warmth.',
  'I love how you care so deeply about people.',
  'I love your spark, even on cloudy days.',
  'I love your curiosity and your dreams.',
  'I love the safety I feel when I think of you.',
  'I love the way you listen with your whole heart.',
  'I love how much brighter the world is with you in it.',
  'I love your determination and your softness.',
  'I love the way you show up, even when it’s hard.',
  'I love your thoughtful words and gentle touch.',
  'I love your beautiful spirit and tender bravery.',
  'I love your honesty when you need to be held.',
  'I love the warmth you bring to my everyday life.',
  'I love how you make me want to be better for you.',
  'I love you for exactly who you are.'
];

const compliments = [
  'Your smile is magic.',
  'You are loved so deeply.',
  'You make everything feel cozier.',
  'You deserve all the gentle care.',
  'Your presence is a gift.',
  'You are my favorite person.',
  'You light up quiet moments.',
  'You are stronger than the storm.',
  'You are worthy of every dream.',
  'You are beautifully enough.'
];

let reasonIndex = 0;
let musicPlaying = false;
let audioContext = null;
let musicInterval = null;
let activeNotes = [];

function typeWarmHug() {
  let index = 0;
  warmHugText.textContent = '';
  const interval = setInterval(() => {
    warmHugText.textContent += typingText[index] || '';
    index += 1;
    if (index >= typingText.length) {
      clearInterval(interval);
    }
  }, 36);
}

function scrollToSection() {
  document.getElementById('warmHug').scrollIntoView({ behavior: 'smooth' });
}

function bloomFlower() {
  flower.classList.add('bloomed');
  bloomMessage.textContent = 'Just like this flower, you’ll bloom again, Mar. Tough days don’t define you.';
  createFallingPetals();
  window.setTimeout(() => {
    showMagicCompliment();
  }, 900);
}

function toggleHeartMessage() {
  heartLocket.classList.toggle('open');
}

function showSmileMessage() {
  const random = encouragements[Math.floor(Math.random() * encouragements.length)];
  smileMessage.textContent = random;
  smileMessage.classList.add('pulse');
  setTimeout(() => smileMessage.classList.remove('pulse'), 800);
}

function toggleHug() {
  hugFrame.classList.toggle('hugging');
  createFloatingHearts();
}

function revealReason() {
  if (reasonIndex >= loveReasons.length) {
    reasonBox.textContent = 'There are always more reasons, but this list is endless with you.';
    return;
  }
  reasonBox.textContent = loveReasons[reasonIndex];
  reasonBox.style.opacity = '0';
  reasonIndex += 1;
  setTimeout(() => {
    reasonBox.style.opacity = '1';
  }, 80);
}

function openImage(event) {
  overlayImage.src = event.currentTarget.src;
  overlay.classList.add('active');
}

function closeOverlay() {
  overlay.classList.remove('active');
}


function createFallingPetals() {
  for (let i = 0; i < 14; i += 1) {
    const petal = document.createElement('div');
    petal.className = 'falling-petal';
    petal.style.left = `${Math.random() * 90 + 5}%`;
    petal.style.animationDelay = `${Math.random() * 1.2}s`;
    petal.style.opacity = `${Math.random() * 0.7 + 0.25}`;
    document.body.appendChild(petal);
    setTimeout(() => petal.remove(), 5200);
  }
}

function createFloatingHearts() {
  for (let i = 0; i < 8; i += 1) {
    const heart = document.createElement('div');
    heart.className = 'floating-heart';
    heart.style.left = `${45 + Math.random() * 10}%`;
    heart.style.animationDelay = `${i * 0.12}s`;
    document.body.appendChild(heart);
    setTimeout(() => heart.remove(), 4200);
  }
}

function showMagicCompliment() {
  const compliment = compliments[Math.floor(Math.random() * compliments.length)];
  const complimentBubble = document.createElement('div');
  complimentBubble.className = 'magic-compliment';
  complimentBubble.textContent = compliment;
  complimentBubble.style.left = `${30 + Math.random() * 40}%`;
  complimentBubble.style.top = `${20 + Math.random() * 40}%`;
  document.body.appendChild(complimentBubble);
  setTimeout(() => complimentBubble.remove(), 4200);
}

function createStarField() {
  for (let i = 0; i < 36; i += 1) {
    const star = document.createElement('span');
    star.className = 'star';
    star.style.left = `${Math.random() * 100}%`;
    star.style.top = `${Math.random() * 100}%`;
    star.style.width = `${Math.random() * 3 + 2}px`;
    star.style.height = star.style.width;
    star.style.animationDelay = `${Math.random() * 4}s`;
    starField.appendChild(star);
  }
}

function setupScrollReveal() {
  const revealObserver = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add('visible');
        revealObserver.unobserve(entry.target);
      }
    });
  }, { threshold: 0.18 });

  document.querySelectorAll('.section, .hero-card').forEach((element) => {
    element.classList.add('reveal');
    revealObserver.observe(element);
  });
}

function createButterflyMotion() {
  const butterfly = document.getElementById('butterfly');
  const startX = -120;
  butterfly.style.left = `${startX}px`;
  butterfly.style.top = `${Math.random() * 30 + 12}%`;
  const endX = window.innerWidth + 180;
  butterfly.animate(
    [
      { transform: 'translateX(0) translateY(0) rotate(0deg)', opacity: 0 },
      { transform: 'translateX(70vw) translateY(22vh) rotate(15deg)', opacity: 1 },
      { transform: `translateX(${endX - startX}px) translateY(14vh) rotate(-10deg)`, opacity: 0 }
    ],
    {
      duration: 12000,
      iterations: 1,
      easing: 'ease-in-out'
    }
  );
}

function handleCursorSparkle(event) {
  cursorSparkle.style.left = `${event.clientX}px`;
  cursorSparkle.style.top = `${event.clientY}px`;
  cursorSparkle.style.opacity = '1';
  cursorSparkle.style.transform = 'translate(-50%, -50%) scale(1)';
  clearTimeout(cursorSparkle._timeout);
  cursorSparkle._timeout = setTimeout(() => {
    cursorSparkle.style.opacity = '0';
    cursorSparkle.style.transform = 'translate(-50%, -50%) scale(0.7)';
  }, 200);
}

function launchConfetti() {
  for (let i = 0; i < 30; i += 1) {
    const confetti = document.createElement('div');
    confetti.className = 'confetti-piece';
    confetti.style.left = `${Math.random() * 100}%`;
    confetti.style.background = ['#f8b4d4', '#f3e0b8', '#d6b7f6', '#ffe1e9'][Math.floor(Math.random() * 4)];
    confetti.style.animationDelay = `${Math.random() * 0.4}s`;
    document.body.appendChild(confetti);
    setTimeout(() => confetti.remove(), 3600);
  }
}

const observer = new IntersectionObserver((entries) => {
  entries.forEach((entry) => {
    if (entry.isIntersecting && entry.target.id === 'finalSection') {
      launchConfetti();
      observer.unobserve(entry.target);
    }
  });
}, { threshold: 0.5 });

beginBtn.addEventListener('click', scrollToSection);
bloomBtn.addEventListener('click', bloomFlower);
openHeartBtn.addEventListener('click', toggleHeartMessage);
smileBtn.addEventListener('click', showSmileMessage);
hugBtn.addEventListener('click', toggleHug);
reasonBtn.addEventListener('click', revealReason);
overlayClose.addEventListener('click', closeOverlay);
overlay.addEventListener('click', (event) => {
  if (event.target === overlay) closeOverlay();
});
galleryItems.forEach((item) => item.addEventListener('click', openImage));
window.addEventListener('mousemove', handleCursorSparkle);
window.addEventListener('load', () => {
  typeWarmHug();
  createStarField();
  setupScrollReveal();
  createButterflyMotion();
  musicToggle.textContent = 'Play Turn Ur Swag On 🎧';
  musicHint.textContent = 'No upload needed — generated beat is ready.';
  observer.observe(finalSection);
});

window.setInterval(() => {
  createButterflyMotion();
}, 16000);

