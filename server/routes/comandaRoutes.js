const express = require("express");
const router = express.Router();

const comanda = require("../controllers/comandaController");

router.post("/", comanda.crearComanda);
router.post("/item", comanda.agregarItem);
router.get("/:id", comanda.obtenerComanda);

//  cierre de comanda
router.put("/cerrar/:id", comanda.cerrarComanda);

module.exports = router;