import React, { useState, useEffect, useRef } from 'react';

const GallerySection = () => {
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

    // Manually curated order and spans for an organic "Moodboard" aesthetic
    const images = [
        { src: '/shelf-orange.png', span: 's-1-2' },
        { src: '/night-front.jpg', span: 's-2-2' },
        { src: '/machine-blue.png', span: 's-1-1' },
        { src: '/brownie.jpg', span: 's-1-1' },
        { src: '/rooftop.jpg', span: 's-2-2' },
        { src: '/latte-art.jpg', span: 's-1-1' },
        { src: '/sign-wall.png', span: 's-1-1' },
        { src: '/interior-wide.jpg', span: 's-1-2' },
        { src: '/coffee-time-window.jpg', span: 's-2-2' },
        { src: '/nachos.jpg', span: 's-1-1' },
        { src: '/vertical-sign.jpg', span: 's-1-1' },
        { src: '/interior-tables.png', span: 's-2-1' },
        { src: '/interior-mirrors.png', span: 's-1-1' },
        { src: '/interior-corkboard.png', span: 's-1-1' },
        { src: '/games.png', span: 's-1-1' },
    ];

    return (
        <section id="gallery" ref={sectionRef} style={{ padding: '2.5rem 0', backgroundColor: 'var(--color-bg)', overflow: 'hidden' }}>
            <div className="container" style={{ maxWidth: '1400px' }}>
                <div className={`text-center transition-header ${isVisible ? 'isVisible' : ''}`} style={{ marginBottom: '1.5rem' }}>
                    <span style={{
                        fontFamily: 'var(--font-script)',
                        fontSize: '2.5rem',
                        color: 'var(--color-orange)',
                        display: 'block',
                        lineHeight: 1
                    }}>
                        The Space
                    </span>
                    <h2 className="serif" style={{ fontSize: '2.2rem', marginTop: '0.1rem', color: '#222', letterSpacing: '-0.5px' }}>
                        A Home for the Curious.
                    </h2>
                </div>

                <div className="compact-mosaic">
                    {images.map((img, idx) => (
                        <div
                            key={idx}
                            className={`tile ${img.span} ${isVisible ? 'reveal' : ''}`}
                            style={{ transitionDelay: `${0.05 + idx * 0.03}s` }}
                        >
                            <img src={img.src} alt="Pakiki Space" loading="lazy" />
                        </div>
                    ))}
                </div>
            </div>

            <style>{`
                .transition-header {
                    opacity: 0;
                    transform: translateY(15px);
                    transition: all 0.6s cubic-bezier(0.23, 1, 0.32, 1);
                }
                .transition-header.isVisible {
                    opacity: 1;
                    transform: translateY(0);
                }

                .compact-mosaic {
                    display: grid;
                    grid-template-columns: repeat(auto-fill, minmax(180px, 1fr));
                    grid-auto-rows: 180px;
                    gap: 0.6rem;
                    grid-auto-flow: dense;
                }
                .tile {
                    position: relative;
                    overflow: hidden;
                    border-radius: 4px;
                    background-color: #f7f7f7;
                    opacity: 0;
                    transform: translateY(15px);
                    transition: opacity 0.6s cubic-bezier(0.23, 1, 0.32, 1), 
                                transform 0.6s cubic-bezier(0.23, 1, 0.32, 1);
                }
                .tile.reveal {
                    opacity: 1;
                    transform: translateY(0);
                }
                .tile img {
                    width: 100%;
                    height: 100%;
                    object-fit: cover;
                    transition: transform 0.8s cubic-bezier(0.165, 0.84, 0.44, 1);
                }
                .tile:hover img {
                    transform: scale(1.08);
                }
                .s-2-2 { grid-column: span 2; grid-row: span 2; }
                .s-1-2 { grid-row: span 2; }
                .s-2-1 { grid-column: span 2; }
                .s-1-1 { grid-column: span 1; grid-row: span 1; }

                @media (max-width: 900px) {
                    .compact-mosaic {
                        grid-template-columns: repeat(auto-fill, minmax(115px, 1fr));
                        grid-auto-rows: 115px;
                    }
                }

                @media (max-width: 600px) {
                    .compact-mosaic {
                        grid-template-columns: repeat(3, 1fr);
                        grid-auto-rows: 105px;
                        gap: 0.3rem;
                    }
                    .s-2-2 { grid-column: span 2; grid-row: span 2; }
                    .s-1-2 { grid-column: span 1; grid-row: span 2; }
                    .s-2-1 { grid-column: span 2; grid-row: span 1; }
                }
            `}</style>
        </section>
    );
};

export default GallerySection;
