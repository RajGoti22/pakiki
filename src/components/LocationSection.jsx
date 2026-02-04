import React, { useState, useEffect, useRef } from 'react';

const LocationSection = () => {
    const [isVisible, setIsVisible] = useState(false);
    const sectionRef = useRef(null);

    useEffect(() => {
        const observer = new IntersectionObserver(
            ([entry]) => {
                if (entry.isIntersecting) {
                    setIsVisible(true);
                    observer.unobserve(entry.target);
                }
            },
            { threshold: 0.1 }
        );

        if (sectionRef.current) {
            observer.observe(sectionRef.current);
        }

        return () => {
            if (sectionRef.current) {
                observer.unobserve(sectionRef.current);
            }
        };
    }, []);

    return (
        <section id="visit" ref={sectionRef} className="section" style={{ padding: '4rem 0', overflow: 'hidden' }}>
            <div className="container">
                <div className={`location-card ${isVisible ? 'isVisible' : ''}`} style={{
                    display: 'grid',
                    gridTemplateColumns: '1.2fr 0.8fr',
                    backgroundColor: 'white',
                    borderRadius: '8px',
                    overflow: 'hidden',
                    boxShadow: '0 30px 60px rgba(0,0,0,0.1)',
                    minHeight: '450px'
                }}>
                    {/* Visual Side */}
                    <div className="location-visual" style={{
                        backgroundImage: 'url("/night-front.jpg")',
                        backgroundSize: 'cover',
                        backgroundPosition: 'center',
                        position: 'relative'
                    }}>
                        <div style={{
                            position: 'absolute',
                            inset: 0,
                            background: 'linear-gradient(to right, rgba(0,0,0,0.2), transparent)'
                        }}></div>
                    </div>

                    {/* Info Side */}
                    <div className="location-info" style={{
                        padding: '2.5rem',
                        display: 'flex',
                        flexDirection: 'column',
                        justifyContent: 'center',
                        backgroundColor: '#fff'
                    }}>
                        <span style={{ fontFamily: 'var(--font-script)', fontSize: '2rem', color: 'var(--color-orange)', marginBottom: '0.2rem' }}>Visit Us</span>
                        <h2 className="serif" style={{ fontSize: '2.5rem', marginBottom: '1rem', lineHeight: 1.1 }}>Find Your Spot.</h2>

                        <div style={{ marginBottom: '1.5rem', fontSize: '1rem', color: '#666', lineHeight: 1.6 }}>
                            <p style={{ fontWeight: 600, color: '#222' }}>No. 16, Dimple Row House,</p>
                            <p>Gymkhana Road, Piplod</p>
                            <p>Surat, Gujarat 395007</p>
                        </div>

                        <div style={{ borderLeft: '3px solid var(--color-orange)', paddingLeft: '1.5rem', marginBottom: '2rem' }}>
                            <p className="uppercase" style={{ fontSize: '0.7rem', marginBottom: '0.3rem', opacity: 0.6 }}>Current Hours</p>
                            <p className="serif" style={{ fontSize: '1.2rem' }}>06:00 AM — 11:00 PM</p>
                            <p style={{ fontSize: '0.8rem', opacity: 0.5 }}>Open every single day.</p>
                            <p className="serif" style={{ fontSize: '1.0rem' }}><b>On Wednesday</b></p>
                            <p className="serif" style={{ fontSize: '1.2rem' }}>05:00 PM — 11:00 PM</p>

                        </div>

                        <a
                            href="https://maps.app.goo.gl/227hr8umCARfhbs69"
                            target="_blank"
                            rel="noopener noreferrer"
                            className="btn-link"
                            style={{ textAlign: 'center', padding: '1rem 2rem' }}
                        >
                            Get Directions
                        </a>
                    </div>
                </div>

                <style>{`
                    .location-card {
                        opacity: 0;
                        transform: translateY(40px);
                        transition: all 1s cubic-bezier(0.23, 1, 0.32, 1);
                    }
                    .location-card.isVisible {
                        opacity: 1;
                        transform: translateY(0);
                    }

                    .location-visual {
                        opacity: 0;
                        transform: scale(1.1);
                        transition: all 1.5s cubic-bezier(0.23, 1, 0.32, 1) 0.3s;
                    }
                    .isVisible .location-visual {
                        opacity: 1;
                        transform: scale(1);
                    }

                    .location-info {
                        opacity: 0;
                        transform: translateX(30px);
                        transition: all 1s cubic-bezier(0.23, 1, 0.32, 1) 0.5s;
                    }
                    .isVisible .location-info {
                        opacity: 1;
                        transform: translateX(0);
                    }

                    .btn-link {
                        display: inline-block;
                        padding: 1.2rem 3rem;
                        background-color: var(--color-orange);
                        color: white;
                        text-transform: uppercase;
                        letter-spacing: 3px;
                        font-size: 0.85rem;
                        font-weight: 700;
                        border-radius: 4px;
                        transition: all 0.4s cubic-bezier(0.165, 0.84, 0.44, 1);
                        text-decoration: none;
                    }
                    .btn-link:hover {
                        transform: translateY(-5px);
                        box-shadow: 0 15px 30px rgba(31, 31, 31, 0.2);
                        opacity: 1;
                        background-color: #1a1a1a;
                    }

                    @media (max-width: 992px) {
                        .location-card {
                            grid-template-columns: 1fr !important;
                            min-height: auto !important;
                        }
                        .location-visual {
                            height: 250px;
                        }
                        .location-info {
                            padding: 1.5rem;
                            text-align: center;
                            align-items: center;
                        }
                        .location-info div {
                            margin-left: auto;
                            margin-right: auto;
                            border-left: none !important;
                            padding-left: 0 !important;
                        }
                    }
                `}</style>
            </div>
        </section>
    );
};

export default LocationSection;
