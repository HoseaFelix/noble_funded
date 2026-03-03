'use client';
import { useState, useEffect } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';

const NAV_LINKS = [
    { href: '/', label: 'Home' },
    { href: '/pricing', label: 'Pricing' },
    { href: '/how-it-works', label: 'How It Works' },
    { href: '/faq', label: 'FAQ' },
    { href: '/contact', label: 'Contact' },
];

export default function Navbar() {
    const [scrolled, setScrolled] = useState(false);
    const [menuOpen, setMenuOpen] = useState(false);
    const pathname = usePathname();

    useEffect(() => {
        const handleScroll = () => setScrolled(window.scrollY > 20);
        window.addEventListener('scroll', handleScroll);
        return () => window.removeEventListener('scroll', handleScroll);
    }, []);

    useEffect(() => {
        setMenuOpen(false);
    }, [pathname]);

    useEffect(() => {
        document.body.style.overflow = menuOpen ? 'hidden' : '';
        return () => { document.body.style.overflow = ''; };
    }, [menuOpen]);

    return (
        <>
            {/* Overlay */}
            {menuOpen && (
                <div
                    onClick={() => setMenuOpen(false)}
                    style={{
                        position: 'fixed', inset: 0, background: 'rgba(0,0,0,0.7)',
                        zIndex: 99, backdropFilter: 'blur(4px)',
                    }}
                />
            )}

            <header style={{
                position: 'fixed', top: 0, left: 0, right: 0,
                zIndex: 200,
                background: scrolled ? 'rgba(8,11,20,0.95)' : 'transparent',
                backdropFilter: scrolled ? 'blur(24px)' : 'none',
                borderBottom: scrolled ? '1px solid rgba(255,255,255,0.06)' : '1px solid transparent',
                transition: 'all 0.4s ease',
            }}>
                <div className="container-custom" style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', height: 72 }}>

                    {/* Logo */}
                    <Link href="/" style={{ textDecoration: 'none', display: 'flex', alignItems: 'center', gap: 10 }}>
                        <div style={{
                            width: 38, height: 38,
                            background: 'linear-gradient(135deg, #F0A500, #C47F00)',
                            borderRadius: 10,
                            display: 'flex', alignItems: 'center', justifyContent: 'center',
                            fontFamily: "'Outfit', sans-serif",
                            fontWeight: 900, fontSize: 18, color: '#080b14',
                            boxShadow: '0 0 20px rgba(240,165,0,0.3)',
                        }}>N</div>
                        <span style={{
                            fontFamily: "'Outfit', sans-serif",
                            fontWeight: 800, fontSize: 20, color: '#fff',
                            letterSpacing: '-0.02em',
                        }}>
                            Noble<span style={{ color: '#F0A500' }}>Funded</span>
                        </span>
                    </Link>

                    {/* Desktop nav */}
                    <nav style={{ display: 'flex', alignItems: 'center', gap: 4 }} className="hidden md:flex">
                        {NAV_LINKS.map(link => (
                            <Link key={link.href} href={link.href} style={{
                                padding: '8px 16px',
                                borderRadius: 8,
                                textDecoration: 'none',
                                fontSize: 14,
                                fontWeight: 500,
                                color: pathname === link.href ? '#F0A500' : 'rgba(255,255,255,0.75)',
                                background: pathname === link.href ? 'rgba(240,165,0,0.08)' : 'transparent',
                                transition: 'all 0.2s ease',
                                fontFamily: "'Inter', sans-serif",
                            }}
                                onMouseEnter={e => { if (pathname !== link.href) e.target.style.color = '#fff'; }}
                                onMouseLeave={e => { if (pathname !== link.href) e.target.style.color = 'rgba(255,255,255,0.75)'; }}
                            >{link.label}</Link>
                        ))}
                    </nav>

                    {/* Desktop CTA */}
                    <div style={{ display: 'flex', alignItems: 'center', gap: 12 }} className="hidden md:flex">
                        <Link href="/login" style={{
                            padding: '9px 20px', borderRadius: 8,
                            border: '1px solid rgba(255,255,255,0.15)',
                            color: '#fff', fontSize: 14, fontWeight: 600,
                            textDecoration: 'none', transition: 'all 0.2s ease',
                            fontFamily: "'Outfit', sans-serif",
                        }}
                            onMouseEnter={e => { e.target.style.borderColor = '#F0A500'; e.target.style.color = '#F0A500'; }}
                            onMouseLeave={e => { e.target.style.borderColor = 'rgba(255,255,255,0.15)'; e.target.style.color = '#fff'; }}
                        >Login</Link>
                        <Link href="/register" className="btn-primary" style={{ padding: '9px 22px', fontSize: 14 }}>
                            Get Funded →
                        </Link>
                    </div>

                    {/* Mobile hamburger */}
                    <button
                        onClick={() => setMenuOpen(!menuOpen)}
                        aria-label="Toggle menu"
                        style={{
                            display: 'none',
                            flexDirection: 'column', gap: 5,
                            background: 'transparent', border: 'none',
                            cursor: 'pointer', padding: 8,
                        }}
                        className="mobile-menu-btn"
                    >
                        {[0, 1, 2].map(i => (
                            <span key={i} style={{
                                display: 'block', width: 24, height: 2,
                                background: menuOpen && i === 1 ? 'transparent' : '#fff',
                                borderRadius: 2,
                                transition: 'all 0.3s ease',
                                transform: menuOpen
                                    ? i === 0 ? 'rotate(45deg) translate(5px, 5px)'
                                        : i === 2 ? 'rotate(-45deg) translate(5px, -5px)'
                                            : 'none' : 'none',
                            }} />
                        ))}
                    </button>
                </div>

                {/* Mobile Menu */}
                <div style={{
                    position: 'fixed', top: 0, right: menuOpen ? 0 : '-320px',
                    width: 300, height: '100vh',
                    background: '#0d1121',
                    borderLeft: '1px solid rgba(255,255,255,0.06)',
                    padding: '88px 28px 32px',
                    transition: 'right 0.35s cubic-bezier(0.4,0,0.2,1)',
                    zIndex: 150,
                    display: 'flex', flexDirection: 'column', gap: 4,
                }}>
                    {NAV_LINKS.map(link => (
                        <Link key={link.href} href={link.href} style={{
                            padding: '14px 16px',
                            borderRadius: 10,
                            textDecoration: 'none',
                            fontSize: 16,
                            fontWeight: 600,
                            color: pathname === link.href ? '#F0A500' : 'rgba(255,255,255,0.8)',
                            background: pathname === link.href ? 'rgba(240,165,0,0.08)' : 'transparent',
                            fontFamily: "'Outfit', sans-serif",
                            borderLeft: pathname === link.href ? '3px solid #F0A500' : '3px solid transparent',
                            transition: 'all 0.2s ease',
                        }}>{link.label}</Link>
                    ))}
                    <div style={{ marginTop: 24, display: 'flex', flexDirection: 'column', gap: 12 }}>
                        <Link href="/login" style={{
                            display: 'block', textAlign: 'center',
                            padding: '13px 20px', borderRadius: 10,
                            border: '1px solid rgba(255,255,255,0.15)',
                            color: '#fff', fontSize: 15, fontWeight: 600,
                            textDecoration: 'none', fontFamily: "'Outfit', sans-serif",
                        }}>Login</Link>
                        <Link href="/register" className="btn-primary" style={{ textAlign: 'center', justifyContent: 'center' }}>
                            Get Funded →
                        </Link>
                    </div>
                </div>
            </header>

            <style>{`
        @media (max-width: 768px) {
          .hidden.md\\:flex { display: none !important; }
          .mobile-menu-btn { display: flex !important; }
        }
        @media (min-width: 769px) {
          .mobile-menu-btn { display: none !important; }
        }
      `}</style>
        </>
    );
}
