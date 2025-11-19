import React from 'react'

const Spinner = () => {
  return (
    <div>
           <div className="d-flex justify-content-center align-items-center" style={{ height: "100%" }}>
      <div className="spinner-border text-primary" role="status">
        <span className="visually-hidden">Carregando...</span>
      </div>
    </div>
    </div>
  )
}

export default Spinner