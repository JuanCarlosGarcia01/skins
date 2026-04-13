const pool = require("../db/connection");

async function getFavorites(req, res) {
  try {
    const [rows] = await pool.query(
      "SELECT * FROM favorites WHERE user_id = ? ORDER BY created_at DESC",
      [req.user.id]
    );
    res.json(rows);
  } catch (error) {
    console.error(error);
    res.status(500).json({ error: "Error al obtener favoritos." });
  }
}

async function toggleFavorite(req, res) {
  const { champion } = req.body;

  if (!champion)
    return res.status(400).json({ error: "Falta el campeón." });

  try {
    const [existing] = await pool.query(
      "SELECT id FROM favorites WHERE user_id = ? AND champion = ?",
      [req.user.id, champion]
    );

    if (existing.length > 0) {
      await pool.query("DELETE FROM favorites WHERE id = ?", [existing[0].id]);
      return res.json({ action: "removed" });
    }

    const [inserted] = await pool.query(
      "INSERT INTO favorites (user_id, champion) VALUES (?, ?)",
      [req.user.id, champion]
    );

    res.json({ action: "added", id: inserted.insertId });
  } catch (error) {
    console.error(error);
    res.status(500).json({ error: "Error al actualizar favorito." });
  }
}

module.exports = { getFavorites, toggleFavorite };