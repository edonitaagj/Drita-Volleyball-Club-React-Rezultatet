import React from 'react';
import { Modal, Table } from 'react-bootstrap';

const MatchModal = ({ show, handleClose, match }) => {
  if (!match) return null;

  return (
    <Modal 
      show={show} 
      onHide={handleClose}
      centered
      size="lg"
    >
      <Modal.Header closeButton className="border-0">
        <Modal.Title className="w-100 text-center text-primary fw-bold">
          {match.teams}
        </Modal.Title>
      </Modal.Header>
      
      <Modal.Body>
        <div className="row mb-4">
          <div className="col-md-6 mb-3">
            <p className="mb-1"><strong className="text-primary">Data:</strong></p>
            <p>{match.date}</p>
          </div>
          <div className="col-md-6 mb-3">
            <p className="mb-1"><strong className="text-primary">Ora:</strong></p>
            <p>{match.time}</p>
          </div>
          <div className="col-md-6 mb-3">
            <p className="mb-1"><strong className="text-primary">Salla:</strong></p>
            <p>{match.hall}</p>
          </div>
          <div className="col-md-6 mb-3">
            <p className="mb-1"><strong className="text-primary">Ylli:</strong></p>
            <p>{match.star}</p>
          </div>
        </div>
        
        <h5 className="text-primary mb-3">Rezultati sipas seteve:</h5>
        <Table bordered className="text-center">
          <thead>
            <tr>
              <th style={{ backgroundColor: '#080853', color: 'white' }}>S1</th>
              <th style={{ backgroundColor: '#080853', color: 'white' }}>S2</th>
              <th style={{ backgroundColor: '#080853', color: 'white' }}>S3</th>
              <th style={{ backgroundColor: '#080853', color: 'white' }}>S4</th>
              <th style={{ backgroundColor: '#080853', color: 'white' }}>S5</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              {match.sets.map((set, index) => (
                <td key={index} className="fw-bold fs-5 text-danger py-3">
                  {set}
                </td>
              ))}
            </tr>
          </tbody>
        </Table>
      </Modal.Body>
      
      <Modal.Footer className="border-0">
        <button 
          className="btn btn-secondary" 
          onClick={handleClose}
        >
          Mbyll
        </button>
      </Modal.Footer>
    </Modal>
  );
};

export default MatchModal;