import React, { useState, useEffect, useRef } from 'react';

const About = () => {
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
        <section id="about" ref={sectionRef} className="section" style={{ backgroundColor: 'var(--color-bg)', padding: '5rem 0', overflow: 'hidden' }}>
            <div className="container" style={{ position: 'relative' }}>

                <div style={{
                    display: 'grid',
                    gridTemplateColumns: '1.2fr 1fr',
                    alignItems: 'center',
                    gap: '0'
                }}>

                    {/* Visual Side: Editorial Image Stack */}
                    <div className={`about-visual ${isVisible ? 'isVisible' : ''}`} style={{ position: 'relative', height: '540px' }}>
                        {/* Decorative background frame */}
                        <div style={{
                            position: 'absolute',
                            top: '10%',
                            left: '5%',
                            width: '85%',
                            height: '80%',
                            border: '1px solid rgba(255, 85, 0, 0.2)',
                            zIndex: 0,
                            borderRadius: '2px'
                        }}></div>

                        <img
                            src="/cafe-front.jpg"
                            alt="Pakiki Exterior"
                            className="about-img-1"
                            style={{
                                width: '85%',
                                height: '420px',
                                objectFit: 'cover',
                                borderRadius: '2px',
                                position: 'absolute',
                                top: '0',
                                left: '0',
                                zIndex: 1,
                                boxShadow: '20px 20px 50px rgba(0,0,0,0.08)'
                            }}
                        />
                        <img
                            src="/hallway.png"
                            alt="Inside Pakiki"
                            className="about-img-2"
                            style={{
                                width: '55%',
                                height: '300px',
                                objectFit: 'cover',
                                borderRadius: '2px',
                                position: 'absolute',
                                bottom: '20px',
                                right: '5%',
                                zIndex: 2,
                                border: '10px solid white',
                                boxShadow: '15px 15px 40px rgba(0,0,0,0.1)'
                            }}
                        />
                    </div>

                    {/* Refined Text Card */}
                    <div className={`manifesto-card ${isVisible ? 'isVisible' : ''}`}>
                        <div style={{ marginBottom: '1.5rem' }}>
                            <span style={{
                                fontFamily: 'var(--font-script)',
                                fontSize: '2.2rem',
                                color: 'var(--color-orange)',
                                display: 'block',
                                marginBottom: '0.2rem'
                            }}>
                                Our Story
                            </span>
                            <h2 className="serif" style={{ fontSize: '2.8rem', color: '#1a1a1a', lineHeight: 1 }}>
                                Mindful Chaos.
                            </h2>
                            <div style={{ width: '40px', height: '1px', backgroundColor: 'var(--color-orange)', marginTop: '1.2rem' }}></div>
                        </div>

                        <p className="sans" style={{
                            fontSize: '0.95rem',
                            color: '#555',
                            lineHeight: '1.7',
                            marginBottom: '2rem'
                        }}>
                            It’s a place where happiness is brewed, shared, and felt in every moment.
                            A mindful third place between the chaos of work and the calm of home, it’s built for people in progress.
                            Real talk, real coffee, no filters.
                            <br /><br />
                            With every cup and conversation, <strong style={{ color: 'var(--color-orange)' }}>PĀKIKI</strong> stands for warmth, curiosity, and connection,
                            redefining coffee culture with heart and craft.
                        </p>

                        <div className="about-footer-img" style={{ position: 'relative' }}>
                            <img
                                src="/community-board.jpg"
                                alt="Community Manifesto"
                                style={{ width: '100%', height: '160px', objectFit: 'cover', borderRadius: '2px' }}
                            />
                            {/* <div style={{
                                position: 'absolute',
                                bottom: '-15px',
                                right: '20px',
                                backgroundColor: 'white',
                                padding: '0.8rem 1.2rem',
                                boxShadow: '10px 10px 30px rgba(0,0,0,0.05)',
                                borderRadius: '2px'
                            }}>
                                <span style={{ fontSize: '0.7rem', fontWeight: 700, letterSpacing: '2px', textTransform: 'uppercase', color: 'var(--color-orange)' }}>
                                    Est. 2026
                                </span>
                            </div> */}
                        </div>
                    </div>
                </div>
            </div>

            <style>{`
                .about-visual {
                    opacity: 0;
                    transform: translateX(-50px);
                    transition: all 1s cubic-bezier(0.23, 1, 0.32, 1);
                }
                .about-visual.isVisible {
                    opacity: 1;
                    transform: translateX(0);
                }

                .about-img-1 {
                    transform: scale(0.9);
                    transition: all 1.2s cubic-bezier(0.23, 1, 0.32, 1) 0.2s;
                }
                .isVisible .about-img-1 {
                    transform: scale(1);
                }

                .about-img-2 {
                    transform: translateY(30px);
                    transition: all 1.2s cubic-bezier(0.23, 1, 0.32, 1) 0.4s;
                }
                .isVisible .about-img-2 {
                    transform: translateY(0);
                }

                .manifesto-card {
                    background-color: white;
                    padding: 3.5rem;
                    margin-left: -12rem;
                    z-index: 10;
                    position: relative;
                    box-shadow: 40px 40px 100px rgba(0,0,0,0.06);
                    border-radius: 2px;
                    opacity: 0;
                    transform: translateX(40px);
                    transition: all 1s cubic-bezier(0.23, 1, 0.32, 1) 0.5s;
                }
                .manifesto-card.isVisible {
                    opacity: 1;
                    transform: translateX(0);
                }

                .about-footer-img {
                    opacity: 0;
                    transform: translateY(20px);
                    transition: all 0.8s cubic-bezier(0.23, 1, 0.32, 1) 1s;
                }
                .isVisible .about-footer-img {
                    opacity: 1;
                    transform: translateY(0);
                }

                @media (max-width: 1200px) {
                    .manifesto-card { margin-left: -5rem; padding: 3rem; }
                }
                @media (max-width: 992px) {
                    .container > div { grid-template-columns: 1fr !important; }
                    .container > div > div:first-child { 
                        /* Scoped to avoid affecting other sections */
                    }
                    #about .container > div > div:first-child { 
                        height: 480px !important; 
                        margin-bottom: 3rem; 
                        display: flex;
                        justify-content: center;
                    }
                    .about-img-1 { width: 90% !important; left: 5% !important; }
                    .about-img-2 { width: 60% !important; right: 5% !important; }
                    
                    .manifesto-card { 
                        margin-left: 0; 
                        padding: 2.5rem 1.5rem; 
                        transform: translateY(20px); 
                        text-align: center;
                    }
                    .manifesto-card h2 { justify-content: center; }
                    .manifesto-card div { margin: 1rem auto !important; }
                    .about-visual { transform: translateY(20px); }
                }
            `}</style>
        </section>
    );
};

export default About;
