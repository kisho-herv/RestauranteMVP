import { useEffect, useState } from "react";
import { getMenu, createItem, deleteItem } from "../services/menuService";

function Menu() {
  const [menu, setMenu] = useState([]);

  const [nombre, setNombre] = useState("");
  const [precio, setPrecio] = useState("");
  const [descripcion, setDescripcion] = useState("");
  const [categoria, setCategoria] = useState("");

  useEffect(() => {
    cargarMenu();
  }, []);

  const cargarMenu = async () => {
    const data = await getMenu();
    setMenu(data);
  };

  const guardarItem = async () => {
    if (!nombre || !precio) return;

    await createItem({
      nombre,
      precio: Number(precio),
      descripcion,
      categoria,
    });

    setNombre("");
    setPrecio("");
    setDescripcion("");
    setCategoria("");

    cargarMenu();
  };

  const eliminar = async (id) => {
    await deleteItem(id);
    cargarMenu();
  };

  return (
    <div style={styles.container}>
      <h1 style={styles.title}>🍔 Menú del Restaurante</h1>

      {/* FORMULARIO */}
      <div style={styles.form}>
        <input
          style={styles.input}
          placeholder="Nombre del producto"
          value={nombre}
          onChange={(e) => setNombre(e.target.value)}
        />

        <input
          style={styles.input}
          placeholder="Precio"
          value={precio}
          onChange={(e) => setPrecio(e.target.value)}
        />

        <input
          style={styles.input}
          placeholder="Descripción"
          value={descripcion}
          onChange={(e) => setDescripcion(e.target.value)}
        />

        <input
          style={styles.input}
          placeholder="Categoría (ej: comida, bebida)"
          value={categoria}
          onChange={(e) => setCategoria(e.target.value)}
        />

        <button style={styles.btnPrimary} onClick={guardarItem}>
          + Agregar producto
        </button>
      </div>

      {/* GRID MENU */}
      <div style={styles.grid}>
        {menu.map((item) => (
          <div key={item.id} style={styles.card}>
            <h2 style={styles.name}>{item.nombre}</h2>

            <p style={styles.price}>${item.precio}</p>

            {item.descripcion && (
              <p style={styles.desc}>{item.descripcion}</p>
            )}

            {item.categoria && (
              <span style={styles.tag}>{item.categoria}</span>
            )}

            <div style={styles.actions}>
              <button
                style={styles.btnDelete}
                onClick={() => eliminar(item.id)}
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
    display: "grid",
    gridTemplateColumns: "repeat(auto-fit, minmax(200px, 1fr))",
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
    padding: "10px",
    background: "#16a34a",
    color: "white",
    border: "none",
    borderRadius: "8px",
    cursor: "pointer",
  },

  grid: {
    display: "grid",
    gridTemplateColumns: "repeat(auto-fill, minmax(220px, 1fr))",
    gap: "15px",
  },

  card: {
    padding: "15px",
    borderRadius: "12px",
    background: "white",
    border: "1px solid #e5e7eb",
    boxShadow: "0 2px 10px rgba(0,0,0,0.05)",
  },

  name: {
    fontSize: "18px",
    marginBottom: "5px",
  },

  price: {
    fontSize: "16px",
    fontWeight: "bold",
    color: "#16a34a",
    marginBottom: "8px",
  },

  desc: {
    fontSize: "13px",
    color: "#666",
    marginBottom: "8px",
  },

  tag: {
    display: "inline-block",
    padding: "3px 8px",
    background: "#e0f2fe",
    borderRadius: "6px",
    fontSize: "12px",
    marginBottom: "10px",
  },

  actions: {
    marginTop: "10px",
  },

  btnDelete: {
    padding: "6px 10px",
    background: "#ef4444",
    color: "white",
    border: "none",
    borderRadius: "6px",
    cursor: "pointer",
  },
};

export default Menu;