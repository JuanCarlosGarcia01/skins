const pool = require("../db/connection");

async function getMatches(req, res) {
  try {
    const [rows] = await pool.query(
      "SELECT * FROM matches WHERE user_id = ? ORDER BY created_at DESC",
      [req.user.id]
    );
    res.json(rows);
  } catch (error) {
    console.error(error);
    res.status(500).json({ error: "Error al obtener partidas." });
  }
}

async function addMatch(req, res) {
  const { champion, champion_name, skin, result } = req.body;

  if (!champion || !champion_name || !skin || !result)
    return res.status(400).json({ error: "Faltan datos." });

  try {
    const [inserted] = await pool.query(
      "INSERT INTO matches (user_id, champion, champion_name, skin, result) VALUES (?, ?, ?, ?, ?)",
      [req.user.id, champion, champion_name, skin, result]
    );

    res.json({
      id: inserted.insertId,
      user_id: req.user.id,
      champion,
      champion_name,
      skin,
      result,
    });
  } catch (error) {
    console.error(error);
    res.status(500).json({ error: "Error al guardar partida." });
  }
}

async function deleteMatch(req, res) {
  const { id } = req.params;

  try {
    const [match] = await pool.query(
      "SELECT id FROM matches WHERE id = ? AND user_id = ?",
      [id, req.user.id]
    );

    if (match.length === 0)
      return res.status(404).json({ error: "Partida no encontrada." });

    await pool.query("DELETE FROM matches WHERE id = ?", [id]);
    res.json({ message: "Partida eliminada." });
  } catch (error) {
    console.error(error);
    res.status(500).json({ error: "Error al eliminar partida." });
  }
}

module.exports = { getMatches, addMatch, deleteMatch }; 