// gameController.js
const GameModel = require("../models/Game");
const GameLogic = require("../services/gameLogic"); // will export some functions

function listGames(req, res) {
  try {
    const games = GameModel.getAllGames();
    res.json(games);
  } catch (err) { res.status(500).json({ error: err.message }); }
}

function getGame(req, res) {
  try {
    const id = Number(req.params.id);
    const game = GameModel.getGameById(id);
    res.json(game);
  } catch (err) { res.status(500).json({ error: err.message }); }
}

async function playGame(req, res) {
  try {
    const id = Number(req.params.id);
    const { userId, payload } = req.body;
    // basic simulation: call GameLogic.play
    const result = await GameLogic.play(id, userId, payload);
    res.json(result);
  } catch (err) { res.status(500).json({ error: err.message }); }
}

module.exports = { listGames, getGame, playGame };

