const playArea = document.querySelector('#playArea');
const scoreElement = document.querySelector('#score');
const hint = document.querySelector('#hint');
const resetButton = document.querySelector('#resetButton');

let score = 0;
let spawnTimer;
let activeChick;

function randomBetween(min, max) {
  return Math.random() * (max - min) + min;
}

function showPop(x, y) {
  const pop = document.createElement('span');
  pop.className = 'pop';
  pop.textContent = '+1';
  pop.style.left = `${x}px`;
  pop.style.top = `${y}px`;
  playArea.append(pop);
  pop.addEventListener('animationend', () => pop.remove());
}

function removeChick() {
  if (activeChick) activeChick.remove();
  activeChick = null;
}

function spawnChick() {
  removeChick();
  const chick = document.createElement('button');
  chick.className = 'chick';
  chick.type = 'button';
  chick.setAttribute('aria-label', '병아리 잡기');
  chick.innerHTML = '<span class="eye left"></span><span class="eye right"></span><span class="beak"></span><span class="cheek left"></span><span class="cheek right"></span>';

  const rect = playArea.getBoundingClientRect();
  chick.style.left = `${randomBetween(rect.width * .13, rect.width * .87)}px`;
  chick.style.top = `${randomBetween(rect.height * .18, rect.height * .78)}px`;
  chick.addEventListener('pointerdown', (event) => {
    event.preventDefault();
    score += 1;
    scoreElement.textContent = score;
    hint.classList.add('hidden');
    showPop(event.clientX - rect.left, event.clientY - rect.top);
    spawnChick();
  });
  playArea.append(chick);
  activeChick = chick;

  clearTimeout(spawnTimer);
  spawnTimer = setTimeout(spawnChick, randomBetween(1200, 2100));
}

function resetGame() {
  score = 0;
  scoreElement.textContent = score;
  hint.classList.remove('hidden');
  spawnChick();
}

resetButton.addEventListener('click', resetGame);
spawnChick();
