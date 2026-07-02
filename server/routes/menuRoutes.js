const express = require("express");

const router = express.Router();

const menu = require("../controllers/menuController");

router.get("/", menu.obtenerMenu);

router.post("/", menu.crearItem);

router.put("/:id", menu.actualizarItem);

router.delete("/:id", menu.eliminarItem);

module.exports = router;