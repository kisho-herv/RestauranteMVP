module.exports = (sequelize, DataTypes) => {
  const DetalleComanda = sequelize.define("DetalleComanda", {
    comandaId: {
      type: DataTypes.INTEGER,
      allowNull: false,
    },
    menuId: {
      type: DataTypes.INTEGER,
      allowNull: false,
    },
    cantidad: {
      type: DataTypes.INTEGER,
      defaultValue: 1,
    },
    precio: {
      type: DataTypes.INTEGER,
      allowNull: false,
    },
  });

  return DetalleComanda;
};