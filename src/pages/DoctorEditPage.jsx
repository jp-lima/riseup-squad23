// import React from 'react'

// import DoctorForm from '../components/doctors/DoctorForm'

// import {useEffect, useState} from 'react'

// const EditPage = ( {id}) => {

//   const [PatientToPUT, setPatientPUT] = useState({})

//   var requestOptions = {
//    method: 'GET',
//    redirect: 'follow'
// };

// useEffect(() => {


// fetch(`https://mock.apidog.com/m1/1053378-0-default/pacientes/${id}`, requestOptions)
//   .then(response => response.json())
//   .then(result => result.data)
//   .then(data => console.log(data))
//   .catch(error => console.log('error', error));
    
// }, [])
//   const HandlePutPatient = () => {

//     console.log('médico atualizado')

//   }


//   return (

//     <div>
    
//     <button>Voltar para lista sem salvar</button>

    

//     <PatientForm
//     onSave={HandlePutPatient}
//     onCancel={console.log('Não atualizar')}
//     PatientDict={PatientToPUT}
    
//     />
    
//     </div>
//   )
// }

// export default EditPage