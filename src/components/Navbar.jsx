import React, { useState, useEffect } from 'react';
import { Link, useLocation } from 'react-router-dom';
import SimpleLogo from './Logo';

const Navbar = () => {
    const [scrolled, setScrolled] = useState(false);
    const [isMenuOpen, setIsMenuOpen] = useState(false);
    const location = useLocation();
    const isHome = location.pathname === '/';

    useEffect(() => {
        const handleScroll = () => {
            setScrolled(window.scrollY > 50);

            // Handle active section highlighting
            if (isHome) {
                const sections = ['about', 'menu', 'visit'];
                for (const section of sections) {
                    const el = document.getElementById(section);
                    if (el) {
                        const rect = el.getBoundingClientRect();
                        if (rect.top <= 150 && rect.bottom >= 150) {
                            setActiveSection(section);
                            return;
                        }
                    }
                }
                setActiveSection('');
            }
        };
        window.addEventListener('scroll', handleScroll);
        return () => window.removeEventListener('scroll', handleScroll);
    }, [isHome]);

    const [activeSection, setActiveSection] = useState('');

    // Close menu when location changes or on click
    const closeMenu = () => setIsMenuOpen(false);

    // Helper for smooth scrolling if on home, or redirecting if not
    const handleNavClick = (id) => {
        closeMenu();
        if (isHome) {
            const el = document.getElementById(id);
            if (el) el.scrollIntoView({ behavior: 'smooth' });
        }
    };

    const linkColor = (scrolled || !isHome || isMenuOpen) ? '#222' : '#fff';

    return (
        <nav style={{
            position: 'fixed',
            top: 0,
            left: 0,
            width: '100%',
            padding: scrolled ? '0.5rem 0' : '1.2rem 0',
            zIndex: 100,
            transition: 'all 0.5s cubic-bezier(0.19, 1, 0.22, 1)',
            backgroundColor: (scrolled || !isHome || isMenuOpen) ? 'rgba(255, 255, 255, 0.98)' : 'transparent',
            backdropFilter: (scrolled || !isHome || isMenuOpen) ? 'blur(15px)' : 'none',
            boxShadow: scrolled ? '0 10px 30px rgba(0,0,0,0.05)' : 'none'
        }}>
            <div className="container" style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                <Link to="/"
                    className="nav-logo"
                    onClick={(e) => {
                        closeMenu();
                        if (isHome) {
                            e.preventDefault();
                            window.scrollTo({ top: 0, behavior: 'smooth' });
                        }
                    }}
                >
                    <SimpleLogo style={{ fontSize: '1.8rem', color: '#FF5500' }} />
                </Link>

                {/* Desktop Links */}
                <div className="desktop-links" style={{ display: 'flex', gap: '2.5rem' }}>
                    <Link to="/about" className={`uppercase nav-link ${location.pathname === '/about' ? 'active' : ''}`} style={{ color: linkColor }}>Story</Link>
                    <Link to="/reviews" className={`uppercase nav-link ${location.pathname === '/reviews' ? 'active' : ''}`} style={{ color: linkColor }}>Reviews</Link>
                    {isHome ? (
                        <>
                            <a href="#menu" onClick={(e) => { e.preventDefault(); handleNavClick('menu'); }} className={`uppercase nav-link ${activeSection === 'menu' ? 'active' : ''}`} style={{ color: linkColor }}>Selection</a>
                            <a href="#visit" onClick={(e) => { e.preventDefault(); handleNavClick('visit'); }} className={`uppercase nav-link ${activeSection === 'visit' ? 'active' : ''}`} style={{ color: linkColor }}>Visit</a>
                        </>
                    ) : (
                        <>
                            <Link to="/menu" className={`uppercase nav-link ${location.pathname === '/menu' ? 'active' : ''}`} style={{ color: linkColor }}>Menu</Link>
                            <Link to="/" className="uppercase nav-link" style={{ color: linkColor }}>Home</Link>
                        </>
                    )}
                </div>

                {/* Mobile Toggle Button */}
                <button
                    className={`mobile-toggle ${isMenuOpen ? 'open' : ''}`}
                    onClick={() => setIsMenuOpen(!isMenuOpen)}
                    style={{ color: linkColor }}
                >
                    <div className="hamburger">
                        <span></span>
                        <span></span>
                        <span></span>
                    </div>
                </button>
            </div>

            {/* Mobile Menu Overlay */}
            <div className={`mobile-menu ${isMenuOpen ? 'open' : ''}`}>
                <div className="mobile-links">
                    <Link to="/about" onClick={closeMenu}>Our Story</Link>
                    <Link to="/reviews" onClick={closeMenu}>Reviews</Link>
                    {isHome ? (
                        <>
                            <a href="#menu" onClick={(e) => { e.preventDefault(); handleNavClick('menu'); }}>Selection</a>
                            <a href="#visit" onClick={(e) => { e.preventDefault(); handleNavClick('visit'); }}>Visit Us</a>
                            <Link to="/menu" onClick={closeMenu}>Full Menu</Link>
                        </>
                    ) : (
                        <>
                            <Link to="/menu" onClick={closeMenu}>Full Menu</Link>
                            <Link to="/" onClick={closeMenu}>Home</Link>
                        </>
                    )}
                </div>
            </div>

            <style>{`
                .nav-link {
                    position: relative;
                    text-decoration: none;
                    font-size: 0.75rem;
                    font-weight: 700;
                    letter-spacing: 2.5px;
                    transition: all 0.3s ease;
                    opacity: 0.9;
                    text-shadow: 0 1px 2px rgba(0,0,0,0.1);
                }
                
                .nav-link::after {
                    content: '';
                    position: absolute;
                    bottom: -6px;
                    left: 0;
                    width: 0%;
                    height: 2px;
                    background-color: var(--color-orange);
                    transition: all 0.3s ease;
                }

                .nav-link:hover, .nav-link.active {
                    opacity: 1;
                    color: var(--color-orange) !important;
                }

                .nav-link.active::after {
                    width: 100%;
                }

                .nav-logo {
                    transition: transform 0.3s cubic-bezier(0.175, 0.885, 0.32, 1.275);
                    display: flex;
                    align-items: center;
                    text-decoration: none;
                    z-index: 110;
                }
                .nav-logo:hover {
                    transform: scale(1.05);
                }

                /* Mobile Toggle */
                .mobile-toggle {
                    display: none;
                    background: none;
                    border: none;
                    cursor: pointer;
                    padding: 0.5rem;
                    z-index: 110;
                    transition: transform 0.3s ease;
                }

                .hamburger {
                    width: 24px;
                    height: 18px;
                    position: relative;
                    display: flex;
                    flex-direction: column;
                    justify-content: space-between;
                }

                .hamburger span {
                    display: block;
                    width: 100%;
                    height: 2px;
                    background-color: currentColor;
                    border-radius: 2px;
                    transition: all 0.3s cubic-bezier(0.23, 1, 0.32, 1);
                }

                .mobile-toggle.open .hamburger span:nth-child(1) {
                    transform: translateY(8px) rotate(45deg);
                }
                .mobile-toggle.open .hamburger span:nth-child(2) {
                    opacity: 0;
                }
                .mobile-toggle.open .hamburger span:nth-child(3) {
                    transform: translateY(-8px) rotate(-45deg);
                }

                /* Mobile Menu */
                .mobile-menu {
                    position: fixed;
                    top: 0;
                    right: 0;
                    width: 100%;
                    height: 100vh;
                    background-color: #fff;
                    z-index: 105;
                    display: flex;
                    align-items: center;
                    justify-content: center;
                    transform: translateX(100%);
                    transition: transform 0.6s cubic-bezier(0.19, 1, 0.22, 1);
                }

                .mobile-menu.open {
                    transform: translateX(0);
                }

                .mobile-links {
                    display: flex;
                    flex-direction: column;
                    gap: 2rem;
                    text-align: center;
                }

                .mobile-links a {
                    font-family: var(--font-serif);
                    font-size: 2.5rem;
                    color: #1a1a1a;
                    text-decoration: none;
                    transition: color 0.3s ease;
                }

                .mobile-links a:hover {
                    color: var(--color-orange);
                }

                @media (max-width: 992px) {
                    .desktop-links {
                        display: none !important;
                    }
                    .mobile-toggle {
                        display: block;
                    }
                }
            `}</style>
        </nav>
    );
};

export default Navbar;
