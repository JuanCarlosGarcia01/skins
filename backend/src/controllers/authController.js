const pool = require("../db/connection");
const bcrypt = require("bcryptjs");
const jwt = require("jsonwebtoken");

async function register(req, res) {
  const { username, password } = req.body;

  if (!username || !password)
    return res.status(400).json({ error: "Faltan datos." });

  if (username.length < 3)
    return res.status(400).json({ error: "El usuario debe tener al menos 3 caracteres." });

  if (password.length < 6)
    return res.status(400).json({ error: "La contraseña debe tener al menos 6 caracteres." });

  try {
    const [existing] = await pool.query(
      "SELECT id FROM users WHERE username = ?", [username]
    );

    if (existing.length > 0)
      return res.status(400).json({ error: "Ese nombre de usuario ya está en uso." });

    const hash = await bcrypt.hash(password, 10);

    await pool.query(
      "INSERT INTO users (username, password_hash) VALUES (?, ?)", [username, hash]
    );

    res.json({ message: "Cuenta creada correctamente ✅" });
  } catch (error) {
    console.error(error);
    res.status(500).json({ error: "Error al crear la cuenta." });
  }
}

async function login(req, res) {
  const { username, password } = req.body;

  try {
    const [rows] = await pool.query(
      "SELECT * FROM users WHERE username = ?", [username]
    );

    if (rows.length === 0)
      return res.status(401).json({ error: "Usuario o contraseña incorrectos." });

    const user = rows[0];
    const valid = await bcrypt.compare(password, user.password_hash);

    if (!valid)
      return res.status(401).json({ error: "Usuario o contraseña incorrectos." });

    const token = jwt.sign(
      { id: user.id, username: user.username },
      process.env.JWT_SECRET,
      { expiresIn: "7d" }
    );

    res.json({ token, username: user.username });
  } catch (error) {
    console.error(error);
    res.status(500).json({ error: "Error al iniciar sesión." });
  }
}

module.exports = { register, login };   