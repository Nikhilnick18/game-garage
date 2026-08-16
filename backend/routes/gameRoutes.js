import express from "express";

import {
  getGames,
  getGameById,
} from "../controllers/gameController.js";

const router = express.Router();


// Get all games
router.get("/", getGames);


// Get single game
router.get("/:id", getGameById);


export default router;