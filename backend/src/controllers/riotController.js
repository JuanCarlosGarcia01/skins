const axios = require("axios");
require("dotenv").config();

const RIOT_API_KEY = "RGAPI-c5709295-42a2-479e-8cca-3364889073ee";
const REGION = "la2";
const REGIONAL = "americas";

async function getAccountByRiotId(req, res) {
  const { gameName, tagLine } = req.params;

  try {
    const url = `https://${REGIONAL}.api.riotgames.com/riot/account/v1/accounts/by-riot-id/${encodeURIComponent(gameName)}/${encodeURIComponent(tagLine)}`;
    console.log("URL:", url);
    console.log("KEY:", RIOT_API_KEY);

    const accountRes = await axios.get(url, {
      params: { api_key: RIOT_API_KEY }
    });

    const { puuid } = accountRes.data;

    const summonerRes = await axios.get(
      `https://${REGION}.api.riotgames.com/lol/summoner/v4/summoners/by-puuid/${puuid}`,
      { params: { api_key: RIOT_API_KEY } }
    );

    const summoner = summonerRes.data;

    const rankedRes = await axios.get(
      `https://${REGION}.api.riotgames.com/lol/league/v4/entries/by-summoner/${summoner.id}`,
      { params: { api_key: RIOT_API_KEY } }
    );

    const masteryRes = await axios.get(
      `https://${REGION}.api.riotgames.com/lol/champion-mastery/v4/champion-masteries/by-puuid/${puuid}/top?count=5`,
      { params: { api_key: RIOT_API_KEY } }
    );

    res.json({
      gameName,
      tagLine,
      puuid,
      summoner: {
        name: summoner.name,
        level: summoner.summonerLevel,
        profileIconId: summoner.profileIconId,
      },
      ranked: rankedRes.data,
      topMastery: masteryRes.data,
    });
  } catch (error) {
    console.error("Error consultando Riot API:", error.response?.data || error.message);
    if (error.response?.status === 404) {
      return res.status(404).json({ error: "Cuenta de Riot no encontrada." });
    }
    res.status(500).json({ error: "Error consultando la API de Riot." });
  }
}

module.exports = { getAccountByRiotId };