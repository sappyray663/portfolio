const STOP = new Set(['a','an','the','is','are','of','and','to','in','on','what','who','how','do','does','you','your','he','his','about','tell','me','can','with','for','sappy']);
const form = document.getElementById('ai-form');
const input = document.getElementById('ai-query');
const display = document.getElementById('ai-answer');
let DATA = null;

async function loadData() {
    if (DATA) return DATA;
    const res = await fetch('data.json');
    if (!res.ok) throw new Error('HTTP ' + res.status);
    DATA = await res.json();
    return DATA;
}

const words = (s) => s.toLowerCase().split(/[^a-z0-9+#]+/).filter((w) => w && !STOP.has(w));

function score(item, ws) {
    const topic = item.topic.toLowerCase();
    const text = item.text.toLowerCase();
    let s = 0;
    for (const w of ws) {
        if (item.keywords.some((k) => k.toLowerCase().includes(w))) s += 3;
        if (topic.includes(w)) s += 2;
        if (text.includes(w)) s += 1;
    }
    return s;
}

function show(msg) {
    const p = document.createElement('p');
    p.className = 'fade-in';
    p.textContent = msg; // textContent: no HTML injection
    display.replaceChildren(p);
}

async function askAI(query) {
    const ws = words(query);
    if (!ws.length) return;
    display.textContent = 'Thinking...';
    try {
        const data = await loadData();
        const ranked = data.map((d) => ({ d, s: score(d, ws) })).filter((r) => r.s > 0).sort((a, b) => b.s - a.s);
        show(ranked.length ? ranked[0].d.text : 'I don\'t have details on that yet. Try one of the suggestions above.');
    } catch (err) {
        console.error('Error loading data:', err);
        show('Could not load the answers right now. Please try again later.');
    }
}

form.addEventListener('submit', (e) => { e.preventDefault(); askAI(input.value); });
document.querySelectorAll('.chip').forEach((c) => c.addEventListener('click', () => {
    input.value = c.dataset.q;
    askAI(c.dataset.q);
}));
