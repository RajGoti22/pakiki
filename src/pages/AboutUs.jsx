import React, { useEffect, useRef, useState } from 'react';
import Navbar from '../components/Navbar';
import Footer from '../components/Footer';

const AboutUs = () => {
    useEffect(() => {
        window.scrollTo(0, 0);
    }, []);

    return (
        <div style={{ minHeight: '100vh', overflowX: 'hidden' }}>
            <Navbar />

            {/* --- Fixed Background Image --- */}
            <div style={{
                position: 'fixed',
                top: 0,
                left: 0,
                width: '100%',
                height: '100vh',
                zIndex: -1
            }}>
                <img
                    src="/storefront-bg.jpg"
                    alt="Background"
                    style={{
                        width: '100%',
                        height: '100%',
                        objectFit: 'cover',
                        objectPosition: 'center'
                    }}
                />
                {/* Overlay */}
                <div style={{
                    position: 'absolute',
                    top: 0,
                    left: 0,
                    width: '100%',
                    height: '100%',
                    backgroundColor: 'rgba(0,0,0,0.5)'
                }} />
            </div>

            {/* --- Scrolling Content Wrapper --- */}
            <div style={{ position: 'relative', zIndex: 1 }}>

                {/* --- Hero Section (Reduced Height) --- */}
                <div style={{
                    minHeight: '40vh', // Drastically reduced to bring content up
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    textAlign: 'center',
                    paddingTop: '100px', // Slightly more top padding to clear navbar
                    paddingBottom: '1rem'
                }}>
                    <div className="container">
                        <span style={{
                            fontFamily: 'var(--font-script)',
                            fontSize: '2rem',
                            color: '#fff',
                            textShadow: '0 2px 10px rgba(0,0,0,0.5)',
                            display: 'block',
                            marginBottom: '0.5rem'
                        }}>
                            The Art of Slow
                        </span>
                        <h1 className="serif" style={{
                            fontSize: 'clamp(2.5rem, 5vw, 4.5rem)',
                            color: '#fff',
                            lineHeight: 0.95,
                            textShadow: '0 2px 20px rgba(0,0,0,0.5)',
                            marginBottom: '0.5rem'
                        }}>
                            Curiosity, Brewed.
                        </h1>
                    </div>
                </div>

                {/* --- Section 1: Our Story (Collage Layout) --- */}
                <div style={{
                    backgroundColor: 'rgba(255, 255, 255, 0.90)',
                    backdropFilter: 'blur(12px)',
                    WebkitBackdropFilter: 'blur(12px)',
                    padding: '5rem 0',
                    boxShadow: '0 10px 30px rgba(0,0,0,0.1)',
                    marginBottom: '4rem'
                }}>
                    <section className="container">
                        <div className="content-grid" style={{
                            display: 'grid',
                            gridTemplateColumns: 'repeat(12, 1fr)',
                            alignItems: 'center',
                            gap: '4rem'
                        }}>
                            {/* Left Column: Image Collage */}
                            <div className="collage-container" style={{
                                gridColumn: '1 / 6',
                                position: 'relative',
                                height: '550px'
                            }}>
                                {/* Back Image */}
                                <img
                                    src="/vertical-sign.jpg"
                                    alt="Pakiki Sign"
                                    style={{
                                        width: '85%',
                                        height: '85%',
                                        objectFit: 'cover',
                                        position: 'absolute',
                                        top: 0,
                                        left: 0,
                                        borderRadius: '2px',
                                        boxShadow: '0 10px 20px rgba(0,0,0,0.1)'
                                    }}
                                />
                                {/* Front Image (Overlapping) */}
                                <img
                                    src="/coffee-time-window.jpg"
                                    alt="Coffee Window"
                                    style={{
                                        width: '65%',
                                        height: '50%',
                                        objectFit: 'cover',
                                        position: 'absolute',
                                        bottom: 0,
                                        right: 0,
                                        borderRadius: '2px',
                                        border: '8px solid #fff',
                                        boxShadow: '0 15px 35px rgba(0,0,0,0.15)'
                                    }}
                                />
                            </div>

                            {/* Right Column: Text & Wide Image */}
                            <div style={{
                                gridColumn: '6 / 13',
                                paddingLeft: '1rem'
                            }}>
                                <span style={{ fontFamily: 'var(--font-script)', fontSize: '2.5rem', color: 'var(--color-orange)', display: 'block', marginBottom: '0.5rem' }}>
                                    Our Story
                                </span>
                                <h2 className="serif" style={{ fontSize: '3rem', marginBottom: '1.5rem', lineHeight: 1, color: '#1a1a1a' }}>
                                    Mindful Chaos.
                                </h2>
                                <div style={{ width: '50px', height: '2px', backgroundColor: 'var(--color-orange)', marginBottom: '2rem' }}></div>

                                <p className="sans" style={{ fontSize: '1rem', lineHeight: '1.7', color: '#444', marginBottom: '1.5rem' }}>
                                    It's a place where <span style={{ fontWeight: 600 }}>happiness is brewed, shared, and felt</span> in every moment. A mindful third place between the chaos of work and the calm of home, it's built for people in progress. Real talk, real coffee, no filters.
                                </p>
                                <p className="sans" style={{ fontSize: '1rem', lineHeight: '1.7', color: '#444', marginBottom: '2.5rem' }}>
                                    With every cup and conversation, <strong style={{ color: 'var(--color-orange)' }}>PĀKIKI</strong> stands for warmth, curiosity, and connection, redefining coffee culture with heart and craft.
                                </p>

                                {/* Bottom Wide Image */}
                                <div style={{ width: '100%', height: '220px', borderRadius: '4px', overflow: 'hidden' }}>
                                    <img
                                        src="/community-board.jpg"
                                        alt="Community Board"
                                        style={{ width: '100%', height: '100%', objectFit: 'cover' }}
                                    />
                                </div>
                            </div>
                        </div>
                    </section>
                </div>

                {/* --- Section 1b: Founder/Introduction (Glass Card) --- */}
                <div style={{
                    backgroundColor: 'rgba(255, 255, 255, 0.85)',
                    backdropFilter: 'blur(12px)',
                    WebkitBackdropFilter: 'blur(12px)',
                    padding: '3rem 0',
                    boxShadow: '0 10px 30px rgba(0,0,0,0.1)',
                    marginBottom: '4rem'
                }}>
                    <section className="container">
                        <div className="content-grid" style={{
                            display: 'grid',
                            gridTemplateColumns: 'repeat(12, 1fr)',
                            alignItems: 'center',
                            gap: '3rem'
                        }}>
                            {/* Text Block */}
                            <div style={{
                                gridColumn: '1 / 7',
                                paddingRight: '1rem'
                            }}>
                                <h2 className="serif" style={{ fontSize: '2rem', marginBottom: '1rem', lineHeight: 1.1 }}>
                                    Chaos, Met <br />
                                    <span style={{ fontStyle: 'italic', color: 'var(--color-orange)' }}>Serenity.</span>
                                </h2>
                                <p className="sans" style={{ fontSize: '1rem', lineHeight: '1.7', color: '#444' }}>
                                    It didn't start with a business plan. It started with a feeling.
                                    The feeling that the world was moving too fast, and we were all just trying to catch up.
                                    <br /><br />
                                    <strong>PĀKIKI</strong> was born from the messy, beautiful idea that slowing down isn't lazy—it's essential.
                                    We built this space not just to serve coffee, but to serve time. Time to think. Time to breathe.
                                </p>
                            </div>

                            {/* Image Block */}
                            <div style={{
                                gridColumn: '7 / 13',
                                height: '400px',
                            }}>
                                <img
                                    src="/owner.jpg"
                                    alt="Founder"
                                    style={{
                                        width: '100%',
                                        height: '100%',
                                        objectFit: 'cover',
                                        borderRadius: '2px'
                                    }}
                                />
                            </div>
                        </div>
                    </section>
                </div>

                {/* --- Quote Break (Transparent) --- */}
                <div style={{
                    textAlign: 'center',
                    color: 'white' // White text for transparency
                }}>
                    <div className="container">
                        <p className="serif" style={{
                            fontSize: '2.2rem',
                            lineHeight: 1.4,
                            maxWidth: '800px',
                            margin: '0 auto',
                            marginBottom: '3.2rem',
                            textShadow: '0 2px 10px rgba(0,0,0,0.5)'
                        }}>
                            "We don't just brew coffee. We engineer <span style={{ color: 'var(--color-orange)', fontStyle: 'italic' }}>moments</span> of pause in a chaotic world."
                        </p>
                    </div>
                </div>

                {/* --- Section 2: Craft (Glass Card) --- */}
                <div style={{
                    backgroundColor: 'rgba(255, 255, 255, 0.85)',
                    backdropFilter: 'blur(12px)',
                    WebkitBackdropFilter: 'blur(12px)',
                    padding: '3rem 0',
                    boxShadow: '0 10px 30px rgba(0,0,0,0.1)',
                    marginBottom: '4rem'
                }}>
                    <section className="container">
                        <div className="content-grid" style={{
                            display: 'grid',
                            gridTemplateColumns: 'repeat(12, 1fr)',
                            alignItems: 'center',
                            gap: '3rem'
                        }}>
                            {/* Image Block */}
                            <div style={{
                                gridColumn: '1 / 7',
                                height: '400px',
                            }}>
                                <img
                                    src="/sign-wall.png"
                                    alt="Craft"
                                    style={{
                                        width: '100%',
                                        height: '100%',
                                        objectFit: 'cover',
                                        borderRadius: '2px'
                                    }}
                                />
                            </div>

                            {/* Text Block */}
                            <div style={{
                                gridColumn: '7 / 13',
                                paddingLeft: '2rem'
                            }}>
                                <h2 className="serif" style={{ fontSize: '2.5rem', marginBottom: '1.5rem', lineHeight: 1.1 }}>
                                    The <span style={{ fontFamily: 'var(--font-script)', fontSize: '3rem', color: 'var(--color-orange)', marginLeft: '10px' }}>Obsession.</span>
                                </h2>

                                <div style={{ width: '60px', height: '2px', backgroundColor: '#1a1a1a', marginBottom: '1.5rem', marginTop: '-0.5rem' }}></div>

                                <p className="sans" style={{ fontSize: '1.05rem', lineHeight: '1.8', color: '#333' }}>
                                    It's not about the caffeine. It's about the chemistry.
                                    <br /><br />
                                    We spent 14 months testing roasts. We annoyed our suppliers. We tasted until our hands shook.
                                    Why? Because "good enough" is the enemy of great.
                                </p>
                            </div>
                        </div>
                    </section>
                </div>

                {/* --- Section 3: The Manifesto (Premium Cards Layout) --- */}
                <section className="section" style={{
                    padding: '1rem 0 0rem 0', // Reduced top padding
                    // Transparent background to let the storefront show through
                }}>
                    <div className="container" style={{ paddingBottom: '2rem' }}>
                        <h2 className="serif" style={{
                            fontSize: '2.5rem',  // Reduced font size
                            marginBottom: '2rem', // Reduced margin
                            textAlign: 'center',
                            color: '#fff',
                            textShadow: '0 2px 10px rgba(0,0,0,0.5)'
                        }}>Our Philosophy</h2>

                        <div className="feature-grid" style={{
                            display: 'grid',
                            gridTemplateColumns: 'repeat(auto-fit, minmax(250px, 1fr))', // Slightly smaller min-width
                            gap: '1.5rem', // Reduced gap
                            textAlign: 'center' // Centered text for the whole grid
                        }}>
                            {/* Features Data mapped to layout */}
                            {[
                                {
                                    id: '01',
                                    title: 'Simplicity.',
                                    desc: "Remove the noise. If it doesn't add value to the cup or the soulful experience, it goes.",
                                    icon: (
                                        <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                                            <path d="M17 8h1a4 4 0 1 1 0 8h-1"></path>
                                            <path d="M3 8h14v9a4 4 0 0 1-4 4H7a4 4 0 0 1-4-4Z"></path>
                                            <line x1="6" y1="2" x2="6" y2="4"></line>
                                            <line x1="10" y1="2" x2="10" y2="4"></line>
                                            <line x1="14" y1="2" x2="14" y2="4"></line>
                                        </svg>
                                    )
                                },
                                {
                                    id: '02',
                                    title: 'Connection.',
                                    desc: "We aren't in the coffee business. We are in the people business. Coffee is just the medium.",
                                    icon: (
                                        <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                                            <path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2"></path>
                                            <circle cx="9" cy="7" r="4"></circle>
                                            <path d="M23 21v-2a4 4 0 0 0-3-3.87"></path>
                                            <path d="M16 3.13a4 4 0 0 1 0 7.75"></path>
                                        </svg>
                                    )
                                },
                                {
                                    id: '03',
                                    title: 'Patience.',
                                    desc: "Great things take time. A perfect pour-over cannot be rushed. Neither can a good life.",
                                    icon: (
                                        <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                                            <path d="M12 22c5.523 0 10-4.477 10-10S17.523 2 12 2 2 6.477 2 12s4.477 10 10 10z"></path>
                                            <polyline points="12 6 12 12 16 14"></polyline>
                                        </svg>
                                    )
                                }
                            ].map((item, index) => (
                                <div key={index} style={{
                                    backgroundColor: 'rgba(255, 255, 255, 0.95)',
                                    padding: '2rem 1.5rem', // Reduced padding
                                    borderRadius: '8px',
                                    boxShadow: '0 10px 30px rgba(0,0,0,0.08)',
                                    display: 'flex',
                                    flexDirection: 'column',
                                    alignItems: 'center',
                                    transition: 'transform 0.3s ease',
                                    cursor: 'default'
                                }}>
                                    {/* Icon Circle */}
                                    <div style={{
                                        width: '60px', // Reduced from 80px
                                        height: '60px', // Reduced from 80px
                                        borderRadius: '50%',
                                        backgroundColor: 'var(--color-orange)',
                                        display: 'flex',
                                        alignItems: 'center',
                                        justifyContent: 'center',
                                        color: 'white',
                                        marginBottom: '1rem', // Reduced margin
                                        boxShadow: '0 5px 15px rgba(230, 81, 0, 0.3)'
                                    }}>
                                        {item.icon}
                                    </div>

                                    <h3 className="serif" style={{ fontSize: '1.25rem', marginBottom: '0.8rem', color: '#1a1a1a' }}> {/* Reduced font size */}
                                        {item.title}
                                    </h3>

                                    <p className="sans" style={{ fontSize: '0.9rem', lineHeight: '1.5', color: '#555' }}>
                                        {item.desc}
                                    </p>
                                </div>
                            ))}
                        </div>
                    </div>

                </section>

                {/* --- Transparent Space --- */}
                <div style={{ height: '2rem' }}></div>

                <div style={{ backgroundColor: '#1a1a1a' }}>
                    <Footer />
                </div>

            </div>

            <style>{`
                @media (max-width: 900px) {
                    .content-grid {
                        display: block !important;
                    }
                    div[style*="gridColumn"]:not(.collage-container) {
                        grid-column: auto !important;
                        padding: 0 !important;
                        margin-bottom: 2rem;
                        height: auto !important;
                    }
                    .collage-container {
                        grid-column: auto !important;
                        width: 100%;
                        height: 400px !important; /* Fixed height for mobile */
                        margin-bottom: 3rem;
                    }
                    div[style*="height: '400px'"] {
                        height: 300px !important;
                    }
                    h1.serif {
                        font-size: 3rem !important;
                    }
                    .container .feature-grid {
                        display: grid !important;
                        grid-template-columns: 1fr !important;
                        gap: 1.5rem !important;
                        padding-left: 0;
                        padding-right: 0;
                        margin-left: 0;
                        margin-right: 0;
                        overflow-x: visible;
                    }
                    .container .feature-grid > div {
                        width: 100%;
                        margin-bottom: 0 !important;
                    }
                }
            `}</style>
        </div>
    );
};

export default AboutUs;
