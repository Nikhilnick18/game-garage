import {
  useState,
  useEffect,
  useRef,
} from "react";

import {
  Link,
  useNavigate,
} from "react-router-dom";

import {
  FiUser,
  FiHeart,
  FiGrid,
  FiLogOut,
  FiChevronDown,
  FiShoppingCart,
} from "react-icons/fi";

import { useAuth } from "../context/AuthContext";
import { useCart } from "../context/CartContext";

function Navbar() {
  const navigate = useNavigate();

  const { user, logout } = useAuth();
  const { cart } = useCart();

  const [open, setOpen] = useState(false);

  const dropdownRef = useRef(null);

  // Close dropdown when clicking outside
  useEffect(() => {
    const handleClickOutside = (event) => {
      if (
        dropdownRef.current &&
        !dropdownRef.current.contains(event.target)
      ) {
        setOpen(false);
      }
    };

    document.addEventListener(
      "mousedown",
      handleClickOutside
    );

    return () => {
      document.removeEventListener(
        "mousedown",
        handleClickOutside
      );
    };
  }, []);

  const handleLogout = () => {
    logout();

    setOpen(false);

    navigate("/login");
  };

  return (
    <nav className="bg-black border-b border-zinc-800 text-white px-8 py-4">

      <div className="max-w-7xl mx-auto flex items-center justify-between">

        {/* Logo */}
        <Link
          to="/"
          className="text-2xl font-bold flex items-center gap-2"
        >
          🎮 Game Garage
        </Link>

        {/* Navigation */}
        <div className="flex items-center gap-8">

          {/* Home */}
          <Link
            to="/"
            className="hover:text-purple-400 transition"
          >
            Home
          </Link>

          {/* Games */}
          <Link
            to="/games"
            className="hover:text-purple-400 transition"
          >
            Games
          </Link>

          {/* Wishlist */}
          <Link
            to="/wishlist"
            className="hover:text-purple-400 transition"
          >
            Wishlist
          </Link>

          {/* Cart */}
          <Link
            to="/cart"
            className="relative flex items-center gap-2 hover:text-purple-400 transition"
          >
            <FiShoppingCart size={21} />

            <span>Cart</span>

            {cart.length > 0 && (
              <span className="absolute -top-3 -right-4 bg-purple-600 text-white text-xs font-bold w-5 h-5 rounded-full flex items-center justify-center">
                {cart.length}
              </span>
            )}
          </Link>

          {/* Profile */}
          {user ? (
            <div
              ref={dropdownRef}
              className="relative"
            >

              {/* Profile Button */}
              <button
                onClick={() => setOpen(!open)}
                className="flex items-center gap-2 hover:text-purple-400 transition"
              >

                {/* Avatar */}
                <div className="w-9 h-9 rounded-full bg-purple-600 flex items-center justify-center font-bold">
                  {user.username
                    ?.charAt(0)
                    .toUpperCase()}
                </div>

                <span className="font-medium">
                  {user.username}
                </span>

                <FiChevronDown
                  size={17}
                  className={`transition-transform duration-200 ${
                    open ? "rotate-180" : ""
                  }`}
                />

              </button>

              {/* Dropdown */}
              {open && (
                <div className="absolute right-0 top-14 w-64 bg-zinc-900 border border-zinc-800 rounded-xl shadow-2xl overflow-hidden z-50">

                  {/* User Info */}
                  <div className="px-5 py-4 border-b border-zinc-800">

                    <p className="font-semibold text-white">
                      {user.username}
                    </p>

                    <p className="text-sm text-gray-400 truncate mt-1">
                      {user.email}
                    </p>

                  </div>

                  {/* Profile */}
                  <Link
                    to="/profile"
                    onClick={() => setOpen(false)}
                    className="flex items-center gap-3 px-5 py-3 hover:bg-zinc-800 transition"
                  >
                    <FiUser size={18} />
                    <span>My Profile</span>
                  </Link>

                  {/* Dashboard */}
                  <Link
                    to="/dashboard"
                    onClick={() => setOpen(false)}
                    className="flex items-center gap-3 px-5 py-3 hover:bg-zinc-800 transition"
                  >
                    <FiGrid size={18} />
                    <span>Dashboard</span>
                  </Link>

                  {/* Wishlist */}
                  <Link
                    to="/wishlist"
                    onClick={() => setOpen(false)}
                    className="flex items-center gap-3 px-5 py-3 hover:bg-zinc-800 transition"
                  >
                    <FiHeart size={18} />
                    <span>My Wishlist</span>
                  </Link>

                  {/* Cart */}
                  <Link
                    to="/cart"
                    onClick={() => setOpen(false)}
                    className="flex items-center justify-between px-5 py-3 hover:bg-zinc-800 transition"
                  >
                    <div className="flex items-center gap-3">
                      <FiShoppingCart size={18} />
                      <span>My Cart</span>
                    </div>

                    {cart.length > 0 && (
                      <span className="text-xs bg-purple-600 px-2 py-1 rounded-full">
                        {cart.length}
                      </span>
                    )}
                  </Link>

                  {/* Logout */}
                  <div className="border-t border-zinc-800 mt-2 pt-2 pb-2">

                    <button
                      onClick={handleLogout}
                      className="w-full flex items-center gap-3 px-5 py-3 text-red-400 hover:bg-zinc-800 transition"
                    >
                      <FiLogOut size={18} />

                      <span>Logout</span>
                    </button>

                  </div>

                </div>
              )}
            </div>
          ) : (
            /* Login */
            <Link
              to="/login"
              className="bg-purple-600 hover:bg-purple-700 px-5 py-2 rounded-lg font-semibold transition"
            >
              Login
            </Link>
          )}

        </div>
      </div>
    </nav>
  );
}

export default Navbar;