'use client'
import React from 'react'

const products = [
    {
        title: "Handmade Woven Basket",
        image: "https://i.pinimg.com/1200x/21/6f/f5/216ff59e688a4566355b427bbe56cdf8.jpg",
        description: "Beautifully crafted woven baskets that combine functionality with rustic charm.",
        icon: "🧺"
    },
    {
        title: "Flower Pots",
        image: "https://i.pinimg.com/1200x/ff/5a/02/ff5a0252c7beae3e0fd3ea5ae926641d.jpg",
        description: "Elegant ceramic and terracotta pots designed to showcase your favorite plants.",
        icon: "🪴"
    },
    {
        title: "Wall Mirrors",
        image: "https://i.pinimg.com/736x/1a/9c/48/1a9c48fae45b49498b474d18bba6b1d2.jpg",
        description: "Stunning decorative mirrors that create the illusion of space while adding sophistication.",
        icon: "🪞"
    },
    {
        title: "Rugs & Carpets",
        image: "https://i.pinimg.com/736x/26/97/7e/26977e8b92c81f6e65e4be3e25b55e8e.jpg",
        description: "Premium quality rugs and carpets that bring warmth and comfort to your floors.",
        icon: "🏺"
    },
    {
        title: "Window Blinds",
        image: "https://i.pinimg.com/1200x/15/8d/9c/158d9c22c7bd3569ade10b758d16539b.jpg",
        description: "Functional and stylish window treatments that provide privacy and light control.",
        icon: "🪟"
    },
    {
        title: "Wall Art & Paintings",
        image: "https://i.pinimg.com/1200x/d8/ff/30/d8ff30f139581416cca7239f9601d181.jpg",
        description: "Curated collection of original artwork and prints to personalize your walls.",
        icon: "🖼️"
    },
    {
        title: "Vases",
        image: "https://i.pinimg.com/736x/a8/d7/90/a8d790e099ece690730219ba4e1d4c27.jpg",
        description: "Artistic vases crafted from ceramic, glass, and natural materials.",
        icon: "🏺"
    },
]

// Duplicate products for seamless infinite scroll
const duplicatedProducts = [...products, ...products, ...products]

