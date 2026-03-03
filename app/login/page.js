'use client';
import Link from 'next/link';
import Navbar from '../components/Navbar';

export default function LoginPage() {
    return (
        <>
            <Navbar />
            <main style={{
                minHeight: '100vh',
                background: 'linear-gradient(135deg, #080b14 0%, #0d1225 100%)',
                display: 'flex', alignItems: 'center', justifyContent: 'center',
                paddingTop: 80, paddingBottom: 60, padding: '100px 24px 60px',
                position: 'relative', overflow: 'hidden',
            }}>
                {/* BG glows */}
                <div style={{
                    position: 'absolute', width: 600, height: 600,
                    background: 'radial-gradient(circle, rgba(240,165,0,0.08) 0%, transparent 70%)',
                    top: '-200px', left: '-100px', pointerEvents: 'none',
                }} />
                <div style={{
                    position: 'absolute', width: 500, height: 500,
                    background: 'radial-gradient(circle, rgba(99,102,241,0.06) 0%, transparent 70%)',
                    bottom: '-200px', right: '-100px', pointerEvents: 'none',
                }} />

                <div style={{ width: '100%', maxWidth: 460, position: 'relative', zIndex: 2 }}>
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
                        <p style={{ color: 'rgba(255,255,255,0.45)', fontSize: 14, marginTop: 8 }}>Sign in to your trader account</p>
                    </div>

                    {/* Card */}
                    <div style={{
                        background: 'rgba(255,255,255,0.04)', border: '1px solid rgba(255,255,255,0.08)',
                        borderRadius: 24, padding: '44px 40px', backdropFilter: 'blur(20px)',
                    }}>
                        {/* Social logins */}
                        <div style={{ display: 'flex', gap: 12, marginBottom: 28 }}>
                            {[
                                { label: 'Continue with Google', icon: 'G', color: '#ea4335' },
                                { label: 'Continue with Apple', icon: '⌘', color: '#fff' },
                            ].map(s => (
                                <button key={s.label} style={{
                                    flex: 1, padding: '12px 16px',
                                    background: 'rgba(255,255,255,0.05)', border: '1px solid rgba(255,255,255,0.1)',
                                    borderRadius: 10, color: '#fff', cursor: 'pointer',
                                    display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 8,
                                    fontFamily: "'Outfit', sans-serif", fontWeight: 600, fontSize: 13,
                                    transition: 'all 0.2s ease',
                                }}
                                    onMouseEnter={e => { e.currentTarget.style.background = 'rgba(255,255,255,0.08)'; e.currentTarget.style.borderColor = 'rgba(255,255,255,0.2)'; }}
                                    onMouseLeave={e => { e.currentTarget.style.background = 'rgba(255,255,255,0.05)'; e.currentTarget.style.borderColor = 'rgba(255,255,255,0.1)'; }}
                                >
                                    <span style={{ fontWeight: 800, fontSize: 16, color: s.color }}>{s.icon}</span>
                                    {s.icon === 'G' ? 'Google' : 'Apple'}
                                </button>
                            ))}
                        </div>

                        {/* Divider */}
                        <div style={{ display: 'flex', alignItems: 'center', gap: 12, marginBottom: 28 }}>
                            <div style={{ flex: 1, height: 1, background: 'rgba(255,255,255,0.08)' }} />
                            <span style={{ color: 'rgba(255,255,255,0.3)', fontSize: 12, fontWeight: 600 }}>OR</span>
                            <div style={{ flex: 1, height: 1, background: 'rgba(255,255,255,0.08)' }} />
                        </div>

                        {/* Form */}
                        <form style={{ display: 'flex', flexDirection: 'column', gap: 18 }}>
                            <div>
                                <label className="form-label">Email Address</label>
                                <input type="email" placeholder="trader@example.com" className="form-input" />
                            </div>
                            <div>
                                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 8 }}>
                                    <label className="form-label" style={{ margin: 0 }}>Password</label>
                                    <Link href="/forgot-password" style={{ fontSize: 12, color: '#F0A500', textDecoration: 'none', fontWeight: 600 }}>
                                        Forgot password?
                                    </Link>
                                </div>
                                <input type="password" placeholder="Enter your password" className="form-input" />
                            </div>
                            <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
                                <input type="checkbox" id="remember" style={{ accentColor: '#F0A500', width: 16, height: 16 }} />
                                <label htmlFor="remember" style={{ fontSize: 13, color: 'rgba(255,255,255,0.6)', cursor: 'pointer' }}>
                                    Remember me for 30 days
                                </label>
                            </div>
                            <button type="submit" className="btn-primary" style={{ justifyContent: 'center', fontSize: 15, marginTop: 4 }}>
                                Sign In →
                            </button>
                        </form>

                        <p style={{ textAlign: 'center', color: 'rgba(255,255,255,0.45)', fontSize: 14, marginTop: 28 }}>
                            Don't have an account?{' '}
                            <Link href="/register" style={{ color: '#F0A500', textDecoration: 'none', fontWeight: 600 }}>
                                Register
                            </Link>
                        </p>
                    </div>

                    <p style={{ textAlign: 'center', color: 'rgba(255,255,255,0.25)', fontSize: 12, marginTop: 24, lineHeight: 1.6 }}>
                        By signing in, you agree to our{' '}
                        <Link href="#" style={{ color: 'rgba(255,255,255,0.4)', textDecoration: 'underline' }}>Terms</Link>{' '}and{' '}
                        <Link href="#" style={{ color: 'rgba(255,255,255,0.4)', textDecoration: 'underline' }}>Privacy Policy</Link>.
                    </p>
                </div>
            </main>
        </>
    );
}
