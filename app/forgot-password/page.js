'use client';
import Link from 'next/link';
import Navbar from '../components/Navbar';

export default function ForgotPasswordPage() {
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
                    position: 'absolute', width: 500, height: 500,
                    background: 'radial-gradient(circle, rgba(240,165,0,0.08) 0%, transparent 70%)',
                    top: '-200px', left: '50%', transform: 'translateX(-50%)', pointerEvents: 'none',
                }} />

                <div style={{ width: '100%', maxWidth: 440, position: 'relative', zIndex: 2 }}>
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
                    </div>

                    {/* Card */}
                    <div style={{
                        background: 'rgba(255,255,255,0.04)', border: '1px solid rgba(255,255,255,0.08)',
                        borderRadius: 24, padding: '48px 40px', backdropFilter: 'blur(20px)',
                    }}>
                        {/* Icon */}
                        <div style={{
                            width: 72, height: 72, borderRadius: '50%',
                            background: 'linear-gradient(135deg, rgba(240,165,0,0.15), rgba(240,165,0,0.05))',
                            border: '1px solid rgba(240,165,0,0.3)',
                            display: 'flex', alignItems: 'center', justifyContent: 'center',
                            margin: '0 auto 24px', fontSize: 32,
                        }}>🔑</div>

                        <h1 style={{
                            fontFamily: "'Outfit', sans-serif", fontSize: 26, fontWeight: 800,
                            textAlign: 'center', marginBottom: 10, color: '#fff',
                        }}>Reset Your Password</h1>
                        <p style={{ textAlign: 'center', color: 'rgba(255,255,255,0.5)', fontSize: 14, lineHeight: 1.65, marginBottom: 36 }}>
                            Enter your email address and we'll send you a link to reset your password within 2 minutes.
                        </p>

                        <form style={{ display: 'flex', flexDirection: 'column', gap: 20 }}>
                            <div>
                                <label className="form-label">Email Address</label>
                                <input type="email" required placeholder="trader@example.com" className="form-input" />
                            </div>
                            <button type="submit" className="btn-primary" style={{ justifyContent: 'center', fontSize: 15 }}>
                                Send Reset Link →
                            </button>
                        </form>

                        {/* Info box */}
                        <div style={{
                            marginTop: 24, padding: '16px 18px',
                            background: 'rgba(240,165,0,0.06)', border: '1px solid rgba(240,165,0,0.15)',
                            borderRadius: 10,
                        }}>
                            <p style={{ color: 'rgba(255,255,255,0.55)', fontSize: 13, lineHeight: 1.6 }}>
                                📧 Check your spam folder if you don't see the email. The link expires in <strong style={{ color: '#F0A500' }}>15 minutes</strong>.
                            </p>
                        </div>

                        <div style={{ textAlign: 'center', marginTop: 28 }}>
                            <Link href="/login" style={{
                                color: 'rgba(255,255,255,0.5)', textDecoration: 'none', fontSize: 14,
                                display: 'inline-flex', alignItems: 'center', gap: 6,
                                transition: 'color 0.2s ease',
                            }}>
                                ← Back to Sign In
                            </Link>
                        </div>
                    </div>

                    <p style={{ textAlign: 'center', color: 'rgba(255,255,255,0.25)', fontSize: 12, marginTop: 24, lineHeight: 1.6 }}>
                        Need help?{' '}
                        <a href="mailto:contact@noblefunded.com" style={{ color: '#F0A500', textDecoration: 'none' }}>
                            contact@noblefunded.com
                        </a>
                    </p>
                </div>
            </main>
        </>
    );
}
