'use client';
import React from 'react';

const companies = [
  'https://cdn.ddecor.com/media/logo/stores/1/DDecor_svg-png_1_.png',
  'https://www.sansaar.co.in/static/media/sansaar-logo.e2ac86e14d166cf77906.png',
  'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRNy4sYcg8ormSzMAKQQs_XYPCQP-WjPpK-Ww&s',
  'https://sarom.info/assets/img/logo/SaromLogoBlack.svg',
  'https://m.media-amazon.com/images/S/abs-image-upload-na/c/AmazonStores/A21TJRUUN4KGV/fffe0e611775ea7a6788c007d910e601.w3824.h1898.png',
  'https://toppng.com/uploads/preview/king-koil-mattress-logo-king-koil-logo-11562940344dqhyodofl7.png',
  'https://images.seeklogo.com/logo-png/53/3/sleepwell-logo-png_seeklogo-536675.png',
  'https://www.tynorstore.com/media/catalog/category/MicrosoftTeams-image_5__1.png',
  'https://upload.wikimedia.org/wikipedia/commons/thumb/7/78/Somfy_logo.svg/1200px-Somfy_logo.svg.png',
  'https://www.greenlamindustries.com/brand-logos/Greenlam-Logo-big.png',
  'https://framerusercontent.com/images/3Zm7NU1QxD3rhhvJuDDu0xTY.jpg?scale-down-to=1024',
  'https://www.nesterra.com/pub/media/logo/stores/2/header-logo.png'
];

