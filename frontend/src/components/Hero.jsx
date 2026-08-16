import { Link } from "react-router-dom";
import { FiArrowRight, FiPlay, FiShoppingCart } from "react-icons/fi";

function Hero() {
  return (
    <section className="relative min-h-[90vh] overflow-hidden bg-black text-white">

      {/* Background Glow */}
      <div className="absolute top-20 left-1/4 w-96 h-96 bg-purple-600/20 blur-[120px] rounded-full" />
      <div className="absolute bottom-0 right-10 w-80 h-80 bg-blue-600/10 blur-[120px] rounded-full" />

      {/* Grid */}
      <div
        className="absolute inset-0 opacity-[0.08]"
        style={{
          backgroundImage:
            "linear-gradient(rgba(255,255,255,0.3) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.3) 1px, transparent 1px)",
          backgroundSize: "60px 60px",
        }}
      />

      <div className="relative max-w-7xl mx-auto px-6 py-24 grid lg:grid-cols-2 gap-16 items-center">

        {/* ===================== */}
        {/* LEFT */}
        {/* ===================== */}

        <div>

          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-purple-500/10 border border-purple-500/20 text-purple-400 text-sm font-semibold">
            <span className="w-2 h-2 bg-purple-500 rounded-full animate-pulse" />
            The Ultimate Gaming Store
          </div>

          <h1 className="text-5xl md:text-7xl font-black leading-[0.95] mt-7 tracking-tight">

            Your Next

            <span className="block text-transparent bg-clip-text bg-gradient-to-r from-purple-400 via-purple-500 to-blue-500">
              Gaming Adventure
            </span>

            Starts Here.
          </h1>

          <p className="text-gray-400 text-lg md:text-xl max-w-xl mt-7 leading-relaxed">
            Discover legendary titles, build your collection,
            create your wishlist and get your next game from
            Game Garage.
          </p>

          {/* Buttons */}
          <div className="flex flex-wrap gap-4 mt-9">

            <Link
              to="/games"
              className="group flex items-center gap-3 bg-purple-600 hover:bg-purple-500 px-7 py-4 rounded-xl font-bold shadow-lg shadow-purple-600/20 hover:shadow-purple-600/40 transition-all duration-300 hover:-translate-y-1"
            >
              <FiPlay />

              Explore Games

              <FiArrowRight className="group-hover:translate-x-1 transition" />
            </Link>

            <Link
              to="/wishlist"
              className="flex items-center gap-3 px-7 py-4 rounded-xl border border-zinc-700 bg-white/5 backdrop-blur hover:bg-white/10 hover:border-purple-500 transition-all duration-300"
            >
              ❤️ Wishlist
            </Link>

          </div>

          {/* Stats */}
          <div className="flex flex-wrap gap-10 mt-12">

            <div>
              <p className="text-3xl font-black">
                100+
              </p>

              <p className="text-gray-500 text-sm mt-1">
                Games
              </p>
            </div>

            <div>
              <p className="text-3xl font-black">
                4.8
              </p>

              <p className="text-gray-500 text-sm mt-1">
                Average Rating
              </p>
            </div>

            <div>
              <p className="text-3xl font-black">
                24/7
              </p>

              <p className="text-gray-500 text-sm mt-1">
                Gaming
              </p>
            </div>

          </div>

        </div>


        {/* ===================== */}
        {/* 3D VISUAL */}
        {/* ===================== */}

        <div className="relative h-[520px] flex items-center justify-center perspective-[1200px]">

          {/* Main Glow */}
          <div className="absolute w-80 h-80 bg-purple-600/30 blur-[100px] rounded-full" />

          {/* Main 3D Card */}
          <div
            className="relative w-[320px] h-[420px] rounded-3xl border border-white/10 bg-gradient-to-br from-purple-600/30 via-zinc-900 to-black shadow-2xl shadow-purple-900/30 rotate-[-6deg] hover:rotate-0 transition-all duration-700"
            style={{
              transformStyle: "preserve-3d",
            }}
          >

            {/* Shine */}
            <div className="absolute inset-0 bg-gradient-to-br from-white/10 via-transparent to-transparent rounded-3xl" />

            {/* Content */}
            <div
              className="relative h-full flex flex-col justify-between p-7"
              style={{
                transform: "translateZ(50px)",
              }}
            >

              <div className="flex justify-between items-center">

                <span className="px-3 py-1 rounded-full bg-purple-500/20 text-purple-300 text-xs font-bold">
                  GAME GARAGE
                </span>

                <span className="text-yellow-400">
                  ★ 4.9
                </span>

              </div>

              <div className="text-center">

                <div className="text-8xl mb-5 drop-shadow-[0_20px_30px_rgba(168,85,247,0.4)]">
                  🎮
                </div>

                <h2 className="text-4xl font-black">
                  LEVEL UP
                </h2>

                <p className="text-gray-400 mt-2">
                  Discover your next obsession.
                </p>

              </div>

              <div>

                <div className="flex justify-between text-sm text-gray-400 mb-3">
                  <span>PC</span>
                  <span>PS5</span>
                  <span>Xbox</span>
                  <span>Switch</span>
                </div>

                <Link
                  to="/games"
                  className="block text-center bg-white text-black py-3 rounded-xl font-bold hover:bg-gray-200 transition"
                >
                  Browse Collection
                </Link>

              </div>

            </div>

          </div>


          {/* Floating Card - Left */}
          <div
            className="absolute left-0 top-24 w-40 h-52 bg-zinc-900/90 backdrop-blur-xl border border-zinc-700 rounded-2xl p-4 shadow-2xl rotate-[10deg] animate-[bounce_5s_ease-in-out_infinite]"
          >

            <div className="h-24 rounded-xl bg-gradient-to-br from-blue-500/40 to-black flex items-center justify-center text-4xl">
              ⚔️
            </div>

            <p className="font-bold mt-3">
              Action RPG
            </p>

            <p className="text-xs text-gray-500 mt-1">
              Explore worlds
            </p>

          </div>


          {/* Floating Card - Right */}
          <div
            className="absolute right-0 bottom-20 w-40 h-52 bg-zinc-900/90 backdrop-blur-xl border border-zinc-700 rounded-2xl p-4 shadow-2xl rotate-[-10deg] animate-[bounce_6s_ease-in-out_infinite]"
          >

            <div className="h-24 rounded-xl bg-gradient-to-br from-red-500/40 to-black flex items-center justify-center text-4xl">
              🏎️
            </div>

            <p className="font-bold mt-3">
              Racing
            </p>

            <p className="text-xs text-gray-500 mt-1">
              Feel the speed
            </p>

          </div>

        </div>

      </div>
    </section>
  );
}

export default Hero;