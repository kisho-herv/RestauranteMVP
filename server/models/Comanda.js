const { DataTypes } = require("sequelize");
const sequelize = require("../config/database");

const Comanda = sequelize.define("Comanda", {
    estado: {
        type: DataTypes.ENUM("Abierta", "Cerrada"),
        defaultValue: "Abierta"
    },
    total: {
        type: DataTypes.DECIMAL,
        defaultValue: 0
    }
});

module.exports = Comanda;