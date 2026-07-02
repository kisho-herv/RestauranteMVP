const { DataTypes } = require("sequelize");
const sequelize = require("../config/database");

const DetalleComanda = sequelize.define("DetalleComanda", {
    cantidad: DataTypes.INTEGER,
    subtotal: DataTypes.DECIMAL,
    estado: {
        type: DataTypes.ENUM("Pendiente","Preparando","Listo"),
        defaultValue: "Pendiente"
    }
});

module.exports = DetalleComanda;