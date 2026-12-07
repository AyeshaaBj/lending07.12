/* =========================================
   1. ЛОГИКА ИНТЕРАКТИВНОГО IDE-ТЕСТЕРА
   ========================================= */
const slider = document.getElementById('font-size-slider');
const sizeVal = document.getElementById('size-val');
const playground = document.getElementById('type-playground');
const lineNumbers = document.getElementById('line-numbers');
const colorButtons = document.querySelectorAll('.color-btn');
const snippetButtons = document.querySelectorAll('.mini-btn');
const copyBtn = document.getElementById('copy-btn');
const orderBtn = document.getElementById('order-btn');

const codeSnippets = {
    js: `const renderMagic = (mood) => {\n  if (mood !== "bored" && 100 === 100) {\n    return "ПРИВЕТ, МИР! (ﾉ◕ヮ◕)ﾉ*:･ﾟ✧";\n  }\n};`,
    py: `def deploy_pixels(stars: int = 42):\n    # Проверка читаемости 0O1lI\n    if stars >= 10:\n        print("SYSTEM_READY <(^_^)>")`,
    ascii: `  /\\_/\\   [PIXEL_TYPE.DEV]\n ( o.o )  01001001 01010100\n  > ^ <   STATUS: 200 OK!`
};

function updateLineNumbers() {
    if (!playground || !lineNumbers) return;
    const lines = playground.value.split('\n').length;
    let html = '';
    for (let i = 1; i <= Math.max(lines, 5); i++) {
        html += (i < 10 ? '0' + i : i) + '<br>';
    }
    lineNumbers.innerHTML = html;
}

if (playground) {
    playground.addEventListener('input', updateLineNumbers);
    updateLineNumbers();
}

if (slider) {
    slider.addEventListener('input', (e) => {
        const val = e.target.value;
        sizeVal.textContent = val;
        playground.style.fontSize = val + 'px';
        lineNumbers.style.fontSize = val + 'px';
    });
}

colorButtons.forEach((btn) => {
    btn.addEventListener('click', () => {
        playground.style.color = btn.dataset.color;
    });
});

snippetButtons.forEach((btn) => {
    btn.addEventListener('click', () => {
        const lang = btn.dataset.lang;
        if (codeSnippets[lang]) {
            playground.value = codeSnippets[lang];
            updateLineNumbers();
        }
    });
});

if (copyBtn) {
    copyBtn.addEventListener('click', () => {
        const textToCopy = "npm install @pixel-type/syntax-8bit";
        navigator.clipboard.writeText(textToCopy).then(() => {
            const oldText = copyBtn.textContent;
            copyBtn.textContent = "СКОПИРОВАНО! ✓";
            setTimeout(() => {
                copyBtn.textContent = oldText;
            }, 2000);
        });
    });
}

if (orderBtn) {
    orderBtn.addEventListener('click', () => {
        alert('Issue #2026 создан! (◕‿◕)♡ Свяжемся с вами в репозитории или по почте.');
    });
}

/* =========================================
   2. АНИМАЦИЯ КАОМОДЗИ И ПИКСЕЛЬНЫХ ЗВЁЗД
   ========================================= */
const canvas = document.getElementById('bg-canvas');
const ctx = canvas.getContext('2d');

let width, height;
function resize() {
    width = canvas.width = window.innerWidth;
    height = canvas.height = window.innerHeight;
}
window.addEventListener('resize', resize);
resize();

// Микс милых и айтишных каомодзи для фона
const kaomojis = [
    '(◕‿◕)', '(ﾉ◕ヮ◕)ﾉ*:･ﾟ✧', '<(^_^)>', '[0_0]',
    '{ •_• }', 'ʕ•ᴥ•ʔ', '// TODO: ♥', '0x1F4BB',
    '★~(◡﹏◕✿)', '(☆▽☆)', 'sudo ♥', '200 OK'
];

const palette = [
    '#0284c7', '#0ea5e9', '#0369a1', '#06b6d4', '#38bdf8', '#ec4899'
];

class FloatingKaomoji {
    constructor() {
        this.reset(true);
    }

