module.exports = (sequelize, DataTypes) => {
  return sequelize.define("Comanda", {
    mesaId: DataTypes.INTEGER,
    estado: { type: DataTypes.STRING, defaultValue: "Abierta" },
    total: { type: DataTypes.FLOAT, defaultValue: 0 },
  });
};