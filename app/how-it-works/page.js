import Navbar from '../components/Navbar';
import Footer from '../components/Footer';
import Link from 'next/link';

const STEPS = [
    {
        num: '01',
        icon: '🛒',
        title: 'Choose Your Account',
        desc: 'Browse our account plans and select the size that matches your trading style. Naira or Dollar — your preference.',
        details: ['Pick from Nano to Mega tiers', 'Choose NGN or USD account', 'Review the trading rules', 'One-time registration fee'],
    },
    {
        num: '02',
        icon: '📝',
        title: 'Buy Your Challenge',
        desc: 'Pay the one-time challenge fee via bank transfer, crypto, or card. Your trading account is set up within minutes.',
        details: ['Multiple payment methods', 'Instant account setup', 'Receive MT4/MT5 credentials', 'Access to trader portal'],
    },
    {
        num: '03',
        icon: '📈',
        title: 'Trade & Hit Targets',
        desc: 'Trade any instrument following the rules. Hit the profit target without breaching the drawdown rules. No time limit!',
        details: ['No time limit on challenge', 'Trade at your own pace', 'Live performance dashboard', 'Real-time drawdown tracking'],
    },
    {
        num: '04',
        icon: '🏆',
        title: 'Get Funded & Paid',
        desc: 'Pass the evaluation and sign your contract. You\'re now trading real capital with a 75–90% profit split.',
        details: ['Receive funded account', 'Up to 90% profit split', '24–48 hr payouts', 'Scale up to $200K / ₦300M'],
    },
];

const INSTRUMENTS = [
    { icon: '💱', name: 'Forex Pairs', desc: 'Major, minor and exotic pairs — 50+ instruments' },
    { icon: '🥇', name: 'Gold & Silver', desc: 'XAU/USD, XAG/USD with high liquidity' },
    { icon: '📊', name: 'Indices', desc: 'US30, NAS100, SP500, DE40 and more' },
    { icon: '🛢️', name: 'Commodities', desc: 'Oil, Gas, and agricultural commodities' },
    { icon: '₿', name: 'Crypto', desc: 'BTC, ETH, SOL on select funded plans' },
];

