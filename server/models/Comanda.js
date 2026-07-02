module.exports = (sequelize, DataTypes) => {
  const Comanda = sequelize.define("Comanda", {
    mesaId: {
      type: DataTypes.INTEGER,
      allowNull: false,
    },
    estado: {
      type: DataTypes.STRING,
      defaultValue: "Abierta",
    },
    total: {
      type: DataTypes.INTEGER,
      defaultValue: 0,
    },
  });

  return Comanda;
};