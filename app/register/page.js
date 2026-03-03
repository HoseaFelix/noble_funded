'use client';
import Link from 'next/link';
import Navbar from '../components/Navbar';

export default function RegisterPage() {
    return (
        <>
            <Navbar />
            <main style={{
                minHeight: '100vh',
                background: 'linear-gradient(135deg, #080b14 0%, #0d1225 100%)',
                display: 'flex', alignItems: 'center', justifyContent: 'center',
                padding: '100px 24px 60px',
                position: 'relative', overflow: 'hidden',
            }}>
                <div style={{
                    position: 'absolute', width: 600, height: 600,
                    background: 'radial-gradient(circle, rgba(240,165,0,0.08) 0%, transparent 70%)',
                    top: '-200px', right: '-100px', pointerEvents: 'none',
                }} />
                <div style={{
                    position: 'absolute', width: 500, height: 500,
                    background: 'radial-gradient(circle, rgba(99,102,241,0.06) 0%, transparent 70%)',
                    bottom: '-200px', left: '-100px', pointerEvents: 'none',
                }} />

                <div style={{ width: '100%', maxWidth: 500, position: 'relative', zIndex: 2 }}>
                    {/* Logo */}
                    <div style={{ textAlign: 'center', marginBottom: 40 }}>
                        <Link href="/" style={{ textDecoration: 'none', display: 'inline-flex', alignItems: 'center', gap: 10, marginBottom: 8 }}>
                            <div style={{
                                width: 44, height: 44, background: 'linear-gradient(135deg, #F0A500, #C47F00)',
                                borderRadius: 12, display: 'flex', alignItems: 'center', justifyContent: 'center',
                                fontFamily: "'Outfit', sans-serif", fontWeight: 900, fontSize: 22, color: '#080b14',
                                boxShadow: '0 0 24px rgba(240,165,0,0.3)',
                            }}>N</div>
                            <span style={{ fontFamily: "'Outfit', sans-serif", fontWeight: 800, fontSize: 22, color: '#fff' }}>
                                Noble<span style={{ color: '#F0A500' }}>Funded</span>
                            </span>
                        </Link>
                        <p style={{ color: 'rgba(255,255,255,0.45)', fontSize: 14, marginTop: 8 }}>Create your trader account</p>
                    </div>

                    {/* Progress indicator */}
                    <div style={{ display: 'flex', gap: 6, marginBottom: 32, justifyContent: 'center' }}>
                        {['Account Info', 'Verification', 'Done'].map((s, i) => (
                            <div key={s} style={{ display: 'flex', alignItems: 'center', gap: 6 }}>
                                <div style={{
                                    width: i === 0 ? 28 : 22, height: i === 0 ? 28 : 22, borderRadius: '50%',
                                    background: i === 0 ? 'linear-gradient(135deg, #F0A500, #C47F00)' : 'rgba(255,255,255,0.08)',
                                    border: i === 0 ? 'none' : '1px solid rgba(255,255,255,0.1)',
                                    display: 'flex', alignItems: 'center', justifyContent: 'center',
                                    fontFamily: "'Outfit', sans-serif", fontWeight: 700, fontSize: 12,
                                    color: i === 0 ? '#080b14' : 'rgba(255,255,255,0.3)',
                                }}>{i + 1}</div>
                                {i < 2 && <div style={{ width: 32, height: 1, background: 'rgba(255,255,255,0.1)' }} />}
                            </div>
                        ))}
                    </div>

                    {/* Card */}
                    <div style={{
                        background: 'rgba(255,255,255,0.04)', border: '1px solid rgba(255,255,255,0.08)',
                        borderRadius: 24, padding: '44px 40px', backdropFilter: 'blur(20px)',
                    }}>
                        {/* Social */}
                        <div style={{ display: 'flex', gap: 12, marginBottom: 28 }}>
                            {[{ label: 'Google', icon: 'G', color: '#ea4335' }, { label: 'Apple', icon: '⌘', color: '#fff' }].map(s => (
                                <button key={s.label} style={{
                                    flex: 1, padding: '12px 16px',
                                    background: 'rgba(255,255,255,0.05)', border: '1px solid rgba(255,255,255,0.1)',
                                    borderRadius: 10, color: '#fff', cursor: 'pointer',
                                    display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 8,
                                    fontFamily: "'Outfit', sans-serif", fontWeight: 600, fontSize: 13,
                                    transition: 'all 0.2s ease',
                                }}
                                    onMouseEnter={e => { e.currentTarget.style.background = 'rgba(255,255,255,0.08)'; }}
                                    onMouseLeave={e => { e.currentTarget.style.background = 'rgba(255,255,255,0.05)'; }}
                                >
                                    <span style={{ fontWeight: 800, fontSize: 16, color: s.color }}>{s.icon}</span>
                                    {s.label}
                                </button>
                            ))}
                        </div>

                        {/* Divider */}
                        <div style={{ display: 'flex', alignItems: 'center', gap: 12, marginBottom: 28 }}>
                            <div style={{ flex: 1, height: 1, background: 'rgba(255,255,255,0.08)' }} />
                            <span style={{ color: 'rgba(255,255,255,0.3)', fontSize: 12, fontWeight: 600 }}>OR</span>
                            <div style={{ flex: 1, height: 1, background: 'rgba(255,255,255,0.08)' }} />
                        </div>

                        <form style={{ display: 'flex', flexDirection: 'column', gap: 18 }}>
                            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 16 }}>
                                <div>
                                    <label className="form-label">First Name</label>
                                    <input type="text" placeholder="Chukwuemeka" className="form-input" />
                                </div>
                                <div>
                                    <label className="form-label">Last Name</label>
                                    <input type="text" placeholder="Obi" className="form-input" />
                                </div>
                            </div>
                            <div>
                                <label className="form-label">Email Address</label>
                                <input type="email" placeholder="trader@example.com" className="form-input" />
                            </div>
                            <div>
                                <label className="form-label">Country</label>
                                <select className="form-input">
                                    <option value="">Select your country</option>
                                    <option value="NG">🇳🇬 Nigeria</option>
                                    <option value="GH">🇬🇭 Ghana</option>
                                    <option value="KE">🇰🇪 Kenya</option>
                                    <option value="ZA">🇿🇦 South Africa</option>
                                    <option value="US">🇺🇸 United States</option>
                                    <option value="GB">🇬🇧 United Kingdom</option>
                                    <option value="OT">Other</option>
                                </select>
                            </div>
                            <div>
                                <label className="form-label">Password</label>
                                <input type="password" placeholder="Min. 8 characters" className="form-input" />
                            </div>
                            <div>
                                <label className="form-label">Confirm Password</label>
                                <input type="password" placeholder="Re-enter your password" className="form-input" />
                            </div>

                            {/* Password strength bar */}
                            <div>
                                <div style={{ display: 'flex', gap: 4, marginBottom: 4 }}>
                                    {[1, 2, 3, 4].map(i => (
                                        <div key={i} style={{
                                            flex: 1, height: 3, borderRadius: 2,
                                            background: i <= 2 ? '#F0A500' : 'rgba(255,255,255,0.1)',
                                        }} />
                                    ))}
                                </div>
                                <p style={{ fontSize: 12, color: '#F0A500' }}>Medium strength — add numbers and symbols</p>
                            </div>

                            <div style={{ display: 'flex', alignItems: 'flex-start', gap: 10 }}>
                                <input type="checkbox" id="terms" style={{ accentColor: '#F0A500', width: 16, height: 16, marginTop: 2, flexShrink: 0 }} />
                                <label htmlFor="terms" style={{ fontSize: 13, color: 'rgba(255,255,255,0.55)', cursor: 'pointer', lineHeight: 1.5 }}>
                                    I agree to Noble Funded's{' '}
                                    <Link href="#" style={{ color: '#F0A500', textDecoration: 'none' }}>Terms of Service</Link>{' '}and{' '}
                                    <Link href="#" style={{ color: '#F0A500', textDecoration: 'none' }}>Privacy Policy</Link>
                                </label>
                            </div>

                            <button type="submit" className="btn-primary" style={{ justifyContent: 'center', fontSize: 15, marginTop: 4 }}>
                                Create Account →
                            </button>
                        </form>

                        <p style={{ textAlign: 'center', color: 'rgba(255,255,255,0.45)', fontSize: 14, marginTop: 28 }}>
                            Already have an account?{' '}
                            <Link href="/login" style={{ color: '#F0A500', textDecoration: 'none', fontWeight: 600 }}>Sign In</Link>
                        </p>
                    </div>
                </div>

                <style>{`
          @media (max-width: 480px) {
            div[style*="grid-template-columns: 1fr 1fr"] { grid-template-columns: 1fr !important; }
          }
        `}</style>
            </main>
        </>
    );
}
