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
    const nuevoEstado = mesa.estado === "Libre" ? "Ocupada" : "Libre";

    await api.put(`/mesas/${mesa.id}`, {
      ...mesa,
      estado: nuevoEstado,
    });

    cargarMesas();
  };

  return (
    <div style={styles.container}>
      <h1 style={styles.title}>🍽 Mesas del Restaurante</h1>

      {/* FORMULARIO */}
      <div style={styles.form}>
        <input
          style={styles.input}
          placeholder="Número de mesa"
          value={numero}
          onChange={(e) => setNumero(e.target.value)}
        />

        <input
          style={styles.input}
          placeholder="Capacidad"
          value={capacidad}
          onChange={(e) => setCapacidad(e.target.value)}
        />

        <button style={styles.btnPrimary} onClick={guardarMesa}>
          + Crear Mesa
        </button>
      </div>

      {/* GRID MESAS */}
      <div style={styles.grid}>
        {mesas.map((m) => (
          <div
            key={m.id}
            style={{
              ...styles.card,
              backgroundColor: m.estado === "Libre" ? "#ecfdf5" : "#fef2f2",
              borderColor: m.estado === "Libre" ? "#10b981" : "#ef4444",
            }}
          >
            <h2 style={styles.mesaTitle}>Mesa {m.numero}</h2>

            <p style={styles.estado}>
              Estado:{" "}
              <span
                style={{
                  color: m.estado === "Libre" ? "#10b981" : "#ef4444",
                  fontWeight: "bold",
                }}
              >
                {m.estado}
              </span>
            </p>

            <p style={styles.text}>Capacidad: {m.capacidad} personas</p>

            <div style={styles.actions}>
              <button
                style={styles.btnToggle}
                onClick={() => toggleEstado(m)}
              >
                Cambiar estado
              </button>

              <button
                style={styles.btnDelete}
                onClick={() => eliminar(m.id)}
              >
                Eliminar
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

const styles = {
  container: {
    padding: "20px",
    fontFamily: "Arial",
    background: "#f9fafb",
    minHeight: "100vh",
  },

  title: {
    marginBottom: "20px",
    fontSize: "28px",
  },

  form: {
    display: "flex",
    gap: "10px",
    marginBottom: "20px",
  },

  input: {
    padding: "10px",
    borderRadius: "8px",
    border: "1px solid #ccc",
    outline: "none",
  },

  btnPrimary: {
    padding: "10px 15px",
    background: "#2563eb",
    color: "white",
    border: "none",
    borderRadius: "8px",
    cursor: "pointer",
  },

  grid: {
    display: "grid",
    gridTemplateColumns: "repeat(auto-fill, minmax(200px, 1fr))",
    gap: "15px",
  },

  card: {
    padding: "15px",
    borderRadius: "12px",
    border: "2px solid",
    boxShadow: "0 2px 10px rgba(0,0,0,0.05)",
    transition: "0.2s",
  },

  mesaTitle: {
    marginBottom: "10px",
  },

  estado: {
    marginBottom: "5px",
  },

  text: {
    marginBottom: "10px",
  },

  actions: {
    display: "flex",
    gap: "10px",
  },

  btnToggle: {
    flex: 1,
    padding: "6px",
    background: "#f59e0b",
    border: "none",
    borderRadius: "6px",
    color: "white",
    cursor: "pointer",
  },

  btnDelete: {
    flex: 1,
    padding: "6px",
    background: "#ef4444",
    border: "none",
    borderRadius: "6px",
    color: "white",
    cursor: "pointer",
  },
};

export default Mesas;