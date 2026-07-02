require("dotenv").config();

const express = require("express");
const cors = require("cors");

const sequelize = require("./config/database");

require("./models");

const authRoutes = require("./routes/authRoutes");

const app = express();

app.use(cors());

app.use(express.json());

app.use("/api/auth", authRoutes);

app.get("/", (req, res) => {

    res.json({
        mensaje: "API Restaurante funcionando"
    });

});

sequelize.sync()
.then(()=>{

    console.log("Base de datos sincronizada");

})
.catch((error)=>{

    console.log(error);

});

module.exports = app;