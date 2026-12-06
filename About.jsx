import { useRef, useState } from 'react';
import useTitle from '../hooks/useTitle.js';

const STOP = new Set(['a','an','the','is','are','of','and','to','in','on','what','who','how','do','does','you','your','he','his','about','tell','me','can','with','for','sappy']);
const CHIPS = ['skills', 'projects', 'music', 'python', 'location', 'contact'];
const SKILLS = ['HTML5', 'CSS3', 'JavaScript', 'React', 'Python', 'Java'];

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

export default function About() {
  useTitle('About');
  const [query, setQuery] = useState('');
  const [answer, setAnswer] = useState('');
  const data = useRef(null);

  async function ask(q) {
    const ws = words(q);
    if (!ws.length) return;
    setAnswer('Thinking...');
    try {
      if (!data.current) {
        const res = await fetch('/data.json');
        if (!res.ok) throw new Error('HTTP ' + res.status);
        data.current = await res.json();
      }
      const best = data.current
        .map((d) => ({ d, s: score(d, ws) }))
        .filter((r) => r.s > 0)
        .sort((a, b) => b.s - a.s)[0];
      setAnswer(best ? best.d.text : "I don't have details on that yet. Try one of the suggestions above.");
    } catch (err) {
      console.error(err);
      setAnswer('Could not load the answers right now. Please try again later.');
    }
  }

  return (
    <main className="page reveal">
      <div className="container">
        <h1 className="section-title">About Me</h1>
        <div className="about-grid">
          <div className="about-text">
            <p>I'm a front-end developer based in Siliguri, India. I started programming with Java in 2023, picked up Python in 2025, and then found web development, where creativity and logic meet.</p>
            <p>Outside code, I play guitar and produce music, and I read a lot of literature and poetry. I try to bring the same rhythm and storytelling into the interfaces I build.</p>
          </div>
          <div className="about-skills">
            <h2>Skills</h2>
            <ul className="skill-list">{SKILLS.map((s) => <li key={s}>{s}</li>)}</ul>
          </div>
        </div>

        <section className="ai-search-container" aria-labelledby="ask-title">
          <h2 id="ask-title">Ask Sappy</h2>
          <form className="search-box" onSubmit={(e) => { e.preventDefault(); ask(query); }}>
            <label htmlFor="ai-query" className="sr-only">Ask a question about Saptashwa</label>
            <input
              id="ai-query" type="text" autoComplete="off"
              placeholder="Ask about skills, music, location..."
              value={query} onChange={(e) => setQuery(e.target.value)}
            />
            <button type="submit" className="btn">Search</button>
          </form>
          <div className="chips">
            {CHIPS.map((c) => (
              <button key={c} type="button" className="chip" onClick={() => { setQuery(c); ask(c); }}>
                {c.charAt(0).toUpperCase() + c.slice(1)}
              </button>
            ))}
          </div>
          <div className="answer-box" aria-live="polite">
            {answer
              ? <p key={answer} className="fade-in">{answer}</p>
              : <span className="placeholder">Waiting for your question...</span>}
          </div>
        </section>
      </div>
    </main>
  );
}
