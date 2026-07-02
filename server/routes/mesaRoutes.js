const express = require("express");
const router = express.Router();

const mesa = require("../controllers/mesaController");
const auth = require("../middlewares/authMiddleware");

router.use(auth);

router.get("/", mesa.obtenerMesas);
router.post("/", mesa.crearMesa);
router.put("/:id", mesa.actualizarMesa);
router.delete("/:id", mesa.eliminarMesa);

module.exports = router;