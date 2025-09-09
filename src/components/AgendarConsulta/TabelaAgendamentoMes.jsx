import React from 'react'
import AgendamentosMes from './DadosConsultasMock'
import dayjs from "dayjs"

const TabelaAgendamentoMes = ({ListarDiasdoMes}) => {

  const agendamentosMes = [0,1,2,3,4,5]

  



    const dataHoje = dayjs()
    const AnoAtual = dataHoje.year()

    const mes = dataHoje.month() + 1

    let ListaDiasDatas = ListarDiasdoMes(AnoAtual, mes)

    console.log(ListaDiasDatas)

   let segundas = ListaDiasDatas[0];
   let tercas = ListaDiasDatas[1];
   let quartas = ListaDiasDatas[2];
   let quintas = ListaDiasDatas[3];
   let sextas = ListaDiasDatas[4]
  
  return (
    <div>
        <table>
            <tr>
                <th>Seg</th>
                <th>Ter</th>
                <th>Qua</th>
                <th>Qui</th>
                <th>Sex</th>
            </tr>

            {agendamentosMes.map((semana, index) => (
              
              <tr key={semana}>
                <td>{segundas[semana]}</td>
                <td>{tercas[semana]}</td>
                <td>{quartas[semana]}</td>
                <td>{quintas[semana]}</td>
                <td>{sextas[semana]}</td>                
              </tr>
            ))}


        </table>

    </div>
  )
}

export default TabelaAgendamentoMes