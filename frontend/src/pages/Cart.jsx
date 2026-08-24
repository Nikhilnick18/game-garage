import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { FiTrash2, FiShoppingCart } from "react-icons/fi";
import { useCart } from "../context/CartContext";

function Cart() {
  const {
    cart,
    removeFromCart,
    clearCart,
  } = useCart();

  const [games, setGames] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  // =========================
  // FETCH LATEST GAME DATA
  // =========================

  useEffect(() => {
    const fetchGames = async () => {
      try {
        setLoading(true);
        
const response = await fetch(
  `${import.meta.env.VITE_API_URL}/api/games`
        
        );

        const data = await response.json();

        if (!response.ok) {
          throw new Error(
            data.message || "Failed to fetch games"
          );
        }

        setGames(data.games || []);
      } catch (error) {
        console.error("Cart games error:", error);

        setError(
          error.message || "Failed to load cart"
        );
      } finally {
        setLoading(false);
      }
    };

    fetchGames();
  }, []);

  // =========================
  // MERGE CART + MONGODB DATA
  // =========================

  const cartGames = cart
    .map((cartGame) => {
      const id = cartGame.id ?? cartGame.gameId;

      const latestGame = games.find(
        (game) =>
          String(game.gameId) === String(id)
      );

      if (!latestGame) {
        return null;
      }

      return {
        ...latestGame,
        id: latestGame.gameId,
      };
    })
    .filter(Boolean);

  // =========================
  // TOTAL FROM MONGODB PRICE
  // =========================

  const total = cartGames.reduce(
    (sum, game) =>
      sum + Number(game.price || 0),
    0
  );

  // =========================
  // LOADING
  // =========================

  if (loading) {
    return (
      <section className="min-h-screen bg-black text-white py-20 px-6">

        <div className="max-w-6xl mx-auto">

          <div className="h-10 w-64 bg-zinc-900 rounded animate-pulse mb-10" />

          <div className="grid lg:grid-cols-3 gap-8">

            <div className="lg:col-span-2 space-y-4">

              {[1, 2, 3].map((item) => (
                <div
                  key={item}
                  className="h-28 bg-zinc-900 rounded-xl animate-pulse"
                />
              ))}

            </div>

            <div className="h-64 bg-zinc-900 rounded-xl animate-pulse" />

          </div>

        </div>

      </section>
    );
  }

  // =========================
  // ERROR
  // =========================

  if (error) {
    return (
      <section className="min-h-screen bg-black text-white flex items-center justify-center px-6">

        <div className="text-center">

          <div className="text-5xl mb-5">
            ⚠️
          </div>

          <h1 className="text-3xl font-bold">
            Unable to Load Cart
          </h1>

          <p className="text-red-400 mt-3">
            {error}
          </p>

        </div>

      </section>
    );
  }

  // =========================
  // EMPTY CART
  // =========================

  if (cartGames.length === 0) {
    return (
      <section className="min-h-screen bg-black text-white py-20 px-6">

        <div className="max-w-5xl mx-auto text-center">

          <div className="text-7xl mb-6">
            🛒
          </div>

          <h1 className="text-4xl font-bold">
            Your Cart is Empty
          </h1>

          <p className="text-gray-400 mt-3">
            Discover a game and add it to your cart.
          </p>

          <Link
            to="/games"
            className="inline-block mt-8 bg-purple-600 hover:bg-purple-700 px-6 py-3 rounded-lg font-semibold transition"
          >
            Browse Games
          </Link>

        </div>

      </section>
    );
  }

  return (
    <section className="min-h-screen bg-black text-white py-20 px-6">

      <div className="max-w-6xl mx-auto">

        {/* Header */}

        <div className="flex items-center justify-between mb-10">

          <div>

            <p className="text-purple-400 uppercase tracking-widest text-sm font-semibold">
              Your Selection
            </p>

            <h1 className="text-4xl md:text-5xl font-black mt-2">
              Shopping Cart 🛒
            </h1>

          </div>

          <button
            onClick={clearCart}
            className="text-sm text-red-400 hover:text-red-300 transition"
          >
            Clear Cart
          </button>

        </div>


        <div className="grid lg:grid-cols-3 gap-8">

          {/* ========================= */}
          {/* GAMES */}
          {/* ========================= */}

          <div className="lg:col-span-2 space-y-4">

            {cartGames.map((game) => (

              <div
                key={game.id}
                className="bg-zinc-900 border border-zinc-800 rounded-xl p-4 flex flex-col sm:flex-row items-start sm:items-center gap-5"
              >

                <img
                  src={game.image}
                  alt={game.title}
                  className="w-full sm:w-32 h-40 sm:h-20 object-cover rounded-lg"
                />

                <div className="flex-1">

                  <h2 className="text-xl font-bold">
                    {game.title}
                  </h2>

                  <p className="text-gray-400 mt-1">
                    {game.genre}
                  </p>

                  <p className="text-purple-400 text-sm mt-2">
                    {game.platform}
                  </p>

                </div>

                <div className="flex items-center justify-between w-full sm:w-auto gap-6">

                  <p className="text-lg font-bold">
                    ₹{game.price}
                  </p>

                  <button
                    onClick={() =>
                      removeFromCart(game.id)
                    }
                    className="text-red-400 hover:text-red-300 transition"
                    aria-label={`Remove ${game.title}`}
                  >
                    <FiTrash2 size={20} />
                  </button>

                </div>

              </div>

            ))}

          </div>


          {/* ========================= */}
          {/* SUMMARY */}
          {/* ========================= */}

          <div className="bg-zinc-900 border border-zinc-800 rounded-xl p-6 h-fit">

            <div className="flex items-center gap-3">

              <FiShoppingCart
                className="text-purple-400"
                size={24}
              />

              <h2 className="text-2xl font-bold">
                Order Summary
              </h2>

            </div>


            <div className="flex justify-between text-gray-400 mt-6">

              <span>
                Items
              </span>

              <span>
                {cartGames.length}
              </span>

            </div>


            <div className="border-t border-zinc-800 my-5" />


            <div className="flex justify-between items-center">

              <span className="text-xl font-bold">
                Total
              </span>

              <span className="text-2xl font-black text-purple-400">
                ₹{total}
              </span>

            </div>


            <Link
              to="/checkout"
              className="block w-full text-center bg-purple-600 hover:bg-purple-700 active:scale-95 py-3 rounded-lg font-semibold mt-6 transition-all duration-200"
            >
              Proceed to Checkout
            </Link>


            <Link
              to="/games"
              className="block w-full text-center text-gray-400 hover:text-white mt-4 transition"
            >
              Continue Shopping
            </Link>

          </div>

        </div>

      </div>

    </section>
  );
}

export default Cart;