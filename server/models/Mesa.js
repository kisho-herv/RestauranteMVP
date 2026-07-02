const { DataTypes } = require("sequelize");
const sequelize = require("../config/database");

const Mesa = sequelize.define("Mesa", {
    numero: {
        type: DataTypes.INTEGER,
        unique: true
    },
    capacidad: {
        type: DataTypes.INTEGER
    },
    estado: {
        type: DataTypes.ENUM("Libre", "Ocupada"),
        defaultValue: "Libre"
    }
});

module.exports = Mesa;