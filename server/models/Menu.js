module.exports = (sequelize, DataTypes) => {
  return sequelize.define("Menu", {
    nombre: DataTypes.STRING,
    descripcion: DataTypes.STRING,
    precio: DataTypes.FLOAT,
    categoria: DataTypes.STRING,
  });
};