import React from 'react';
import { Link } from 'react-router-dom';
import SimpleLogo from './Logo';

const Footer = () => {
    return (
        <footer style={{ backgroundColor: '#1a1a1a', color: '#fff', paddingTop: '3rem', paddingBottom: '2rem' }}>
            <div className="container">
                <div className="footer-grid">

                    {/* Column 1: Contact */}
                    <div>
                        <h4 className="footer-title">Contact</h4>
                        <div className="footer-info">
                            <div className="footer-item">
                                <span className="icon-svg">
                                    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z"></path><circle cx="12" cy="10" r="3"></circle></svg>
                                </span>
                                <p>No. 16 Dimple Row House, Gymkhana Road, Piplod, Surat, 395007</p>
                            </div>
                            <div className="footer-item">
                                <span className="icon-svg">
                                    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z"></path></svg>
                                </span>
                                <p>+91 90166 99649</p>
                            </div>
                            <div className="footer-item">
                                <span className="icon-svg">
                                    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z"></path><polyline points="22,6 12,13 2,6"></polyline></svg>
                                </span>
                                <p>hello@pakiki.coffee</p>
                            </div>
                        </div>
                    </div>

                    {/* Column 2: Links */}
                    <div>
                        <h4 className="footer-title">Our Links</h4>
                        <ul className="footer-links">
                            <li><a href="#hero">Home</a></li>
                            <li><a href="#about">About Us</a></li>
                            <li><a href="#gallery">Gallery</a></li>
                            <li><a href="#menu">Menu</a></li>
                            <li><a href="#visit">Visit Us</a></li>
                        </ul>
                    </div>

                    {/* Column 3: Media */}
                    <div>
                        <h4 className="footer-title">Media</h4>
                        <div className="footer-links">
                            <a href="https://instagram.com/pakikisurat" target="_blank" rel="noreferrer" className="footer-item social-link">
                                <span className="icon-svg">
                                    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><rect x="2" y="2" width="20" height="20" rx="5" ry="5"></rect><path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z"></path><line x1="17.5" y1="6.5" x2="17.51" y2="6.5"></line></svg>
                                </span>
                                Instagram
                            </a>
                            <a href="#" className="footer-item social-link">
                                <span className="icon-svg">
                                    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z"></path></svg>
                                </span>
                                Facebook
                            </a>
                        </div>
                    </div>

                    {/* Column 4: Branding */}
                    <div style={{ textAlign: 'right', display: 'flex', flexDirection: 'column', alignItems: 'flex-end' }}>
                        <SimpleLogo style={{ fontSize: '2.5rem', color: 'var(--color-orange)', marginBottom: '0.5rem' }} />
                        <p style={{ opacity: 0.5, maxWidth: '200px', fontSize: '0.85rem' }}>Cultivating a space for coffee and the curious since 2026.</p>
                        {/* Subtle Coffee Bean Decoration (optional) */}
                        <div style={{ marginTop: '1rem', fontSize: '2rem', opacity: 0.2 }}>☕☕☕</div>
                    </div>

                </div>

                {/* Bottom Bar */}
                <div className="footer-bottom">
                    <p>© 2026 Pakiki Coffee Roasters. All rights reserved.</p>
                    <p>Crafted with ❤️ by <span style={{ color: 'var(--color-orange)', fontWeight: 'bold' }}>Raj Goti</span></p>
                </div>
            </div>

            <style>{`
                .footer-grid {
                    display: grid;
                    grid-template-columns: 1.5fr 1fr 1fr 1fr;
                    gap: 2rem;
                    margin-bottom: 2rem;
                }
                @media (max-width: 992px) {
                    .footer-grid { grid-template-columns: 1fr 1fr; gap: 3rem; }
                }


                .footer-title {
                    font-family: var(--font-sans);
                    text-transform: uppercase;
                    letter-spacing: 2px;
                    font-size: 1.2rem;
                    margin-bottom: 1rem;
                    font-weight: 700;
                    color: #fff;
                }

                .footer-info, .footer-links {
                    list-style: none;
                    padding: 0;
                    margin: 0;
                }

                .footer-item {
                    display: flex;
                    gap: 1rem;
                    align-items: flex-start;
                    margin-bottom: 0.8rem;
                    color: rgba(255,255,255,0.7);
                    font-size: 0.95rem;
                }

                .footer-links li {
                    margin-bottom: 0.6rem;
                }

                .footer-links a {
                    color: rgba(255,255,255,0.7);
                    transition: color 0.3s;
                }

                .footer-links a:hover {
                    color: var(--color-orange);
                    opacity: 1;
                }

                .icon-svg {
                    width: 20px;
                    height: 20px;
                    color: var(--color-orange);
                    flex-shrink: 0;
                    margin-top: 2px;
                }

                .social-link {
                    transition: all 0.3s ease;
                    text-decoration: none;
                }

                .social-link:hover {
                    color: var(--color-orange);
                    transform: translateX(5px);
                }

                .social-link .icon-svg {
                    transition: transform 0.3s ease;
                }

                .social-link:hover .icon-svg {
                    transform: scale(1.1);
                }

                .footer-bottom {
                    display: flex;
                    justify-content: space-between;
                    align-items: center;
                    border-top: 1px solid rgba(255,255,255,0.1);
                    padding-top: 1.5rem;
                    font-size: 0.8rem;
                    opacity: 0.6;
                }

                @media (max-width: 576px) {
                    .footer-grid { 
                        grid-template-columns: 1fr; 
                        gap: 2rem;
                        text-align: center;
                    }
                    .footer-bottom { 
                        flex-direction: column; 
                        gap: 1rem; 
                        text-align: center; 
                        padding-top: 1rem;
                    }
                    .footer-grid > div:last-child { 
                        text-align: center !important; 
                        align-items: center !important; 
                    }
                    .footer-item {
                        justify-content: center;
                    }
                    .social-link:hover { transform: none; }
                }
            `}</style>
        </footer>
    );
};

export default Footer;
