import { Link, useNavigate } from "react-router-dom";
import { useState } from "react";
import { useCart } from "../context/CartContext";

function Checkout() {
  const navigate = useNavigate();

  const { cart, clearCart } = useCart();

  // =========================
  // BUY NOW GAME
  // =========================

  const [buyNowGame] = useState(() => {
    const saved = localStorage.getItem("buyNowGame");

    return saved ? JSON.parse(saved) : null;
  });

  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [paymentMethod, setPaymentMethod] =
    useState("UPI");

  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  // =========================
  // CHECKOUT ITEMS
  // =========================

  const checkoutItems = buyNowGame
    ? [buyNowGame]
    : cart;

  const total = checkoutItems.reduce(
    (sum, game) =>
      sum + Number(game.price || 0),
    0
  );

  // =========================
  // NOTHING SELECTED
  // =========================

  if (checkoutItems.length === 0) {
    return (
      <section className="min-h-screen bg-black text-white flex items-center justify-center px-6">

        <div className="text-center">

          <div className="text-6xl mb-5">
            🛒
          </div>

          <h1 className="text-4xl font-bold">
            No Games Selected
          </h1>

          <p className="text-gray-400 mt-3">
            Add a game to your cart or use Buy Now.
          </p>

          <Link
            to="/games"
            className="inline-block mt-6 bg-purple-600 hover:bg-purple-700 px-6 py-3 rounded-lg font-semibold transition"
          >
            Browse Games
          </Link>

        </div>

      </section>
    );
  }

  // =========================
  // PLACE ORDER
  // =========================

  const handlePurchase = async (e) => {
    e.preventDefault();

    setError("");
    setLoading(true);

    const token =
      localStorage.getItem("token");

    // =========================
    // LOGIN CHECK
    // =========================

    if (!token) {
      setLoading(false);

      alert(
        "Please login before placing an order."
      );

      navigate("/login");

      return;
    }

    try {
      // =========================
      // CREATE ORDER
      // =========================

      const response = await fetch(
     `${import.meta.env.VITE_API_URL}/api/orders`,
        {
          method: "POST",

          headers: {
            "Content-Type": "application/json",
            Authorization: `Bearer ${token}`,
          },

          body: JSON.stringify({
            customerName: name,
            email: email,
            items: checkoutItems,
            totalAmount: total,
            paymentMethod: paymentMethod,
          }),
        }
      );

      const data = await response.json();

      if (!response.ok) {
        throw new Error(
          data.message ||
            "Failed to place order"
        );
      }

      console.log(
        "Order created:",
        data.order
      );

      // =========================
      // SAVE LAST ORDER
      // =========================

      localStorage.setItem(
        "lastOrder",
        JSON.stringify(data.order)
      );

      // =========================
      // CLEAR BUY NOW
      // =========================

      localStorage.removeItem(
        "buyNowGame"
      );

      // =========================
      // CLEAR CART
      // =========================

      if (!buyNowGame) {
        clearCart();
      }

      // =========================
      // ORDER SUCCESS
      // =========================

      navigate("/order-success");

    } catch (error) {
      console.error(
        "Order error:",
        error
      );

      setError(
        error.message ||
          "Something went wrong"
      );

    } finally {
      setLoading(false);
    }
  };

  return (
    <section className="min-h-screen bg-black text-white py-20 px-6">

      <div className="max-w-6xl mx-auto">

        {/* ========================= */}
        {/* HEADER */}
        {/* ========================= */}

        <h1 className="text-4xl font-bold mb-10">
          Checkout
        </h1>


        <div className="grid lg:grid-cols-5 gap-8">


          {/* ========================= */}
          {/* ORDER SUMMARY */}
          {/* ========================= */}

          <div className="lg:col-span-3">

            <div className="bg-zinc-900 border border-zinc-800 rounded-2xl p-6">

              <h2 className="text-2xl font-bold mb-6">
                Order Summary
              </h2>


              <div className="space-y-5">

                {checkoutItems.map(
                  (game) => (

                    <div
                      key={
                        game.gameId ||
                        game.id
                      }
                      className="flex gap-4 bg-zinc-800 rounded-xl p-4"
                    >

                      {/* IMAGE */}

                      <img
                        src={game.image}
                        alt={game.title}
                        onError={(e) => {
                          e.currentTarget.src =
                            "https://placehold.co/400x250/18181b/a855f7?text=Game+Garage";
                        }}
                        className="w-28 h-20 object-cover rounded-lg"
                      />


                      {/* DETAILS */}

                      <div className="flex-1">

                        <h3 className="font-bold text-lg">
                          {game.title}
                        </h3>

                        <p className="text-gray-400 text-sm mt-1">
                          {game.genre}
                        </p>

                        <p className="text-purple-400 text-sm mt-2">
                          {game.platform}
                        </p>

                      </div>


                      {/* PRICE */}

                      <div className="font-bold">
                        ₹{game.price || 0}
                      </div>

                    </div>

                  )
                )}

              </div>


              {/* TOTAL */}

              <div className="border-t border-zinc-700 mt-6 pt-6">

                <div className="flex justify-between text-gray-400">

                  <span>
                    Games
                  </span>

                  <span>
                    {checkoutItems.length}
                  </span>

                </div>


                <div className="flex justify-between items-center mt-4">

                  <span className="text-xl font-bold">
                    Total
                  </span>

                  <span className="text-3xl font-bold text-purple-400">
                    ₹{total}
                  </span>

                </div>

              </div>

            </div>

          </div>


          {/* ========================= */}
          {/* BILLING */}
          {/* ========================= */}

          <form
            onSubmit={handlePurchase}
            className="lg:col-span-2 bg-zinc-900 border border-zinc-800 rounded-2xl p-7 h-fit"
          >

            <h2 className="text-2xl font-bold mb-6">
              Billing Details
            </h2>


            <div className="space-y-5">


              {/* NAME */}

              <div>

                <label className="block text-sm text-gray-400 mb-2">
                  Full Name
                </label>

                <input
                  type="text"
                  value={name}
                  onChange={(e) =>
                    setName(
                      e.target.value
                    )
                  }
                  required
                  autoComplete="name"
                  placeholder="Enter your name"
                  className="w-full bg-zinc-800 border border-zinc-700 rounded-lg px-4 py-3 outline-none focus:border-purple-500 transition"
                />

              </div>


              {/* EMAIL */}

              <div>

                <label className="block text-sm text-gray-400 mb-2">
                  Email
                </label>

                <input
                  type="email"
                  value={email}
                  onChange={(e) =>
                    setEmail(
                      e.target.value
                    )
                  }
                  required
                  autoComplete="email"
                  placeholder="you@example.com"
                  className="w-full bg-zinc-800 border border-zinc-700 rounded-lg px-4 py-3 outline-none focus:border-purple-500 transition"
                />

              </div>


              {/* PAYMENT */}

              <div>

                <label className="block text-sm text-gray-400 mb-2">
                  Payment Method
                </label>

                <select
                  value={paymentMethod}
                  onChange={(e) =>
                    setPaymentMethod(
                      e.target.value
                    )
                  }
                  className="w-full bg-zinc-800 border border-zinc-700 rounded-lg px-4 py-3 outline-none focus:border-purple-500"
                >

                  <option value="UPI">
                    UPI
                  </option>

                  <option value="Card">
                    Credit / Debit Card
                  </option>

                  <option value="Net Banking">
                    Net Banking
                  </option>

                </select>

              </div>


              {/* PAYMENT INFO */}

              <div className="bg-zinc-800 rounded-lg p-4">

                <p className="text-sm text-gray-400">
                  Payment Method
                </p>

                <p className="font-semibold mt-1">
                  {paymentMethod}
                </p>

              </div>


              {/* ERROR */}

              {error && (
                <div className="bg-red-500/10 border border-red-500/30 text-red-400 rounded-lg p-3 text-sm">
                  {error}
                </div>
              )}


              {/* PAY BUTTON */}

              <button
                type="submit"
                disabled={loading}
                className="w-full bg-purple-600 hover:bg-purple-700 disabled:opacity-50 disabled:cursor-not-allowed py-3 rounded-lg font-semibold transition"
              >

                {loading
                  ? "Processing Order..."
                  : `Pay ₹${total}`}

              </button>

            </div>

          </form>

        </div>

      </div>

    </section>
  );
}

export default Checkout;