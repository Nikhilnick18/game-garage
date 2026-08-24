import {
  createContext,
  useContext,
  useEffect,
  useState,
} from "react";

const WishlistContext = createContext();

export function WishlistProvider({ children }) {
  const [wishlist, setWishlist] = useState([]);
  const [loading, setLoading] = useState(true);

  // Remove duplicate games
  const removeDuplicates = (games) => {
    const unique = [];
    const ids = new Set();

    games.forEach((game) => {
      const id = String(game.id);

      if (!ids.has(id)) {
        ids.add(id);
        unique.push(game);
      }
    });

    return unique;
  };

  // Fetch wishlist
  const fetchWishlist = async () => {
    const token = localStorage.getItem("token");

    if (!token) {
      setWishlist([]);
      setLoading(false);
      return;
    }

    try {
      const response = await fetch(
      `${import.meta.env.VITE_API_URL}/api/wishlist`,
        {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        }
      );

      const data = await response.json();

      if (!response.ok) {
        throw new Error(
          data.message || "Failed to fetch wishlist"
        );
      }

      const uniqueWishlist = removeDuplicates(
        data.wishlist || []
      );

      setWishlist(uniqueWishlist);
    } catch (error) {
      console.error("Wishlist fetch error:", error);
      setWishlist([]);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchWishlist();
  }, []);

  // Toggle wishlist
  const toggleWishlist = async (game) => {
    const token = localStorage.getItem("token");

    if (!token) {
      alert("Please login to use wishlist");
      return;
    }

    const gameId = String(game.id);

    const exists = wishlist.some(
      (item) => String(item.id) === gameId
    );

    try {
      if (exists) {
        // REMOVE
        const response = await fetch(
          `${import.meta.env.VITE_API_URL}/api/wishlist/${game.id}`,
          {
            method: "DELETE",
            headers: {
              Authorization: `Bearer ${token}`,
            },
          }
        );

        const data = await response.json();

        if (!response.ok) {
          throw new Error(
            data.message || "Failed to remove wishlist"
          );
        }

        setWishlist(
          removeDuplicates(data.wishlist || [])
        );
      } else {
        // ADD
        const response = await fetch(
          `${import.meta.env.VITE_API_URL}/api/wishlist`,
          {
            method: "POST",
            headers: {
              "Content-Type": "application/json",
              Authorization: `Bearer ${token}`,
            },
            body: JSON.stringify(game),
          }
        );

        const data = await response.json();

        if (!response.ok) {
          throw new Error(
            data.message || "Failed to add wishlist"
          );
        }

        setWishlist(
          removeDuplicates(data.wishlist || [])
        );
      }
    } catch (error) {
      console.error("Wishlist error:", error);
    }
  };

  // Check wishlist
  const isInWishlist = (id) => {
    return wishlist.some(
      (game) => String(game.id) === String(id)
    );
  };

  return (
    <WishlistContext.Provider
      value={{
        wishlist,
        toggleWishlist,
        isInWishlist,
        loading,
        fetchWishlist,
      }}
    >
      {children}
    </WishlistContext.Provider>
  );
}

export function useWishlist() {
  return useContext(WishlistContext);
}