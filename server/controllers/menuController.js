const { Menu } = require("../models");

exports.obtenerMenu = async (req, res) => {

    const menu = await Menu.findAll();

    res.json(menu);

};

exports.crearItem = async (req, res) => {

    const item = await Menu.create(req.body);

    res.status(201).json(item);

};

exports.actualizarItem = async (req, res) => {

    const { id } = req.params;

    await Menu.update(req.body, {

        where: { id }

    });

    res.json({

        mensaje: "Producto actualizado"

    });

};

exports.eliminarItem = async (req, res) => {

    const { id } = req.params;

    await Menu.destroy({

        where: { id }

    });

    res.json({

        mensaje: "Producto eliminado"

    });

};