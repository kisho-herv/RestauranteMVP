const express = require("express");
const router = express.Router();

const c = require("../controllers/comandaController");
const auth = require("../middlewares/authMiddleware");

// 🔥 PROTEGER TODAS LAS RUTAS QUE USAN USER
router.post("/", auth, c.crearComanda);
router.post("/item", auth, c.agregarItem);
router.get("/:id", auth, c.obtenerComanda);
router.put("/cerrar/:id", auth, c.cerrarComanda);
router.get("/", auth, c.listarComandas);

module.exports = router;