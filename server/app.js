require("dotenv").config();

const express = require("express");
const cors = require("cors");

const app = express();

app.use(cors());
app.use(express.json());

// RUTAS
const authRoutes = require("./routes/authRoutes");
const mesaRoutes = require("./routes/mesaRoutes");
const menuRoutes = require("./routes/menuRoutes");
const comandaRoutes = require("./routes/comandaRoutes");

app.use("/api/auth", authRoutes);
app.use("/api/mesas", mesaRoutes);
app.use("/api/menu", menuRoutes);
app.use("/api/comandas", comandaRoutes);

app.get("/", (req, res) => {
  res.json({ mensaje: "API Restaurante funcionando" });
});

module.exports = app;