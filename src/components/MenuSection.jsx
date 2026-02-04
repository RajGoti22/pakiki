import React, { useState, useEffect, useRef } from 'react';
import { Link } from 'react-router-dom';

const MenuSection = () => {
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

    const featuredItems = [
        { src: '/nachos.jpg', title: 'Loaded Nachos', price: '350' },
        { src: '/brownie.jpg', title: 'Fudgy Brownie', price: '250' },
        { src: '/sandwich-combo.png', title: 'Sourdough Panini', price: '350' },
        { src: '/latte-art.jpg', title: 'Signature Latte', price: '230' }
    ];

    return (
        <section id="menu" ref={sectionRef} className="section" style={{ backgroundColor: '#fff', padding: '4rem 0', overflow: 'hidden' }}>
            <div className="container">
                {/* Header */}
                <div className={`text-center menu-header ${isVisible ? 'isVisible' : ''}`} style={{ marginBottom: '2.5rem' }}>
                    <span style={{
                        fontFamily: 'var(--font-script)',
                        fontSize: '2.5rem',
                        color: 'var(--color-orange)',
                        display: 'block',
                        lineHeight: 1,
                    }}>
                        Taste
                    </span>
                    <h2 className="serif" style={{ fontSize: '2.2rem', marginTop: '0.3rem', color: '#1a1a1a' }}>
                        Curated Selection
                    </h2>
                    <div className="accent-line" style={{ width: '40px', height: '2px', backgroundColor: 'var(--color-orange)', margin: '1rem auto' }}></div>
                </div>

                {/* 4 Image Grid */}
                <div className="featured-menu-grid">
                    {featuredItems.map((item, idx) => (
                        <div
                            key={idx}
                            className={`menu-preview-card ${isVisible ? 'reveal' : ''}`}
                            style={{ transitionDelay: `${0.2 + idx * 0.1}s` }}
                        >
                            <div className="img-holder">
                                <img src={item.src} alt={item.title} />
                            </div>
                            <h4 className="serif menu-title">{item.title}</h4>
                        </div>
                    ))}
                </div>

                {/* View Full Menu Button */}
                <div className={`text-center menu-btn-wrapper ${isVisible ? 'isVisible' : ''}`} style={{ marginTop: '3.5rem' }}>
                    <Link to="/menu" className="view-menu-btn">
                        View Full Menu
                    </Link>
                </div>

                <style>{`
                    .menu-title {
                        margin-top: 0.8rem;
                        font-size: 1.1rem;
                    }
                    .menu-header {
                        opacity: 0;
                        transform: translateY(20px);
                        transition: all 0.8s cubic-bezier(0.23, 1, 0.32, 1);
                    }
                    .menu-header.isVisible {
                        opacity: 1;
                        transform: translateY(0);
                    }

                    .accent-line {
                        transform: scaleX(0);
                        transition: transform 0.8s cubic-bezier(0.23, 1, 0.32, 1) 0.5s;
                    }
                    .isVisible .accent-line {
                        transform: scaleX(1);
                    }

                    .featured-menu-grid {
                        display: grid;
                        grid-template-columns: repeat(auto-fit, minmax(250px, 1fr));
                        gap: 2rem;
                        max-width: 1200px;
                        margin: 0 auto;
                    }

                    .menu-preview-card {
                        text-align: center;
                        opacity: 0;
                        transform: translateY(30px);
                        transition: all 0.8s cubic-bezier(0.23, 1, 0.32, 1);
                    }
                    .menu-preview-card.reveal {
                        opacity: 1;
                        transform: translateY(0);
                        
                    }

                    .img-holder {
                        position: relative;
                        height: 320px;
                        overflow: hidden;
                        border-radius: 4px;
                        box-shadow: 0 10px 30px rgba(0,0,0,0.05);
                    }

                    .img-holder img {
                        width: 100%;
                        height: 100%;
                        object-fit: cover;
                        transition: transform 0.6s cubic-bezier(0.165, 0.84, 0.44, 1);
                    }

                    .menu-preview-card:hover img {
                        transform: scale(1.05);
                    }

                    .menu-btn-wrapper {
                        opacity: 0;
                        transform: scale(0.9);
                        transition: all 0.8s cubic-bezier(0.23, 1, 0.32, 1) 0.8s;
                    }
                    .menu-btn-wrapper.isVisible {
                        opacity: 1;
                        transform: scale(1);
                    }

                    .view-menu-btn {
                        display: inline-block;
                        padding: 0.8rem 2.2rem;
                        background-color: var(--color-orange);
                        color: white;
                        font-size: 0.75rem;
                        font-family: var(--font-sans);
                        text-transform: uppercase;
                        border-radius: 50px;
                        letter-spacing: 2px;
                        z-index: 1;
                        font-weight: 700;
                        transition: all 0.4s cubic-bezier(0.165, 0.84, 0.44, 1);
                        text-decoration: none;
                    }

                    .view-menu-btn:hover {
                        transform: translateY(-5px);
                        box-shadow: 0 15px 30px rgba(31, 31, 31, 0.2);
                        opacity: 1;
                        background-color: #1a1a1a;
                    }

                    .view-menu-btn:active {
                        transform: translateY(-2px);
                    }
                    
                    @media (max-width: 1024px) {
                        #menu { 
                            padding: 1rem 0 0 0 !important; 
                        }
                        .menu-header { 
                            margin-bottom: 0.5rem !important; 
                        }
                        .menu-header span { font-size: 2.2rem !important; }
                        .menu-header h2 { font-size: 2rem !important; }
                        .accent-line { margin: 0.2rem auto 0.5rem !important; }

                        .featured-menu-grid {
                            display: block !important;
                            gap: 0 !important;
                            width: 100% !important;
                        }

                        .menu-preview-card {
                            display: block !important;
                            width: 100% !important;
                            margin-bottom: 0.5rem !important; /* Absolute zero */
                            padding-bottom: 0.5rem !important;
                            text-align: center !important;
                            opacity: 1 !important;
                            transform: none !important;
                        }
                        
                        .img-holder { 
                            width: 100% !important;
                            height: 220px !important; 
                            margin-bottom: 0 !important;
                            border-radius: 4px !important;
                            display: block !important;
                            margin-bottom: 0.5rem !important;
                            box-shadow: none !important; 
                        }
                        
                        .menu-preview-card h4 { 
                            display: block !important;
                            width: 100% !important;
                            font-size: 1.25rem !important; 
                            line-height: 1.1 !important;
                            font-weight: 600 !important;
                            margin: 0 !important; /* Zero margin */
                            padding: 0 !important;
                        }

                        /* Target spacing between products specifically */
                        .menu-preview-card + .menu-preview-card {
                            margin-top: 0 !important;
                        }

                        .menu-btn-wrapper { margin-top: 1rem !important; }
                    }
                `}</style>
            </div>
        </section>
    );
};

export default MenuSection;

