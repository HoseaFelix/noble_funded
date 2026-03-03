'use client';
import { useState } from 'react';
import Navbar from '../components/Navbar';
import Footer from '../components/Footer';

const CONTACT_METHODS = [
    {
        icon: (
            <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z" />
                <polyline points="22,6 12,13 2,6" />
            </svg>
        ),
        label: 'Email',
        value: 'contact@noblefunded.com',
        desc: 'We reply within 2–4 hours',
        href: 'mailto:contact@noblefunded.com',
    },
    {
        icon: (
            <svg width="22" height="22" viewBox="0 0 24 24" fill="currentColor">
                <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 0 1-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 0 1-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 0 1 2.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0 0 12.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 0 0 5.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 0 0-3.48-8.413z" />
            </svg>
        ),
        label: 'WhatsApp',
        value: '+234 800 000 0000',
        desc: 'Available Mon–Sat, 8am–8pm',
        href: 'https://wa.me/2348000000000',
    },
    {
        icon: (
            <svg width="22" height="22" viewBox="0 0 24 24" fill="currentColor">
                <path d="M20.317 4.37a19.791 19.791 0 0 0-4.885-1.515.074.074 0 0 0-.079.037c-.21.375-.444.864-.608 1.25a18.27 18.27 0 0 0-5.487 0 12.64 12.64 0 0 0-.617-1.25.077.077 0 0 0-.079-.037A19.736 19.736 0 0 0 3.677 4.37a.07.07 0 0 0-.032.027C.533 9.046-.32 13.58.099 18.057.1 18.1.12 18.14.154 18.167a19.9 19.9 0 0 0 5.993 3.03.078.078 0 0 0 .084-.028c.462-.63.874-1.295 1.226-1.994a.076.076 0 0 0-.041-.106 13.107 13.107 0 0 1-1.872-.892.077.077 0 0 1-.008-.128 10.2 10.2 0 0 0 .372-.292.074.074 0 0 1 .077-.01c3.928 1.793 8.18 1.793 12.062 0a.074.074 0 0 1 .078.01c.12.098.246.198.373.292a.077.077 0 0 1-.006.127 12.299 12.299 0 0 1-1.873.892.077.077 0 0 0-.041.107c.36.698.772 1.362 1.225 1.993a.076.076 0 0 0 .084.028 19.839 19.839 0 0 0 6.002-3.03.077.077 0 0 0 .032-.054c.5-5.177-.838-9.674-3.549-13.66a.061.061 0 0 0-.031-.03z" />
            </svg>
        ),
        label: 'Discord',
        value: 'discord.gg/noblefunded',
        desc: 'Join our trading community',
        href: 'https://discord.gg/noblefunded',
    },
];

