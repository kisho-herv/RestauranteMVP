import "./Sidebar.css";

function Sidebar({ vista, setVista, salir }) {
  return (
    <div className="sidebar">

      <h2 className="logo">
        🍽 Restaurante
      </h2>

      <button
        className={vista === "dashboard" ? "activo" : ""}
        onClick={() => setVista("dashboard")}
      >
        📊 Dashboard
      </button>

      <button
        className={vista === "mesas" ? "activo" : ""}
        onClick={() => setVista("mesas")}
      >
        🪑 Mesas
      </button>

      <button
        className={vista === "menu" ? "activo" : ""}
        onClick={() => setVista("menu")}
      >
        🍔 Menú
      </button>

      <button
        className={vista === "comanda" ? "activo" : ""}
        onClick={() => setVista("comanda")}
      >
        🧾 Comandas
      </button>

      <button
        className="salir"
        onClick={salir}
      >
        🚪 Cerrar sesión
      </button>

    </div>
  );
}

export default Sidebar;