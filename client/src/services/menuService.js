import api from "./api";

// LISTAR
export const getMenu = async () => {
  const res = await api.get("/menu");
  return res.data;
};

// CREAR
export const createItem = async (item) => {
  const res = await api.post("/menu", item);
  return res.data;
};

// ELIMINAR
export const deleteItem = async (id) => {
  const res = await api.delete(`/menu/${id}`);
  return res.data;
};