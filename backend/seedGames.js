import dotenv from "dotenv";
import connectDB from "./config/db.js";
import Game from "./models/Game.js";
import games from "./data/games.js";

dotenv.config();

const seedGames = async () => {
  try {
    await connectDB();

    // ⚠️ ONE-TIME: existing games delete karo
    // await Game.deleteMany({});

    let added = 0;
    let updated = 0;

    for (const game of games) {
      const existingGame = await Game.findOne({
        gameId: game.gameId,
      });

      if (existingGame) {
        await Game.updateOne(
          { gameId: game.gameId },
          { $set: game }
        );

        updated++;
      } else {
        await Game.create(game);

        added++;
      }
    }

    console.log("================================");
    console.log("🎮 Game seeding completed");
    console.log(`➕ Added: ${added}`);
    console.log(`🔄 Updated: ${updated}`);
    console.log("================================");

    process.exit(0);

  } catch (error) {
    console.error("❌ Game seed error:", error);

    process.exit(1);
  }
};

seedGames();