export default function ContactPage() {
    const [form, setForm] = useState({ name: '', email: '', subject: '', message: '' });
    const [sent, setSent] = useState(false);

    const handleSubmit = (e) => {
        e.preventDefault();
        setSent(true);
    };

    return (
        <>
            <Navbar />

            {/* Hero */}
            <section style={{
                paddingTop: 120, paddingBottom: 72,
                background: 'linear-gradient(180deg, #080b14 0%, #0d1225 100%)',
                textAlign: 'center', position: 'relative', overflow: 'hidden',
            }}>
                <div style={{
                    position: 'absolute', width: 500, height: 500,
                    background: 'radial-gradient(circle, rgba(240,165,0,0.08) 0%, transparent 70%)',
                    top: '-200px', left: '50%', transform: 'translateX(-50%)', pointerEvents: 'none',
                }} />
                <div className="container-custom" style={{ position: 'relative', zIndex: 2 }}>
                    <div className="section-label" style={{ display: 'inline-flex', marginBottom: 20 }}>Get in Touch</div>
                    <h1 style={{ fontSize: 'clamp(2rem, 5vw, 3.8rem)', marginBottom: 16 }}>
                        We're Here to <span className="gradient-text">Help</span>
                    </h1>
                    <p style={{ color: 'rgba(255,255,255,0.6)', fontSize: 16, maxWidth: 460, margin: '0 auto' }}>
                        Have a question? Our team responds within 2–4 hours. Contact us through any channel below.
                    </p>
                </div>
            </section>

            {/* Content */}
            <section className="section-py" style={{ background: '#080b14' }}>
                <div className="container-custom">
                    <div style={{ display: 'grid', gridTemplateColumns: '1fr 1.6fr', gap: 48, alignItems: 'start' }}>

                        {/* Contact info */}
                        <div>
                            <h2 style={{ fontSize: 24, marginBottom: 28 }}>Contact Options</h2>
                            <div style={{ display: 'flex', flexDirection: 'column', gap: 20, marginBottom: 48 }}>
                                {CONTACT_METHODS.map(m => (
                                    <a key={m.label} href={m.href} target="_blank" rel="noopener noreferrer" style={{ textDecoration: 'none' }}>
                                        <div className="glass-card" style={{ padding: '24px', display: 'flex', gap: 18, alignItems: 'flex-start' }}
                                            onMouseEnter={e => e.currentTarget.style.borderColor = 'rgba(240,165,0,0.3)'}
                                            onMouseLeave={e => e.currentTarget.style.borderColor = 'rgba(255,255,255,0.08)'}
                                        >
                                            <div style={{
                                                width: 48, height: 48, borderRadius: 12,
                                                background: 'rgba(240,165,0,0.1)', border: '1px solid rgba(240,165,0,0.2)',
                                                display: 'flex', alignItems: 'center', justifyContent: 'center',
                                                color: '#F0A500', flexShrink: 0,
                                            }}>{m.icon}</div>
                                            <div>
                                                <div style={{ fontFamily: "'Outfit', sans-serif", fontWeight: 700, fontSize: 16, color: '#fff', marginBottom: 2 }}>{m.label}</div>
                                                <div style={{ color: '#F0A500', fontSize: 14, marginBottom: 4 }}>{m.value}</div>
                                                <div style={{ color: 'rgba(255,255,255,0.4)', fontSize: 13 }}>{m.desc}</div>
                                            </div>
                                        </div>
                                    </a>
                                ))}
                            </div>

                            {/* Social links */}
                            <div>
                                <h3 style={{ fontSize: 16, fontWeight: 700, color: 'rgba(255,255,255,0.6)', marginBottom: 16, textTransform: 'uppercase', letterSpacing: '0.06em', fontFamily: "'Outfit', sans-serif", fontSize: 13 }}>Follow Us</h3>
                                <div style={{ display: 'flex', gap: 12 }}>
                                    {[
                                        { icon: '𝕏', href: 'https://twitter.com/noblefunded', label: 'Twitter' },
                                        { icon: '📷', href: 'https://instagram.com/noblefunded', label: 'Instagram' },
                                        { icon: '💬', href: 'https://discord.gg/noblefunded', label: 'Discord' },
                                        { icon: '📱', href: 'https://wa.me/2348000000000', label: 'WhatsApp' },
                                    ].map(s => (
                                        <a key={s.label} href={s.href} target="_blank" rel="noopener noreferrer"
                                            title={s.label}
                                            style={{
                                                width: 44, height: 44, borderRadius: 10,
                                                background: 'rgba(255,255,255,0.05)', border: '1px solid rgba(255,255,255,0.08)',
                                                display: 'flex', alignItems: 'center', justifyContent: 'center',
                                                textDecoration: 'none', fontSize: 18, transition: 'all 0.2s ease',
                                            }}
                                            onMouseEnter={e => { e.currentTarget.style.background = 'rgba(240,165,0,0.1)'; e.currentTarget.style.borderColor = 'rgba(240,165,0,0.3)'; }}
                                            onMouseLeave={e => { e.currentTarget.style.background = 'rgba(255,255,255,0.05)'; e.currentTarget.style.borderColor = 'rgba(255,255,255,0.08)'; }}
                                        >{s.icon}</a>
                                    ))}
                                </div>
                            </div>
                        </div>

                        {/* Form */}
                        <div className="glass-card" style={{ padding: '48px 40px' }}>
                            {sent ? (
                                <div style={{ textAlign: 'center', padding: '40px 0' }}>
                                    <div style={{ fontSize: 56, marginBottom: 20 }}>✅</div>
                                    <h3 style={{ fontSize: 24, marginBottom: 12 }}>Message Sent!</h3>
                                    <p style={{ color: 'rgba(255,255,255,0.6)', fontSize: 16, lineHeight: 1.7 }}>
                                        Thank you for reaching out. Our team will get back to you within 2–4 hours.
                                    </p>
                                    <button onClick={() => { setSent(false); setForm({ name: '', email: '', subject: '', message: '' }); }}
                                        className="btn-outline-gold" style={{ marginTop: 28 }}>
                                        Send Another Message
                                    </button>
                                </div>
                            ) : (
                                <>
                                    <h2 style={{ fontSize: 24, marginBottom: 8 }}>Send a Message</h2>
                                    <p style={{ color: 'rgba(255,255,255,0.5)', fontSize: 14, marginBottom: 36 }}>
                                        Fill out the form and we'll respond as quickly as possible.
                                    </p>
                                    <form onSubmit={handleSubmit} style={{ display: 'flex', flexDirection: 'column', gap: 20 }}>
                                        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 20 }}>
                                            <div>
                                                <label className="form-label">Full Name</label>
                                                <input type="text" required placeholder="Chukwuemeka Obi"
                                                    className="form-input"
                                                    value={form.name} onChange={e => setForm({ ...form, name: e.target.value })} />
                                            </div>
                                            <div>
                                                <label className="form-label">Email Address</label>
                                                <input type="email" required placeholder="trader@example.com"
                                                    className="form-input"
                                                    value={form.email} onChange={e => setForm({ ...form, email: e.target.value })} />
                                            </div>
                                        </div>
                                        <div>
                                            <label className="form-label">Subject</label>
                                            <select className="form-input" value={form.subject} onChange={e => setForm({ ...form, subject: e.target.value })}>
                                                <option value="">Select a subject</option>
                                                <option>Account Setup Help</option>
                                                <option>Payout Request</option>
                                                <option>Challenge Question</option>
                                                <option>Technical Issue</option>
                                                <option>Other</option>
                                            </select>
                                        </div>
                                        <div>
                                            <label className="form-label">Message</label>
                                            <textarea rows={5} required placeholder="Describe your question or issue in detail..."
                                                className="form-input" style={{ resize: 'vertical', minHeight: 140 }}
                                                value={form.message} onChange={e => setForm({ ...form, message: e.target.value })} />
                                        </div>
                                        <button type="submit" className="btn-primary" style={{ justifyContent: 'center', fontSize: 16 }}>
                                            Send Message →
                                        </button>
                                    </form>
                                </>
                            )}
                        </div>
                    </div>
                </div>
            </section>

            <Footer />

            <style>{`
        @media (max-width: 768px) {
          div[style*="grid-template-columns: 1fr 1.6fr"] {
            grid-template-columns: 1fr !important;
          }
          div[style*="grid-template-columns: 1fr 1fr"] {
            grid-template-columns: 1fr !important;
          }
        }
      `}</style>
        </>
    );
}
