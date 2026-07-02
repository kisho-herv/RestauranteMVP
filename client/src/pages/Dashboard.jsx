import { useEffect, useState } from "react";
import api from "../services/api";

function Dashboard() {
  const [mesas, setMesas] = useState([]);
  const [menu, setMenu] = useState([]);
  const [comandas, setComandas] = useState([]);

  useEffect(() => {
    cargar();
  }, []);

  const cargar = async () => {
    const m = await api.get("/mesas");
    const menuRes = await api.get("/menu");
    const c = await api.get("/comandas");

    setMesas(m.data);
    setMenu(menuRes.data);
    setComandas(c.data);
  };

  const libres = mesas.filter((m) => m.estado === "Libre").length;
  const ocupadas = mesas.filter((m) => m.estado === "Ocupada").length;

  return (
  <div style={{ padding: "20px" }}>

    {/* HERO / BANNER */}
    <div style={hero}>
      <div>
        <h1>🔥 Bienvenido al Sistema Restaurante</h1>
        <p>Controla mesas, comandas y ventas en tiempo real</p>

        <div style={promo}>
          🍔 Oferta del día: Combo Hamburguesa + Papas + Bebida por $6.990
        </div>
      </div>
    </div>

    <h2 style={{ marginTop: "20px" }}>📊 Dashboard</h2>

    <div style={grid}>

      <div style={card}>
        🪑 Mesas totales
        <h2>{mesas.length}</h2>
      </div>

      <div style={card}>
        🟢 Libres
        <h2>{libres}</h2>
      </div>

      <div style={card}>
        🔴 Ocupadas
        <h2>{ocupadas}</h2>
      </div>

      <div style={card}>
        🍔 Menú
        <h2>{menu.length}</h2>
      </div>

      <div style={card}>
        🧾 Comandas
        <h2>{comandas.length}</h2>
      </div>

    </div>

  </div>
);
}

const grid = {
  display: "grid",
  gridTemplateColumns: "repeat(3, 1fr)",
  gap: "15px",
};

const card = {
  background: "white",
  padding: "20px",
  borderRadius: "12px",
  boxShadow: "0 4px 10px rgba(0,0,0,.1)",
};
const hero = {
  background: "linear-gradient(135deg, #111827, #1f2937)",
  color: "white",
  padding: "25px",
  borderRadius: "15px",
  marginBottom: "20px",
};
const promo = {
  marginTop: "15px",
  background: "#f59e0b",
  color: "black",
  padding: "10px",
  borderRadius: "8px",
  fontWeight: "bold",
  display: "inline-block",
};

export default Dashboard;