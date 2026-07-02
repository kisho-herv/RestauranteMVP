const { Comanda, DetalleComanda, Menu, Mesa } = require("../models");

// CREAR COMANDA
exports.crearComanda = async (req, res) => {
  try {
    const { mesaId } = req.body;

    const comanda = await Comanda.create({
      mesaId,
      estado: "Abierta",
      total: 0,
    });

    // marcar mesa ocupada
    await Mesa.update(
      { estado: "Ocupada" },
      { where: { id: mesaId } }
    );

    res.json(comanda);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

// AGREGAR ITEM + TOTAL
exports.agregarItem = async (req, res) => {
  try {
    const { comandaId, menuId, cantidad } = req.body;

    const menu = await Menu.findByPk(menuId);

    await DetalleComanda.create({
      comandaId,
      menuId,
      cantidad,
      precio: menu.precio,
    });

    const items = await DetalleComanda.findAll({
      where: { comandaId },
    });

    let total = 0;

    items.forEach((i) => {
      total += i.precio * i.cantidad;
    });

    await Comanda.update(
      { total },
      { where: { id: comandaId } }
    );

    res.json({ mensaje: "Item agregado", total });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

// OBTENER COMANDA
exports.obtenerComanda = async (req, res) => {
  try {
    const comanda = await Comanda.findByPk(req.params.id, {
      include: [DetalleComanda],
    });

    res.json(comanda);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

// CERRAR COMANDA (FACTURA FINAL)
exports.cerrarComanda = async (req, res) => {
  try {
    const { id } = req.params;

    const comanda = await Comanda.findByPk(id);

    comanda.estado = "Cerrada";
    await comanda.save();

    // liberar mesa
    await Mesa.update(
      { estado: "Libre" },
      { where: { id: comanda.mesaId } }
    );

    res.json({
      mensaje: "Comanda cerrada",
      total: comanda.total,
    });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};