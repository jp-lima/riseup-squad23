import React, { useState, useEffect } from 'react';


function Table( {setCurrentPage, setPatientID}) {



    // Função para excluir paciente
  const deletePatient = async (id) =>  {

    const requestOptionsDelete = {method: 'DELETE',redirect:'follow' };
        


    if (!window.confirm('Tem certeza que deseja excluir este paciente?')) return;

    const response = await fetch(`https://mock.apidog.com/m1/1053378-0-default/pacientes/${id}`, requestOptionsDelete)
    .then(response => response.text())
    .then(mensage => console.log(mensage))
    .catch(error => console.log('Deu problema', error))

    

  }

  const onChange = (e, id) => {
    let value = e.target.value
    
    console.log(e.target.value)

    if(value === 'verdetalhes'){
      setPatientID(id);
      setCurrentPage('details-page-paciente')
    }

    if(value === 'editar'){
      setPatientID(id);
      setCurrentPage('edit-page-paciente')
    }
    
    if(value === 'excluir'){
      console.log(`Excluir ${id}`)
      deletePatient(id)
      
    }

  }
        
      

     

  
  //const [resposta, setResposta] = useState(dadosEstáticos);
  
  //const { data: pacientes, pagination } = resposta;

  let [pacientes, setPacientes] = useState([])

  var requestOptions = {
    method:'GET',
    redirect:'follow'
  }

useEffect(() => {
  console.log('hsjduhdeu')
  fetch('https://mock.apidog.com/m1/1053378-0-default/pacientes', requestOptions)
  .then(response =>  response.json())
  .then(result => setPacientes(result['data']))
  
  .catch(error => console.log('Erro para encontrar pacientes no banco de dados', error))}, [])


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
                        <th>Opções</th>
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

                          <td>  
                            <select name="" id="" onChange={(e) => onChange(e,paciente.id)}>
                              <option value="">:</option>
                              <option value="verdetalhes">Ver detalhes</option>
                              <option value="editar">Editar</option>
                           <option value="excluir">Excluir</option>
                            </select></td>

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