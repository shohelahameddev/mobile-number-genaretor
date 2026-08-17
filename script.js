
const grid = document.getElementById('grid');
  const resultBox = document.getElementById('resultBox');
  const resetBtn = document.getElementById('resetBtn');
  const SLOT_COUNT = 9;
  const buttons = [];
  const slots = [];

  const ALLOWED = [7, 8, 9];
  function randomDigit() {
    return Math.floor(Math.random() * 10);
  }
  function randomDigitLimited() {
    return ALLOWED[Math.floor(Math.random() * ALLOWED.length)];
  }

  for (let i = 0; i < SLOT_COUNT; i++) {
    const card = document.createElement('div');
    card.className = 'card';

    const slot = document.createElement('div');
    slot.className = 'slot';
    slot.textContent = '-';

    const btn = document.createElement('button');
    btn.textContent = 'Generate';

    const pickFn = (i === 0) ? randomDigitLimited : randomDigit;

    btn.addEventListener('click', () => {
      btn.disabled = true;
      slot.classList.add('rolling');
      let ticks = 0;
      const maxTicks = 10 + Math.floor(Math.random() * 6);
      const interval = setInterval(() => {
        slot.textContent = pickFn();
        ticks++;
        if (ticks >= maxTicks) {
          clearInterval(interval);
          slot.classList.remove('rolling');
          slot.classList.add('done');
          setTimeout(() => slot.classList.remove('done'), 400);
          resultBox.textContent += slot.textContent;
          if (buttons[i + 1]) buttons[i + 1].disabled = false;
        }
      }, 60);
    });

    card.appendChild(slot);
    card.appendChild(btn);
    grid.appendChild(card);
    buttons.push(btn);
    slots.push(slot);
    if (i !== 0) btn.disabled = true;
  }

  resetBtn.addEventListener('click', () => {
    resultBox.textContent = '01';
    slots.forEach(s => {
      s.textContent = '-';
      s.classList.remove('rolling', 'done');
    });
    buttons.forEach((b, idx) => {
      b.disabled = (idx !== 0);
    });
  });