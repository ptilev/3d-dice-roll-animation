'use strict';
const dice = document.getElementById('dice');
const button = document.getElementById('roll');
const result = document.getElementById('result');
const pips = {1:[5],2:[1,9],3:[1,5,9],4:[1,3,7,9],5:[1,3,5,7,9],6:[1,3,4,6,7,9]};
// Rotations that make each corresponding face point toward the viewer.
const angles = {1:[0,0],2:[0,-90],3:[-90,0],4:[90,0],5:[0,90],6:[0,180]};
for (const face of dice.querySelectorAll('.face')) {
  for (const cell of pips[face.dataset.value]) {
    const dot = document.createElement('span');
    dot.className = 'pip';
    dot.style.gridRow = Math.ceil(cell / 3);
    dot.style.gridColumn = (cell - 1) % 3 + 1;
    face.append(dot);
  }
}
let x = -18, y = -26;
const transform = (a,b) => `rotateX(${a}deg) rotateY(${b}deg)`;
function nextAngle(current, target) {
  // Complete at least two rotations while preserving the target orientation.
  return current + 720 + ((target - current) % 360 + 360) % 360;
}
async function rollDice() {
  if (button.disabled) return;
  button.disabled = true;
  result.textContent = 'Rolling…';
  const value = Math.floor(Math.random() * 6) + 1;
  const [targetX, targetY] = angles[value];
  const endX = nextAngle(x, targetX), endY = nextAngle(y, targetY);
  try {
    if (!window.matchMedia('(prefers-reduced-motion: reduce)').matches && typeof dice.animate === 'function') {
      const animation = dice.animate([{transform:transform(x,y)},{transform:transform(endX,endY)}], {duration:1050,easing:'cubic-bezier(.15,.65,.25,1)'});
      await animation.finished;
    }
  } catch (error) {
    // If animation is interrupted, still show the chosen result.
  } finally {
    x = targetX; y = targetY;
    dice.style.transform = transform(x,y);
    result.textContent = `You rolled ${value}`;
    button.disabled = false;
  }
}
button.addEventListener('click', rollDice);
