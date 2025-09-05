import React from 'react';

// Este componente recebe uma função 'onAddDoctor' para avisar que o botão foi clicado
function DoctorList({ onAddPatient }) {
  return (
    <div className="card">
      <div className="card-header">
        <h4 className="card-title">Médicos</h4>
      </div>
      <div className="card-body">
        <p>Gerencie os médicos cadastrados no sistema.</p>
        <button className="btn btn-primary" onClick={onAddPatient}>
          <i className="bi bi-plus-circle"></i> Adicionar Médico
        </button>
      </div>
    </div>
  );
}

export default DoctorList;