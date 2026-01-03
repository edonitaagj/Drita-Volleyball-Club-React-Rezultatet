import React from 'react';
import { Container, Row, Col } from 'react-bootstrap';

const Footer = () => {
  return (
     <footer className="py-5" style={{ backgroundColor: '#001F3F', color: 'white' }}>
      <Container>
        <Row>
          <Col lg={3} md={6} className="mb-4">
            <img 
              src="../images/Logo.png" 
              alt="Klubi Drita" 
              className="mb-3"
              style={{ height: '80px' }}
            />
            <p style={{ color: 'white' }}>
              Klubi Drita është një klub profesionist voljebolli me qendër në Gjilan Kosovë.
            </p>
            <div className="d-flex gap-3 mt-3">
              <a href="https://www.facebook.com/kvdrita.m" className="text-white">
                <img src="../images/facebook.png" alt="Facebook" style={{ height: '30px' }} />
              </a>
              <a href="https://www.instagram.com/kvdrita.m/" className="text-white">
                <img src="../images/instagram.png" alt="Instagram" style={{ height: '30px' }} />
              </a>
            </div>
          </Col>
          
          <Col lg={3} md={6} className="mb-4">
            <h5 className="mb-3">Lidhjet e Shpejta</h5>
            <ul className="list-unstyled">
              <li className="mb-2"><a href="/" className="text-white text-decoration-none">Kryefaqja</a></li>
              <li className="mb-2"><a href="/historia" className="text-white text-decoration-none">Historia</a></li>
              <li className="mb-2"><a href="/stafi" className="text-white text-decoration-none">Stafi</a></li>
              <li className="mb-2"><a href="/lojtaret" className="text-white text-decoration-none">Lojtarët</a></li>
            </ul>
          </Col>
          
          <Col lg={3} md={6} className="mb-4">
            <h5 className="mb-3">Faqe të tjera</h5>
            <ul className="list-unstyled">
              <li className="mb-2"><a href="/kampiveror" className="text-white text-decoration-none">Kampi veror</a></li>
              <li className="mb-2"><a href="/rezultatet" className="text-white text-decoration-none">Rezultate</a></li>
              <li className="mb-2"><a href="/shop" className="text-white text-decoration-none">Dyqani</a></li>
              <li className="mb-2"><a href="/tiketa" className="text-white text-decoration-none">Tiketa</a></li>
            </ul>
          </Col>
          
          <Col lg={3} md={6} className="mb-4">
            <h5 className="mb-3">Kontakti</h5>
            <p className="mb-2">
              <span className="text-primary">📍</span> Palestra sportive - Gjilan<br />
              Gjilan / Kosovë
            </p>
            <p className="mb-2">
              <span className="text-primary">📞</span> +383 49 150 014
            </p>
            <p className="mb-2">
              <span className="text-primary">✉️</span> klubidrita@gmail.com
            </p>
          </Col>
        </Row>
        
        <Row className="mt-4 pt-4 border-top border-secondary">
          <Col xs={12}>
            <p className="text-center " style={{ color: 'white' }}>
              Copyright © 2024. All rights reserved.
            </p>
          </Col>
        </Row>
      </Container>
    </footer>
  );
};

export default Footer;