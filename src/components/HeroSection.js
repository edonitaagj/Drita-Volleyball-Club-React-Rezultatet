import React from 'react';
import { Container, Row, Col } from 'react-bootstrap';

const HeroSection = () => {
  return (
    <section 
      className="hero-section position-relative overflow-hidden"
      style={{ 
        height: '90vh',
        minHeight: '650px'
      }}
    >
      {/* Parallax Background */}
      <div 
        className="parallax-bg position-absolute top-0 start-0 w-100 h-100"
        style={{
          backgroundImage: "url('https://images.unsplash.com/photo-1612872087720-bb876e2e67d1?q=80&w=2000&auto=format&fit=crop')",
          backgroundSize: 'cover',
          backgroundPosition: 'center',
          zIndex: 1
        }}
      ></div>
      
      {/* Overlay */}
      <div 
        className="hero-overlay position-absolute top-0 start-0 w-100 h-100"
        style={{
          background: 'linear-gradient(90deg, rgba(0,18,51,0.95) 0%, rgba(0,18,51,0.7) 60%, rgba(0,18,51,1) 100%)',
          zIndex: 2
        }}
      ></div>
      
      {/* Content */}
      <Container className="position-relative z-3 h-100 d-flex align-items-center justify-content-center">
        <Row className="justify-content-center">
          <Col xs={12} className="text-center">
            <h1 className="text-white fw-bold mb-3" style={{ fontSize: '70px' }}>
              REZULTATET ZYRTARE
            </h1>
            <p className="text-warning fs-4">
              Sezoni 2024/2025
            </p>
          </Col>
        </Row>
      </Container>
    </section>
  );
};

export default HeroSection;