import { useMemo, useState } from "react";

import {
  FiSearch,
  FiSliders,
  FiChevronLeft,
  FiChevronRight,
} from "react-icons/fi";

import GameCard from "../components/GameCard";
import useGames from "../hooks/useGames";

function Games() {
  const [search, setSearch] = useState("");
  const [genre, setGenre] = useState("All");
  const [sort, setSort] = useState("rating");
  const [currentPage, setCurrentPage] = useState(1);

  const gamesPerPage = 12;

  // =========================
  // FETCH FROM BACKEND
  // =========================

  const {
    games,
    pagination,
    loading,
    error,
  } = useGames({
    page: currentPage,
    limit: gamesPerPage,
    search,
    genre,
    sort,
  });


  // =========================
  // GENRES
  // =========================
  
  /*
    Genre list comes from the current
    catalogue.

    For now these are the available
    genres in our Game Garage catalogue.
  */

  const genres = useMemo(
    () => [
      "All",
      "Action",
      "Action RPG",
      "Adventure",
      "Battle Royale",
      "Co-op",
      "Fighting",
      "FPS",
      "Horror",
      "Metroidvania",
      "MOBA",
      "MMORPG",
      "Open World",
      "Racing",
      "RPG",
      "Simulation",
      "Sports",
      "Strategy",
      "Survival",
    ],
    []
  );


  // =========================
  // SEARCH
  // =========================

  const handleSearch = (value) => {
    setSearch(value);
    setCurrentPage(1);
  };


  // =========================
  // GENRE
  // =========================

  const handleGenre = (value) => {
    setGenre(value);
    setCurrentPage(1);
  };


  // =========================
  // SORT
  // =========================

  const handleSort = (value) => {
    setSort(value);
    setCurrentPage(1);
  };


  // =========================
  // PAGINATION
  // =========================

  const totalPages =
    pagination?.totalPages || 0;

  const currentPageNumber =
    pagination?.currentPage || currentPage;

  const totalGames =
    pagination?.totalGames || 0;


  // =========================
  // PAGE NUMBERS
  // =========================

  const pageNumbers = useMemo(() => {
    const pages = [];

    if (totalPages <= 7) {
      for (
        let i = 1;
        i <= totalPages;
        i++
      ) {
        pages.push(i);
      }

      return pages;
    }

    pages.push(1);

    if (currentPageNumber > 3) {
      pages.push("...");
    }

    const start = Math.max(
      2,
      currentPageNumber - 1
    );

    const end = Math.min(
      totalPages - 1,
      currentPageNumber + 1
    );

    for (
      let i = start;
      i <= end;
      i++
    ) {
      pages.push(i);
    }

    if (
      currentPageNumber <
      totalPages - 2
    ) {
      pages.push("...");
    }

    pages.push(totalPages);

    return pages;
  }, [
    currentPageNumber,
    totalPages,
  ]);


  // =========================
  // LOADING
  // =========================

  if (loading) {
    return (
      <section className="min-h-screen bg-black text-white py-20 px-6">

        <div className="max-w-7xl mx-auto">

          <div className="h-5 w-32 bg-zinc-900 rounded animate-pulse" />

          <div className="h-14 w-80 bg-zinc-900 rounded mt-4 animate-pulse" />

          <div className="h-5 w-96 max-w-full bg-zinc-900 rounded mt-4 animate-pulse" />


          {/* Filter Skeleton */}

          <div className="bg-zinc-900 border border-zinc-800 rounded-2xl p-4 mt-10 mb-10">

            <div className="flex flex-col lg:flex-row gap-4">

              <div className="flex-1 h-12 bg-zinc-800 rounded-xl animate-pulse" />

              <div className="lg:w-52 h-12 bg-zinc-800 rounded-xl animate-pulse" />

              <div className="lg:w-52 h-12 bg-zinc-800 rounded-xl animate-pulse" />

            </div>

          </div>


          {/* Game Skeletons */}

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">

            {Array.from({
              length: gamesPerPage,
            }).map((_, index) => (

              <div
                key={index}
                className="bg-zinc-900 border border-zinc-800 rounded-2xl overflow-hidden animate-pulse"
              >

                <div className="h-56 bg-zinc-800" />

                <div className="p-5 space-y-3">

                  <div className="h-6 bg-zinc-800 rounded" />

                  <div className="h-4 bg-zinc-800 rounded w-2/3" />

                  <div className="h-4 bg-zinc-800 rounded w-1/3" />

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

        <div className="text-center max-w-md">

          <div className="text-6xl mb-5">
            ⚠️
          </div>

          <h1 className="text-3xl font-bold">
            Unable to Load Games
          </h1>

          <p className="text-red-400 mt-3">
            {error}
          </p>

          <button
            onClick={() =>
              window.location.reload()
            }
            className="mt-6 bg-purple-600 hover:bg-purple-700 px-6 py-3 rounded-lg font-semibold transition"
          >
            Try Again
          </button>

        </div>

      </section>
    );
  }


  return (
    <section className="min-h-screen bg-black text-white py-20 px-6">

      <div className="max-w-7xl mx-auto">

        {/* ========================= */}
        {/* HEADER */}
        {/* ========================= */}

        <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-5 mb-10">

          <div>

            <p className="text-purple-400 uppercase tracking-widest font-semibold text-sm">
              Game Library
            </p>

            <h1 className="text-5xl md:text-6xl font-black mt-2">
              Explore Games 🎮
            </h1>

            <p className="text-gray-400 mt-3 text-lg">
              Discover your next gaming adventure.
            </p>

          </div>


          <div className="text-gray-400">

            Showing{" "}

            <span className="text-white font-semibold">
              {totalGames}
            </span>{" "}

            {totalGames === 1
              ? "game"
              : "games"}

          </div>

        </div>


        {/* ========================= */}
        {/* FILTER BAR */}
        {/* ========================= */}

        <div className="bg-zinc-900 border border-zinc-800 rounded-2xl p-4 mb-10">

          <div className="flex flex-col lg:flex-row gap-4">

            {/* Search */}

            <div className="relative flex-1">

              <FiSearch
                size={20}
                className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-500"
              />

              <input
                type="text"
                value={search}
                onChange={(e) =>
                  handleSearch(
                    e.target.value
                  )
                }
                placeholder="Search games..."
                className="w-full bg-zinc-800 border border-zinc-700 rounded-xl pl-12 pr-4 py-3 outline-none focus:border-purple-500 transition"
              />

            </div>


            {/* Genre */}

            <div className="relative">

              <FiSliders
                size={18}
                className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-500 pointer-events-none"
              />

              <select
                value={genre}
                onChange={(e) =>
                  handleGenre(
                    e.target.value
                  )
                }
                className="w-full lg:w-52 bg-zinc-800 border border-zinc-700 rounded-xl pl-11 pr-4 py-3 outline-none focus:border-purple-500"
              >

                {genres.map((item) => (
                  <option
                    key={item}
                    value={item}
                  >
                    {item}
                  </option>
                ))}

              </select>

            </div>


            {/* Sort */}

            <select
              value={sort}
              onChange={(e) =>
                handleSort(
                  e.target.value
                )
              }
              className="w-full lg:w-52 bg-zinc-800 border border-zinc-700 rounded-xl px-4 py-3 outline-none focus:border-purple-500"
            >

              <option value="rating">
                Highest Rated
              </option>

              <option value="price-low">
                Price: Low to High
              </option>

              <option value="price-high">
                Price: High to Low
              </option>

              <option value="name">
                Name: A-Z
              </option>

            </select>

          </div>

        </div>


        {/* ========================= */}
        {/* EMPTY */}
        {/* ========================= */}

        {games.length === 0 ? (

          <div className="text-center py-24">

            <div className="text-7xl mb-6">
              🎮
            </div>

            <h2 className="text-3xl font-bold">
              No Games Found
            </h2>

            <p className="text-gray-500 mt-3">
              Try changing your search or filters.
            </p>

            <button
              onClick={() => {
                setSearch("");
                setGenre("All");
                setSort("rating");
                setCurrentPage(1);
              }}
              className="mt-6 bg-purple-600 hover:bg-purple-700 px-6 py-3 rounded-lg font-semibold transition"
            >
              Clear Filters
            </button>

          </div>

        ) : (

          <>

            {/* ========================= */}
            {/* GAME GRID */}
            {/* ========================= */}

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">

              {games.map((game) => (

                <GameCard
                  key={game.gameId || game.id}
                  game={{
                    ...game,

                    id:
                      game.gameId ||
                      game.id,
                  }}
                />

              ))}

            </div>


            {/* ========================= */}
            {/* RANGE */}
            {/* ========================= */}

            <div className="flex justify-center mt-8">

              <p className="text-gray-500 text-sm">

                Showing{" "}

                <span className="text-gray-300">
                  {(currentPageNumber - 1) *
                    gamesPerPage +
                    1}
                </span>

                {" - "}

                <span className="text-gray-300">
                  {Math.min(
                    currentPageNumber *
                      gamesPerPage,
                    totalGames
                  )}
                </span>

                {" of "}

                <span className="text-gray-300">
                  {totalGames}
                </span>

              </p>

            </div>


            {/* ========================= */}
            {/* PAGINATION */}
            {/* ========================= */}

            {totalPages > 1 && (

              <div className="flex items-center justify-center gap-2 mt-6">

                {/* Previous */}

                <button
                  onClick={() =>
                    setCurrentPage(
                      (page) =>
                        Math.max(
                          page - 1,
                          1
                        )
                    )
                  }
                  disabled={
                    !pagination.hasPreviousPage
                  }
                  className="w-11 h-11 rounded-lg bg-zinc-900 border border-zinc-800 flex items-center justify-center hover:border-purple-500 disabled:opacity-30 disabled:cursor-not-allowed transition"
                >
                  <FiChevronLeft size={19} />
                </button>


                {/* Pages */}

                <div className="flex items-center gap-2">

                  {pageNumbers.map(
                    (page, index) => {

                      if (
                        page === "..."
                      ) {
                        return (
                          <span
                            key={`dots-${index}`}
                            className="w-8 text-center text-gray-500"
                          >
                            ...
                          </span>
                        );
                      }

                      return (
                        <button
                          key={page}
                          onClick={() =>
                            setCurrentPage(
                              page
                            )
                          }
                          className={`w-11 h-11 rounded-lg font-semibold transition ${
                            currentPageNumber ===
                            page
                              ? "bg-purple-600 text-white shadow-lg shadow-purple-600/20"
                              : "bg-zinc-900 border border-zinc-800 text-gray-300 hover:border-purple-500 hover:text-white"
                          }`}
                        >
                          {page}
                        </button>
                      );
                    }
                  )}

                </div>


                {/* Next */}

                <button
                  onClick={() =>
                    setCurrentPage(
                      (page) =>
                        Math.min(
                          page + 1,
                          totalPages
                        )
                    )
                  }
                  disabled={
                    !pagination.hasNextPage
                  }
                  className="w-11 h-11 rounded-lg bg-zinc-900 border border-zinc-800 flex items-center justify-center hover:border-purple-500 disabled:opacity-30 disabled:cursor-not-allowed transition"
                >
                  <FiChevronRight size={19} />
                </button>

              </div>

            )}

          </>

        )}

      </div>

    </section>
  );
}

export default Games;