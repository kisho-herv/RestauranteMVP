module.exports = (sequelize, DataTypes) => {
  return sequelize.define("DetalleComanda", {
    comandaId: DataTypes.INTEGER,
    menuId: DataTypes.INTEGER,
    cantidad: DataTypes.INTEGER,
    precio: DataTypes.FLOAT,
    subtotal: DataTypes.FLOAT,
  });
};