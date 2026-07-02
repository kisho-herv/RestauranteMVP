module.exports = (sequelize, DataTypes) => {
  return sequelize.define("Mesa", {
    numero: { type: DataTypes.INTEGER, unique: true },
    capacidad: DataTypes.INTEGER,
    estado: {
      type: DataTypes.ENUM("Libre", "Ocupada"),
      defaultValue: "Libre",
    },
  });
};