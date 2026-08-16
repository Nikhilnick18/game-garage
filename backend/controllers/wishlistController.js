import User from "../models/User.js";

// GET wishlist
export const getWishlist = async (req, res) => {
  try {
    const user = await User.findById(req.userId).select("wishlist");

    if (!user) {
      return res.status(404).json({
        message: "User not found",
      });
    }

    res.status(200).json({
      wishlist: user.wishlist || [],
    });
  } catch (error) {
    res.status(500).json({
      message: "Failed to fetch wishlist",
      error: error.message,
    });
  }
};

// ADD wishlist
export const addToWishlist = async (req, res) => {
  try {
    const user = await User.findById(req.userId);

    if (!user) {
      return res.status(404).json({
        message: "User not found",
      });
    }

    const game = req.body;

    // Prevent duplicate games
    const exists = user.wishlist.some(
      (item) => String(item.id) === String(game.id)
    );

    if (exists) {
      return res.status(400).json({
        message: "Game already in wishlist",
        wishlist: user.wishlist,
      });
    }

    user.wishlist.push(game);

    await user.save();

    res.status(201).json({
      message: "Game added to wishlist",
      wishlist: user.wishlist,
    });
  } catch (error) {
    res.status(500).json({
      message: "Failed to add game",
      error: error.message,
    });
  }
};

// REMOVE wishlist
export const removeFromWishlist = async (req, res) => {
  try {
    const user = await User.findById(req.userId);

    if (!user) {
      return res.status(404).json({
        message: "User not found",
      });
    }

    user.wishlist = user.wishlist.filter(
      (game) => String(game.id) !== String(req.params.gameId)
    );

    await user.save();

    res.status(200).json({
      message: "Game removed from wishlist",
      wishlist: user.wishlist,
    });
  } catch (error) {
    res.status(500).json({
      message: "Failed to remove game",
      error: error.message,
    });
  }
};