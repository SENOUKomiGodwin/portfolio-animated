'use client';

import { useState } from 'react';
import { siteData } from '@/content/site-data';

// Sans serveur : le message s'ouvre prérempli dans WhatsApp ou dans l'application e-mail.
export function ContactForm() {
  const [name, setName] = useState('');
  const [subject, setSubject] = useState('');
  const [message, setMessage] = useState('');
  const [error, setError] = useState('');

  const text =
    `Bonjour Godwin, je suis ${name.trim()}.` +
    (subject.trim() ? ` Sujet : ${subject.trim()}.` : '') +
    `\n\n${message.trim()}`;
  const whatsapp = `https://wa.me/${siteData.whatsapp}?text=${encodeURIComponent(text)}`;
  const mail = `mailto:${siteData.email}?subject=${encodeURIComponent(subject.trim() || siteData.emailSubject)}&body=${encodeURIComponent(text)}`;

  const check = (e: React.MouseEvent) => {
    if (!name.trim() || !message.trim()) {
      e.preventDefault();
      setError('Indiquez votre nom et votre message.');
    } else setError('');
  };

  return (
    <div className="v2 cform">
      <form onSubmit={(e) => e.preventDefault()} noValidate>
        <label htmlFor="fn">Votre nom</label>
        <input id="fn" autoComplete="name" value={name} onChange={(e) => setName(e.target.value)} />
        <label htmlFor="fs">Sujet</label>
        <input id="fs" placeholder="Site web, application mobile…" value={subject} onChange={(e) => setSubject(e.target.value)} />
        <label htmlFor="fm">Votre message</label>
        <textarea id="fm" rows={5} value={message} onChange={(e) => setMessage(e.target.value)} />
        <p role="alert">{error}</p>
        <a className="btn" href={whatsapp} target="_blank" rel="noopener noreferrer" onClick={check}>
          Envoyer sur WhatsApp <span className="a">→</span>
        </a>
        <a className="btn o" href={mail} onClick={check}>Envoyer par e-mail</a>
        <small>Le message s’ouvre dans votre application, prêt à envoyer.</small>
      </form>
    </div>
  );
}
