import React, { useEffect } from 'react';
import Navbar from '../components/Navbar';
import Footer from '../components/Footer';

const Reviews = () => {
    useEffect(() => {
        window.scrollTo(0, 0);
    }, []);

    // Real reviews from user
    const reviews = [
        {
            id: 1,
            name: "Lou Gasco",
            rating: 4,
            text: "An enclave of fun in Surat’s Piplod area with games and a decent menu. Great coffee, smoothies, and fruit bowls. Evenings are lively with board games. Good for small groups.",
            date: "2 days ago"
        },
        {
            id: 2,
            name: "Sia D",
            rating: 4,
            text: "A nice little joint for freshly brewed coffee. The place is always buzzing and never feels dull. Fun crowd, board games available, and a lovely ambience. Average service but overall happening.",
            date: "1 week ago"
        },
        {
            id: 3,
            name: "Swaad & Soul",
            rating: 4,
            text: "Coffee here is the highlight—americano and cappuccino were strong. Banana bread and walnut-date tea cake were excellent. Chill vibes, basic ambience, and fun board games.",
            date: "2 weeks ago"
        },
        {
            id: 4,
            name: "Sneha Chawla",
            rating: 5,
            text: "A cozy café with a great crowd and chill vibe. Tried soba noodles and grilled paneer salad—both fresh and tasty. Iced Americano was refreshing. Quick service and fully vegetarian.",
            date: "3 weeks ago"
        },
        {
            id: 5,
            name: "Krishna Kotwani",
            rating: 4,
            text: "Great Vietnamese coffee with generous quantity. The café gets crowded, and seating feels cramped at peak hours. Recommended mainly for coffee lovers.",
            date: "1 month ago"
        },
        {
            id: 6,
            name: "Abhi Rana",
            rating: 5,
            text: "Worth the long wait. Espresso was bold and balanced, Vietnamese coffee was smooth, and the Snow Cap cold brew was unique. Calm ambience with clear passion for coffee.",
            date: "1 month ago"
        }
    ];

    const StarRating = ({ rating }) => {
        return (
            <div style={{ color: 'var(--color-orange)', marginBottom: '0.5rem' }}>
                {[...Array(5)].map((_, i) => (
                    <span key={i} style={{ fontSize: '1.2rem' }}>
                        {i < rating ? '★' : '☆'}
                    </span>
                ))}
            </div>
        );
    };

    return (
        <div style={{ backgroundColor: '#fff', minHeight: '100vh' }}>
            <Navbar />

            <div className="container" style={{ padding: '5rem 0 2rem 0' }}> {/* Reduced top/bottom padding */}
                <div className="text-center" style={{ marginBottom: '1.5rem' }}> {/* Reduced margin */}
                    <span style={{
                        fontFamily: 'var(--font-script)',
                        fontSize: '1.5rem', // Reduced font size
                        color: 'var(--color-orange)',
                        display: 'block',
                        marginBottom: '0.25rem'
                    }}>
                        Community Love
                    </span>
                    <h1 className="serif" style={{ fontSize: '2.5rem', color: '#1a1a1a' }}> {/* Reduced font size */}
                        Kind Words
                    </h1>
                </div>

                <div style={{
                    display: 'grid',
                    gridTemplateColumns: 'repeat(auto-fill, minmax(280px, 1fr))', // Reduced min width to fit more
                    gap: '1rem' // Reduced gap
                }}>
                    {reviews.map(review => (
                        <div key={review.id} style={{
                            padding: '1rem', // Reduced padding
                            backgroundColor: '#fafafa',
                            borderRadius: '4px',
                            border: '1px solid #eaeaea',
                            transition: 'all 0.3s ease',
                            cursor: 'default'
                        }}
                            onMouseEnter={(e) => {
                                e.currentTarget.style.transform = 'translateY(-3px)'; // Subtle lift
                                e.currentTarget.style.borderColor = 'var(--color-orange)';
                                e.currentTarget.style.boxShadow = '0 5px 15px rgba(255, 85, 0, 0.1)';
                            }}
                            onMouseLeave={(e) => {
                                e.currentTarget.style.transform = 'translateY(0)';
                                e.currentTarget.style.borderColor = '#eaeaea';
                                e.currentTarget.style.boxShadow = 'none';
                            }}
                        >
                            <StarRating rating={review.rating} />
                            <p className="sans" style={{
                                fontSize: '0.9rem', // Reduced font size
                                lineHeight: '1.5',
                                color: '#444',
                                marginBottom: '1rem',
                                minHeight: '60px' // Reduced min height
                            }}>
                                "{review.text}"
                            </p>
                            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', borderTop: '1px solid #eee', paddingTop: '0.75rem' }}>
                                <span style={{ fontWeight: 700, fontFamily: 'var(--font-serif)', fontSize: '1rem' }}>{review.name}</span> {/* Reduced font size */}
                                <span style={{ fontSize: '0.75rem', color: '#888' }}>{review.date}</span>
                            </div>
                        </div>
                    ))}
                </div>
            </div>

            <Footer />
        </div>
    );
};

export default Reviews;
