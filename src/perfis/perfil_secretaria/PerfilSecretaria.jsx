//import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import { Routes, Route } from "react-router-dom";
import { useState } from "react";
import Sidebar from "../../components/Sidebar";
import HorariosDisponibilidade from "../../components/doctors/HorariosDisponibilidade";
import SecretariaItems from "../../data/sidebar-items-secretaria.json";
import Inicio from "../../pages/Inicio";
import TablePaciente from "../../pages/TablePaciente";
import PatientCadastroManager from "../../pages/PatientCadastroManager";
import DoctorCadastroManager from "../../pages/DoctorCadastroManager";
import DoctorTable from "../../pages/DoctorTable";
import Agendamento from "../../pages/Agendamento";
import LaudoManager from "../../pages/LaudoManager";
import Details from "../../pages/Details";
import EditPage from "../../pages/EditPage";
import DoctorDetails from "../../pages/DoctorDetails";
import DoctorEditPage from "../../pages/DoctorEditPage";
import ExcecoesDisponibilidade from "../../pages/ExcecoesDisponibilidade";
import DisponibilidadesDoctorPage from "../../pages/DisponibilidadesDoctorPage"
import AgendamentoEditPage from "../../pages/AgendamentoEditPage";

function PerfilSecretaria({ onLogout }) {
  const [DictInfo, setDictInfo] = useState({})
  return (
    // <Router>
      <div id="app" className="active">
        <Sidebar onLogout={onLogout} />
        <div id="main">
          <Routes>
            <Route path="/" element={<Inicio/>}/>
            <Route path="pacientes/cadastro" element={<PatientCadastroManager />} />
            <Route path="medicos/cadastro" element={<DoctorCadastroManager />} />
            <Route path="pacientes" element={<TablePaciente setDictInfo={setDictInfo}/>} />
            <Route path="medicos" element={<DoctorTable setDictInfo={setDictInfo} />} />
            <Route path="pacientes/details" element={<Details DictInfo={DictInfo}/>} />
            <Route path="pacientes/edit" element={<EditPage DictInfo={DictInfo}/>} />
            <Route path="medicos/details" element={<DoctorDetails doctor={DictInfo} />} />
            <Route path="medicos/edit" element={<DoctorEditPage DictInfo={DictInfo} />} />
            <Route path="agendamento" element={<Agendamento setDictInfo={setDictInfo}/>} />
            <Route path="agendamento/edit" element={<AgendamentoEditPage setDictInfo={setDictInfo} DictInfo={DictInfo}/>} />
            <Route path="laudo" element={<LaudoManager />} />
            <Route path="disponibilidade" element={<DisponibilidadesDoctorPage />} />
            <Route path="horarios" element={<HorariosDisponibilidade/>}/>
            <Route path="excecoes-disponibilidade" element={<ExcecoesDisponibilidade />} />
            <Route path="*" element={<h2>Página não encontrada</h2>} />
          </Routes>
        </div>
      </div>
    // </Router>
  );
}

export default PerfilSecretaria;
