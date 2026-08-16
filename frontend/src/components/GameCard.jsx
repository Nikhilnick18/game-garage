import {
  FiHeart,
  FiStar,
  FiZap,
} from "react-icons/fi";

import {
  Link,
  useNavigate,
} from "react-router-dom";

import { useWishlist } from "../context/WishlistContext";
import { useCart } from "../context/CartContext";

function GameCard({ game }) {
  const navigate = useNavigate();

  const {
    toggleWishlist,
    isInWishlist,
  } = useWishlist();

  const { buyNow } = useCart();

  const saved = isInWishlist(game.id);

  // Wishlist
  const handleWishlist = (e) => {
    e.preventDefault();
    e.stopPropagation();

    toggleWishlist(game);
  };

  // Buy Now
  const handleBuyNow = (e) => {
    e.preventDefault();
    e.stopPropagation();

    buyNow(game);
    navigate("/checkout");
  };

  return (
    <Link
      to={`/games/${game.id}`}
      className="group block bg-zinc-900 rounded-2xl overflow-hidden border border-zinc-800 hover:border-purple-500 hover:-translate-y-2 transition-all duration-300"
    >
      {/* Image */}
      <div className="relative overflow-hidden">

        <img
          src={game.image}
          alt={game.title}
          className="w-full h-56 object-cover group-hover:scale-110 transition duration-500"
        />

        {/* Wishlist */}
        <button
          onClick={handleWishlist}
          className={`absolute top-4 right-4 w-10 h-10 rounded-full flex items-center justify-center backdrop-blur-md transition-all duration-300 ${
            saved
              ? "bg-red-500 text-white"
              : "bg-black/70 text-white hover:bg-red-500"
          }`}
        >
          <FiHeart
            size={20}
            fill={saved ? "currentColor" : "none"}
          />
        </button>

        {/* Rating */}
        <div className="absolute bottom-4 left-4 flex items-center gap-1 bg-black/75 backdrop-blur-md px-3 py-1.5 rounded-full text-yellow-400">
          <FiStar
            size={15}
            fill="currentColor"
          />

          <span className="text-sm font-semibold">
            {game.rating}
          </span>
        </div>

      </div>

      {/* Content */}
      <div className="p-5">

        <h3 className="text-white text-xl font-bold truncate">
          {game.title}
        </h3>

        <p className="text-gray-400 mt-1">
          {game.genre}
        </p>

        <div className="mt-4">
          <span className="text-purple-400 text-sm font-medium">
            {game.platform}
          </span>
        </div>

        {/* Price + Buy Now */}
        <div className="mt-5 pt-4 border-t border-zinc-800">

          <div className="flex items-center justify-between gap-3">

            <span className="text-white text-xl font-bold">
              ₹{game.price || 0}
            </span>

            <button
              onClick={handleBuyNow}
              className="flex items-center gap-2 bg-white text-black hover:bg-gray-200 px-4 py-2.5 rounded-lg text-sm font-semibold transition"
            >
              <FiZap size={17} />
              Buy Now
            </button>

          </div>

        </div>

      </div>
    </Link>
  );
}

export default GameCard;