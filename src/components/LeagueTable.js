import React, { useState } from 'react';
import { Container, Row, Col, Table, Form } from 'react-bootstrap';

const LeagueTable = () => {
  const [searchTerm, setSearchTerm] = useState('');
  
  const tableData = [
    { position: 1, team: 'KV DRITA', logo: '../images/logo-drita.png', matches: 12, wins: 11, losses: 1, points: 32, isFavorite: true },
    { position: 2, team: 'KV SKËNDERBEU', logo: '../images/skenderbeu-logo.png', matches: 12, wins: 9, losses: 3, points: 26 },
    { position: 3, team: 'KV PEJA', logo: '../images/peja-logo.webp', matches: 12, wins: 8, losses: 4, points: 23 },
    { position: 4, team: 'KV PRISHTINA', logo: '../images/prishtina-logo.png', matches: 12, wins: 7, losses: 5, points: 20 },
    { position: 5, team: 'KV FERIZAJ', logo: '../images/ferizaj-logo.png', matches: 12, wins: 5, losses: 7, points: 16 },
    { position: 6, team: 'KV THERANDA', logo: '../images/theranda-logo.webp', matches: 12, wins: 4, losses: 8, points: 13 },
    { position: 7, team: 'KV LUBOTENI', logo: '../images/luboteni-logo.png', matches: 12, wins: 3, losses: 9, points: 9 },
    { position: 8, team: 'KV VËLLAZNIMI', logo: '../images/vllaznimi-logo.jpg', matches: 12, wins: 1, losses: 11, points: 5 },
  ];

  const filteredData = tableData.filter(team => 
    team.team.toLowerCase().includes(searchTerm.toLowerCase())
  );

  return (
    <section className="py-5" style={{ backgroundColor: '#001233' }}>
      <Container>
        <Row className="mb-4">
          <Col xs={12}>
            <h2 className="text-white text-center mb-5 fw-bold" style={{ fontSize: '2.5rem' }}>
              Renditja Tabelare
            </h2>
          </Col>
          
          <Col xs={12} md={6} lg={4} className="mx-auto mb-4">
            <Form.Control
              type="text"
              placeholder="Kërko ekipin..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="form-control-lg"
              style={{ borderRadius: '8px', border: '2px solid #ddd' }}
            />
          </Col>
        </Row>
        
        <Row>
          <Col xs={12}>
            <div className="bg-white p-4 rounded-3 shadow">
              <Table responsive hover className="mb-0">
                <thead>
                  <tr>
                    <th className="text-primary">Pozita</th>
                    <th className="text-primary">Klubi</th>
                    <th className="text-primary">Ndeshje</th>
                    <th className="text-primary">Fitore</th>
                    <th className="text-primary">Humbje</th>
                    <th className="text-primary">Pikë</th>
                  </tr>
                </thead>
                <tbody>
                  {filteredData.map((team, index) => (
                    <tr 
                      key={index} 
                      className={team.isFavorite ? 'table-primary fw-bold' : ''}
                    >
                      <td>{team.position}</td>
                      <td>
                        <img 
                          src={team.logo} 
                          alt={team.team} 
                          style={{ width: '20px', marginRight: '10px' }}
                        />
                        {team.team}
                      </td>
                      <td>{team.matches}</td>
                      <td>{team.wins}</td>
                      <td>{team.losses}</td>
                      <td className="fw-bold">{team.points}</td>
                    </tr>
                  ))}
                </tbody>
              </Table>
            </div>
          </Col>
        </Row>
      </Container>
    </section>
  );
};

export default LeagueTable;