export default function RunningSlider() {
    const sliderStyles = `
        .slider-container:hover .slider-track {
            animation-play-state: paused;
        }

        @keyframes scroll {
            0% {
                transform: translateX(0);
            }
            100% {
                transform: translateX(calc(-300px * ${products.length} - 20px * ${products.length}));
            }
        }
        
        .slider-track {
            animation: scroll 24s linear infinite;
        }
        
        @media (max-width: 768px) {
            .slider-card {
                min-width: 280px !important;
                height: 360px !important;
                padding: 18px !important;
            }
            
            .slider-track {
                gap: 15px !important;
            }
            
            @keyframes scroll {
                0% {
                    transform: translateX(0);
                }
                100% {
                    transform: translateX(calc(-280px * ${products.length} - 15px * ${products.length}));
                }
            }
        }

        @media (max-width: 480px) {
            .slider-card {
                min-width: 250px !important;
                height: 340px !important;
                padding: 15px !important;
            }
            
            .slider-track {
                gap: 12px !important;
            }
            
            @keyframes scroll {
                0% {
                    transform: translateX(0);
                }
                100% {
                    transform: translateX(calc(-250px * ${products.length} - 12px * ${products.length}));
                }
            }
        }
    `;

    return (
      <section 
    style={{
        padding: '80px 0',
        background: 'linear-gradient(135deg, #F4ECE2 0%, #F7F2EA 50%, #F0E6D8 100%)',
        position: 'relative',
        overflow: 'hidden'
    }}
>
    <style dangerouslySetInnerHTML={{ __html: `
        .slider-container:hover .slider-track {
            animation-play-state: paused;
        }

        @keyframes scroll {
            0% { transform: translateX(0); }
            100% { transform: translateX(calc(-280px * ${duplicatedProducts.length} - 15px * ${duplicatedProducts.length})); }
        }

        .slider-track {
            animation: scroll 25s linear infinite;
        }

        .slider-card {
  min-width: 220px;   /* desktop */
  height: 300px;
}

@media (max-width: 768px) {
  .slider-card {
    min-width: 180px !important;   /* tablet */
    height: 260px !important;
    padding: 14px !important;
  }
}

@media (max-width: 480px) {
  .slider-card {
    min-width: 150px !important;   /* mobile */
    height: 220px !important;
    padding: 10px !important;
  }

  .slider-card h3 {
    font-size: 0.9rem !important;
  }

  .slider-card p {
    font-size: 0.75rem !important;
  }
}

        }
    ` }} />

    {/* Background Circles */}
    <div style={{
        position: 'absolute',
        top: '10%',
        left: '5%',
        width: '120px',
        height: '120px',
        background: 'rgba(214, 167, 154, 0.1)',
        borderRadius: '50%',
    }}></div>
    <div style={{
        position: 'absolute',
        bottom: '20%',
        right: '8%',
        width: '180px',
        height: '180px',
        background: 'rgba(214, 167, 154, 0.08)',
        borderRadius: '50%',
    }}></div>

    <div style={{ maxWidth: '100%', margin: '0 auto', position: 'relative', zIndex: 2 }}>
        {/* Header */}
        <div style={{ textAlign: 'center', marginBottom: '40px', padding: '0 20px' }}>
            <div style={{ fontSize: '3rem', marginBottom: '15px' }}>🏠</div>
            <h2 style={{
                fontSize: 'clamp(2rem, 5vw, 3rem)',
                fontWeight: '800',
                background: 'linear-gradient(45deg, #8B4513, #D6A79A, #A0522D)',
                WebkitBackgroundClip: 'text',
                WebkitTextFillColor: 'transparent',
                marginBottom: '20px',
                fontFamily: '"Inter", sans-serif',
                letterSpacing: '-1px'
            }}>Our Collection</h2>
            <p style={{
                fontSize: '1rem',
                color: '#8B4513',
                maxWidth: '500px',
                margin: '0 auto',
                lineHeight: '1.5',
                opacity: 0.9
            }}>Discover our curated collection of premium home decor items</p>
        </div>

        {/* Slider */}
        <div className="slider-container" style={{ width: '100%', overflow: 'hidden', position: 'relative' }}>
            <div className="slider-track" style={{ display: 'flex', gap: '15px', width: 'fit-content' }}>
                {duplicatedProducts.map((product, index) => (
                    <div 
                        key={index}
                        className=""
                        style={{
                            background: 'linear-gradient(135deg, #D6A79A 0%, #C4928A 50%, #B5857A 100%)',
                            borderRadius: '16px',
                            padding: '10px',
                            display: 'flex',
                            flexDirection: 'column',
                            position: 'relative',
                            overflow: 'hidden',
                            boxShadow: '0 8px 24px rgba(214, 167, 154, 0.15)',
                            border: '1px solid rgba(244, 236, 226, 0.2)',
                            transition: 'transform 0.3s ease',
                            flexShrink: 0
                        }}
                        onMouseEnter={(e) => e.currentTarget.style.transform = 'translateY(-8px)'}
                        onMouseLeave={(e) => e.currentTarget.style.transform = 'translateY(0px)'}
                    >
                        {/* Icon Badge */}
                        <div style={{
                            position: 'absolute',
                            top: '15px',
                            right: '15px',
                            width: '40px',
                            height: '40px',
                            background: 'rgba(244, 236, 226, 0.9)',
                            borderRadius: '12px',
                            display: 'flex',
                            alignItems: 'center',
                            justifyContent: 'center',
                            fontSize: '1.2rem'
                        }}>{product.icon}</div>

                        {/* Image */}
                        <div style={{
                            width: '100%',
                            height: '380px',
                            borderRadius: '8px',
                            overflow: 'hidden',
                            marginBottom: '12px',
                            border: '2px solid rgba(244, 236, 226, 0.3)'
                        }}>
                            <img src={product.image} alt={product.title} style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
                        </div>

                        {/* Text */}
                        <h3 style={{
                            fontSize: '1.1rem',
                            fontWeight: '700',
                            color: '#F4ECE2',
                            marginBottom: '8px'
                        }}>{product.title}</h3>
                        <p style={{
                            fontSize: '0.9rem',
                            color: 'rgba(244, 236, 226, 0.9)',
                            lineHeight: '1.4',
                            margin: 0
                        }}>{product.description}</p>
                    </div>
                ))}
            </div>
        </div>

        {/* Gradient Fade */}
        <div style={{
            position: 'absolute', top: 0, left: 0, width: '80px', height: '100%',
            background: 'linear-gradient(to right, #F4ECE2, transparent)', zIndex: 5, pointerEvents: 'none'
        }}></div>
        <div style={{
            position: 'absolute', top: 0, right: 0, width: '80px', height: '100%',
            background: 'linear-gradient(to left, #F4ECE2, transparent)', zIndex: 5, pointerEvents: 'none'
        }}></div>
    </div>
</section>

    )
}