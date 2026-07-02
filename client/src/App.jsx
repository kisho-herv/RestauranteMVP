import { useState } from "react";
import Mesas from "./pages/Mesas";
import Menu from "./pages/Menu";
import Comanda from "./pages/Comanda";
import Login from "./pages/Login";

function App() {
  const [token, setToken] = useState(localStorage.getItem("token"));
  const [vista, setVista] = useState("mesas");

  if (!token) return <Login setToken={setToken} />;

  const cerrarSesion = () => {
    localStorage.removeItem("token");
    setToken(null);
  };

  const Item = ({ label, value }) => (
    <div
      onClick={() => setVista(value)}
      style={{
        padding: "12px 15px",
        marginBottom: "10px",
        borderRadius: "10px",
        cursor: "pointer",
        background: vista === value ? "#2563eb" : "transparent",
        color: vista === value ? "white" : "#cbd5e1",
        fontWeight: "bold",
      }}
    >
      {label}
    </div>
  );

  return (
    <div style={styles.layout}>
      {/* SIDEBAR */}
      <div style={styles.sidebar}>
        <h2 style={{ color: "white", marginBottom: "20px" }}>
          🍽 RESTAURANTE 
        </h2>

        <Item label="🏠 Mesas" value="mesas" />
        <Item label="🍔 Menú" value="menu" />
        <Item label="🧾 Comandas" value="comanda" />

        <div
          onClick={cerrarSesion}
          style={{
            marginTop: "30px",
            padding: "12px",
            background: "#ef4444",
            color: "white",
            borderRadius: "10px",
            textAlign: "center",
            cursor: "pointer",
            fontWeight: "bold",
          }}
        >
          Salir
        </div>
      </div>

      {/* MAIN */}
      <div style={styles.main}>
        {/* HEADER */}
        <div style={styles.header}>
          <h3>Panel de control</h3>
        </div>

        {/* CONTENT */}
        <div style={styles.content}>
          {vista === "mesas" && <Mesas />}
          {vista === "menu" && <Menu />}
          {vista === "comanda" && <Comanda />}
        </div>
      </div>
    </div>
  );
}

const styles = {
  layout: {
    display: "flex",
    height: "100vh",
    fontFamily: "Arial",
    background: "#0f172a",
  },

  sidebar: {
    width: "220px",
    background: "#111827",
    padding: "20px",
    color: "white",
  },

  main: {
    flex: 1,
    display: "flex",
    flexDirection: "column",
  },

  header: {
    background: "#1f2937",
    color: "white",
    padding: "15px 20px",
    borderBottom: "1px solid #374151",
  },

  content: {
    flex: 1,
    padding: "20px",
    background: "#f3f4f6",
    overflowY: "auto",
  },
};

export default App;