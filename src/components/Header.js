import React, { useState } from 'react';
import { Container, Navbar, Nav } from 'react-bootstrap';

const Header = () => {
  const [expanded, setExpanded] = useState(false);

  return (
    <Navbar 
      expand="lg" 
      className="navbar-dark position-absolute w-100" 
      style={{ 
        zIndex: 10, 
        backgroundColor: 'transparent',
        padding: '15px 0'
      }}
      expanded={expanded}
    >
      <Container>
        <Navbar.Brand href="/">
          <img 
            src="/images/Logo.png" 
            alt="KV Drita Logo" 
            style={{ height: '100px' }}
          />
        </Navbar.Brand>
        
        <Navbar.Toggle 
          aria-controls="basic-navbar-nav" 
          onClick={() => setExpanded(!expanded)}
          style={{ borderColor: 'white' }}
        />
        
        <Navbar.Collapse id="basic-navbar-nav">
          <Nav className="ms-auto">
            <Nav.Link href="/" className="active fw-bold mx-2" style={{ fontSize: '20px', color: 'white' }}>Kryefaqja</Nav.Link>
            <Nav.Link href="/historia" className="active fw-bold mx-2" style={{ fontSize: '20px', color: 'white' }}>Historia</Nav.Link>
            <Nav.Link href="/stafi" className="active fw-bold mx-2" style={{ fontSize: '20px', color: 'white' }}>Stafi</Nav.Link>
            <Nav.Link href="/lojtaret" className="active fw-bold mx-2" style={{ fontSize: '20px', color: 'white' }}>Lojtarët</Nav.Link>
            <Nav.Link href="/kampiveror" className="active fw-bold mx-2" style={{ fontSize: '20px', color: 'white' }}>Kampi veror</Nav.Link>
            <Nav.Link href="/tiketa" className="active fw-bold mx-2" style={{ fontSize: '20px', color: 'white' }}>Tiketa</Nav.Link>
            <Nav.Link href="/rezultatet" className="active fw-bold mx-2" style={{ fontSize: '20px', color: 'white' }}>Rezultate</Nav.Link>
            <Nav.Link href="/shop" className="active fw-bold mx-2" style={{ fontSize: '20px', color: 'white' }}>Dyqani</Nav.Link>
            <Nav.Link href="/sponsors" className="active fw-bold mx-2" style={{ fontSize: '20px', color: 'white' }}>Sponzorët</Nav.Link>
          </Nav>
        </Navbar.Collapse>
      </Container>
    </Navbar>
  );
};

export default Header;