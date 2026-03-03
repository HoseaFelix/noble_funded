'use client';
import { useState, useMemo } from 'react';
import Navbar from '../components/Navbar';
import Footer from '../components/Footer';

const FAQ_DATA = [
    {
        category: 'General',
        questions: [
            { q: 'What is Noble Funded?', a: 'Noble Funded is a proprietary trading firm that provides traders with access to real capital after successfully passing our evaluation program. We offer both Naira (NGN) and Dollar (USD) funded accounts.' },
            { q: 'Is Noble Funded legitimate?', a: 'Yes, Noble Funded is a fully registered and legitimate proprietary trading firm operating from Nigeria. We have paid out funds to hundreds of traders and maintain full transparency in our operations.' },
            { q: 'Do I need prior trading experience?', a: 'While prior trading experience is not mandatory, it is highly recommended. You should have a consistent trading strategy before attempting the challenge to maximise your chances of success.' },
            { q: 'What trading platforms are supported?', a: 'We support MetaTrader 4 (MT4), MetaTrader 5 (MT5), and cTrader. You can trade from desktop, web browser, or mobile app.' },
        ],
    },
    {
        category: 'Accounts',
        questions: [
            { q: 'What is the difference between Naira and Dollar accounts?', a: 'Naira accounts allow Nigerian traders to pay fees and receive payouts in NGN, avoiding foreign exchange risk. Dollar accounts follow the international standard and are settled in USD. Both follow the same trading rules and profit split structure.' },
            { q: 'Can I hold multiple funded accounts?', a: 'Yes! Once funded, you can scale up or apply for additional accounts. The maximum simultaneous capital across all accounts is $400,000 (or ₦600,000,000 for NGN accounts).' },
            { q: 'What is the minimum account size?', a: 'Our smallest account is the Nano plan — $5,000 for USD or ₦100,000 for NGN. This is perfect for traders who are new to prop firm challenges.' },
            { q: 'Can I switch from NGN to USD account?', a: 'Currently, accounts are denominated in either NGN or USD at purchase. You cannot switch currency mid-challenge, but you can purchase a different currency account separately.' },
        ],
    },
    {
        category: 'Payouts',
        questions: [
            { q: 'How long does a payout take?', a: 'Payouts are processed within 24–48 hours of submitting a withdrawal request. We support bank transfers (for NGN accounts), cryptocurrency, and PayPal for international traders.' },
            { q: 'What is the minimum payout amount?', a: 'The minimum payout amount is $100 or ₦50,000 depending on your account type. There is no limit on the maximum amount you can withdraw from your profit.' },
            { q: 'How often can I request payouts?', a: 'Funded traders can request payouts every 2 weeks (bi-weekly). After a track record of 3+ months, you become eligible for weekly payouts.' },
            { q: 'What is the profit split?', a: 'Starting profit split is 75% in your favour. This increases to 80% after 3 months, and up to 90% after 6 months of consistent profitability. There is no cap on total earnings.' },
        ],
    },
    {
        category: 'Trading Rules',
        questions: [
            { q: 'What is the daily drawdown limit?', a: 'The maximum daily loss limit is 4% of your account balance. This is measured from the highest equity point of the day to ensure consistency.' },
            { q: 'Is there a time limit on the challenge?', a: 'No! Noble Funded has NO time limits. You can take as long as you need to reach the profit target. Just ensure you maintain the trading rules throughout.' },
            { q: 'Can I trade during news events?', a: 'Yes, news trading is fully allowed on Noble Funded. You can trade before, during, and after major economic news events without any restrictions.' },
            { q: 'Are Expert Advisors (EAs) allowed?', a: 'Yes, EAs and automated trading bots are allowed. However, sharing EAs across multiple accounts or using copy trading services to bypass the evaluation is prohibited and will result in disqualification.' },
        ],
    },
];

function ChevronIcon({ open }) {
    return (
        <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"
            style={{ transform: open ? 'rotate(180deg)' : 'rotate(0)', transition: 'transform 0.3s ease', flexShrink: 0 }}>
            <path d="M19 9l-7 7-7-7" />
        </svg>
    );
}

function FAQItem({ q, a }) {
    const [open, setOpen] = useState(false);
    return (
        <div style={{ borderBottom: '1px solid rgba(255,255,255,0.06)' }}>
            <button onClick={() => setOpen(!open)} style={{
                width: '100%', display: 'flex', alignItems: 'center', justifyContent: 'space-between',
                padding: '22px 0', background: 'transparent', border: 'none',
                color: open ? '#F0A500' : '#fff', cursor: 'pointer',
                fontFamily: "'Outfit', sans-serif", fontSize: 16, fontWeight: 600,
                textAlign: 'left', gap: 16, transition: 'color 0.2s ease',
            }}>
                {q}
                <span style={{ color: open ? '#F0A500' : 'rgba(255,255,255,0.4)' }}>
                    <ChevronIcon open={open} />
                </span>
            </button>
            <div style={{
                overflow: 'hidden', maxHeight: open ? '300px' : '0',
                transition: 'max-height 0.4s ease',
            }}>
                <p style={{ color: 'rgba(255,255,255,0.6)', fontSize: 15, lineHeight: 1.75, paddingBottom: 20 }}>{a}</p>
            </div>
        </div>
    );
}

