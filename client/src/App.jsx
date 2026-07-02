import { useState } from "react";
import Mesas from "./pages/Mesas";
import Menu from "./pages/Menu";
import Comanda from "./pages/Comanda";
import Login from "./pages/Login";

function App() {
  const [token, setToken] = useState(localStorage.getItem("token"));
  const [vista, setVista] = useState("mesas");

  if (!token) {
    return <Login setToken={setToken} />;
  }

  return (
    <div style={{ padding: "20px" }}>
      <h1>Sistema Restaurante FINAL</h1>

      {/* NAV */}
      <button onClick={() => setVista("mesas")}>Mesas</button>
      <button onClick={() => setVista("menu")}>Menú</button>
      <button onClick={() => setVista("comanda")}>Comandas</button>

      <button
        onClick={() => {
          localStorage.removeItem("token");
          setToken(null);
        }}
      >
        Salir
      </button>

      {/* VISTAS */}
      {vista === "mesas" && <Mesas />}
      {vista === "menu" && <Menu />}
      {vista === "comanda" && <Comanda />}
    </div>
  );
}

export default App;