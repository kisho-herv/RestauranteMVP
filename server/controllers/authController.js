const bcrypt = require("bcrypt");
const jwt = require("jsonwebtoken");
const { User } = require("../models");

exports.register = async (req, res) => {
  const { nombre, email, password } = req.body;

  const existe = await User.findOne({ where: { email } });
  if (existe) return res.status(400).json({ msg: "Usuario existe" });

  const hash = await bcrypt.hash(password, 10);

  const user = await User.create({
    nombre,
    email,
    password: hash,
  });

  res.json(user);
};

exports.login = async (req, res) => {
  const { email, password } = req.body;

  const user = await User.findOne({ where: { email } });
  if (!user) return res.status(400).json({ msg: "No existe" });

  const ok = await bcrypt.compare(password, user.password);
  if (!ok) return res.status(400).json({ msg: "Password incorrecta" });

  const token = jwt.sign(
    { id: user.id, email: user.email },
    process.env.JWT_SECRET,
    { expiresIn: "1d" }
  );

  res.json({ token });
};