    reset(initial = false) {
        this.text = kaomojis[Math.floor(Math.random() * kaomojis.length)];
        this.x = Math.random() * width;
        this.y = initial ? Math.random() * height : height + 40;
        this.speedY = -(0.4 + Math.random() * 0.8);
        this.speedX = (Math.random() - 0.5) * 0.4;
        this.wobblePhase = Math.random() * Math.PI * 2;
        this.size = 20 + Math.floor(Math.random() * 14);
        this.color = palette[Math.floor(Math.random() * palette.length)];
        this.alpha = 0.4 + Math.random() * 0.35;
    }

    update() {
        this.y += this.speedY;
        this.wobblePhase += 0.02;
        this.x += this.speedX + Math.sin(this.wobblePhase) * 0.3;

        if (this.y < -50) {
            this.reset(false);
        }
    }

    draw() {
        ctx.save();
        ctx.globalAlpha = this.alpha;
        ctx.font = `${this.size}px "VT323", monospace`;
        ctx.fillStyle = this.color;
        ctx.fillText(this.text, Math.floor(this.x), Math.floor(this.y));
        ctx.restore();
    }
}

const starShapes = [
    [
        "010",
        "111",
        "010"
    ],
    [
        "00100",
        "01110",
        "11111",
        "01110",
        "00100"
    ],
    [
        "0001000",
        "0011100",
        "1111111",
        "0111110",
        "0111110",
        "1100011",
        "1000001"
    ],
    [
        "00100",
        "01010",
        "10001",
        "01010",
        "00100"
    ]
];

class PixelStar {
    constructor(x, y) {
        this.x = x;
        this.y = y;
        const angle = Math.random() * Math.PI * 2;
        const speed = 1 + Math.random() * 3.5;
        this.vx = Math.cos(angle) * speed;
        this.vy = Math.sin(angle) * speed - 1;
        this.gravity = 0.08;
        
        this.shape = starShapes[Math.floor(Math.random() * starShapes.length)];
        this.pixelSize = 2 + Math.floor(Math.random() * 3);
        this.color = palette[Math.floor(Math.random() * palette.length)];
        
        this.life = 1.0;
        this.decay = 0.015 + Math.random() * 0.02;
        this.blinkSpeed = 0.2 + Math.random() * 0.3;
        this.age = 0;
    }

    update() {
        this.x += this.vx;
        this.y += this.vy;
        this.vy += this.gravity;
        this.life -= this.decay;
        this.age++;
    }

    draw() {
        if (this.life <= 0) return;
        
        const blink = Math.sin(this.age * this.blinkSpeed) > -0.5 ? 1 : 0.3;
        
        ctx.save();
        ctx.globalAlpha = Math.max(0, this.life * blink);
        ctx.fillStyle = this.color;

        const rows = this.shape.length;
        const cols = this.shape[0].length;
        const offsetX = Math.floor(this.x - (cols * this.pixelSize) / 2);
        const offsetY = Math.floor(this.y - (rows * this.pixelSize) / 2);

        for (let r = 0; r < rows; r++) {
            for (let c = 0; c < cols; c++) {
                if (this.shape[r][c] === '1') {
                    ctx.fillRect(
                        offsetX + c * this.pixelSize,
                        offsetY + r * this.pixelSize,
                        this.pixelSize,
                        this.pixelSize
                    );
                }
            }
        }
        ctx.restore();
    }
}

const bgKaomojis = Array.from({ length: 24 }, () => new FloatingKaomoji());
let stars = [];

let lastSpawn = 0;
window.addEventListener('mousemove', (e) => {
    const now = Date.now();
    if (now - lastSpawn > 35) {
        stars.push(new PixelStar(e.clientX, e.clientY));
        lastSpawn = now;
    }
});

window.addEventListener('click', (e) => {
    for (let i = 0; i < 12; i++) {
        stars.push(new PixelStar(e.clientX, e.clientY));
    }
});

function animate() {
    ctx.clearRect(0, 0, width, height);

    for (let k of bgKaomojis) {
        k.update();
        k.draw();
    }

    for (let i = stars.length - 1; i >= 0; i--) {
        stars[i].update();
        stars[i].draw();
        if (stars[i].life <= 0) {
            stars.splice(i, 1);
        }
    }

    requestAnimationFrame(animate);
}

animate();
