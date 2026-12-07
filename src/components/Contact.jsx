import { useState } from 'react';
import { BiEnvelope, BiPhone, BiMap, BiSend } from 'react-icons/bi';
import { FaTelegram } from 'react-icons/fa6';
import { profile } from '../data.js';
import AsciiBackground from './AsciiBackground.jsx';

export default function Contact() {
  const [status, setStatus] = useState({ state: 'idle', msg: '' });

  async function onSubmit(e) {
    e.preventDefault();
    const form = e.currentTarget;
    if (!form.checkValidity()) {
      setStatus({ state: 'error', msg: 'Please fill in every field with a valid email.' });
      form.reportValidity();
      return;
    }
    const data = Object.fromEntries(new FormData(form));

    // No form service set up yet: open the visitor's email app instead.
    if (!profile.formspreeId) {
      const body = `${data.message}\n\n— ${data.name} (${data.email})`;
      window.location.href =
        `mailto:${profile.email}?subject=${encodeURIComponent(data.subject)}&body=${encodeURIComponent(body)}`;
      setStatus({ state: 'ok', msg: 'Opening your email app…' });
      return;
    }

    setStatus({ state: 'sending', msg: 'Sending…' });
    try {
      const res = await fetch(`https://formspree.io/f/${profile.formspreeId}`, {
        method: 'POST',
        headers: { Accept: 'application/json', 'Content-Type': 'application/json' },
        body: JSON.stringify(data),
      });
      if (!res.ok) throw new Error(String(res.status));
      form.reset();
      setStatus({ state: 'ok', msg: "Thanks! Your message was sent — I'll reply soon." });
    } catch {
      setStatus({ state: 'error', msg: `Sorry, that didn't send. Please email me at ${profile.email}.` });
    }
  }

  return (
    <section className="section container" id="contact">
      <div className="contact reveal">
        <AsciiBackground className="ascii-bg ascii-soft" density={0.5} />
        <div className="contact-info">
          <p className="eyebrow">Contact</p>
          <h2>Let's build something <span className="accent">together.</span></h2>
          <p className="lead">Have a project in mind or just want to say hi? Send me a message and I'll get back to you soon.</p>

          <ul className="info">
            <li><span className="icon"><BiEnvelope aria-hidden="true" /></span><div><span>Email</span><a href={`mailto:${profile.email}`}>{profile.email}</a></div></li>
            <li><span className="icon"><BiPhone aria-hidden="true" /></span><div><span>Phone</span><a href={`tel:${profile.phone.replace(/\s/g, '')}`}>{profile.phone}</a></div></li>
            <li><span className="icon"><FaTelegram aria-hidden="true" /></span><div><span>Telegram</span><a href={`https://t.me/${profile.telegram}`} target="_blank" rel="noopener noreferrer">@{profile.telegram}</a></div></li>
            <li><span className="icon"><BiMap aria-hidden="true" /></span><div><span>Location</span><p>{profile.location}</p></div></li>
          </ul>
        </div>

        <form className="contact-form" onSubmit={onSubmit} noValidate>
          <div className="row">
            <label>Your name<input type="text" name="name" autoComplete="name" required /></label>
            <label>Your email<input type="email" name="email" autoComplete="email" required /></label>
          </div>
          <label>Subject<input type="text" name="subject" required /></label>
          <label>Message<textarea name="message" rows="6" required /></label>
          <button type="submit" className="btn" disabled={status.state === 'sending'}>
            {status.state === 'sending' ? 'Sending…' : 'Send message'} <BiSend aria-hidden="true" />
          </button>
          <p className={`form-status ${status.state}`} role="status" aria-live="polite">{status.msg && <><span className="prompt">&gt;</span> {status.msg}</>}</p>
        </form>
      </div>
    </section>
  );
}
