const { Comanda, Mesa, DetalleComanda, Menu } = require("../models");

exports.crearComanda = async (req, res) => {
  try {
    const { mesaId } = req.body;
    const userId = req.user.id;

    // 🔥 1. buscar comanda abierta de esa mesa
    let comanda = await Comanda.findOne({
      where: {
        mesaId,
        estado: "Abierta",
      },
    });

    // 🔥 2. si no existe, crearla
    if (!comanda) {
      comanda = await Comanda.create({
        mesaId,
        userId,
        estado: "Abierta",
        total: 0,
      });
    }

    res.json(comanda);
  } catch (error) {
    console.log(error);
    res.status(500).json({ msg: "Error comanda" });
  }
};

exports.agregarItem = async (req, res) => {
  const { comandaId, menuId, cantidad } = req.body;

  const producto = await Menu.findByPk(menuId);

  const subtotal = producto.precio * cantidad;

  await DetalleComanda.create({
    comandaId,
    menuId,
    cantidad,
    precio: producto.precio,
    subtotal,
  });

  const items = await DetalleComanda.findAll({ where: { comandaId } });

  const total = items.reduce((acc, i) => acc + i.subtotal, 0);

  await Comanda.update({ total }, { where: { id: comandaId } });

  res.json({ total });
};

exports.obtenerComanda = async (req, res) => {
  const comanda = await Comanda.findByPk(req.params.id, {
    include: DetalleComanda,
  });

  res.json(comanda);
};

exports.cerrarComanda = async (req, res) => {
  const comanda = await Comanda.findByPk(req.params.id);

  await comanda.update({ estado: "Cerrada" });

  const mesa = await Mesa.findByPk(comanda.mesaId);
  await mesa.update({ estado: "Libre" });

  res.json({ msg: "Cerrada" });
};

exports.listarComandas = async (req, res) => {
  try {
    const data = await Comanda.findAll({
      include: ["Mesa", "User", "DetalleComandas"],
      order: [["id", "DESC"]],
    });

    res.json(data);
  } catch (error) {
    console.log(error);
    res.status(500).json({ msg: "Error al listar comandas" });
  }
};