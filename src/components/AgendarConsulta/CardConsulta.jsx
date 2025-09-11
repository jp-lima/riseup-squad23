import React from 'react'

const CardConsulta = ( {DadosConsulta} ) => {
  return (
    <div >


      {DadosConsulta.status !== 'vazio'?
      <div className='cardconsulta'> 
      <section className='cardconsulta-infosecundaria'>
        <p>{DadosConsulta.horario}|GEAP| {DadosConsulta.medico}</p>
      </section>

      <section className='cardconsulta-infoprimaria'>
        <p>{DadosConsulta.paciente} - {DadosConsulta.motivo} - 23 anos</p>
      </section>
      </div>
      : 
     null
      
        }


    </div>
  )
}

export default CardConsulta