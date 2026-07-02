import api from "./api";

// crear comanda
export const crearComanda = async (mesaId) => {
  const res = await api.post("/comandas", { mesaId });
  return res.data;
};

// agregar item real
export const agregarItem = async (data) => {
  const res = await api.post("/comandas/item", data);
  return res.data;
};

// obtener comanda
export const getComanda = async (id) => {
  const res = await api.get(`/comandas/${id}`);
  return res.data;
};

// obtener menú
export const getMenu = async () => {
  const res = await api.get("/menu");
  return res.data;
};