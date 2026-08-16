import Game from "../models/Game.js";

// =========================
// GET ALL GAMES
// Pagination + Search + Filter + Sort
// =========================

export const getGames = async (req, res) => {
  try {
    const {
      page = 1,
      limit = 12,
      search = "",
      genre = "All",
      sort = "rating",
    } = req.query;

    const pageNumber = Math.max(Number(page), 1);
    const limitNumber = Math.min(
      Math.max(Number(limit), 1),
      50
    );

    const skip =
      (pageNumber - 1) * limitNumber;

    // =========================
    // FILTER
    // =========================

    const filter = {};

    if (search.trim()) {
      filter.title = {
        $regex: search.trim(),
        $options: "i",
      };
    }

    if (genre && genre !== "All") {
      filter.genre = genre;
    }

    // =========================
    // SORT
    // =========================

    let sortQuery = {};

    switch (sort) {
      case "price-low":
        sortQuery = { price: 1 };
        break;

      case "price-high":
        sortQuery = { price: -1 };
        break;

      case "name":
        sortQuery = { title: 1 };
        break;

      case "rating":
      default:
        sortQuery = {
          rating: -1,
          gameId: 1,
        };
        break;
    }

    // =========================
    // QUERY
    // =========================

    const [games, totalGames] =
      await Promise.all([
        Game.find(filter)
          .sort(sortQuery)
          .skip(skip)
          .limit(limitNumber),

        Game.countDocuments(filter),
      ]);

    const totalPages = Math.ceil(
      totalGames / limitNumber
    );

    res.status(200).json({
      games,

      pagination: {
        currentPage: pageNumber,
        gamesPerPage: limitNumber,
        totalGames,
        totalPages,
        hasNextPage:
          pageNumber < totalPages,
        hasPreviousPage:
          pageNumber > 1,
      },
    });

  } catch (error) {
    console.error(
      "Get games error:",
      error
    );

    res.status(500).json({
      message: "Failed to fetch games",
      error: error.message,
    });
  }
};


// =========================
// GET SINGLE GAME
// =========================

export const getGameById = async (
  req,
  res
) => {
  try {
    const game = await Game.findOne({
      gameId: Number(req.params.id),
    });

    if (!game) {
      return res.status(404).json({
        message: "Game not found",
      });
    }

    res.status(200).json({
      game,
    });

  } catch (error) {
    console.error(
      "Get game error:",
      error
    );

    res.status(500).json({
      message: "Failed to fetch game",
      error: error.message,
    });
  }
};