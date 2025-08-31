import React, { useState } from 'react';

// Seus dados JSON estáticos
const dadosEstáticos = {
    "success": true,
    "data": [
        {
            "id": "123e4567-e89b-12d3-a456-426614174000",
            "nome": "João Silva Santos",
            "nome_social": "João Silva",
            "cpf": "123.456.789-00",
            "data_nascimento": "1985-03-15",
            "sexo": "masculino",
            "telefone": "+55 (11) 99999-8888",
            "email": "joao.silva@email.com",
            "status": "ativo",
            "created_at": "2024-01-15T10:30:00Z",
            "updated_at": "2024-02-20T14:45:00Z"
        }
    ],
    "pagination": {
        "current_page": 1,
        "per_page": 20,
        "total_pages": 5,
        "total_records": 95,
        "has_next": true,
        "has_previous": false
    }
};

function Table() {
  // Usamos useState para guardar os dados, o que é uma boa prática
  const [resposta, setResposta] = useState(dadosEstáticos);
  
  const { data: pacientes, pagination } = resposta;

  return (
    <>
      <div className="page-heading">
        <h3>Tabela de Pacientes</h3>
      </div>
      <div className="page-content">
        <section className="row">
          <div className="col-12">
            <div className="card">
              <div className="card-header">
                <h4 className="card-title">Pacientes Cadastrados</h4>
              </div>
              <div className="card-body">
                <div className="table-responsive">
                  <table className="table table-striped table-hover">
                    <thead>
                      <tr>
                        <th>Nome</th>
                        <th>CPF</th>
                        <th>Email</th>
                        <th>Telefone</th>
                        <th>Status</th>
                      </tr>
                    </thead>
                    <tbody>
                      {pacientes.length > 0 ? (
                        pacientes.map(paciente => (
                          <tr key={paciente.id}>
                            <td>{paciente.nome}</td>
                            <td>{paciente.cpf}</td>
                            <td>{paciente.email}</td>
                            <td>{paciente.telefone}</td>
                            <td>
                              <span className={`badge ${paciente.status === 'ativo' ? 'bg-success' : 'bg-danger'}`}>
                                {paciente.status}
                              </span>
                            </td>
                          </tr>
                        ))
                      ) : (
                        <tr>
                          <td colSpan="5" className="text-center">Nenhum paciente encontrado.</td>
                        </tr>
                      )}
                    </tbody>
                  </table>
                </div>
              </div>
            </div>
          </div>
        </section>
      </div>
    </>
  );
}

export default Table;