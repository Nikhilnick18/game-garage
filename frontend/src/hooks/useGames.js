import { useEffect, useState } from "react";

function useGames({
  page = 1,
  limit = 12,
  search = "",
  genre = "All",
  sort = "rating",
} = {}) {
  const [games, setGames] = useState([]);
  const [pagination, setPagination] = useState({
    currentPage: 1,
    gamesPerPage: 12,
    totalGames: 0,
    totalPages: 0,
    hasNextPage: false,
    hasPreviousPage: false,
  });

  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    const fetchGames = async () => {
      try {
        setLoading(true);
        setError("");

        const params = new URLSearchParams({
          page: String(page),
          limit: String(limit),
          search,
          genre,
          sort,
        });

        const response = await fetch(
          `http://localhost:5000/api/games?${params.toString()}`
        );

        const data = await response.json();

        if (!response.ok) {
          throw new Error(
            data.message || "Failed to fetch games"
          );
        }

        setGames(data.games || []);

        setPagination(
          data.pagination || {
            currentPage: page,
            gamesPerPage: limit,
            totalGames: 0,
            totalPages: 0,
            hasNextPage: false,
            hasPreviousPage: false,
          }
        );
      } catch (error) {
        console.error("Games fetch error:", error);

        setError(
          error.message || "Failed to load games"
        );

        setGames([]);
      } finally {
        setLoading(false);
      }
    };

    fetchGames();
  }, [
    page,
    limit,
    search,
    genre,
    sort,
  ]);

  return {
    games,
    pagination,
    loading,
    error,
  };
}

export default useGames;