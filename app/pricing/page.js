'use client';
import { useState } from 'react';
import Navbar from '../components/Navbar';
import Footer from '../components/Footer';
import Link from 'next/link';

const NGN_PLANS = [
    { name: 'Nano', capital: '₦100,000', fee: '₦5,000', profit: '8%', daily: '4%', total: '8%', leverage: '1:30', phase: 1 },
    { name: 'Starter', capital: '₦500,000', fee: '₦18,000', profit: '8%', daily: '4%', total: '8%', leverage: '1:50', phase: 1 },
    { name: 'Pro', capital: '₦2,000,000', fee: '₦60,000', profit: '8%', daily: '4%', total: '8%', leverage: '1:100', phase: 2, popular: true },
    { name: 'Elite', capital: '₦10,000,000', fee: '₦250,000', profit: '8%', daily: '4%', total: '8%', leverage: '1:100', phase: 2 },
    { name: 'Mega', capital: '₦50,000,000', fee: '₦900,000', profit: '8%', daily: '4%', total: '8%', leverage: '1:100', phase: 2 },
];

const USD_PLANS = [
    { name: 'Nano', capital: '$5,000', fee: '$49', profit: '8%', daily: '4%', total: '8%', leverage: '1:30', phase: 1 },
    { name: 'Starter', capital: '$10,000', fee: '$89', profit: '8%', daily: '4%', total: '8%', leverage: '1:50', phase: 1 },
    { name: 'Pro', capital: '$25,000', fee: '$199', profit: '8%', daily: '4%', total: '8%', leverage: '1:100', phase: 2, popular: true },
    { name: 'Elite', capital: '$50,000', fee: '$349', profit: '8%', daily: '4%', total: '8%', leverage: '1:100', phase: 2 },
    { name: 'Mega', capital: '$100,000', fee: '$549', profit: '8%', daily: '4%', total: '8%', leverage: '1:100', phase: 2 },
];

const RULES = [
    { rule: 'Profit Target (Phase 1)', value: '8%' },
    { rule: 'Profit Target (Phase 2)', value: '5%' },
    { rule: 'Max Daily Drawdown', value: '4%' },
    { rule: 'Max Overall Drawdown', value: '8%' },
    { rule: 'Minimum Trading Days', value: '5 days' },
    { rule: 'Time Limit', value: 'Unlimited ∞' },
    { rule: 'Weekend Holding', value: 'Allowed ✓' },
    { rule: 'News Trading', value: 'Allowed ✓' },
    { rule: 'Expert Advisors (EAs)', value: 'Allowed ✓' },
    { rule: 'Profit Split', value: 'Up to 90%' },
    { rule: 'Supported Instruments', value: 'Forex, Gold, Indices, Crypto' },
    { rule: 'Platforms', value: 'MT4, MT5, cTrader' },
];

