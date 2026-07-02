import { useEffect, useState } from "react";
import api from "../services/api";
import { getMesas, createMesa, deleteMesa } from "../services/mesaService";

function Mesas() {
  const [mesas, setMesas] = useState([]);
  const [numero, setNumero] = useState("");
  const [capacidad, setCapacidad] = useState("");

  useEffect(() => {
    cargarMesas();
  }, []);

  const cargarMesas = async () => {
    const data = await getMesas();
    setMesas(data);
  };

  const guardarMesa = async () => {
    if (!numero || !capacidad) return;

    await createMesa({
      numero: Number(numero),
      capacidad: Number(capacidad),
      estado: "Libre",
    });

    setNumero("");
    setCapacidad("");
    cargarMesas();
  };

  const eliminar = async (id) => {
    await deleteMesa(id);
    cargarMesas();
  };

  const toggleEstado = async (mesa) => {
    const nuevoEstado =
      mesa.estado === "Libre" ? "Ocupada" : "Libre";

    await api.put(`/mesas/${mesa.id}`, {
      ...mesa,
      estado: nuevoEstado,
    });

    cargarMesas();
  };

  return (
    <div style={{ padding: "20px" }}>
      <h2>Mesas</h2>

      {/* FORM */}
      <div style={{ marginBottom: "20px" }}>
        <input
          placeholder="Número"
          value={numero}
          onChange={(e) => setNumero(e.target.value)}
        />

        <input
          placeholder="Capacidad"
          value={capacidad}
          onChange={(e) => setCapacidad(e.target.value)}
        />

        <button onClick={guardarMesa}>Crear</button>
      </div>

      {/* LISTA */}
      {mesas.map((m) => (
        <div
          key={m.id}
          style={{
            padding: "10px",
            margin: "10px",
            border: "1px solid black",
            backgroundColor:
              m.estado === "Libre" ? "#d4ffd4" : "#ffd4d4",
          }}
        >
          <strong>Mesa {m.numero}</strong>
          <p>Estado: {m.estado}</p>
          <p>Capacidad: {m.capacidad}</p>

          <button onClick={() => eliminar(m.id)}>
            Eliminar
          </button>

          <button onClick={() => toggleEstado(m)}>
            Cambiar estado
          </button>
        </div>
      ))}
    </div>
  );
}

export default Mesas;