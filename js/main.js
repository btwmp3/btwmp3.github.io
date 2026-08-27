// 1. Анимация печатной машинки в терминале
const terminalLines = [
    '<span class="comment">// Developer profile</span>',
    '<span class="keyword">const</span> <span class="variable">developer</span> = {',
    '&nbsp;&nbsp;name: <span class="string">\'btwmp3\'</span>,',
    '&nbsp;&nbsp;role: <span class="string">\'Fullstack & Systems Developer\'</span>,',
    '&nbsp;&nbsp;stack: [<span class="string">\'Python\'</span>, <span class="string">\'C++\'</span>, <span class="string">\'FastAPI\'</span>, <span class="string">\'aiogram\'</span>, <span class="string">\'Docker\'</span>],',
    '&nbsp;&nbsp;status: <span class="string">\'Building async backends & TG bots\'</span>',
    '};'
];

const terminalContainer = document.getElementById('typewriter-body');
let currentLine = 0;

function typeNextLine() {
    if (terminalContainer && currentLine < terminalLines.length) {
        const p = document.createElement('div');
        p.innerHTML = terminalLines[currentLine];
        terminalContainer.appendChild(p);
        currentLine++;
        setTimeout(typeNextLine, 80);
    }
}

// 2. Интерактивный CLI Текстовый Интерфейс в Терминале
const termInput = document.getElementById('terminal-input');

if (termInput) {
    termInput.addEventListener('keydown', (e) => {
        if (e.key === 'Enter') {
            const cmd = termInput.value.trim().toLowerCase();
            termInput.value = '';

            const line = document.createElement('div');
            line.innerHTML = `<span style="color: #7ee787;">btwmp3@dev:~$</span> ${escapeHtml(cmd)}`;
            terminalContainer.appendChild(line);

            let response = '';
            switch (cmd) {
                case 'help':
                    response = 'Available commands: <span class="keyword">whoami</span>, <span class="keyword">stack</span>, <span class="keyword">projects</span>, <span class="keyword">contact</span>, <span class="keyword">discord</span>, <span class="keyword">clear</span>';
                    break;
                case 'contact':
                    response = 'Telegram: @btwmp3 | Discord: btwmp3 | Email: btw.mp3@gmail.com';
                    break;
                case 'discord':
                    response = 'Discord handle: <span class="string">btwmp3</span>';
                    break;
                case 'whoami':
                    response = 'btwmp3 — Fullstack dev focusing on async backends, automation & bot architecture.';
                    break;
                case 'stack':
                    response = 'Python, FastAPI, C++, aiogram 3, PostgreSQL, ChromaDB, Docker, Git.';
                    break;
                case 'projects':
                    response = '1. Enterprise B2B Auth & Policy Service (FastAPI / RBAC+ABAC)<br>2. Business RAG Bot (aiogram 3 / Gemini / ChromaDB)';
                    break;
                case 'clear':
                    terminalContainer.innerHTML = '';
                    return;
                case '':
                    return;
                default:
                    response = `Command not found: ${escapeHtml(cmd)}. Type <span class="keyword">'help'</span> for list.`;
            }

            const respLine = document.createElement('div');
            respLine.style.color = '#8b949e';
            respLine.style.marginBottom = '6px';
            respLine.innerHTML = response;
            terminalContainer.appendChild(respLine);
            terminalContainer.scrollTop = terminalContainer.scrollHeight;
        }
    });
}

function escapeHtml(text) {
    return text.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;");
}

// 3. Эффект трекинга мыши для карточек (Glow Track)
function initCardGlow() {
    const cards = document.querySelectorAll('.project-card');
    cards.forEach(card => {
        card.addEventListener('mousemove', (e) => {
            const rect = card.getBoundingClientRect();
            const x = e.clientX - rect.left;
            const y = e.clientY - rect.top;
            card.style.setProperty('--mouse-x', `${x}px`);
            card.style.setProperty('--mouse-y', `${y}px`);
        });
    });
}

// 4. Интерактивный сетчатый Canvas-фон
function initCanvasBg() {
    const canvas = document.getElementById('bg-canvas');
    if (!canvas) return;
    const ctx = canvas.getContext('2d');

    let width = canvas.width = window.innerWidth;
    let height = canvas.height = window.innerHeight;

    window.addEventListener('resize', () => {
        width = canvas.width = window.innerWidth;
        height = canvas.height = window.innerHeight;
    });

    const particles = Array.from({ length: 45 }, () => ({
        x: Math.random() * width,
        y: Math.random() * height,
        vx: (Math.random() - 0.5) * 0.4,
        vy: (Math.random() - 0.5) * 0.4,
        radius: Math.random() * 1.5 + 1
    }));

    let mouse = { x: -1000, y: -1000 };
    window.addEventListener('mousemove', (e) => {
        mouse.x = e.clientX;
        mouse.y = e.clientY;
    });

    function animate() {
        ctx.clearRect(0, 0, width, height);
        ctx.fillStyle = 'rgba(88, 166, 255, 0.2)';
        ctx.strokeStyle = 'rgba(88, 166, 255, 0.05)';

        for (let i = 0; i < particles.length; i++) {
            let p = particles[i];
            p.x += p.vx;
            p.y += p.vy;

            if (p.x < 0 || p.x > width) p.vx *= -1;
            if (p.y < 0 || p.y > height) p.vy *= -1;

            ctx.beginPath();
            ctx.arc(p.x, p.y, p.radius, 0, Math.PI * 2);
            ctx.fill();

            for (let j = i + 1; j < particles.length; j++) {
                let p2 = particles[j];
                let dx = p.x - p2.x;
                let dy = p.y - p2.y;
                let dist = Math.sqrt(dx * dx + dy * dy);

                if (dist < 120) {
                    ctx.beginPath();
                    ctx.moveTo(p.x, p.y);
                    ctx.lineTo(p2.x, p2.y);
                    ctx.stroke();
                }
            }
        }
        requestAnimationFrame(animate);
    }
    animate();
}

// Запуск при загрузке DOM
document.addEventListener('DOMContentLoaded', () => {
    setTimeout(typeNextLine, 200);
    initCardGlow();
    initCanvasBg();
});