'use client';
import Navbar from './components/Navbar';
import Footer from './components/Footer';
import Link from 'next/link';

const STATS = [
  { value: '2,400+', label: 'Traders Funded' },
  { value: '₦45B+', label: 'Capital Allocated' },
  { value: '95%', label: 'Payout Success Rate' },
  { value: '48hr', label: 'Average Payout Time' },
];

const FEATURES = [
  {
    icon: '⚡',
    title: 'Lightning Fast Payouts',
    desc: 'Receive your profits within 24–48 hours of requesting a withdrawal. No delays, no excuses.',
  },
  {
    icon: '🌍',
    title: 'Naira & Dollar Accounts',
    desc: 'Unique dual-currency model — trade with NGN accounts or USD accounts based on your preference.',
  },
  {
    icon: '📊',
    title: 'Real-Time Dashboard',
    desc: 'Track your trades, drawdown, and profit targets live from a sleek, intuitive trader portal.',
  },
  {
    icon: '🛡️',
    title: 'No Time Limits',
    desc: 'Take as long as you need to pass the evaluation. There are no expiry dates on your challenge.',
  },
  {
    icon: '💰',
    title: 'Up to 90% Profit Split',
    desc: 'Keep up to 90% of all profits generated on your funded account. Scale your earnings over time.',
  },
  {
    icon: '🤝',
    title: '24/7 Support',
    desc: 'Dedicated support team via WhatsApp, email, and Discord — always available to help you succeed.',
  },
];

const TESTIMONIALS = [
  {
    name: 'Chukwuemeka O.',
    role: 'Funded Trader – $50K Account',
    avatar: 'CO',
    text: 'Noble Funded changed my trading career. I passed the challenge in 3 weeks and received my first payout within 2 days. Absolutely legit.',
    rating: 5,
  },
  {
    name: 'Fatima A.',
    role: 'Funded Trader – ₦5M Account',
    avatar: 'FA',
    text: 'As a Nigerian trader, having the option to get a Naira account was a game-changer. No more forex conversion issues!',
    rating: 5,
  },
  {
    name: 'David M.',
    role: 'Funded Trader – $100K Account',
    avatar: 'DM',
    text: 'The rules are straightforward and the dashboard is incredible. I scaled from $25K to $100K in under 6 months.',
    rating: 5,
  },
];

const FAQS = [
  {
    q: 'What is a prop firm challenge?',
    a: 'A prop firm challenge is an evaluation where you trade with simulated capital following specific rules. If you pass, you receive a funded account with real capital to trade.',
  },
  {
    q: 'How long do I have to pass the challenge?',
    a: 'Noble Funded has no time limits! You can take as long as you need to meet the profit targets without breaking trading rules.',
  },
  {
    q: 'What instruments can I trade?',
    a: 'You can trade Forex pairs, Gold (XAU/USD), Indices (US30, NAS100, SP500), and select Commodities. Crypto trading is also supported on select plans.',
  },
  {
    q: 'How quickly do I receive payouts?',
    a: 'Payouts are processed within 24–48 hours after a request is submitted. We support bank transfers, crypto, and Paystack for Nigerian traders.',
  },
];

function FAQItem({ q, a }) {
  return (
    <div style={{ borderBottom: '1px solid rgba(255,255,255,0.06)', paddingBottom: 0 }}>
      <details style={{ cursor: 'pointer' }}>
        <summary style={{
          padding: '22px 0', listStyle: 'none',
          fontFamily: "'Outfit', sans-serif",
          fontSize: 16, fontWeight: 600, color: '#fff',
          display: 'flex', alignItems: 'center', justifyContent: 'space-between',
        }}>
          {q}
          <span style={{ color: '#F0A500', fontSize: 20, flexShrink: 0 }}>+</span>
        </summary>
        <p style={{ color: 'rgba(255,255,255,0.6)', fontSize: 15, lineHeight: 1.7, paddingBottom: 20 }}>{a}</p>
      </details>
    </div>
  );
}