export default function PricingPage() {
    const [tab, setTab] = useState('usd');
    const plans = tab === 'usd' ? USD_PLANS : NGN_PLANS;
    const curr = tab === 'usd' ? '$' : '₦';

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
                    background: 'radial-gradient(circle, rgba(240,165,0,0.1) 0%, transparent 70%)',
                    top: '-200px', left: '50%', transform: 'translateX(-50%)', pointerEvents: 'none',
                }} />
                <div className="container-custom" style={{ position: 'relative', zIndex: 2 }}>
                    <div className="section-label" style={{ display: 'inline-flex', marginBottom: 20 }}>
                        Transparent Pricing
                    </div>
                    <h1 style={{ fontSize: 'clamp(2rem, 5vw, 3.8rem)', marginBottom: 16, letterSpacing: '-0.02em' }}>
                        Choose Your <span className="gradient-text">Account Size</span>
                    </h1>
                    <p style={{ color: 'rgba(255,255,255,0.6)', fontSize: 17, maxWidth: 540, margin: '0 auto' }}>
                        One-time challenge fee. No monthly subscriptions. Pass the evaluation and get funded.
                    </p>
                </div>
            </section>

            {/* Tab Toggle */}
            <section style={{ background: '#080b14', paddingBottom: 0 }}>
                <div className="container-custom">
                    <div style={{
                        display: 'inline-flex', background: 'rgba(255,255,255,0.04)',
                        border: '1px solid rgba(255,255,255,0.08)', borderRadius: 12, padding: 6,
                        margin: '0 auto', display: 'flex', justifyContent: 'center', maxWidth: 320,
                    }}>
                        {[{ id: 'usd', label: '💵 Dollar (USD)' }, { id: 'ngn', label: '🇳🇬 Naira (NGN)' }].map(t => (
                            <button key={t.id} onClick={() => setTab(t.id)} style={{
                                flex: 1, padding: '12px 20px',
                                background: tab === t.id ? 'linear-gradient(135deg, #F0A500, #C47F00)' : 'transparent',
                                color: tab === t.id ? '#080b14' : 'rgba(255,255,255,0.6)',
                                border: 'none', borderRadius: 8, cursor: 'pointer',
                                fontFamily: "'Outfit', sans-serif", fontWeight: 700, fontSize: 14,
                                transition: 'all 0.3s ease',
                            }}>{t.label}</button>
                        ))}
                    </div>
                </div>
            </section>

            {/* Plans Grid */}
            <section style={{ background: '#080b14', padding: '48px 0 96px' }}>
                <div className="container-custom">
                    <div style={{ display: 'grid', gridTemplateColumns: 'repeat(5, 1fr)', gap: 20 }}>
                        {plans.map(p => (
                            <div key={p.name} style={{
                                position: 'relative',
                                background: p.popular
                                    ? 'linear-gradient(135deg, rgba(240,165,0,0.12), rgba(240,165,0,0.04))'
                                    : 'rgba(255,255,255,0.03)',
                                border: p.popular ? '1px solid rgba(240,165,0,0.4)' : '1px solid rgba(255,255,255,0.07)',
                                borderRadius: 20, padding: '32px 24px',
                                display: 'flex', flexDirection: 'column',
                                boxShadow: p.popular ? '0 0 40px rgba(240,165,0,0.1)' : 'none',
                                transition: 'transform 0.2s ease',
                            }}>
                                {p.popular && (
                                    <div className="badge badge-popular" style={{
                                        position: 'absolute', top: -14, left: '50%', transform: 'translateX(-50%)',
                                    }}>Most Popular</div>
                                )}
                                <div style={{ marginBottom: 8 }}>
                                    <div className="badge" style={{
                                        background: 'rgba(240,165,0,0.1)', color: '#F0A500',
                                        border: '1px solid rgba(240,165,0,0.2)', marginBottom: 16,
                                    }}>{p.phase === 1 ? '1-Phase' : '2-Phase'}</div>
                                </div>
                                <h3 style={{ fontFamily: "'Outfit', sans-serif", fontSize: 22, fontWeight: 800, marginBottom: 4 }}>{p.name}</h3>
                                <div style={{ fontSize: 26, fontWeight: 900, color: '#F0A500', fontFamily: "'Outfit', sans-serif", marginBottom: 4 }}>
                                    {p.capital}
                                </div>
                                <p style={{ color: 'rgba(255,255,255,0.4)', fontSize: 13, marginBottom: 28 }}>Funded Capital</p>

                                <div style={{ display: 'flex', flexDirection: 'column', gap: 10, marginBottom: 32, flex: 1 }}>
                                    {[
                                        { label: 'Challenge Fee', val: p.fee },
                                        { label: 'Profit Target', val: p.profit },
                                        { label: 'Daily Loss Limit', val: p.daily },
                                        { label: 'Max Drawdown', val: p.total },
                                        { label: 'Leverage', val: p.leverage },
                                        { label: 'Time Limit', val: '∞ Unlimited' },
                                    ].map(row => (
                                        <div key={row.label} style={{
                                            display: 'flex', justifyContent: 'space-between', alignItems: 'center',
                                            fontSize: 13, paddingBottom: 10,
                                            borderBottom: '1px solid rgba(255,255,255,0.05)',
                                        }}>
                                            <span style={{ color: 'rgba(255,255,255,0.5)' }}>{row.label}</span>
                                            <span style={{ fontWeight: 700, color: '#fff' }}>{row.val}</span>
                                        </div>
                                    ))}
                                </div>

                                <Link href="/register" style={{
                                    display: 'block', textAlign: 'center',
                                    padding: '13px 20px', borderRadius: 10,
                                    background: p.popular ? 'linear-gradient(135deg, #F0A500, #C47F00)' : 'rgba(255,255,255,0.05)',
                                    border: p.popular ? 'none' : '1px solid rgba(255,255,255,0.1)',
                                    color: p.popular ? '#080b14' : '#fff',
                                    fontFamily: "'Outfit', sans-serif", fontWeight: 700, fontSize: 15,
                                    textDecoration: 'none', transition: 'all 0.2s ease',
                                }}>
                                    Buy Challenge
                                </Link>
                            </div>
                        ))}
                    </div>

                    {/* Rules Table */}
                    <div style={{ marginTop: 80 }}>
                        <h2 style={{ textAlign: 'center', fontSize: 28, marginBottom: 8 }}>Trading Rules</h2>
                        <p style={{ textAlign: 'center', color: 'rgba(255,255,255,0.5)', marginBottom: 40, fontSize: 15 }}>
                            All accounts follow the same set of rules regardless of size.
                        </p>
                        <div style={{
                            background: 'rgba(255,255,255,0.03)',
                            border: '1px solid rgba(255,255,255,0.07)',
                            borderRadius: 20, overflow: 'hidden',
                            maxWidth: 720, margin: '0 auto',
                        }}>
                            <table style={{ width: '100%', borderCollapse: 'collapse' }} className="compare-table">
                                <tbody>
                                    {RULES.map((r, i) => (
                                        <tr key={r.rule}>
                                            <td style={{
                                                padding: '16px 28px', borderBottom: i === RULES.length - 1 ? 'none' : '1px solid rgba(255,255,255,0.05)',
                                                color: 'rgba(255,255,255,0.55)', fontSize: 14,
                                            }}>{r.rule}</td>
                                            <td style={{
                                                padding: '16px 28px', borderBottom: i === RULES.length - 1 ? 'none' : '1px solid rgba(255,255,255,0.05)',
                                                fontWeight: 700, color: '#fff', fontSize: 14, textAlign: 'right',
                                            }}>{r.value}</td>
                                        </tr>
                                    ))}
                                </tbody>
                            </table>
                        </div>
                    </div>
                </div>
            </section>

            <Footer />

            <style>{`
        @media (max-width: 1100px) {
          div[style*="grid-template-columns: repeat(5, 1fr)"] {
            grid-template-columns: repeat(3, 1fr) !important;
          }
        }
        @media (max-width: 700px) {
          div[style*="grid-template-columns: repeat(5, 1fr)"],
          div[style*="grid-template-columns: repeat(3, 1fr)"] {
            grid-template-columns: 1fr !important;
          }
        }
      `}</style>
        </>
    );
}
