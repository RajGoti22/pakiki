import React, { useEffect } from 'react';
import Navbar from '../components/Navbar';
import Footer from '../components/Footer';

const FullMenu = () => {
    // Scroll to top on mount
    useEffect(() => {
        window.scrollTo(0, 0);
    }, []);

    return (
        <div style={{ backgroundColor: '#fff', minHeight: '100vh' }}>
            <Navbar />

            <div className="container" style={{ padding: '8rem 0 4rem 0' }}>
                <div className="text-center" style={{ marginBottom: '3rem' }}>
                    <h1 className="serif" style={{ fontSize: '3rem', color: '#1a1a1a' }}>Full Menu</h1>
                    <p style={{ color: 'var(--color-orange)', fontFamily: 'var(--font-script)', fontSize: '1.5rem' }}>
                        Selection from the Summer Palace
                    </p>
                </div>

                <div style={{
                    display: 'flex',
                    flexDirection: 'column',
                    gap: '2rem',
                    maxWidth: '1200px',
                    margin: '0 auto',
                    boxShadow: '0 20px 80px rgba(0,0,0,0.1)',
                    borderRadius: '8px',
                    overflow: 'hidden'
                }}>
                    <img
                        src="/menu-1.png"
                        alt="Pakiki Menu Page 1"
                        style={{ width: '100%', height: 'auto', display: 'block' }}
                    />
                    <img
                        src="/menu-2.png"
                        alt="Pakiki Menu Page 2"
                        style={{ width: '100%', height: 'auto', display: 'block' }}
                    />
                </div>

                <div className="text-center" style={{ marginTop: '4rem' }}>
                    <a href="/" style={{
                        display: 'inline-block',
                        padding: '1rem 2.5rem',
                        backgroundColor: '#1a1a1a',
                        color: '#fff',
                        textDecoration: 'none',
                        fontFamily: 'var(--font-sans)',
                        fontWeight: 600,
                        borderRadius: '4px',
                        transition: 'all 0.3s ease'
                    }}>
                        Back to Home
                    </a>
                </div>
            </div>

            <Footer />
        </div>
    );
};

export default FullMenu;