export default function FAQPage() {
    const [search, setSearch] = useState('');
    const [activeCategory, setActiveCategory] = useState('All');

    const allCategories = ['All', ...FAQ_DATA.map(d => d.category)];

    const filtered = useMemo(() => {
        return FAQ_DATA.map(section => ({
            ...section,
            questions: section.questions.filter(item =>
                (activeCategory === 'All' || section.category === activeCategory) &&
                (item.q.toLowerCase().includes(search.toLowerCase()) || item.a.toLowerCase().includes(search.toLowerCase()))
            ),
        })).filter(s => s.questions.length > 0);
    }, [search, activeCategory]);

    const totalResults = filtered.reduce((acc, s) => acc + s.questions.length, 0);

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
                    <div className="section-label" style={{ display: 'inline-flex', marginBottom: 20 }}>Help Center</div>
                    <h1 style={{ fontSize: 'clamp(2rem, 5vw, 3.8rem)', marginBottom: 16 }}>
                        Frequently Asked <span className="gradient-text">Questions</span>
                    </h1>
                    <p style={{ color: 'rgba(255,255,255,0.6)', fontSize: 16, maxWidth: 480, margin: '0 auto 40px' }}>
                        Find answers to the most common questions about Noble Funded.
                    </p>

                    {/* Search */}
                    <div style={{ maxWidth: 560, margin: '0 auto', position: 'relative' }}>
                        <div style={{ position: 'absolute', left: 18, top: '50%', transform: 'translateY(-50%)', pointerEvents: 'none' }}>
                            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="rgba(255,255,255,0.4)" strokeWidth="2">
                                <circle cx="11" cy="11" r="8" /><path d="m21 21-4.35-4.35" />
                            </svg>
                        </div>
                        <input
                            type="text"
                            placeholder="Search questions..."
                            value={search}
                            onChange={e => setSearch(e.target.value)}
                            className="form-input"
                            style={{ paddingLeft: 48, fontSize: 16 }}
                        />
                    </div>
                </div>
            </section>

            {/* Content */}
            <section className="section-py" style={{ background: '#080b14' }}>
                <div className="container-custom">
                    {/* Category tabs */}
                    <div style={{ display: 'flex', gap: 10, flexWrap: 'wrap', marginBottom: 48 }}>
                        {allCategories.map(cat => (
                            <button key={cat} onClick={() => setActiveCategory(cat)} style={{
                                padding: '10px 22px', borderRadius: 999,
                                background: activeCategory === cat ? 'linear-gradient(135deg, #F0A500, #C47F00)' : 'rgba(255,255,255,0.04)',
                                border: activeCategory === cat ? 'none' : '1px solid rgba(255,255,255,0.1)',
                                color: activeCategory === cat ? '#080b14' : 'rgba(255,255,255,0.7)',
                                fontFamily: "'Outfit', sans-serif", fontWeight: 600, fontSize: 14,
                                cursor: 'pointer', transition: 'all 0.2s ease',
                            }}>{cat}</button>
                        ))}
                        {search && (
                            <span style={{ color: 'rgba(255,255,255,0.4)', fontSize: 14, alignSelf: 'center', marginLeft: 8 }}>
                                {totalResults} result{totalResults !== 1 ? 's' : ''} found
                            </span>
                        )}
                    </div>

                    {/* Questions */}
                    {filtered.length === 0 ? (
                        <div style={{ textAlign: 'center', padding: '80px 0' }}>
                            <div style={{ fontSize: 48, marginBottom: 16 }}>🔍</div>
                            <h3 style={{ color: 'rgba(255,255,255,0.5)', fontSize: 18 }}>No questions found</h3>
                            <p style={{ color: 'rgba(255,255,255,0.3)', fontSize: 14 }}>Try a different search term or category</p>
                        </div>
                    ) : (
                        <div style={{ display: 'flex', flexDirection: 'column', gap: 56 }}>
                            {filtered.map(section => (
                                <div key={section.category}>
                                    <h2 style={{
                                        fontFamily: "'Outfit', sans-serif", fontSize: 20, fontWeight: 700,
                                        color: '#F0A500', marginBottom: 8,
                                        display: 'flex', alignItems: 'center', gap: 12,
                                    }}>
                                        <span style={{
                                            width: 32, height: 32, borderRadius: 8,
                                            background: 'rgba(240,165,0,0.1)', border: '1px solid rgba(240,165,0,0.2)',
                                            display: 'inline-flex', alignItems: 'center', justifyContent: 'center', fontSize: 14,
                                        }}>
                                            {section.category === 'General' ? '📌' : section.category === 'Accounts' ? '💼' : section.category === 'Payouts' ? '💸' : '📋'}
                                        </span>
                                        {section.category}
                                    </h2>
                                    <div style={{ display: 'flex', flexDirection: 'column', marginTop: 16 }}>
                                        {section.questions.map(item => <FAQItem key={item.q} q={item.q} a={item.a} />)}
                                    </div>
                                </div>
                            ))}
                        </div>
                    )}

                    {/* Still need help */}
                    <div className="gold-card" style={{ padding: '48px', textAlign: 'center', marginTop: 80 }}>
                        <h3 style={{ fontSize: 24, marginBottom: 12 }}>Still Have Questions?</h3>
                        <p style={{ color: 'rgba(255,255,255,0.6)', marginBottom: 28, fontSize: 15 }}>
                            Our support team is available 24/7 via WhatsApp, email, or Discord.
                        </p>
                        <div style={{ display: 'flex', gap: 16, justifyContent: 'center', flexWrap: 'wrap' }}>
                            <a href="mailto:contact@noblefunded.com" className="btn-primary">Email Us</a>
                            <a href="https://wa.me/2348000000000" target="_blank" rel="noopener noreferrer" className="btn-secondary">WhatsApp</a>
                        </div>
                    </div>
                </div>
            </section>

            <Footer />
        </>
    );
}
