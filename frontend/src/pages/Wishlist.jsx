import { useEffect, useMemo, useState } from "react";
import GameCard from "../components/GameCard";
import { useWishlist } from "../context/WishlistContext";

function Wishlist() {
  const { wishlist, loading: wishlistLoading } = useWishlist();

  const [games, setGames] = useState([]);
  const [gamesLoading, setGamesLoading] = useState(true);
  const [error, setError] = useState("");

  // =========================
  // FETCH GAMES FROM MONGODB
  // =========================

  useEffect(() => {
    const fetchGames = async () => {
      try {
        setGamesLoading(true);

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
        console.error("Wishlist games error:", error);

        setError(
          error.message || "Failed to load games"
        );
      } finally {
        setGamesLoading(false);
      }
    };

    fetchGames();
  }, []);

  // =========================
  // MERGE WISHLIST + MONGODB
  // =========================

  const wishlistGames = useMemo(() => {
    return wishlist
      .map((savedGame) => {
        const gameId =
          savedGame.id ?? savedGame.gameId;

        const originalGame = games.find(
          (game) =>
            String(game.gameId) ===
            String(gameId)
        );

        if (!originalGame) {
          return null;
        }

        return {
          ...originalGame,

          // GameCard / Cart / Wishlist
          // continue using "id"
          id: originalGame.gameId,
        };
      })
      .filter(Boolean);
  }, [wishlist, games]);


  // =========================
  // LOADING
  // =========================

  if (wishlistLoading || gamesLoading) {
    return (
      <section className="min-h-screen bg-black text-white py-20 px-6">

        <div className="max-w-7xl mx-auto">

          <div className="h-12 w-80 bg-zinc-900 rounded animate-pulse mb-10" />

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">

            {[1, 2, 3, 4].map((item) => (
              <div
                key={item}
                className="bg-zinc-900 border border-zinc-800 rounded-2xl overflow-hidden animate-pulse"
              >

                <div className="h-56 bg-zinc-800" />

                <div className="p-5 space-y-3">

                  <div className="h-6 bg-zinc-800 rounded" />

                  <div className="h-4 bg-zinc-800 rounded w-2/3" />

                  <div className="h-10 bg-zinc-800 rounded mt-5" />

                </div>

              </div>
            ))}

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
            Unable to Load Wishlist
          </h1>

          <p className="text-red-400 mt-3">
            {error}
          </p>

        </div>

      </section>
    );
  }


  return (
    <section className="min-h-screen bg-black py-20 px-6 text-white">

      <div className="max-w-7xl mx-auto">

        {/* Header */}

        <div className="flex items-center justify-between mb-10">

          <div>

            <p className="text-purple-400 uppercase tracking-widest text-sm font-semibold">
              Your Collection
            </p>

            <h1 className="text-4xl md:text-5xl font-black mt-2">
              My Wishlist ❤️
            </h1>

          </div>

          <span className="text-gray-400">
            {wishlistGames.length}{" "}
            {wishlistGames.length === 1
              ? "Game"
              : "Games"}
          </span>

        </div>


        {/* Empty */}

        {wishlistGames.length === 0 ? (

          <div className="text-center py-24">

            <div className="text-7xl mb-6">
              💜
            </div>

            <h2 className="text-3xl font-bold">
              Your Wishlist is Empty
            </h2>

            <p className="text-gray-500 mt-3">
              Save games you want to play later.
            </p>

          </div>

        ) : (

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">

            {wishlistGames.map((game) => (

              <GameCard
                key={game.id}
                game={game}
              />

            ))}

          </div>

        )}

      </div>

    </section>
  );
}

export default Wishlist;