import React from 'react'

const CardConsulta = ( {DadosConsulta} ) => {
  return (
    <div>


      {DadosConsulta.status !== 'vazio'?
      <div> 
      <section>
        <p>8:20|GEAP| {DadosConsulta.medico}</p>
      </section>

      <section>
        <p>{DadosConsulta.paciente} - {DadosConsulta.motivo} - 23 anos</p>
      </section>
      </div>
      : 
      <div>
      </div>  
      
        }


    </div>
  )
}

export default CardConsulta