export default function Slider() {
  return (
    <div 
      style={{
        position: 'relative',
        padding: '64px 24px',
        background: 'linear-gradient(135deg, #F4ECE2 0%, #C88C82 50%, #D6A799 100%)',
        overflow: 'hidden',
        minHeight: '400px'
      }}
    >
      <div 
        style={{
          position: 'absolute',
          inset: 0,
          background: 'radial-gradient(ellipse at center, rgba(200, 140, 130, 0.15) 0%, transparent 70%)',
          pointerEvents: 'none'
        }}
      />
      
      <div 
        style={{
          position: 'absolute',
          top: '25%',
          left: '25%',
          width: '8px',
          height: '8px',
          background: 'rgba(200, 140, 130, 0.3)',
          borderRadius: '50%',
          animation: 'pulse 2s infinite'
        }}
      />
      <div 
        style={{
          position: 'absolute',
          top: '75%',
          right: '33%',
          width: '4px',
          height: '4px',
          background: 'rgba(214, 167, 153, 0.4)',
          borderRadius: '50%',
          animation: 'ping 1s infinite',
          animationDelay: '1s'
        }}
      />

      <style>
        {`
          @keyframes infiniteScroll {
            0% { transform: translateX(0); }
            100% { transform: translateX(-50%); }
          }
          @keyframes fadeInUp {
            0% { opacity: 0; transform: translateY(30px); }
            100% { opacity: 1; transform: translateY(0); }
          }
          @keyframes pulse {
            0%, 100% { opacity: 1; }
            50% { opacity: 0.5; }
          }
          @keyframes ping {
            75%, 100% { transform: scale(2); opacity: 0; }
          }
          .scroll-container {
            animation: infiniteScroll 35s linear infinite;
          }
          .logo-hover {
            transition: all 0.3s cubic-bezier(0.4, 0, 0.2, 1);
          }
          .logo-hover:hover {
            transform: translateY(-8px) scale(1.1);
            filter: brightness(1.15) drop-shadow(0 10px 20px rgba(200, 140, 130, 0.4));
          }
          .glow-effect {
            transition: opacity 0.5s ease;
            opacity: 0;
          }
          .logo-container:hover .glow-effect {
            opacity: 1;
          }
          .logo-image {
            filter: brightness(0.95) contrast(1.05) saturate(0.9);
            transition: all 0.3s ease;
          }
          .logo-container:hover .logo-image {
            filter: brightness(1.1) contrast(1.1) saturate(1);
          }
        `}
      </style>

      <div style={{ position: 'relative', maxWidth: '1280px', margin: '0 auto' }}>
        <div 
          style={{
            textAlign: 'center',
            marginBottom: '64px',
            animation: 'fadeInUp 0.8s ease-out forwards'
          }}
        >
          <div style={{ display: 'inline-block' }}>
            <span 
              style={{
                fontSize: '14px',
                fontWeight: '600',
                color: '#C88C82',
                letterSpacing: '0.1em',
                textTransform: 'uppercase',
                marginBottom: '8px',
                display: 'block'
              }}
            >
              Trusted Partners
            </span>
            <h1 
              style={{
                fontSize: 'clamp(2rem, 5vw, 4rem)',
                fontWeight: 'bold',
                background: 'linear-gradient(135deg, #F4ECE2 0%, #D6A799 100%)',
                WebkitBackgroundClip: 'text',
                WebkitTextFillColor: 'transparent',
                backgroundClip: 'text',
                lineHeight: '1.1',
                marginBottom: '24px'
              }}
            >
              Innovating with
              <br />
              <span 
                style={{
                  background: 'linear-gradient(135deg, #F4ECE2 0%, #D6A799 100%)',
                  WebkitBackgroundClip: 'text',
                  WebkitTextFillColor: 'transparent',
                  backgroundClip: 'text'
                }}
              >
                Global Brands
              </span>
            </h1>
            <div 
              style={{
                width: '96px',
                height: '4px',
                background: 'linear-gradient(90deg, #C88C82 0%, #D6A799 100%)',
                margin: '0 auto',
                borderRadius: '2px'
              }}
            />
          </div>
        </div>

        <div style={{ position: 'relative' }}>
          <div 
            style={{
              position: 'absolute',
              left: 0,
              top: 0,
              width: '128px',
              height: '100%',
              background: 'linear-gradient(90deg, #F4ECE2 0%, rgba(244, 236, 226, 0.8) 50%, transparent 100%)',
              zIndex: 10,
              pointerEvents: 'none'
            }}
          />
          <div 
            style={{
              position: 'absolute',
              right: 0,
              top: 0,
              width: '128px',
              height: '100%',
              background: 'linear-gradient(270deg, #F4ECE2 0%, rgba(244, 236, 226, 0.8) 50%, transparent 100%)',
              zIndex: 10,
              pointerEvents: 'none'
            }}
          />
          
          <div style={{ overflow: 'hidden', padding: '30px 0' }}>
            <div 
              className="scroll-container"
              style={{
                display: 'flex',
                alignItems: 'center',
                width: 'max-content'
              }}
            >
              {[...companies, ...companies, ...companies].map((company, index) => (
                <div key={index} style={{ flexShrink: 0, margin: '0 32px' }}>
                  <div className="logo-hover logo-container" style={{ position: 'relative', cursor: 'pointer' }}>
                    <div 
                      className="glow-effect"
                      style={{
                        position: 'absolute',
                        inset: 0,
                        background: 'linear-gradient(135deg, rgba(200, 140, 130, 0.25) 0%, rgba(214, 167, 153, 0.25) 100%)',
                        borderRadius: '16px',
                        filter: 'blur(20px)'
                      }}
                    />
                    
                    <div 
                      style={{
                        position: 'relative',
                        background: 'rgba(244, 236, 226, 0.7)',
                        backdropFilter: 'blur(10px)',
                        border: '1px solid rgba(200, 140, 130, 0.3)',
                        borderRadius: '16px',
                        padding: '24px',
                        transition: 'all 0.3s ease'
                      }}
                    >
                      <img
                        src={company}
                        alt={`Partner ${index + 1}`}
                        className="logo-image"
                        style={{
                          height: '64px',
                          width: 'auto',
                          maxWidth: '120px',
                          objectFit: 'contain'
                        }}
                      />
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>

        <div 
          style={{
            textAlign: 'center',
            marginTop: '48px',
            animation: 'fadeInUp 0.8s ease-out forwards',
            animationDelay: '0.2s',
            opacity: 0,
            animationFillMode: 'both'
          }}
        >
          <p 
            style={{
              color: '#fff',
              fontSize: '14px',
              letterSpacing: '0.05em'
            }}
          >
            Trusted by industry leaders worldwide
          </p>
          <div 
            style={{
              display: 'flex',
              justifyContent: 'center',
              alignItems: 'center',
              marginTop: '16px',
              gap: '8px'
            }}
          >
            <div style={{ width: '8px', height: '8px', background: '#C88C82', borderRadius: '50%', animation: 'pulse 2s infinite' }} />
            <div style={{ width: '8px', height: '8px', background: '#D6A799', borderRadius: '50%', animation: 'pulse 2s infinite', animationDelay: '0.5s' }} />
            <div style={{ width: '8px', height: '8px', background: '#F4ECE2', borderRadius: '50%', animation: 'pulse 2s infinite', animationDelay: '1s' }} />
          </div>
        </div>
      </div>
    </div>
  );
}
