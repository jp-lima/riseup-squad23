import API_KEY from '../apiKeys';

const GetDoctorByID = async (ID, authHeader) => {
  const myHeaders = new Headers();
  myHeaders.append('apikey', API_KEY);
  if (authHeader) myHeaders.append('Authorization', authHeader);

  const requestOptions = {
    method: 'GET',
    redirect: 'follow',
    headers: myHeaders,
  };

  const res = await fetch(
    `https://yuanqfswhberkoevtmfr.supabase.co/rest/v1/doctors?id=eq.${ID}`,
    requestOptions
  );
  const DictMedico = await res.json();
  return DictMedico;
};

const GetAllDoctors = async (authHeader) => {
  const myHeaders = new Headers();
  myHeaders.append('apikey', API_KEY);
  if (authHeader) myHeaders.append('Authorization', authHeader);

  const requestOptions = {
    method: 'GET',
    headers: myHeaders,
    redirect: 'follow',
  };

  
  const result = await fetch(
    'https://yuanqfswhberkoevtmfr.supabase.co/rest/v1/doctors?select=id,full_name,crm&limit=500',
    requestOptions
  );
  const DictMedicos = await result.json();
  return DictMedicos;
};

const GetDoctorByName = async (nome, authHeader) => {
  const Medicos = await GetAllDoctors(authHeader);

  for (let i = 0; i < Medicos.length; i++) {
    if (Medicos[i].full_name === nome) {
      console.log('Médico encontrado:', Medicos[i]);
      return Medicos[i];
    }
  }

  console.log('Nenhum médico encontrado com o nome:', nome);
  return null;
};

export { GetDoctorByID, GetDoctorByName, GetAllDoctors };
