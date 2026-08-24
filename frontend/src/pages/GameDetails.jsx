import { useEffect, useState } from "react";
import {
  FiHeart,
  FiStar,
  FiShoppingCart,
  FiZap,
} from "react-icons/fi";
import { useNavigate, useParams } from "react-router-dom";

import { useWishlist } from "../context/WishlistContext";
import { useCart } from "../context/CartContext";

function GameDetails() {
  const { id } = useParams();
  const navigate = useNavigate();

  const [game, setGame] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  const {
    toggleWishlist,
    isInWishlist,
  } = useWishlist();

  const {
    addToCart,
    isInCart,
    buyNow,
  } = useCart();

  // =========================
  // FETCH GAME FROM MONGODB
  // =========================

  useEffect(() => {
    const fetchGame = async () => {
      try {
        setLoading(true);
        setError("");

            const response = await fetch(
  `${import.meta.env.VITE_API_URL}/api/games/${id}`
);

          
        

        const data = await response.json();

        if (!response.ok) {
          throw new Error(
            data.message || "Game not found"
          );
        }

        // Convert MongoDB gameId into
        // the id expected by existing contexts
        setGame({
          ...data.game,
          id: data.game.gameId,
        });

      } catch (error) {
        console.error("Game details error:", error);

        setError(
          error.message || "Failed to load game"
        );
      } finally {
        setLoading(false);
      }
    };

    fetchGame();
  }, [id]);


  // =========================
  // LOADING
  // =========================

  if (loading) {
    return (
      <section className="min-h-screen bg-black text-white px-6 py-20">

        <div className="max-w-6xl mx-auto animate-pulse">

          <div className="w-full h-[400px] bg-zinc-900 rounded-2xl" />

          <div className="mt-10">

            <div className="h-12 bg-zinc-900 rounded w-1/2" />

            <div className="h-5 bg-zinc-900 rounded w-1/4 mt-4" />

            <div className="h-32 bg-zinc-900 rounded mt-10" />

          </div>

        </div>

      </section>
    );
  }


  // =========================
  // ERROR
  // =========================

  if (error || !game) {
    return (
      <section className="min-h-screen bg-black text-white flex items-center justify-center px-6">

        <div className="text-center">

          <div className="text-6xl mb-5">
            🎮
          </div>

          <h1 className="text-4xl font-bold">
            Game Not Found
          </h1>

          <p className="text-gray-500 mt-3">
            {error || "This game does not exist."}
          </p>

          <button
            onClick={() => navigate("/games")}
            className="mt-6 bg-purple-600 hover:bg-purple-700 px-6 py-3 rounded-lg font-semibold"
          >
            Browse Games
          </button>

        </div>

      </section>
    );
  }


  // =========================
  // GAME STATE
  // =========================

  const saved = isInWishlist(game.id);
  const inCart = isInCart(game.id);


  // =========================
  // WISHLIST
  // =========================

  const handleWishlist = (e) => {
    e.preventDefault();
    e.stopPropagation();

    toggleWishlist(game);
  };


  // =========================
  // CART
  // =========================

  const handleAddToCart = () => {
    addToCart(game);
  };


  const handleGoToCart = () => {
    navigate("/cart");
  };


  // =========================
  // BUY NOW
  // =========================

  const handleBuyNow = () => {
    buyNow(game);
    navigate("/checkout");
  };


  return (
    <section className="min-h-screen bg-black text-white">


      {/* ========================= */}
      {/* BANNER */}
      {/* ========================= */}

      <div className="relative">

        <img
          src={game.image}
          alt={game.title}
          className="w-full h-[300px] md:h-[450px] object-cover"
        />

        <div className="absolute inset-0 bg-gradient-to-t from-black via-black/40 to-transparent" />

      </div>


      {/* ========================= */}
      {/* CONTENT */}
      {/* ========================= */}

      <div className="max-w-6xl mx-auto px-6 py-10">


        {/* Title + Wishlist */}

        <div className="flex justify-between items-start gap-6">

          <div>

            <h1 className="text-4xl md:text-5xl font-black">
              {game.title}
            </h1>

            <p className="text-gray-400 mt-3">
              {game.genre}
            </p>

          </div>


          {/* Wishlist */}

          <button
            onClick={handleWishlist}
            className={`shrink-0 w-12 h-12 rounded-xl flex items-center justify-center transition ${
              saved
                ? "bg-red-500 text-white"
                : "bg-zinc-900 border border-zinc-700 hover:bg-red-500"
            }`}
          >

            <FiHeart
              size={22}
              fill={
                saved
                  ? "currentColor"
                  : "none"
              }
            />

          </button>

        </div>


        {/* ========================= */}
        {/* GAME INFO */}
        {/* ========================= */}

        <div className="flex flex-wrap gap-4 mt-8">

          <div className="bg-zinc-900 border border-zinc-800 rounded-xl px-5 py-4 flex items-center gap-2">

            <FiStar
              className="text-yellow-400"
              fill="currentColor"
            />

            {game.rating}

          </div>


          <div className="bg-zinc-900 border border-zinc-800 rounded-xl px-5 py-4">
            🎮 {game.platform}
          </div>


          <div className="bg-zinc-900 border border-zinc-800 rounded-xl px-5 py-4">
            📅 {game.releaseDate}
          </div>

        </div>


        {/* ========================= */}
        {/* PURCHASE */}
        {/* ========================= */}

        <div className="mt-10 bg-zinc-900 border border-zinc-800 rounded-2xl p-6">

          <div className="flex flex-col md:flex-row md:items-center justify-between gap-6">


            <div>

              <p className="text-gray-400 text-sm">
                Game Price
              </p>

              <p className="text-4xl font-black mt-1">
                ₹{game.price || 0}
              </p>

            </div>


            <div className="flex flex-wrap gap-3">

              {/* CART */}

              {inCart ? (

                <button
                  onClick={handleGoToCart}
                  className="flex items-center gap-2 bg-green-600 hover:bg-green-700 px-6 py-3 rounded-lg font-semibold transition"
                >

                  <FiShoppingCart size={19} />

                  Go to Cart

                </button>

              ) : (

                <button
                  onClick={handleAddToCart}
                  className="flex items-center gap-2 bg-purple-600 hover:bg-purple-700 px-6 py-3 rounded-lg font-semibold transition"
                >

                  <FiShoppingCart size={19} />

                  Add to Cart

                </button>

              )}


              {/* BUY NOW */}

              <button
                onClick={handleBuyNow}
                className="flex items-center gap-2 bg-white text-black hover:bg-gray-200 px-6 py-3 rounded-lg font-semibold transition"
              >

                <FiZap size={19} />

                Buy Now

              </button>

            </div>

          </div>

        </div>


        {/* ========================= */}
        {/* ABOUT */}
        {/* ========================= */}

        <h2 className="text-3xl font-bold mt-12">
          About Game
        </h2>

        <p className="text-gray-300 mt-5 leading-8">
          {game.description}
        </p>


        {/* ========================= */}
        {/* DEVELOPER */}
        {/* ========================= */}

        <h2 className="text-3xl font-bold mt-12">
          Developer
        </h2>

        <p className="text-gray-300 mt-3">
          {game.developer}
        </p>


      </div>

    </section>
  );
}

export default GameDetails;