export default function HomePage() {
  return (
    <>
      <Navbar />

      {/* ─── HERO ─── */}
      <section style={{
        minHeight: '100vh',
        position: 'relative',
        display: 'flex', alignItems: 'center',
        overflow: 'hidden',
        background: 'linear-gradient(180deg, #080b14 0%, #0d1225 100%)',
      }}>
        {/* Glow orbs */}
        <div style={{
          position: 'absolute', width: 700, height: 700,
          background: 'radial-gradient(circle, rgba(240,165,0,0.12) 0%, transparent 70%)',
          top: '-200px', right: '-200px', pointerEvents: 'none',
        }} />
        <div style={{
          position: 'absolute', width: 500, height: 500,
          background: 'radial-gradient(circle, rgba(99,102,241,0.08) 0%, transparent 70%)',
          bottom: '-100px', left: '-100px', pointerEvents: 'none',
        }} />

        {/* Grid mesh */}
        <div style={{
          position: 'absolute', inset: 0,
          backgroundImage: 'linear-gradient(rgba(240,165,0,0.03) 1px, transparent 1px), linear-gradient(90deg, rgba(240,165,0,0.03) 1px, transparent 1px)',
          backgroundSize: '60px 60px',
          pointerEvents: 'none',
        }} />

        <div className="container-custom" style={{ position: 'relative', zIndex: 2, paddingTop: 100, paddingBottom: 80 }}>
          <div style={{ maxWidth: 760 }}>
            {/* Badge */}
            <div className="section-label" style={{ marginBottom: 28 }}>
              <span style={{ width: 6, height: 6, borderRadius: '50%', background: '#22c55e', display: 'inline-block' }} />
              Live Funded Accounts Available
            </div>

            {/* Headline */}
            <h1 style={{
              fontSize: 'clamp(2.4rem, 6vw, 5rem)',
              fontWeight: 900, lineHeight: 1.08,
              marginBottom: 28, color: '#fff',
              letterSpacing: '-0.02em',
            }}>
              Trade With Our{' '}
              <span className="gradient-text">Capital.</span>
              <br />Keep Most of the{' '}
              <span className="gradient-text">Profits.</span>
            </h1>

            <p style={{
              fontSize: 'clamp(1rem, 2vw, 1.2rem)',
              color: 'rgba(255,255,255,0.65)',
              maxWidth: 560, marginBottom: 44, lineHeight: 1.75,
            }}>
              Africa's premier proprietary trading firm. Get funded up to <strong style={{ color: '#F0A500' }}>$200,000</strong> or <strong style={{ color: '#F0A500' }}>₦300,000,000</strong> and earn up to 90% profit split — with Naira and Dollar accounts.
            </p>

            <div style={{ display: 'flex', gap: 16, flexWrap: 'wrap', marginBottom: 64 }}>
              <Link href="/pricing" className="btn-primary" style={{ fontSize: 16, padding: '16px 36px' }}>
                Start Your Challenge →
              </Link>
              <Link href="/how-it-works" className="btn-secondary" style={{ fontSize: 16, padding: '16px 36px' }}>
                How It Works
              </Link>
            </div>

            {/* Trust badges */}
            <div style={{ display: 'flex', gap: 24, flexWrap: 'wrap', alignItems: 'center' }}>
              {[
                { icon: '✓', text: 'No Time Limit' },
                { icon: '✓', text: 'Instant Payouts' },
                { icon: '✓', text: 'Naira Accounts' },
                { icon: '✓', text: 'Up to 90% Split' },
              ].map(b => (
                <div key={b.text} style={{
                  display: 'flex', alignItems: 'center', gap: 8,
                  color: 'rgba(255,255,255,0.7)', fontSize: 14, fontWeight: 500,
                }}>
                  <span style={{
                    width: 20, height: 20, borderRadius: '50%',
                    background: 'rgba(34,197,94,0.15)',
                    border: '1px solid rgba(34,197,94,0.4)',
                    display: 'flex', alignItems: 'center', justifyContent: 'center',
                    color: '#22c55e', fontSize: 11, fontWeight: 700, flexShrink: 0,
                  }}>{b.icon}</span>
                  {b.text}
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* ─── STATS ─── */}
      <section style={{ background: 'rgba(240,165,0,0.04)', borderTop: '1px solid rgba(240,165,0,0.1)', borderBottom: '1px solid rgba(240,165,0,0.1)', padding: '48px 0' }}>
        <div className="container-custom">
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: 32 }}>
            {STATS.map(s => (
              <div key={s.label} style={{ textAlign: 'center' }}>
                <div className="stat-number" style={{ marginBottom: 6 }}>{s.value}</div>
                <p style={{ color: 'rgba(255,255,255,0.5)', fontSize: 14, fontFamily: "'Inter', sans-serif" }}>{s.label}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ─── FEATURES ─── */}
      <section className="section-py" style={{ background: '#080b14' }}>
        <div className="container-custom">
          <div style={{ textAlign: 'center', marginBottom: 64 }}>
            <div className="section-label" style={{ display: 'inline-flex' }}>Why Traders Choose Us</div>
            <h2 style={{ fontSize: 'clamp(1.8rem, 4vw, 3rem)', marginBottom: 16 }}>
              Built for Serious Traders
            </h2>
            <p style={{ color: 'rgba(255,255,255,0.55)', fontSize: 16, maxWidth: 520, margin: '0 auto' }}>
              Everything you need to trade professionally and grow your funded account.
            </p>
          </div>

          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: 24 }}>
            {FEATURES.map(f => (
              <div key={f.title} className="glass-card" style={{ padding: '32px 28px' }}>
                <div style={{
                  width: 52, height: 52, borderRadius: 14,
                  background: 'rgba(240,165,0,0.1)',
                  border: '1px solid rgba(240,165,0,0.2)',
                  display: 'flex', alignItems: 'center', justifyContent: 'center',
                  fontSize: 24, marginBottom: 20,
                }}>{f.icon}</div>
                <h3 style={{ fontSize: 18, marginBottom: 10, color: '#fff' }}>{f.title}</h3>
                <p style={{ color: 'rgba(255,255,255,0.55)', fontSize: 14, lineHeight: 1.7 }}>{f.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ─── PRICING PREVIEW ─── */}
      <section className="section-py" style={{ background: '#060810' }}>
        <div className="container-custom">
          <div style={{ textAlign: 'center', marginBottom: 56 }}>
            <div className="section-label" style={{ display: 'inline-flex' }}>Flexible Account Plans</div>
            <h2 style={{ fontSize: 'clamp(1.8rem, 4vw, 3rem)', marginBottom: 16 }}>
              Naira & Dollar Accounts
            </h2>
            <p style={{ color: 'rgba(255,255,255,0.55)', fontSize: 16, maxWidth: 500, margin: '0 auto' }}>
              Choose between our NGN accounts for local traders or USD accounts for international exposure.
            </p>
          </div>

          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 32, maxWidth: 860, margin: '0 auto 48px' }}>
            {/* NGN Card */}
            <div className="glass-card" style={{ padding: '40px 36px', textAlign: 'center' }}>
              <div style={{ fontSize: 32, marginBottom: 12 }}>🇳🇬</div>
              <h3 style={{ fontFamily: "'Outfit', sans-serif", fontSize: 22, marginBottom: 8 }}>Naira Accounts</h3>
              <p style={{ color: 'rgba(255,255,255,0.5)', fontSize: 14, marginBottom: 28 }}>
                Trade in Nigerian Naira. Perfect for local traders avoiding FX risk.
              </p>
              <div style={{ display: 'flex', flexDirection: 'column', gap: 10, marginBottom: 32, textAlign: 'left' }}>
                {['₦100,000 – ₦300,000,000 capital', 'Pay challenge fee in Naira', 'Withdraw to Nigerian bank', '1:100 leverage'].map(item => (
                  <div key={item} style={{ display: 'flex', gap: 10, color: 'rgba(255,255,255,0.7)', fontSize: 14 }}>
                    <span style={{ color: '#22c55e', marginTop: 2 }}>✓</span> {item}
                  </div>
                ))}
              </div>
              <Link href="/pricing?tab=naira" className="btn-outline-gold" style={{ width: '100%', justifyContent: 'center' }}>
                View Naira Plans
              </Link>
            </div>

            {/* USD Card */}
            <div className="gold-card" style={{ padding: '40px 36px', textAlign: 'center', position: 'relative' }}>
              <div className="badge badge-popular" style={{ position: 'absolute', top: -14, left: '50%', transform: 'translateX(-50%)' }}>
                Most Popular
              </div>
              <div style={{ fontSize: 32, marginBottom: 12 }}>💵</div>
              <h3 style={{ fontFamily: "'Outfit', sans-serif", fontSize: 22, marginBottom: 8 }}>Dollar Accounts</h3>
              <p style={{ color: 'rgba(255,255,255,0.5)', fontSize: 14, marginBottom: 28 }}>
                Industry-standard USD accounts. Globally recognised trading capital.
              </p>
              <div style={{ display: 'flex', flexDirection: 'column', gap: 10, marginBottom: 32, textAlign: 'left' }}>
                {['$5,000 – $200,000 capital', 'Crypto & card payment', 'Withdraw via crypto/wire', 'Up to 1:100 leverage'].map(item => (
                  <div key={item} style={{ display: 'flex', gap: 10, color: 'rgba(255,255,255,0.7)', fontSize: 14 }}>
                    <span style={{ color: '#22c55e', marginTop: 2 }}>✓</span> {item}
                  </div>
                ))}
              </div>
              <Link href="/pricing?tab=dollar" className="btn-primary" style={{ width: '100%', justifyContent: 'center' }}>
                View Dollar Plans
              </Link>
            </div>
          </div>

          <div style={{ textAlign: 'center' }}>
            <Link href="/pricing" style={{ color: '#F0A500', textDecoration: 'none', fontSize: 15, fontWeight: 600 }}>
              View full pricing comparison →
            </Link>
          </div>
        </div>
      </section>

      {/* ─── HOW IT WORKS (preview) ─── */}
      <section className="section-py" style={{ background: '#080b14' }}>
        <div className="container-custom">
          <div style={{ textAlign: 'center', marginBottom: 64 }}>
            <div className="section-label" style={{ display: 'inline-flex' }}>Simple Process</div>
            <h2 style={{ fontSize: 'clamp(1.8rem, 4vw, 3rem)', marginBottom: 16 }}>
              From Zero to Funded in 3 Steps
            </h2>
          </div>

          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: 24, position: 'relative' }}>
            {[
              { step: '01', title: 'Buy a Challenge', desc: 'Choose your account size and pay the one-time challenge fee. Naira or Dollar — your choice.' },
              { step: '02', title: 'Trade & Pass', desc: 'Hit the profit target while maintaining drawdown rules. No time limits — trade at your pace.' },
              { step: '03', title: 'Get Funded', desc: 'Pass the evaluation and receive a fully funded account. Trade real capital and get paid.' },
            ].map((step, i) => (
              <div key={step.step} style={{ display: 'flex', gap: 20 }}>
                <div style={{
                  width: 56, height: 56, borderRadius: 16, flexShrink: 0,
                  background: 'linear-gradient(135deg, rgba(240,165,0,0.15), rgba(240,165,0,0.05))',
                  border: '1px solid rgba(240,165,0,0.3)',
                  display: 'flex', alignItems: 'center', justifyContent: 'center',
                  fontFamily: "'Outfit', sans-serif", fontWeight: 900, fontSize: 18, color: '#F0A500',
                }}>{step.step}</div>
                <div>
                  <h3 style={{ fontSize: 18, marginBottom: 8, color: '#fff' }}>{step.title}</h3>
                  <p style={{ color: 'rgba(255,255,255,0.55)', fontSize: 14, lineHeight: 1.7 }}>{step.desc}</p>
                </div>
              </div>
            ))}
          </div>

          <div style={{ textAlign: 'center', marginTop: 48 }}>
            <Link href="/how-it-works" className="btn-secondary">
              Learn More About the Process
            </Link>
          </div>
        </div>
      </section>

      {/* ─── TESTIMONIALS ─── */}
      <section className="section-py" style={{ background: '#060810' }}>
        <div className="container-custom">
          <div style={{ textAlign: 'center', marginBottom: 56 }}>
            <div className="section-label" style={{ display: 'inline-flex' }}>Trader Reviews</div>
            <h2 style={{ fontSize: 'clamp(1.8rem, 4vw, 3rem)', marginBottom: 16 }}>
              What Our Traders Say
            </h2>
          </div>

          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: 24 }}>
            {TESTIMONIALS.map(t => (
              <div key={t.name} className="glass-card" style={{ padding: '32px 28px' }}>
                <div style={{ display: 'flex', gap: 4, marginBottom: 20 }}>
                  {Array(t.rating).fill(0).map((_, i) => (
                    <span key={i} style={{ color: '#F0A500', fontSize: 16 }}>★</span>
                  ))}
                </div>
                <p style={{ color: 'rgba(255,255,255,0.75)', fontSize: 15, lineHeight: 1.75, marginBottom: 28, fontStyle: 'italic' }}>
                  "{t.text}"
                </p>
                <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
                  <div style={{
                    width: 44, height: 44, borderRadius: '50%',
                    background: 'linear-gradient(135deg, #F0A500, #C47F00)',
                    display: 'flex', alignItems: 'center', justifyContent: 'center',
                    fontFamily: "'Outfit', sans-serif", fontWeight: 800, fontSize: 14, color: '#080b14',
                  }}>{t.avatar}</div>
                  <div>
                    <div style={{ fontWeight: 700, fontSize: 15, color: '#fff' }}>{t.name}</div>
                    <div style={{ fontSize: 13, color: 'rgba(255,255,255,0.45)' }}>{t.role}</div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ─── FAQ PREVIEW ─── */}
      <section className="section-py" style={{ background: '#080b14' }}>
        <div className="container-custom">
          <div style={{ maxWidth: 720, margin: '0 auto' }}>
            <div style={{ textAlign: 'center', marginBottom: 48 }}>
              <div className="section-label" style={{ display: 'inline-flex' }}>Common Questions</div>
              <h2 style={{ fontSize: 'clamp(1.8rem, 4vw, 3rem)' }}>Frequently Asked Questions</h2>
            </div>
            <div style={{ display: 'flex', flexDirection: 'column' }}>
              {FAQS.map(f => <FAQItem key={f.q} q={f.q} a={f.a} />)}
            </div>
            <div style={{ textAlign: 'center', marginTop: 40 }}>
              <Link href="/faq" className="btn-outline-gold">View All FAQs</Link>
            </div>
          </div>
        </div>
      </section>

      {/* ─── CTA BANNER ─── */}
      <section style={{
        background: 'linear-gradient(135deg, rgba(240,165,0,0.15) 0%, rgba(240,165,0,0.05) 50%, rgba(99,102,241,0.1) 100%)',
        borderTop: '1px solid rgba(240,165,0,0.2)',
        borderBottom: '1px solid rgba(240,165,0,0.2)',
        padding: '96px 0',
        position: 'relative', overflow: 'hidden',
      }}>
        <div style={{
          position: 'absolute', width: 500, height: 500,
          background: 'radial-gradient(circle, rgba(240,165,0,0.1) 0%, transparent 70%)',
          top: '50%', left: '50%', transform: 'translate(-50%, -50%)', pointerEvents: 'none',
        }} />
        <div className="container-custom" style={{ textAlign: 'center', position: 'relative', zIndex: 2 }}>
          <h2 style={{ fontSize: 'clamp(2rem, 5vw, 3.5rem)', marginBottom: 16, letterSpacing: '-0.02em' }}>
            Ready to Get <span className="gradient-text">Funded?</span>
          </h2>
          <p style={{ color: 'rgba(255,255,255,0.65)', fontSize: 18, maxWidth: 500, margin: '0 auto 40px' }}>
            Join over 2,400 traders who have already unlocked their funded accounts with Noble Funded.
          </p>
          <div style={{ display: 'flex', gap: 16, justifyContent: 'center', flexWrap: 'wrap' }}>
            <Link href="/pricing" className="btn-primary" style={{ fontSize: 16, padding: '16px 40px' }}>
              Buy a Challenge
            </Link>
            <Link href="/contact" className="btn-secondary" style={{ fontSize: 16, padding: '16px 40px' }}>
              Talk to Support
            </Link>
          </div>
        </div>
      </section>

      <Footer />

      <style>{`
        @media (max-width: 900px) {
          div[style*="grid-template-columns: repeat(3, 1fr)"] {
            grid-template-columns: 1fr !important;
          }
          div[style*="grid-template-columns: repeat(4, 1fr)"] {
            grid-template-columns: repeat(2, 1fr) !important;
          }
          div[style*="grid-template-columns: 1fr 1fr"] {
            grid-template-columns: 1fr !important;
          }
        }
        details > summary::-webkit-details-marker { display: none; }
        details[open] summary span:last-child { content: '−'; }
      `}</style>
    </>
  );
}
