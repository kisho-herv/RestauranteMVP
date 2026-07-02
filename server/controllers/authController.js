const bcrypt = require("bcryptjs");
const jwt = require("jsonwebtoken");

const { User } = require("../models");

exports.register = async (req, res) => {

    try {

        const { nombre, email, password } = req.body;

        const existe = await User.findOne({
            where: { email }
        });

        if (existe) {

            return res.status(400).json({
                mensaje: "El usuario ya existe"
            });

        }

        const hash = await bcrypt.hash(password,10);

        const usuario = await User.create({

            nombre,
            email,
            password: hash

        });

        res.status(201).json(usuario);

    } catch(error){

        res.status(500).json(error);

    }

};

exports.login = async(req,res)=>{

    try{

        const {email,password}=req.body;

        const usuario=await User.findOne({
            where:{email}
        });

        if(!usuario){

            return res.status(404).json({
                mensaje:"Usuario no encontrado"
            });

        }

        const valido=await bcrypt.compare(
            password,
            usuario.password
        );

        if(!valido){

            return res.status(401).json({
                mensaje:"Contraseña incorrecta"
            });

        }

        const token=jwt.sign({

            id:usuario.id,
            email:usuario.email

        },process.env.JWT_SECRET);

        res.json({
            token
        });

    }catch(error){

        res.status(500).json(error);

    }

}