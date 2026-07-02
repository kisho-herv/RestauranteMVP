import api from "./api";

// LISTAR
export const getMesas = async () => {
  const res = await api.get("/mesas");
  return res.data;
};

// CREAR
export const createMesa = async (mesa) => {
  const res = await api.post("/mesas", mesa);
  return res.data;
};

// ELIMINAR
export const deleteMesa = async (id) => {
  const res = await api.delete(`/mesas/${id}`);
  return res.data;
};