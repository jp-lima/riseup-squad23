import React from 'react'

const TabelaAgendamentoDia = ({agendamentos, handleClickAgendamento}) => {



  return (
   <div>
  <table border="2">
    <thead>
      <tr>
        <th>Horário</th>
        <th>Paciente</th>
      </tr>
    </thead>

    <tbody>

    {agendamentos.map((agendamento) => (
      <tr key={agendamento.id} border='2' >
        <td>{agendamento.horario}</td>
        <td>
          
          <div onClick={() => handleClickAgendamento(agendamento)} >
           <p>{agendamento.medico}</p>
           <p>{agendamento.paciente}</p>
           <p>{agendamento.status}</p>
           <p>www</p>
           

          </div>

        </td>
      </tr>



    ))}



    </tbody>
  </table>
</div>

  )
}

export default TabelaAgendamentoDia