import React, { useState, useEffect, useCallback, useMemo } from "react";
import HorariosDisponibilidade from "../components/doctors/HorariosDisponibilidade";
import { useAuth } from "../components/utils/AuthProvider";
import API_KEY from "../components/utils/apiKeys";
import { GetAllDoctors } from "../components/utils/Functions-Endpoints/Doctor";

const ENDPOINT =
  "https://yuanqfswhberkoevtmfr.supabase.co/rest/v1/doctor_availability";

const diasDaSemana = ["Dom", "Seg", "Ter", "Qua", "Qui", "Sex", "Sáb"];

const DisponibilidadesDoctorPage = () => {
  const { getAuthorizationHeader } = useAuth();
  const [disponibilidades, setDisponibilidades] = useState([]);
  const [loading, setLoading] = useState(false);
  const [doctors, setDoctors] = useState([]);
  const [searchTerm, setSearchTerm] = useState("");
  const [selectedDoctor, setSelectedDoctor] = useState(null);
  const [editando, setEditando] = useState(null);
  const [doctorsLoading, setDoctorsLoading] = useState(true);

  useEffect(() => {
    const fetchDoctors = async () => {
      try {
        setDoctorsLoading(true);
        const data = await GetAllDoctors();
        console.log("Médicos recebidos:", data);
        setDoctors(Array.isArray(data) ? data : []);
      } catch (error) {
        console.error("Erro ao carregar médicos:", error);
        setDoctors([]);
      } finally {
        setDoctorsLoading(false);
      }
    };
    fetchDoctors();
  }, []);

  const resolveAuthHeader = () => {
    try {
      const h = getAuthorizationHeader();
      return h || "";
    } catch {
      return "";
    }
  };

  const getHeaders = () => {
    const myHeaders = new Headers();
    const authHeader = resolveAuthHeader();
    if (authHeader) myHeaders.append("Authorization", authHeader);
    myHeaders.append("Content-Type", "application/json");
    if (API_KEY) myHeaders.append("apikey", API_KEY);
    return myHeaders;
  };

  const fetchDisponibilidades = useCallback(async (doctorId = null) => {
    setLoading(true);
    let url = ENDPOINT;
    if (doctorId) {
      url += `?doctor_id=eq.${doctorId}&select=*&order=weekday.asc,start_time.asc`;
    } else {
      url += `?select=*&order=doctor_id.asc,weekday.asc,start_time.asc`;
    }
    try {
      const res = await fetch(url, { method: "GET", headers: getHeaders() });
      if (!res.ok) throw new Error(`Erro HTTP: ${res.status}`);
      const data = await res.json();
      setDisponibilidades(Array.isArray(data) ? data : []);
    } catch (e) {
      console.error("Erro ao buscar disponibilidades:", e);
      alert("Erro ao carregar disponibilidades");
      setDisponibilidades([]);
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    if (selectedDoctor) {
      fetchDisponibilidades(selectedDoctor.id);
    } else {
      fetchDisponibilidades(null);
    }
  }, [selectedDoctor, fetchDisponibilidades]);

  const atualizarDisponibilidade = async (id, dadosAtualizados) => {
    try {
      const res = await fetch(`${ENDPOINT}?id=eq.${id}`, {
        method: "PATCH",
        headers: getHeaders(),
        body: JSON.stringify(dadosAtualizados),
      });
      if (res.ok) {
        alert("Disponibilidade atualizada com sucesso!");
        setEditando(null);
        if (selectedDoctor) fetchDisponibilidades(selectedDoctor.id);
        else fetchDisponibilidades();
      } else {
        const errorData = await res.json();
        console.error("Erro na resposta:", errorData);
        alert("Erro ao atualizar disponibilidade");
      }
    } catch (error) {
      console.error("Erro:", error);
      alert("Falha ao conectar com o servidor");
    }
  };

  const deletarDisponibilidade = async (id) => {
    if (!window.confirm("Deseja realmente excluir esta disponibilidade?"))
      return;
    try {
      const res = await fetch(`${ENDPOINT}?id=eq.${id}`, {
        method: "DELETE",
        headers: getHeaders(),
      });
      if (res.ok) {
        alert("Disponibilidade excluída com sucesso!");
        setDisponibilidades((prev) => prev.filter((d) => d.id !== id));
      } else {
        const errorData = await res.json();
        console.error("Erro na resposta:", errorData);
        alert("Erro ao excluir disponibilidade");
      }
    } catch (error) {
      console.error("Erro:", error);
      alert("Erro ao conectar com o servidor");
    }
  };

  const initialAvailabilityParaEdicao = useMemo(
    () =>
      diasDaSemana.map((dia, weekdayIndex) => {
        const blocosDoDia = disponibilidades
          .filter((d) => d.weekday === weekdayIndex && d.active !== false)
          .map((d) => ({
            id: d.id,
            inicio: d.start_time ? d.start_time.substring(0, 5) : "07:00",
            termino: d.end_time ? d.end_time.substring(0, 5) : "17:00",
            isNew: false,
            slot_minutes: d.slot_minutes || 30,
            appointment_type: d.appointment_type || "presencial",
            active: d.active !== false,
          }));
        return {
          dia,
          weekday: weekdayIndex,
          isChecked: blocosDoDia.length > 0,
          blocos: blocosDoDia,
        };
      }),
    [disponibilidades]
  );

  const handleUpdateHorarios = (horariosAtualizados) => {
    const bloco = horariosAtualizados
      .flatMap((d) => d.blocos)
      .find((b) => b.id === editando);
    if (!bloco) return alert("Bloco não encontrado.");
    const dadosAtualizados = {
      start_time: bloco.inicio + ":00",
      end_time: bloco.termino + ":00",
      slot_minutes: bloco.slot_minutes,
      appointment_type: bloco.appointment_type,
      active: bloco.active,
    };
    atualizarDisponibilidade(editando, dadosAtualizados);
  };

  const filteredDoctors = useMemo(() => {
    if (!searchTerm) return doctors;
    return doctors.filter((doc) =>
      doc.name.toLowerCase().includes(searchTerm.toLowerCase())
    );
  }, [doctors, searchTerm]);

  return (
    <div id="main-content">
      <h1 style={{ fontSize: "1.5rem", fontWeight: "bold", color: "#333" }}>
        Disponibilidades dos Médicos
      </h1>

      <div style={{ marginTop: "10px", marginBottom: "10px" }}>
        <input
          type="text"
          placeholder="Buscar médico por nome..."
          value={searchTerm}
          onChange={(e) => {
            setSearchTerm(e.target.value);
            setSelectedDoctor(null);
          }}
          style={{
            border: "1px solid #ccc",
            borderRadius: "4px",
            padding: "6px",
            width: "300px",
          }}
        />
        {searchTerm && (
          <ul
            style={{
              border: "1px solid #ddd",
              borderRadius: "4px",
              backgroundColor: "white",
              position: "absolute",
              zIndex: 10,
              width: "300px",
              maxHeight: "150px",
              overflowY: "auto",
              marginTop: "4px",
              listStyle: "none",
              padding: 0,
            }}
          >
            {filteredDoctors.length > 0 ? (
              filteredDoctors.map((doc) => (
                <li
                  key={doc.id}
                  onClick={() => {
                    setSelectedDoctor(doc);
                    setSearchTerm(doc.name);
                  }}
                  style={{
                    padding: "6px 8px",
                    cursor: "pointer",
                    borderBottom: "1px solid #eee",
                  }}
                >
                  {doc.name}
                </li>
              ))
            ) : (
              <li style={{ padding: "6px 8px", color: "#888" }}>
                Nenhum médico encontrado
              </li>
            )}
          </ul>
        )}
      </div>

      <section className="calendario-ou-filaespera">
        <div className="fila-container">
          <h2 className="fila-titulo">
            {editando ? "Editar Disponibilidade" : "Lista de Disponibilidades"}{" "}
            ({disponibilidades.length})
          </h2>

          {loading ? (
            <p>Carregando...</p>
          ) : disponibilidades.length === 0 ? (
            <p>Nenhuma disponibilidade encontrada.</p>
          ) : editando ? (
            <>
              <HorariosDisponibilidade
                initialAvailability={initialAvailabilityParaEdicao}
                onUpdate={handleUpdateHorarios}
              />
              <button
                onClick={() =>
                  handleUpdateHorarios(initialAvailabilityParaEdicao)
                }
                style={{
                  marginTop: "20px",
                  padding: "10px 20px",
                  fontSize: "16px",
                  fontWeight: "bold",
                  borderRadius: "8px",
                  backgroundColor: "#3b82f6",
                  color: "white",
                  border: "none",
                  cursor: "pointer",
                }}
              >
                Salvar Alterações
              </button>
            </>
          ) : (
            <table className="fila-tabela">
              <thead>
                <tr>
                  <th>Médico</th>
                  <th>Dia da Semana</th>
                  <th>Início</th>
                  <th>Término</th>
                  <th>Intervalo (min)</th>
                  <th>Tipo</th>
                  <th>Status</th>
                  <th>Ações</th>
                </tr>
              </thead>
              <tbody>
                {disponibilidades.map((disp) => {
                  const medico = doctors.find((d) => d.id === disp.doctor_id);
                  return (
                    <tr key={disp.id}>
                      <td>{medico ? medico.name : disp.doctor_id}</td>
                      <td>{diasDaSemana[disp.weekday]}</td>
                      <td>{disp.start_time}</td>
                      <td>{disp.end_time}</td>
                      <td>{disp.slot_minutes || 30}</td>
                      <td>{disp.appointment_type || "presencial"}</td>
                      <td>
                        <span
                          className={`badge ${
                            disp.active === false
                              ? "badge-inactive"
                              : "badge-active"
                          }`}
                        >
                          {disp.active === false ? "Inativa" : "Ativa"}
                        </span>
                      </td>
                      <td>
                      <div style={{ display: "flex", gap: "8px" }}>
                        <button
                          className="btn btn-sm btn-edit"
                          style={{
                            backgroundColor: "#3b82f6",
                            color: "white",
                            border: "none",
                            borderRadius: "6px",
                            padding: "6px 10px",
                            cursor: "pointer",
                            fontWeight: "bold",
                          }}
                          onClick={() => console.log("Editar clicado")}
                        >
                          Editar
                        </button>

                        <button
                          className="btn btn-sm btn-delete"
                          style={{
                            backgroundColor: "#ef4444",
                            color: "white",
                            border: "none",
                            borderRadius: "6px",
                            padding: "6px 10px",
                            cursor: "pointer",
                            fontWeight: "bold",
                          }}
                          onClick={() => console.log("Excluir clicado")}
                        >
                          Excluir
                        </button>
                      </div>
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          )}
        </div>
      </section>
    </div>
  );
};

export default DisponibilidadesDoctorPage;
