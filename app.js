// ============ NAVIGATION ============
function navigateTo(page) {
    // Hide all pages
    document.querySelectorAll('.page-section').forEach(el => el.classList.add('hidden'));
    // Show selected page
    const target = document.getElementById('page-' + page);
    if (target) target.classList.remove('hidden');

    // Update desktop nav active state
    document.querySelectorAll('.nav-btn').forEach(btn => {
        btn.classList.remove('text-violet-300', 'bg-violet-950/60', 'border', 'border-violet-500/30');
        btn.classList.add('text-slate-400');
    });
    const activeBtn = document.getElementById('nav-' + page);
    if (activeBtn) {
        activeBtn.classList.add('text-violet-300', 'bg-violet-950/60', 'border', 'border-violet-500/30');
        activeBtn.classList.remove('text-slate-400');
    }

    // Close mobile menu
    const mobileMenu = document.getElementById('mobileMenu');
    if (mobileMenu) mobileMenu.classList.add('hidden');

    window.scrollTo({ top: 0, behavior: 'smooth' });
}

function toggleMobileMenu() {
    document.getElementById('mobileMenu').classList.toggle('hidden');
}

// ============ ROI CALCULATOR ============
function calcROI() {
    const amount = Number(document.getElementById('roiAmount')?.value || 0);
    const result = Math.round(amount * 0.842);
    const el = document.getElementById('roiResult');
    if (el) el.textContent = 'KES ' + result.toLocaleString();
}

// ============ DASHBOARD DEMO ============
function addDemoInvoice() {
    const list = document.getElementById('invoiceList');
    if (!list) return;
    const id = Math.floor(Math.random() * 900 + 100);
    const div = document.createElement('div');
    div.className = 'p-5 flex justify-between items-center';
    div.innerHTML = '<div><p class="font-bold">New Client - INV-' + id + '</p><p class="text-xs text-slate-400">Due: Today • KES 15,000</p></div><span class="px-3 py-1 rounded-full text-xs bg-yellow-500/20 text-yellow-300">PENDING</span>';
    list.prepend(div);

    // Update outstanding stat
    const stat = document.getElementById('statOutstanding');
    if (stat) stat.textContent = 'KES 143,500';
}

// ============ API DOCS ============
function copyAPI() {
    const text = 'POST /api/invoices\n{\n  "client": "Klaus",\n  "email": "klaus@gmail.com",\n  "amount": 25000,\n  "dueDate": "2026-11-20"\n}';
    navigator.clipboard.writeText(text).then(() => {
        alert('API example copied!');
    });
}

// ============ FOOTER NEWSLETTER ============
function subscribeEmail(event) {
    event.preventDefault();
    const input = document.getElementById('newsletterEmail');
    const msg = document.getElementById('newsletterMsg');
    if (input.value && msg) {
        msg.classList.remove('hidden');
        input.value = '';
        setTimeout(() => msg.classList.add('hidden'), 4000);
    }
}

// ============ AMBIENT CANVAS BACKGROUND ============
const canvas = document.getElementById('ambientCanvas');
const ctx = canvas?.getContext('2d');
let particles = [];
let mouse = { x: -100, y: -100 };

function resizeCanvas() {
    if (!canvas) return;
    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;
}

function createParticles() {
    particles = [];
    const count = Math.min(70, Math.floor(window.innerWidth / 18));
    for (let i = 0; i < count; i++) {
        particles.push({
            x: Math.random() * canvas.width,
            y: Math.random() * canvas.height,
            r: Math.random() * 2 + 0.5,
            vx: (Math.random() - 0.5) * 0.3,
            vy: (Math.random() - 0.5) * 0.3,
            color: Math.random() > 0.5 ? '139, 92, 246' : '34, 211, 238'
        });
    }
}

function drawCanvas() {
    if (!ctx || !canvas) return;
    ctx.clearRect(0, 0, canvas.width, canvas.height);

    particles.forEach((p, i) => {
        p.x += p.vx;
        p.y += p.vy;

        // Bounce off edges
        if (p.x < 0 || p.x > canvas.width) p.vx *= -1;
        if (p.y < 0 || p.y > canvas.height) p.vy *= -1;

        // Mouse repel
        const dx = p.x - mouse.x;
        const dy = p.y - mouse.y;
        const dist = Math.sqrt(dx * dx + dy * dy);
        if (dist < 120) {
            p.x += dx / dist * 1.2;
            p.y += dy / dist * 1.2;
        }

        // Draw dot
        ctx.beginPath();
        ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
        ctx.fillStyle = `rgba(${p.color}, 0.7)`;
        ctx.fill();

        // Draw lines to nearby particles
        for (let j = i + 1; j < particles.length; j++) {
            const p2 = particles[j];
            const d = Math.sqrt((p.x - p2.x) ** 2 + (p.y - p2.y) ** 2);
            if (d < 110) {
                ctx.beginPath();
                ctx.moveTo(p.x, p.y);
                ctx.lineTo(p2.x, p2.y);
                ctx.strokeStyle = `rgba(139, 92, 246, ${0.15 * (1 - d / 110)})`;
                ctx.lineWidth = 1;
                ctx.stroke();
            }
        }
    });

    requestAnimationFrame(drawCanvas);
}

// Init canvas
if (canvas && ctx) {
    resizeCanvas();
    createParticles();
    drawCanvas();
    window.addEventListener('resize', () => {
        resizeCanvas();
        createParticles();
    });
    window.addEventListener('mousemove', (e) => {
        mouse.x = e.clientX;
        mouse.y = e.clientY;
    });
}

// Init ROI on load
document.addEventListener('DOMContentLoaded', () => {
    calcROI();
});