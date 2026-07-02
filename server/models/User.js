module.exports = (sequelize, DataTypes) => {
  return sequelize.define("User", {
    nombre: DataTypes.STRING,
    email: { type: DataTypes.STRING, unique: true },
    password: DataTypes.STRING,
    rol: { type: DataTypes.STRING, defaultValue: "mozo" },
  });
};