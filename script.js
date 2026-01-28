const button = document.getElementById('clickButton');
let score = 0;
let lastClickTime = 0;
let comboCount = 0;

// ====== Частицы ======
function createParticle(text, x, y, color, size, speedMultiplier = 1) {
    const particle = document.createElement('div');
    particle.classList.add('particle');
    particle.innerText = text;
    particle.style.left = x + 'px';
    particle.style.top = y + 'px';
    particle.style.color = color;
    particle.style.fontSize = size + 'px';
    document.body.appendChild(particle);

    const angle = Math.random() * 2 * Math.PI;
    const distance = (150 + Math.random() * 150) * speedMultiplier;
    const dx = Math.cos(angle) * distance;
    const dy = Math.sin(angle) * distance;

    // Следы
    let trailCount = Math.floor(size / 10);
    for (let i = 0; i < trailCount; i++) {
        const trail = document.createElement('div');
        trail.classList.add('trail');
        trail.style.left = x + 'px';
        trail.style.top = y + 'px';
        trail.style.background = color;
        document.body.appendChild(trail);
        setTimeout(() => {
            const tdx = dx * (i / trailCount);
            const tdy = dy * (i / trailCount);
            trail.style.transform = `translate(${tdx}px, ${tdy}px)`;
            trail.style.opacity = 0;
        }, 10);
        setTimeout(() => trail.remove(), 1000);
    }

    setTimeout(() => {
        particle.style.transform = `translate(${dx}px, ${dy}px) scale(${size/20})`;
        particle.style.opacity = 0;
    }, 10);

    setTimeout(() => particle.remove(), 900);
}

// ====== Анимация кнопки ======
function animateButton(multiplier = 1) {
    button.style.transform = `scale(${1 + 0.2 * multiplier})`;
    button.style.boxShadow = `0 0 ${20 + 20 * multiplier}px #fff`;
    setTimeout(() => {
        button.style.transform = 'scale(1)';
        button.style.boxShadow = '0 0 20px #fff5';
    }, 150);
}

// ====== Анимация фона ======
function flashBackground(color, duration=150) {
    const original = document.body.style.background;
    document.body.style.background = color;
    setTimeout(() => document.body.style.background = original, duration);
}

// ====== Создание бонусов ======
function spawnBonus() {
    const bonus = document.createElement('div');
    bonus.classList.add('bonus');
    bonus.style.left = Math.random() * (window.innerWidth - 40) + 'px';
    bonus.style.top = Math.random() * (window.innerHeight - 40) + 'px';
    bonus.innerText = '💎';
    document.body.appendChild(bonus);

    bonus.addEventListener('click', () => {
        score += 10;
        createParticle('+10', bonus.offsetLeft, bonus.offsetTop, 'gold', 28, 1.5);
        bonus.remove();
    });

    setTimeout(() => bonus.remove(), 3000);
}

// ====== Клик по кнопке ======
button.addEventListener('click', (e) => {
    const now = Date.now();
    if (now - lastClickTime < 600) comboCount++;
    else comboCount = 1;
    lastClickTime = now;

    score += 1;

    let color = '#fff';
    let size = 20;
    let text = '+1';
    let speed = 1;
    let flash = false;

    if (comboCount >= 3 && comboCount < 5) {
        color = '#ff0';
        size = 28;
        speed = 1.2;
    } else if (comboCount >= 5 && comboCount < 10) {
        color = '#0ff';
        size = 24;
        text = '★';
        speed = 1.4;
    } else if (comboCount >= 10) {
        color = '#f00';
        size = 36;
        text = '💥';
        speed = 1.6;
        flash = true;
        comboCount = 0;
    }

    createParticle(text, e.clientX, e.clientY, color, size, speed);
    animateButton(speed);
    if (flash) flashBackground('#ff4444', 200);

    if (Math.random() < 0.3) spawnBonus();
});
