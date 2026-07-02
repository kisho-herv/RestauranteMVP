const app = require("./app");
const { sequelize } = require("./models");

const PORT = process.env.PORT || 3000;

sequelize.sync({ alter: true }) // 👈 AQUÍ
  .then(() => {
    console.log("Base de datos sincronizada");

    app.listen(PORT, () => {
      console.log(`Servidor iniciado en http://localhost:${PORT}`);
    });
  })
  .catch((err) => {
    console.log("Error al sincronizar BD:", err);
  });