import { useEffect, useState } from "react";
import api from "../services/api";

function Comanda() {
  const [mesaId, setMesaId] = useState("");
  const [comanda, setComanda] = useState(null);

  const [menu, setMenu] = useState([]);
  const [menuId, setMenuId] = useState("");
  const [cantidad, setCantidad] = useState(1);

  useEffect(() => {
    cargarMenu();
  }, []);

  const cargarMenu = async () => {
    const res = await api.get("/menu");
    setMenu(res.data);
  };

  const crearComanda = async () => {
  if (!mesaId || isNaN(Number(mesaId))) {
    alert("Mesa inválida");
    return;
  }

  const res = await api.post("/comandas", {
    mesaId: Number(mesaId),
  });

  setComanda(res.data);
};
  const agregarItem = async () => {
    if (!menuId || !cantidad) return;

    await api.post("/comandas/item", {
      comandaId: comanda.id,
      menuId: Number(menuId),
      cantidad: Number(cantidad),
    });

    refrescar();
  };

  const refrescar = async () => {
    const res = await api.get(`/comandas/${comanda.id}`);
    setComanda(res.data);
  };

  const cerrarComanda = async () => {
    await api.put(`/comandas/cerrar/${comanda.id}`);
    setComanda(null);
    setMesaId("");
  };

  return (
    <div style={styles.container}>
      <h1 style={styles.title}>🧾 Comandas POS</h1>

      {/* CREAR COMANDA */}
      {!comanda && (
        <div style={styles.card}>
          <h3>Crear comanda</h3>

          <input
            style={styles.input}
            placeholder="ID Mesa"
            value={mesaId}
            onChange={(e) => setMesaId(e.target.value)}
          />

          <button style={styles.btnPrimary} onClick={crearComanda}>
            Abrir comanda
          </button>
        </div>
      )}

      {/* COMANDA ACTIVA */}
      {comanda && (
        <div style={styles.ticket}>
          <h2>🍽 Comanda #{comanda.id}</h2>

          <p>
            <b>Total:</b>{" "}
            <span style={{ color: "#16a34a", fontSize: "18px" }}>
              ${comanda.total}
            </span>
          </p>

          {/* AGREGAR PRODUCTO */}
          <div style={styles.row}>
            <select
              style={styles.input}
              value={menuId}
              onChange={(e) => setMenuId(e.target.value)}
            >
              <option value="">Seleccionar producto</option>
              {menu.map((m) => (
                <option key={m.id} value={m.id}>
                  {m.nombre} - ${m.precio}
                </option>
              ))}
            </select>

            <input
              style={styles.inputSmall}
              type="number"
              min="1"
              value={cantidad}
              onChange={(e) => setCantidad(e.target.value)}
            />

            <button style={styles.btnAdd} onClick={agregarItem}>
              Agregar
            </button>
          </div>

          <button style={styles.btnRefresh} onClick={refrescar}>
            Refrescar
          </button>

          {/* ITEMS */}
          <h3>📦 Productos</h3>

          <div style={styles.items}>
            {comanda.DetalleComandas?.length === 0 && (
              <p>No hay productos</p>
            )}

            {comanda.DetalleComandas?.map((i, idx) => (
              <div key={idx} style={styles.item}>
                <span>Producto #{i.menuId}</span>
                <span>x{i.cantidad}</span>
                <span style={{ color: "#16a34a" }}>${i.subtotal}</span>
              </div>
            ))}
          </div>

          <button style={styles.btnClose} onClick={cerrarComanda}>
            Cerrar comanda
          </button>
        </div>
      )}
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
    fontSize: "28px",
    marginBottom: "20px",
  },

  card: {
    padding: "15px",
    background: "white",
    borderRadius: "12px",
    border: "1px solid #e5e7eb",
    maxWidth: "300px",
  },

  ticket: {
    padding: "20px",
    background: "white",
    borderRadius: "12px",
    border: "1px dashed #999",
    maxWidth: "500px",
  },

  input: {
    padding: "10px",
    borderRadius: "8px",
    border: "1px solid #ccc",
    flex: 1,
  },

  inputSmall: {
    width: "60px",
    padding: "10px",
    borderRadius: "8px",
    border: "1px solid #ccc",
  },

  row: {
    display: "flex",
    gap: "10px",
    marginBottom: "10px",
  },

  btnPrimary: {
    marginTop: "10px",
    padding: "10px",
    background: "#2563eb",
    color: "white",
    border: "none",
    borderRadius: "8px",
    cursor: "pointer",
  },

  btnAdd: {
    padding: "10px",
    background: "#16a34a",
    color: "white",
    border: "none",
    borderRadius: "8px",
  },

  btnRefresh: {
    marginTop: "10px",
    padding: "6px 10px",
    background: "#f59e0b",
    color: "white",
    border: "none",
    borderRadius: "6px",
    cursor: "pointer",
  },

  btnClose: {
    marginTop: "15px",
    padding: "10px",
    width: "100%",
    background: "#ef4444",
    color: "white",
    border: "none",
    borderRadius: "8px",
    cursor: "pointer",
  },

  items: {
    marginTop: "10px",
  },

  item: {
    display: "flex",
    justifyContent: "space-between",
    padding: "8px",
    borderBottom: "1px solid #eee",
  },
};

export default Comanda;