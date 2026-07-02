const User = require("./User");
const Mesa = require("./Mesa");
const Menu = require("./Menu");
const Comanda = require("./Comanda");
const DetalleComanda = require("./DetalleComanda");

Mesa.hasMany(Comanda);
Comanda.belongsTo(Mesa);

User.hasMany(Comanda);
Comanda.belongsTo(User);

Comanda.hasMany(DetalleComanda);
DetalleComanda.belongsTo(Comanda);

Menu.hasMany(DetalleComanda);
DetalleComanda.belongsTo(Menu);

module.exports = {
    User,
    Mesa,
    Menu,
    Comanda,
    DetalleComanda
};