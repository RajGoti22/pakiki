import React from 'react';
import SimpleLogo from './Logo';

const Hero = () => {

    return (
        <header style={{ height: '100vh', position: 'relative', overflow: 'hidden' }}>
            {/* Cinematic Background with Zoom */}
            <div style={{
                position: 'absolute',
                top: 0, left: 0, right: 0, bottom: 0,
                backgroundImage: 'url("/bright-courtyard.jpg")',
                backgroundSize: 'cover',
                backgroundPosition: 'center',
                filter: 'brightness(0.9) contrast(1.1)',
                zIndex: 1,
                animation: 'slowZoom 25s ease-out forwards',
                willChange: 'transform',
                backfaceVisibility: 'hidden',
                WebkitBackfaceVisibility: 'hidden',
                imageRendering: '-webkit-optimize-contrast'
            }}></div>

            {/* Content Layer */}
            <div style={{
                position: 'relative',
                zIndex: 3,
                height: '100%',
                display: 'flex',
                flexDirection: 'column',
                alignItems: 'center',
                justifyContent: 'center',
                background: 'linear-gradient(to bottom, rgba(0,0,0,0.3) 0%, rgba(0,0,0,0.1) 40%, rgba(0,0,0,0.1) 60%, rgba(250,249,246,1) 100%)'
            }}>
                <div className="text-center">
                    <span className="reveal-up" style={{
                        fontFamily: 'var(--font-script)',
                        fontSize: '3rem',
                        // color: 'white',
                        color: 'var(--color-orange)',
                        display: 'block',
                        marginBottom: '-0.5rem',
                        textShadow: '0 2px 10px rgba(255, 255, 255, 0.3)',
                        animationDelay: '0.2s'
                    }}>
                        Welcome to
                    </span>

                    <div className="reveal-up" style={{ marginBottom: '1.5rem', animationDelay: '0.4s' }}>
                        <SimpleLogo style={{
                            fontSize: 'clamp(5rem, 12vw, 9.5rem)',
                            color: 'white',
                            // color: 'var(--color-orange)',
                            letterSpacing: '0.05em',
                            filter: 'drop-shadow(0 4px 15px rgba(0,0,0,0.4))'
                        }} />
                    </div>

                    <div className="reveal-scale" style={{
                        height: '2px',
                        width: '60px',
                        backgroundColor: 'var(--color-orange)',
                        margin: '1.5rem auto',
                        animationDelay: '0.8s'
                    }}></div>

                    <p className="sans reveal-up" style={{
                        fontSize: '0.85rem',
                        color: 'white',
                        opacity: 0.9,
                        maxWidth: '500px',
                        margin: '0 auto',
                        letterSpacing: '0.4rem',
                        textTransform: 'uppercase',
                        fontWeight: 500,
                        textShadow: '0 2px 8px rgba(0,0,0,0.5)',
                        animationDelay: '1s'
                    }}>
                        Surat's Culinary Sanctuary
                    </p>
                </div>
            </div>

            <style>{`
                @keyframes slowZoom {
                    from { transform: scale(1); }
                    to { transform: scale(1.05); }
                }

                .reveal-up {
                    opacity: 0;
                    transform: translateY(30px);
                    animation: revealUp 1.2s cubic-bezier(0.23, 1, 0.32, 1) forwards;
                }

                .reveal-scale {
                    opacity: 0;
                    transform: scaleX(0);
                    animation: revealScale 1s cubic-bezier(0.23, 1, 0.32, 1) forwards;
                }

                @keyframes revealUp {
                    to {
                        opacity: 1;
                        transform: translateY(0);
                    }
                }

                @keyframes revealScale {
                    to {
                        opacity: 1;
                        transform: scaleX(1);
                    }
                }
            `}</style>
        </header>
    );
};

export default Hero;
