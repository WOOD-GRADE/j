const bg1 = document.getElementById('bg1');
const bg2 = document.getElementById('bg2');
const character = document.getElementById('character');
const coinsContainer = document.getElementById('coins-container');
const scoreElem = document.getElementById('score');

let score = 0;
let isJumping = false;
const speed = 1; // скорость движения фона

// --------------- Движение бесконечного GIF ----------------
let left1 = 0;
let left2 = 100;

function moveBackground() {
  left1 -= speed;
  left2 -= speed;

  if (left1 <= -100) left1 = 100;
  if (left2 <= -100) left2 = 100;

  bg1.style.left = left1 + '%';
  bg2.style.left = left2 + '%';

  requestAnimationFrame(moveBackground);
}

// ---------------- Прыжок персонажа ----------------
character.addEventListener('click', () => {
  if (!isJumping) jump();
});

function jump() {
  isJumping = true;
  let pos = 0;
  const jumpHeight = 100;
  const jumpSpeed = 4;
  const frameWidth = 64;

  // Кадр прыжка (Up)
  character.style.backgroundImage = "url('assets/character/jump.png')";

  const upInterval = setInterval(() => {
    pos += jumpSpeed;
    character.style.bottom = `${50 + pos}px`;
    if (pos >= jumpHeight) {
      clearInterval(upInterval);
      const downInterval = setInterval(() => {
        pos -= jumpSpeed;
        character.style.bottom = `${50 + pos}px`;
        if (pos <= 0) {
          character.style.bottom = 50px;
          character.style.backgroundImage = "url('assets/character/idle.png')";
          isJumping = false;
          clearInterval(downInterval);
        }
      }, 16);
    }
  }, 16);
}

// ---------------- Монеты ----------------
function spawnCoin() {
  const coin = document.createElement('div');
  coin.className = 'coin';
  coin.style.left = `${Math.random() * window.innerWidth}px`;
  coin.style.top = `-32px`;
  coinsContainer.appendChild(coin);

  let coinPos = -32;
  const fallSpeed = 2 + Math.random() * 2;

  const fall = setInterval(() => {
    coinPos += fallSpeed;
    coin.style.top = `${coinPos}px`;

    // Коллизия с персонажем
    const charRect = character.getBoundingClientRect();
    const coinRect = coin.getBoundingClientRect();
    if (!(charRect.right < coinRect.left ||
          charRect.left > coinRect.right ||
          charRect.bottom < coinRect.top ||
          charRect.top > coinRect.bottom)) {
      score++;
      scoreElem.textContent = score;
      coinsContainer.removeChild(coin);
      clearInterval(fall);
    }

    if (coinPos > window.innerHeight) {
      coinsContainer.removeChild(coin);
      clearInterval(fall);
    }
  }, 16);
}

// Генерация монет каждые 1–2 секунды
setInterval(spawnCoin, 1000 + Math.random() * 1000);

// ---------------- Запуск ----------------
moveBackground();