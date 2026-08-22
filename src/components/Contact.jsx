import React, { useState } from 'react';
import emailjs from '@emailjs/browser';
import { db } from '../firebase';
import { collection, addDoc, serverTimestamp } from 'firebase/firestore';
import { usePortfolioData } from '../hooks/usePortfolioData';

// EmailJS config from env
const EJ_SERVICE = import.meta.env.VITE_EMAILJS_SERVICE_ID;
const EJ_TEMPLATE = import.meta.env.VITE_EMAILJS_TEMPLATE_ID;
const EJ_KEY = import.meta.env.VITE_EMAILJS_PUBLIC_KEY;

// Toast notification component
const Toast = ({ message, type, onClose }) => (
  <div style={{
    position: 'fixed', bottom: '2rem', right: '2rem', zIndex: 99999,
    padding: '1rem 1.5rem', borderRadius: '12px',
    background: type === 'success' ? 'rgba(0, 200, 100, 0.15)' : 'rgba(255, 60, 60, 0.15)',
    border: `1px solid ${type === 'success' ? '#00c864' : '#ff3c3c'}`,
    backdropFilter: 'blur(10px)',
    color: type === 'success' ? '#00ff80' : '#ff7070',
    display: 'flex', alignItems: 'center', gap: '0.8rem',
    boxShadow: '0 8px 32px rgba(0,0,0,0.3)',
    animation: 'fade-in 0.3s ease',
    maxWidth: '350px'
  }}>
    <span style={{ fontSize: '1.4rem' }}>{type === 'success' ? '✅' : '❌'}</span>
    <span>{message}</span>
    <button
      onClick={onClose}
      style={{ background: 'transparent', border: 'none', color: 'inherit', cursor: 'pointer', marginLeft: 'auto', opacity: 0.7, fontSize: '1.1rem' }}
    >✕</button>
  </div>
);

