import { useEffect, useState } from "react";
import {
  crearComanda,
  agregarItem,
  getComanda,
  getMenu,
} from "../services/comandaService";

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
    const data = await getMenu();
    setMenu(data);
  };

  const crear = async () => {
    const data = await crearComanda(Number(mesaId));
    setComanda(data);
  };

  const refrescar = async () => {
    const data = await getComanda(comanda.id);
    setComanda(data);
  };

  const agregar = async () => {
    if (!menuId || !cantidad) return;

    await agregarItem({
      comandaId: comanda.id,
      menuId: Number(menuId),
      cantidad: Number(cantidad),
    });

    refrescar();
  };

  const cerrar = async () => {
    await api.put(`/comandas/cerrar/${comanda.id}`);
    alert("Comanda cerrada");
    setComanda(null);
  };

  return (
    <div style={{ padding: "20px" }}>
      <h2>Comandas FINAL</h2>

      {!comanda && (
        <div>
          <input
            placeholder="Mesa ID"
            value={mesaId}
            onChange={(e) => setMesaId(e.target.value)}
          />

          <button onClick={crear}>Crear comanda</button>
        </div>
      )}

      {comanda && (
        <div>
          <h3>Comanda #{comanda.id}</h3>

          <h4>Total: ${comanda.total}</h4>

          <div>
            <select
              value={menuId}
              onChange={(e) => setMenuId(e.target.value)}
            >
              <option value="">Producto</option>

              {menu.map((m) => (
                <option key={m.id} value={m.id}>
                  {m.nombre} - ${m.precio}
                </option>
              ))}
            </select>

            <input
              type="number"
              min="1"
              value={cantidad}
              onChange={(e) => setCantidad(e.target.value)}
            />

            <button onClick={agregar}>Agregar</button>
            <button onClick={refrescar}>Refrescar</button>
            <button onClick={cerrar}>Cerrar comanda</button>
          </div>

          <h4>Items</h4>

          {comanda.DetalleComandas?.map((i, idx) => (
            <div key={idx}>
              Producto {i.menuId} | Cant {i.cantidad} | ${i.precio}
            </div>
          ))}
        </div>
      )}
    </div>
  );
}

export default Comanda;