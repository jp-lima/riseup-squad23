import React from 'react'
import Agendamento from '../../pages/Agendamento'
import AgendamentosMes from './DadosConsultasMock'
const TabelaAgendamentoSemana = () => {

  let AgendamentosDesseMes = AgendamentosMes

  let AgendamentoSemana = AgendamentosDesseMes.semana1

  let AgendamentosdeSegunda = AgendamentoSemana.segunda
  let AgendamentosdeTerca = AgendamentoSemana.terca
  let AgendamentosdeQuarta = AgendamentoSemana.quarta
  let AgendamentosdeQuinta = AgendamentoSemana.quinta
  let AgendamentosdeSexta = AgendamentoSemana.sexta

  
  return (
    <div>

    <table>
      <tr>
        <th>Segunda</th>
        <th>Terça</th>
        <th>Quarta</th>
        <th>Quinta</th>
        <th>Sexta</th>
      </tr>

      {AgendamentosdeSegunda.map((horario, index) => (

        <tr key={index}>
          <td>{horario}</td>
          <td>{index}</td>
        </tr>
      ))}

    </table>

    </div>
  )
}

export default TabelaAgendamentoSemana