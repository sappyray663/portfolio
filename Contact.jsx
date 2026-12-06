import { useState } from 'react';
import useTitle from '../hooks/useTitle.js';

const COOLDOWN = 5 * 60 * 1000; // UX nicety only; the real limit must live on the server
const EMPTY = { name: '', email: '', message: '', website: '' }; // website = honeypot

export default function Contact() {
  useTitle('Contact');
  const [form, setForm] = useState(EMPTY);
  const [status, setStatus] = useState({ msg: '', cls: '' });
  const [sending, setSending] = useState(false);

  const onChange = (e) => setForm((f) => ({ ...f, [e.target.name]: e.target.value }));

  async function onSubmit(e) {
    e.preventDefault();

    let last = 0;
    try { last = Number(localStorage.getItem('lastMessageTime')) || 0; } catch (_) {}
    const wait = COOLDOWN - (Date.now() - last);
    if (wait > 0) {
      setStatus({ msg: `Please wait about ${Math.ceil(wait / 60000)} minute(s) before sending another message.`, cls: 'error' });
      return;
    }

    setSending(true);
    setStatus({ msg: 'Sending...', cls: '' });
    try {
      const res = await fetch('/api/contact', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ ...form, name: form.name.trim(), email: form.email.trim(), message: form.message.trim() }),
      });
      if (!res.ok) throw new Error('HTTP ' + res.status);
      try { localStorage.setItem('lastMessageTime', String(Date.now())); } catch (_) {}
      setStatus({ msg: `Thanks, ${form.name.trim()}! Your message was sent.`, cls: 'ok' });
      setForm(EMPTY);
    } catch (err) {
      console.error('Contact error:', err);
      setStatus({ msg: 'Message could not be sent. Please try again later.', cls: 'error' });
    } finally {
      setSending(false);
    }
  }

  return (
    <main className="page reveal">
      <div className="container">
        <h1 className="section-title">Get In Touch</h1>
        <div className="contact-content">
          <div className="contact-info">
            <p>Have a project in mind? Send a message and I'll get back to you.</p>
            <div className="social-links">
              <a href="https://github.com/sappyray663" target="_blank" rel="noopener noreferrer" aria-label="GitHub"><i className="fab fa-github" /></a>
              <a href="https://www.linkedin.com/in/saptashwa-ray-b9799134a/" target="_blank" rel="noopener noreferrer" aria-label="LinkedIn"><i className="fab fa-linkedin" /></a>
            </div>
          </div>
          <form className="contact-form" onSubmit={onSubmit}>
            <label htmlFor="name" className="sr-only">Your name</label>
            <input id="name" name="name" type="text" placeholder="Your Name*" maxLength={100} required value={form.name} onChange={onChange} />
            <label htmlFor="email" className="sr-only">Your email</label>
            <input id="email" name="email" type="email" placeholder="Your Email*" maxLength={200} required value={form.email} onChange={onChange} />
            <label htmlFor="message" className="sr-only">Your message</label>
            <textarea id="message" name="message" placeholder="Your Message*" rows={5} maxLength={1500} required value={form.message} onChange={onChange} />
            <input name="website" type="text" className="hp" tabIndex={-1} autoComplete="off" aria-hidden="true" value={form.website} onChange={onChange} />
            <button type="submit" className="btn" disabled={sending}>Send Message</button>
            <p id="formStatus" className={status.cls} role="status" aria-live="polite">{status.msg}</p>
          </form>
        </div>
      </div>
    </main>
  );
}
