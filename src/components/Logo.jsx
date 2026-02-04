import React from 'react';

const Logo = ({ size = '2rem', color = 'inherit' }) => {
    // Proportions matching the reference: P, Custom A, K, I, K, I
    const height = parseFloat(size);
    const strokeWidth = height * 0.08; // Thickness relative to height

    const style = {
        display: 'inline-flex',
        alignItems: 'baseline',
        gap: `${height * 0.15}px`, // Slight gap between letters
        height: size,
        color: color,
        fontFamily: "'Outfit', sans-serif", // Using our geometric sans
        fontWeight: 600,
        fontSize: size,
        lineHeight: 1,
        userSelect: 'none',
    };

    // Custom 'A' component
    const CustomA = () => (
        <div style={{
            position: 'relative',
            width: `${height * 0.6}px`,
            height: size,
            display: 'flex',
            justifyContent: 'center',
            alignItems: 'flex-end',
        }}>
            {/* Top Bar */}
            <div style={{
                position: 'absolute',
                top: 0,
                left: 0,
                width: '100%',
                height: `${strokeWidth}px`,
                backgroundColor: 'currentColor',
            }}></div>

            {/* Left Leg */}
            <div style={{
                position: 'absolute',
                height: '100%',
                width: `${strokeWidth}px`,
                backgroundColor: 'currentColor',
                transform: 'rotate(18deg)',
                transformOrigin: 'top center',
                left: '50%',
                top: `${strokeWidth}px` // Start below top bar
            }}></div>

            {/* Right Leg */}
            <div style={{
                position: 'absolute',
                height: '100%',
                width: `${strokeWidth}px`,
                backgroundColor: 'currentColor',
                transform: 'rotate(-18deg)',
                transformOrigin: 'top center',
                left: '50%',
                top: `${strokeWidth}px`
            }}></div>
        </div>
    );

    // Simple text for standard letters, but we might want to construct them to match stroke exactly if font differs.
    // For now, blending Font letters P, K, I with custom A is risky if weights mismatch.
    // Let's rely on the font 'Outfit' for P, K, I as it matches the geometric style well.
    // But we need to replace the 'A'.

    return (
        <div className="logo-container" style={style}>
            <span>P</span>
            <span style={{ margin: '0 2px' }}>
                {/* Visual approximation of the Custom A: Inverted V with Overline */}
                <span style={{
                    display: 'inline-block',
                    borderTop: `${strokeWidth}px solid currentColor`,
                    paddingTop: '2px',
                    position: 'relative',
                    top: '-0.05em'
                }}>
                    <span style={{ fontFamily: 'sans-serif', fontSize: '0.9em' }}>Λ</span>
                </span>
            </span>
            <span>K</span>
            <span>I</span>
            <span>K</span>
            <span>I</span>
        </div>
    );
};

// Simplified Version relying on Character Substitution which is robust
const SimpleLogo = ({ className, style }) => {
    return (
        <span className={className} style={{ ...style, fontFamily: "'Outfit', sans-serif", letterSpacing: '0.1em', fontWeight: 600 }}>
            P<span style={{ textDecoration: 'overline', display: 'inline-block' }}>Λ</span>KIKI
        </span>
    );
};

export default SimpleLogo;
