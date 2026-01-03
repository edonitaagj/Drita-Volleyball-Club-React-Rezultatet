import React, { useState } from 'react';
import { Container, Row, Col, Card, Button } from 'react-bootstrap';
import MatchModal from './MatchModal';

const MatchCards = () => {
  const [showModal, setShowModal] = useState(false);
  const [selectedMatch, setSelectedMatch] = useState(null);

  const matches = [
    { id: 1, teams: 'KV DRITA - KV PEJA', score: '3 - 1', date: '12 Tetor 2025', time: '18:00', hall: 'Bashkim Selishta', star: 'Dilon Latifaj', sets: ['25-20', '22-25', '25-18', '25-21', '-'] },
    { id: 2, teams: 'KV PRISHTINA - KV THERANDA', score: '3 - 0', date: '19 Tetor 2025', time: '17:00', hall: 'Salla e Sporteve, Mitrovicë', star: 'Filan Fisteku', sets: ['25-15', '25-19', '25-12', '-', '-'] },
    { id: 3, teams: 'KV VËLLAZNIMI - KV FERIZAJ', score: '2 - 3', date: '26 Tetor 2025', time: '19:00', hall: 'Bashkim Selishta', star: 'Filan Fisteku', sets: ['25-23', '20-25', '25-22', '18-25', '12-15'] },
    { id: 4, teams: 'KV SKËNDERBEU - KV DRITA', score: '3 - 2', date: '02 Nëntor 2025', time: '16:00', hall: "Salla '1 Tetori', Prishtinë", star: 'Erind Qalaj', sets: ['21-25', '25-23', '25-20', '23-25', '15-10'] },
    { id: 5, teams: 'KV PEJA - KV PRISHTINA', score: '3 - 2', date: '09 Nëntor 2025', time: '18:30', hall: 'Bashkim Selishta, Gjilan', star: 'Filan Fisteku', sets: ['25-27', '25-22', '20-25', '25-23', '15-13'] },
    { id: 6, teams: 'KV DRITA - KV VËLLAZNIMI', score: '3 - 0', date: '10 Nëntor 2024', time: '16:00', hall: "Salla '1 Tetori', Prishtinë", star: 'Ermal Maliqi', sets: ['25-10', '25-14', '25-18', '-', '-'] },
    { id: 7, teams: 'KV DRITA - KV THERANDA', score: '3 - 1', date: '20 Nëntor 2024', time: '18:30', hall: 'Salla e Sporteve', star: 'Erolind Kerqeli', sets: ['25-19', '21-25', '25-22', '25-20', '-'] },
    { id: 8, teams: 'KV FERIZAJ - KV DRITA', score: '2 - 3', date: '1 Dhjetor 2024', time: '19:00', hall: "Salla '1 Tetori', Prishtinë", star: 'Erion Murseli', sets: ['25-22', '25-20', '19-25', '21-25', '13-15'] },
  ];

  const handleShowDetails = (match) => {
    setSelectedMatch(match);
    setShowModal(true);
  };

  return (
    <>
      <section className="py-5" style={{ backgroundColor: '#001233' }}>
        <Container>
          <Row className="mb-4">
            <Col xs={12}>
              <h2 className="text-white text-center mb-5 fw-bold" style={{ fontSize: '2.5rem' }}>
                Tabela dhe Ndeshjet
              </h2>
            </Col>
          </Row>
          
          <Row>
            {matches.map((match) => (
              <Col key={match.id} xs={12} md={6} lg={4} xl={3} className="mb-4">
                <Card 
                  className="h-100 border-0 shadow-lg"
                  style={{ 
                    borderRadius: '15px',
                    borderBottom: '4px solid #080853',
                    transition: 'transform 0.3s ease, box-shadow 0.3s ease'
                  }}
                  onMouseEnter={(e) => e.currentTarget.style.transform = 'translateY(-10px)'}
                  onMouseLeave={(e) => e.currentTarget.style.transform = 'translateY(0)'}
                >
                  <Card.Body className="text-center d-flex flex-column">
                    <Card.Title className="text-primary fw-bold mb-3">
                      {match.teams}
                    </Card.Title>
                    
                    <div className="fs-1 fw-bold text-danger mb-3">
                      {match.score}
                    </div>
                    
                    <Button 
                      variant="primary" 
                      className="mt-auto"
                      style={{ backgroundColor: '#080853', borderColor: '#080853' }}
                      onClick={() => handleShowDetails(match)}
                    >
                      Detajet
                    </Button>
                  </Card.Body>
                </Card>
              </Col>
            ))}
          </Row>
        </Container>
      </section>

      <MatchModal 
        show={showModal} 
        handleClose={() => setShowModal(false)} 
        match={selectedMatch}
      />
    </>
  );
};

export default MatchCards;