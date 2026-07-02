const sequelize = require("../config/database");
const { DataTypes } = require("sequelize");

const User = require("./User")(sequelize, DataTypes);
const Mesa = require("./Mesa")(sequelize, DataTypes);
const Menu = require("./Menu")(sequelize, DataTypes);
const Comanda = require("./Comanda")(sequelize, DataTypes);
const DetalleComanda = require("./DetalleComanda")(sequelize, DataTypes);

// 🔥 RELACIONES CORRECTAS (IMPORTANTE)
Mesa.hasMany(Comanda, { foreignKey: "mesaId" });
Comanda.belongsTo(Mesa, { foreignKey: "mesaId" });

User.hasMany(Comanda, { foreignKey: "userId" });
Comanda.belongsTo(User, { foreignKey: "userId" });

Comanda.hasMany(DetalleComanda, { foreignKey: "comandaId" });
DetalleComanda.belongsTo(Comanda, { foreignKey: "comandaId" });

Menu.hasMany(DetalleComanda, { foreignKey: "menuId" });
DetalleComanda.belongsTo(Menu, { foreignKey: "menuId" });

module.exports = {
  sequelize,
  User,
  Mesa,
  Menu,
  Comanda,
  DetalleComanda,
};