const { Mesa } = require("../models");

exports.obtenerMesas = async (req, res) => {

    const mesas = await Mesa.findAll();

    res.json(mesas);

};

exports.crearMesa = async (req, res) => {

    const mesa = await Mesa.create(req.body);

    res.status(201).json(mesa);

};

exports.actualizarMesa = async (req, res) => {

    const { id } = req.params;

    await Mesa.update(req.body, {

        where: { id }

    });

    res.json({

        mensaje: "Mesa actualizada"

    });

};

exports.eliminarMesa = async (req, res) => {

    const { id } = req.params;

    await Mesa.destroy({

        where: { id }

    });

    res.json({

        mensaje: "Mesa eliminada"

    });

};