import { Link } from "react-router-dom";
import { useEffect, useState } from "react";
import {
  FiCheckCircle,
  FiShoppingBag,
  FiArrowRight,
} from "react-icons/fi";

function OrderSuccess() {
  const [order, setOrder] = useState(null);

  useEffect(() => {
    const savedOrder =
      localStorage.getItem("lastOrder");

    if (savedOrder) {
      try {
        setOrder(JSON.parse(savedOrder));
      } catch (error) {
        console.error(
          "Failed to load order:",
          error
        );
      }
    }
  }, []);

  return (
    <section className="min-h-screen bg-black text-white px-6 py-20">

      <div className="max-w-3xl mx-auto">

        {/* Success */}

        <div className="text-center">

          <div className="flex justify-center mb-6">

            <div className="w-20 h-20 rounded-full bg-green-500/10 border border-green-500/30 flex items-center justify-center">

              <FiCheckCircle
                size={48}
                className="text-green-400"
              />

            </div>

          </div>

          <h1 className="text-4xl md:text-5xl font-black">
            Order Placed Successfully! 🎉
          </h1>

          <p className="text-gray-400 mt-4 text-lg">
            Thank you for shopping with Game Garage.
          </p>

        </div>


        {/* Order Card */}

        {order && (

          <div className="mt-10 bg-zinc-900 border border-zinc-800 rounded-2xl p-6">

            {/* Order Header */}

            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">

              <div>

                <p className="text-gray-500 text-sm">
                  Order ID
                </p>

                <p className="font-bold text-lg mt-1 break-all">
                  #{order._id}
                </p>

              </div>

              <div className="text-left sm:text-right">

                <p className="text-gray-500 text-sm">
                  Payment
                </p>

                <p className="text-green-400 font-semibold mt-1">
                  {order.paymentMethod}
                </p>

              </div>

            </div>


            <div className="border-t border-zinc-800 my-6" />


            {/* Items */}

            <h2 className="text-xl font-bold mb-4">
              Purchased Games
            </h2>

            <div className="space-y-3">

              {order.items?.map(
                (game, index) => (

                  <div
                    key={
                      game.gameId ||
                      game.id ||
                      index
                    }
                    className="flex items-center gap-4 bg-zinc-800 rounded-xl p-3"
                  >

                    {game.image && (
                      <img
                        src={game.image}
                        alt={game.title}
                        className="w-20 h-12 object-cover rounded-lg"
                      />
                    )}

                    <div className="flex-1">

                      <p className="font-semibold">
                        {game.title}
                      </p>

                      <p className="text-gray-500 text-sm">
                        {game.genre}
                      </p>

                    </div>

                    <p className="font-semibold">
                      ₹{game.price || 0}
                    </p>

                  </div>

                )
              )}

            </div>


            {/* Total */}

            <div className="border-t border-zinc-800 mt-6 pt-5">

              <div className="flex justify-between items-center">

                <span className="text-gray-400">
                  Total Paid
                </span>

                <span className="text-2xl font-black text-purple-400">
                  ₹{order.totalAmount}
                </span>

              </div>

            </div>

          </div>

        )}


        {/* Buttons */}

        <div className="flex flex-col sm:flex-row justify-center gap-4 mt-8">

          <Link
            to="/orders"
            className="flex items-center justify-center gap-2 bg-purple-600 hover:bg-purple-700 px-6 py-3 rounded-lg font-semibold transition"
          >
            <FiShoppingBag size={18} />
            View My Orders
          </Link>

          <Link
            to="/games"
            className="flex items-center justify-center gap-2 bg-zinc-900 border border-zinc-700 hover:border-purple-500 px-6 py-3 rounded-lg font-semibold transition"
          >
            Continue Shopping
            <FiArrowRight size={18} />
          </Link>

        </div>

      </div>

    </section>
  );
}

export default OrderSuccess;