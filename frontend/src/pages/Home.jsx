import { Link } from "react-router-dom";
import {
  FiArrowRight,
  FiShoppingCart,
  FiHeart,
  FiStar,
} from "react-icons/fi";

import Hero from "../components/Hero";
import GameCard from "../components/GameCard";
import useGames from "../hooks/useGames";

function Home() {
  const { games, loading, error } = useGames();

  // Highest rated games from MongoDB
  const featuredGames = [...games]
    .sort(
      (a, b) =>
        Number(b.rating || 0) -
        Number(a.rating || 0)
    )
    .slice(0, 8);

  const categories = [
    {
      name: "Action",
      icon: "⚔️",
      description: "Fast-paced adventures",
    },
    {
      name: "RPG",
      icon: "🧙",
      description: "Build your legend",
    },
    {
      name: "Racing",
      icon: "🏎️",
      description: "Feel the speed",
    },
    {
      name: "Adventure",
      icon: "🌎",
      description: "Explore new worlds",
    },
  ];

  return (
    <main className="bg-black text-white">

      {/* HERO */}
      <Hero />

      {/* ========================= */}
      {/* FEATURED GAMES */}
      {/* ========================= */}

      <section className="py-24">

        <div className="max-w-7xl mx-auto px-6">

          <div className="flex items-end justify-between mb-10">

            <div>
              <p className="text-purple-400 font-semibold uppercase tracking-widest text-sm">
                Top Picks
              </p>

              <h2 className="text-4xl md:text-5xl font-black mt-2">
                Featured Games
              </h2>

              <p className="text-gray-500 mt-3">
                The highest-rated games in Game Garage.
              </p>
            </div>

            <Link
              to="/games"
              className="hidden md:flex items-center gap-2 text-purple-400 hover:text-purple-300 font-semibold"
            >
              View All
              <FiArrowRight />
            </Link>

          </div>


          {/* Loading */}
          {loading && (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-7">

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
          )}


          {/* Error */}
          {!loading && error && (
            <div className="bg-red-500/10 border border-red-500/20 rounded-xl p-6 text-red-400">
              Unable to load featured games.
            </div>
          )}


          {/* Games */}
          {!loading && !error && (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-7">

              {featuredGames.map((game) => (
                <GameCard
                  key={game.gameId || game.id}
                  game={{
                    ...game,
                    id: game.gameId || game.id,
                  }}
                />
              ))}

            </div>
          )}


          <Link
            to="/games"
            className="md:hidden flex items-center justify-center gap-2 mt-8 bg-zinc-900 border border-zinc-800 py-3 rounded-xl"
          >
            View All Games
            <FiArrowRight />
          </Link>

        </div>

      </section>


      {/* ========================= */}
      {/* CATEGORIES */}
      {/* ========================= */}

      <section className="py-24 bg-zinc-950">

        <div className="max-w-7xl mx-auto px-6">

          <div className="text-center mb-12">

            <p className="text-purple-400 font-semibold uppercase tracking-widest text-sm">
              Find Your Style
            </p>

            <h2 className="text-4xl md:text-5xl font-black mt-2">
              Explore Categories
            </h2>

          </div>


          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">

            {categories.map((category) => (

              <Link
                key={category.name}
                to="/games"
                className="group relative overflow-hidden bg-zinc-900 border border-zinc-800 rounded-2xl p-7 hover:-translate-y-2 hover:border-purple-500 transition-all duration-300"
              >

                <div className="absolute -right-10 -top-10 w-32 h-32 bg-purple-600/10 rounded-full blur-2xl group-hover:bg-purple-600/30 transition" />

                <div className="relative">

                  <div className="text-5xl mb-6">
                    {category.icon}
                  </div>

                  <h3 className="text-2xl font-bold">
                    {category.name}
                  </h3>

                  <p className="text-gray-500 mt-2">
                    {category.description}
                  </p>

                  <div className="flex items-center gap-2 text-purple-400 mt-6 font-semibold">
                    Explore
                    <FiArrowRight className="group-hover:translate-x-2 transition" />
                  </div>

                </div>

              </Link>

            ))}

          </div>

        </div>

      </section>


      {/* ========================= */}
      {/* WHY GAME GARAGE */}
      {/* ========================= */}

      <section className="py-24">

        <div className="max-w-7xl mx-auto px-6">

          <div className="grid lg:grid-cols-2 gap-16 items-center">

            <div>

              <p className="text-purple-400 uppercase tracking-widest font-semibold text-sm">
                Why Game Garage?
              </p>

              <h2 className="text-4xl md:text-5xl font-black mt-3">
                Everything You Need
                <span className="text-purple-500">
                  {" "}In One Place.
                </span>
              </h2>

              <p className="text-gray-400 mt-6 text-lg leading-relaxed">
                Browse games, save your favorites, manage your
                cart and securely place orders — all from one
                gaming marketplace.
              </p>

              <Link
                to="/games"
                className="inline-flex items-center gap-3 mt-8 bg-purple-600 hover:bg-purple-700 px-6 py-3 rounded-xl font-bold transition"
              >
                Start Exploring
                <FiArrowRight />
              </Link>

            </div>


            <div className="grid grid-cols-2 gap-5">

              <div className="bg-zinc-900 border border-zinc-800 rounded-2xl p-7 hover:border-purple-500 transition">

                <FiShoppingCart
                  size={28}
                  className="text-purple-400"
                />

                <h3 className="text-xl font-bold mt-5">
                  Easy Shopping
                </h3>

                <p className="text-gray-500 text-sm mt-2">
                  Add games to your cart and checkout easily.
                </p>

              </div>


              <div className="bg-zinc-900 border border-zinc-800 rounded-2xl p-7 hover:border-purple-500 transition">

                <FiHeart
                  size={28}
                  className="text-red-400"
                />

                <h3 className="text-xl font-bold mt-5">
                  Wishlist
                </h3>

                <p className="text-gray-500 text-sm mt-2">
                  Never lose track of games you love.
                </p>

              </div>


              <div className="bg-zinc-900 border border-zinc-800 rounded-2xl p-7 hover:border-purple-500 transition">

                <FiStar
                  size={28}
                  className="text-yellow-400"
                />

                <h3 className="text-xl font-bold mt-5">
                  Discover
                </h3>

                <p className="text-gray-500 text-sm mt-2">
                  Find highly rated games across genres.
                </p>

              </div>


              <div className="bg-zinc-900 border border-zinc-800 rounded-2xl p-7 hover:border-purple-500 transition">

                <span className="text-3xl">
                  🔐
                </span>

                <h3 className="text-xl font-bold mt-5">
                  Secure
                </h3>

                <p className="text-gray-500 text-sm mt-2">
                  JWT authentication and protected orders.
                </p>

              </div>

            </div>

          </div>

        </div>

      </section>


      {/* ========================= */}
      {/* FINAL CTA */}
      {/* ========================= */}

      <section className="px-6 pb-24">

        <div className="relative max-w-7xl mx-auto overflow-hidden rounded-3xl border border-purple-500/20 bg-gradient-to-br from-purple-900/40 via-zinc-900 to-black p-10 md:p-16 text-center">

          <div className="absolute inset-0 bg-purple-600/5" />

          <div className="relative">

            <div className="text-6xl mb-6">
              🎮
            </div>

            <h2 className="text-4xl md:text-5xl font-black">
              Ready to Level Up?
            </h2>

            <p className="text-gray-400 max-w-xl mx-auto mt-4">
              Your next gaming adventure is waiting.
            </p>

            <Link
              to="/games"
              className="inline-flex items-center gap-3 mt-8 bg-white text-black hover:bg-gray-200 px-8 py-4 rounded-xl font-bold transition"
            >
              Explore Games
              <FiArrowRight />
            </Link>

          </div>

        </div>

      </section>

    </main>
  );
}

export default Home;