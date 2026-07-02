import { useEffect, useState } from "react";
import api from "../services/api";
import { getMenu, createItem, deleteItem } from "../services/menuService";

function Menu() {
  const [menu, setMenu] = useState([]);

  const [nombre, setNombre] = useState("");
  const [precio, setPrecio] = useState("");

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
    });

    setNombre("");
    setPrecio("");
    cargarMenu();
  };

  const eliminar = async (id) => {
    await deleteItem(id);
    cargarMenu();
  };

  return (
    <div style={{ padding: "20px" }}>
      <h2>Menú</h2>

      {/* FORMULARIO */}
      <div style={{ marginBottom: "20px" }}>
        <input
          placeholder="Nombre producto"
          value={nombre}
          onChange={(e) => setNombre(e.target.value)}
        />

        <input
          placeholder="Precio"
          value={precio}
          onChange={(e) => setPrecio(e.target.value)}
        />

        <button onClick={guardarItem}>
          Agregar producto
        </button>
      </div>

      {/* LISTA */}
      {menu.length === 0 ? (
        <p>No hay productos</p>
      ) : (
        menu.map((item) => (
          <div key={item.id} style={{ marginBottom: "10px" }}>
            <strong>{item.nombre}</strong> - ${item.precio}

            <div>
              <button onClick={() => eliminar(item.id)}>
                Eliminar
              </button>
            </div>
          </div>
        ))
      )}
    </div>
  );
}

export default Menu;