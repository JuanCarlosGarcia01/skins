const express = require("express");
const cors = require("cors");
require("dotenv").config();

const authRoutes = require("./src/routes/auth");
const matchRoutes = require("./src/routes/matches");
const favoriteRoutes = require("./src/routes/favorites");
const riotRoutes = require("./src/routes/riot");

const app = express();

app.use(cors());
app.use(express.json());

app.use("/api/auth", authRoutes);
app.use("/api/matches", matchRoutes);
app.use("/api/favorites", favoriteRoutes);
app.use("/api/riot", riotRoutes);

const PORT = process.env.PORT || 3001;
app.listen(PORT, () => {
  console.log(`Servidor corriendo en puerto ${PORT}`);
});