export default function HowItWorksPage() {
    return (
        <>
            <Navbar />

            {/* Hero */}
            <section style={{
                paddingTop: 120, paddingBottom: 80,
                background: 'linear-gradient(180deg, #080b14 0%, #0d1225 100%)',
                textAlign: 'center', position: 'relative', overflow: 'hidden',
            }}>
                <div style={{
                    position: 'absolute', width: 600, height: 600,
                    background: 'radial-gradient(circle, rgba(240,165,0,0.08) 0%, transparent 70%)',
                    top: '-200px', left: '50%', transform: 'translateX(-50%)', pointerEvents: 'none',
                }} />
                <div className="container-custom" style={{ position: 'relative', zIndex: 2 }}>
                    <div className="section-label" style={{ display: 'inline-flex', marginBottom: 20 }}>Simple 4-Step Process</div>
                    <h1 style={{ fontSize: 'clamp(2rem, 5vw, 3.8rem)', marginBottom: 16, letterSpacing: '-0.02em' }}>
                        How Noble Funded <span className="gradient-text">Works</span>
                    </h1>
                    <p style={{ color: 'rgba(255,255,255,0.6)', fontSize: 17, maxWidth: 520, margin: '0 auto' }}>
                        From registration to receiving your first payout — here's exactly how the process works.
                    </p>
                </div>
            </section>

            {/* Steps */}
            <section className="section-py" style={{ background: '#080b14' }}>
                <div className="container-custom">
                    <div style={{ display: 'flex', flexDirection: 'column', gap: 0 }}>
                        {STEPS.map((step, i) => (
                            <div key={step.num} style={{
                                display: 'grid', gridTemplateColumns: '1fr 80px 1fr',
                                gap: 0, alignItems: 'center',
                                marginBottom: i < STEPS.length - 1 ? 0 : 0,
                            }}>
                                {/* Left content (odd steps) */}
                                {i % 2 === 0 ? (
                                    <div className="glass-card" style={{ padding: '40px 36px', margin: '16px 0' }}>
                                        <div style={{
                                            display: 'inline-flex', alignItems: 'center', gap: 12, marginBottom: 20,
                                        }}>
                                            <div style={{
                                                width: 52, height: 52, borderRadius: 14,
                                                background: 'linear-gradient(135deg, rgba(240,165,0,0.15), rgba(240,165,0,0.05))',
                                                border: '1px solid rgba(240,165,0,0.3)',
                                                display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 24,
                                            }}>{step.icon}</div>
                                            <div className="badge badge-gold">{step.num}</div>
                                        </div>
                                        <h3 style={{ fontSize: 24, marginBottom: 12 }}>{step.title}</h3>
                                        <p style={{ color: 'rgba(255,255,255,0.6)', fontSize: 15, lineHeight: 1.75, marginBottom: 24 }}>{step.desc}</p>
                                        <ul style={{ display: 'flex', flexDirection: 'column', gap: 10, listStyle: 'none' }}>
                                            {step.details.map(d => (
                                                <li key={d} style={{ display: 'flex', gap: 10, color: 'rgba(255,255,255,0.7)', fontSize: 14 }}>
                                                    <span style={{ color: '#22c55e', flexShrink: 0, marginTop: 2 }}>✓</span> {d}
                                                </li>
                                            ))}
                                        </ul>
                                    </div>
                                ) : <div />}

                                {/* Center connector */}
                                <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 0, position: 'relative' }}>
                                    <div style={{
                                        width: 60, height: 60, borderRadius: '50%',
                                        background: 'linear-gradient(135deg, #F0A500, #C47F00)',
                                        display: 'flex', alignItems: 'center', justifyContent: 'center',
                                        fontFamily: "'Outfit', sans-serif", fontWeight: 900, fontSize: 20, color: '#080b14',
                                        boxShadow: '0 0 30px rgba(240,165,0,0.3)', zIndex: 2, flexShrink: 0,
                                    }}>{step.num.replace('0', '')}</div>
                                    {i < STEPS.length - 1 && (
                                        <div style={{
                                            width: 2, height: 80, flexShrink: 0,
                                            background: 'linear-gradient(180deg, rgba(240,165,0,0.4), rgba(240,165,0,0.05))',
                                        }} />
                                    )}
                                </div>

                                {/* Right content (even steps) */}
                                {i % 2 === 1 ? (
                                    <div className="glass-card" style={{ padding: '40px 36px', margin: '16px 0' }}>
                                        <div style={{
                                            display: 'inline-flex', alignItems: 'center', gap: 12, marginBottom: 20,
                                        }}>
                                            <div style={{
                                                width: 52, height: 52, borderRadius: 14,
                                                background: 'linear-gradient(135deg, rgba(240,165,0,0.15), rgba(240,165,0,0.05))',
                                                border: '1px solid rgba(240,165,0,0.3)',
                                                display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 24,
                                            }}>{step.icon}</div>
                                            <div className="badge badge-gold">{step.num}</div>
                                        </div>
                                        <h3 style={{ fontSize: 24, marginBottom: 12 }}>{step.title}</h3>
                                        <p style={{ color: 'rgba(255,255,255,0.6)', fontSize: 15, lineHeight: 1.75, marginBottom: 24 }}>{step.desc}</p>
                                        <ul style={{ display: 'flex', flexDirection: 'column', gap: 10, listStyle: 'none' }}>
                                            {step.details.map(d => (
                                                <li key={d} style={{ display: 'flex', gap: 10, color: 'rgba(255,255,255,0.7)', fontSize: 14 }}>
                                                    <span style={{ color: '#22c55e', flexShrink: 0, marginTop: 2 }}>✓</span> {d}
                                                </li>
                                            ))}
                                        </ul>
                                    </div>
                                ) : <div />}
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            {/* Video embed placeholder */}
            <section className="section-py" style={{ background: '#060810' }}>
                <div className="container-custom">
                    <div style={{ textAlign: 'center', marginBottom: 48 }}>
                        <div className="section-label" style={{ display: 'inline-flex' }}>Watch & Learn</div>
                        <h2 style={{ fontSize: 'clamp(1.8rem, 4vw, 3rem)' }}>See How It Works in 3 Minutes</h2>
                    </div>
                    <div style={{
                        maxWidth: 800, margin: '0 auto',
                        aspectRatio: '16/9',
                        background: 'rgba(255,255,255,0.03)',
                        border: '1px solid rgba(255,255,255,0.08)',
                        borderRadius: 20,
                        display: 'flex', alignItems: 'center', justifyContent: 'center',
                        flexDirection: 'column', gap: 16, cursor: 'pointer',
                        position: 'relative', overflow: 'hidden',
                    }}>
                        <div style={{
                            position: 'absolute', inset: 0,
                            background: 'linear-gradient(135deg, rgba(240,165,0,0.05), rgba(99,102,241,0.05))',
                        }} />
                        <div style={{
                            width: 80, height: 80, borderRadius: '50%',
                            background: 'linear-gradient(135deg, #F0A500, #C47F00)',
                            display: 'flex', alignItems: 'center', justifyContent: 'center',
                            boxShadow: '0 0 40px rgba(240,165,0,0.4)', zIndex: 2,
                        }}>
                            <svg width="28" height="28" viewBox="0 0 24 24" fill="#080b14">
                                <path d="M8 5v14l11-7z" />
                            </svg>
                        </div>
                        <p style={{ color: 'rgba(255,255,255,0.5)', fontSize: 16, zIndex: 2 }}>Watch Introduction Video</p>
                    </div>
                </div>
            </section>

            {/* Instruments */}
            <section className="section-py" style={{ background: '#080b14' }}>
                <div className="container-custom">
                    <div style={{ textAlign: 'center', marginBottom: 48 }}>
                        <div className="section-label" style={{ display: 'inline-flex' }}>What You Can Trade</div>
                        <h2 style={{ fontSize: 'clamp(1.8rem, 4vw, 3rem)' }}>Tradable Instruments</h2>
                    </div>
                    <div style={{ display: 'grid', gridTemplateColumns: 'repeat(5, 1fr)', gap: 20 }}>
                        {INSTRUMENTS.map(ins => (
                            <div key={ins.name} className="glass-card" style={{ padding: '28px 20px', textAlign: 'center' }}>
                                <div style={{ fontSize: 36, marginBottom: 12 }}>{ins.icon}</div>
                                <h4 style={{ fontSize: 15, fontWeight: 700, marginBottom: 8, color: '#fff' }}>{ins.name}</h4>
                                <p style={{ fontSize: 13, color: 'rgba(255,255,255,0.5)', lineHeight: 1.5 }}>{ins.desc}</p>
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            {/* CTA */}
            <section style={{
                background: 'linear-gradient(135deg, rgba(240,165,0,0.15), rgba(240,165,0,0.04))',
                borderTop: '1px solid rgba(240,165,0,0.2)',
                padding: '80px 0', textAlign: 'center',
            }}>
                <div className="container-custom">
                    <h2 style={{ fontSize: 'clamp(1.8rem, 4vw, 3rem)', marginBottom: 16 }}>
                        Ready to Start Your <span className="gradient-text">Journey?</span>
                    </h2>
                    <p style={{ color: 'rgba(255,255,255,0.6)', fontSize: 16, marginBottom: 36 }}>
                        Choose your account size and begin your evaluation today.
                    </p>
                    <Link href="/pricing" className="btn-primary" style={{ fontSize: 16, padding: '16px 40px' }}>
                        View Account Plans →
                    </Link>
                </div>
            </section>

            <Footer />

            <style>{`
        @media (max-width: 768px) {
          div[style*="grid-template-columns: 1fr 80px 1fr"] {
            grid-template-columns: 1fr !important;
          }
          div[style*="grid-template-columns: repeat(5, 1fr)"] {
            grid-template-columns: repeat(2, 1fr) !important;
          }
        }
      `}</style>
        </>
    );
}