const Contact = () => {
  const { settings } = usePortfolioData();
  const contact = settings.contact;
  const [form, setForm] = useState({ name: '', email: '', message: '' });
  const [sending, setSending] = useState(false);
  const [toast, setToast] = useState(null);

  const handleChange = (e) => {
    setForm(prev => ({ ...prev, [e.target.name]: e.target.value }));
  };

  const showToast = (message, type) => {
    setToast({ message, type });
    setTimeout(() => setToast(null), 5000);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!form.name.trim() || !form.email.trim() || !form.message.trim()) {
      showToast('Please fill in all fields.', 'error');
      return;
    }

    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(form.email)) {
      showToast('Please enter a valid email address.', 'error');
      return;
    }

    try {
      setSending(true);

      // 1️⃣ Save to Firestore (permanent record) — always attempt this first
      let firestoreOk = false;
      try {
        await addDoc(collection(db, 'messages'), {
          name: form.name.trim(),
          email: form.email.trim(),
          message: form.message.trim(),
          timestamp: serverTimestamp(),
        });
        firestoreOk = true;
      } catch (fsErr) {
        console.error('Firestore save failed:', fsErr);
      }

      // 2️⃣ Send email notification via EmailJS
      let emailOk = false;
      try {
        await emailjs.send(
          EJ_SERVICE,
          EJ_TEMPLATE,
          {
            from_name: form.name.trim(),
            name: form.name.trim(),
            message: form.message.trim(),
            time: new Date().toLocaleString('en-IN', { timeZone: 'Asia/Kolkata' }),
            reply_to: form.email.trim(),
          },
          EJ_KEY
        );
        emailOk = true;
      } catch (ejErr) {
        console.error('EmailJS failed:', ejErr?.text || ejErr);
      }

      if (firestoreOk || emailOk) {
        showToast('Message sent! I\'ll get back to you soon 🚀', 'success');
        setForm({ name: '', email: '', message: '' });
      } else {
        showToast('Failed to send. Please email directly at ymcb4416@gmail.com', 'error');
      }
    } finally {
      setSending(false);
    }
  };

  const inputStyle = {
    background: 'rgba(0,0,0,0.2)',
    border: '1px solid var(--surface-border)',
    padding: '1rem',
    borderRadius: '8px',
    color: '#fff',
    fontSize: '1rem',
    outline: 'none',
    transition: 'border-color 0.3s',
    width: '100%',
    boxSizing: 'border-box',
  };

  return (
    <section id="contact" className="contact-section" style={{ paddingBottom: '2rem' }}>
      <div className="container">
        <h2 className="section-title">{contact.title}</h2>

        <div style={{ display: 'grid', gridTemplateColumns: 'minmax(300px, 1fr) minmax(300px, 1fr)', gap: '4rem', alignItems: 'stretch' }}>

          {/* Contact Info */}
          <div style={{ display: 'flex', flexDirection: 'column', gap: '2rem' }}>
            <h3 style={{ fontSize: '2rem', marginBottom: '1rem' }}>{contact.heading}</h3>

            {contact.photo && <img src={contact.photo} alt="Contact section" style={{ width: '100%', maxWidth: '420px', maxHeight: '220px', objectFit: 'cover', borderRadius: '16px', border: '1px solid var(--surface-border)' }} />}

            <div style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem' }}>
              <a href={`mailto:${contact.email}`} className="glass-panel" style={{ display: 'flex', alignItems: 'center', gap: '1.5rem', padding: '1.5rem', transition: 'transform 0.3s', cursor: 'pointer' }} onMouseOver={(e) => e.currentTarget.style.transform = 'translateX(10px)'} onMouseOut={(e) => e.currentTarget.style.transform = 'translateX(0)'}>
                <div style={{ padding: '0.8rem', background: 'rgba(138, 43, 226, 0.1)', borderRadius: '50%', color: 'var(--primary)', fontSize: '24px' }}>✉️</div>
                <div>
                  <h4 style={{ color: 'var(--text-muted)', fontSize: '0.9rem', marginBottom: '0.2rem' }}>Email</h4>
                  <p style={{ color: 'var(--text-main)', fontWeight: '500' }}>{contact.email}</p>
                </div>
              </a>

              <div className="glass-panel" style={{ display: 'flex', alignItems: 'center', gap: '1.5rem', padding: '1.5rem', transition: 'transform 0.3s' }} onMouseOver={(e) => e.currentTarget.style.transform = 'translateX(10px)'} onMouseOut={(e) => e.currentTarget.style.transform = 'translateX(0)'}>
                <div style={{ padding: '0.8rem', background: 'rgba(0, 229, 255, 0.1)', borderRadius: '50%', color: 'var(--secondary)', fontSize: '24px' }}>📞</div>
                <div>
                  <h4 style={{ color: 'var(--text-muted)', fontSize: '0.9rem', marginBottom: '0.2rem' }}>Phone</h4>
                  <p style={{ color: 'var(--text-main)', fontWeight: '500' }}>{contact.phone}</p>
                </div>
              </div>

              <div className="glass-panel" style={{ display: 'flex', alignItems: 'center', gap: '1.5rem', padding: '1.5rem', transition: 'transform 0.3s' }} onMouseOver={(e) => e.currentTarget.style.transform = 'translateX(10px)'} onMouseOut={(e) => e.currentTarget.style.transform = 'translateX(0)'}>
                <div style={{ padding: '0.8rem', background: 'rgba(224, 32, 255, 0.1)', borderRadius: '50%', color: 'var(--primary-glow)', fontSize: '24px' }}>📍</div>
                <div>
                  <h4 style={{ color: 'var(--text-muted)', fontSize: '0.9rem', marginBottom: '0.2rem' }}>Location</h4>
                  <p style={{ color: 'var(--text-main)', fontWeight: '500' }}>{contact.location}</p>
                </div>
              </div>
            </div>

            {/* Social Links */}
            <div style={{ display: 'flex', gap: '1rem', marginTop: '1rem' }}>
              <a href={contact.github} target="_blank" rel="noreferrer" style={{ padding: '0.8rem 1rem', background: 'var(--surface-color)', border: '1px solid var(--surface-border)', borderRadius: '50%', color: 'var(--text-main)', transition: 'all 0.3s', textDecoration: 'none' }} className="glow-social">GH</a>
              <a href={contact.linkedin} target="_blank" rel="noreferrer" style={{ padding: '0.8rem 1rem', background: 'var(--surface-color)', border: '1px solid var(--surface-border)', borderRadius: '50%', color: 'var(--text-main)', transition: 'all 0.3s', textDecoration: 'none' }} className="glow-social">IN</a>
            </div>
          </div>

          {/* Contact Form */}
          <form className="glass-panel" onSubmit={handleSubmit} style={{ padding: '2.5rem', display: 'flex', flexDirection: 'column', gap: '1.5rem' }}>
            <h3 style={{ fontSize: '1.5rem', marginBottom: '1rem' }}>Send me a message</h3>

            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.5rem' }}>
              <label htmlFor="contact-name" style={{ fontSize: '0.9rem', color: 'var(--text-muted)', fontWeight: '500' }}>Your Name</label>
              <input
                id="contact-name" type="text" name="name" value={form.name} onChange={handleChange}
                placeholder="John Doe" style={inputStyle} disabled={sending}
                onFocus={(e) => e.target.style.borderColor = 'var(--primary)'}
                onBlur={(e) => e.target.style.borderColor = 'var(--surface-border)'}
              />
            </div>

            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.5rem' }}>
              <label htmlFor="contact-email" style={{ fontSize: '0.9rem', color: 'var(--text-muted)', fontWeight: '500' }}>Your Email</label>
              <input
                id="contact-email" type="email" name="email" value={form.email} onChange={handleChange}
                placeholder="john@example.com" style={inputStyle} disabled={sending}
                onFocus={(e) => e.target.style.borderColor = 'var(--primary)'}
                onBlur={(e) => e.target.style.borderColor = 'var(--surface-border)'}
              />
            </div>

            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.5rem' }}>
              <label htmlFor="contact-message" style={{ fontSize: '0.9rem', color: 'var(--text-muted)', fontWeight: '500' }}>Message</label>
              <textarea
                id="contact-message" name="message" value={form.message} onChange={handleChange}
                placeholder="How can I help you?" rows={4}
                style={{ ...inputStyle, resize: 'none' }} disabled={sending}
                onFocus={(e) => e.target.style.borderColor = 'var(--primary)'}
                onBlur={(e) => e.target.style.borderColor = 'var(--surface-border)'}
              />
            </div>

            <button
              type="submit" className="btn-primary"
              style={{ width: '100%', justifyContent: 'center', marginTop: '1rem', padding: '1rem', opacity: sending ? 0.7 : 1, cursor: sending ? 'not-allowed' : 'pointer' }}
              disabled={sending}
            >
              {sending ? '⏳ Sending...' : '🚀 Send Message'}
            </button>
          </form>
        </div>
      </div>

      {/* Toast notification */}
      {toast && <Toast message={toast.message} type={toast.type} onClose={() => setToast(null)} />}
    </section>
  );
};

export default Contact;
