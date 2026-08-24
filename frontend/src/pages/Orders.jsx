import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import {
  FiPackage,
  FiCalendar,
  FiCreditCard,
} from "react-icons/fi";

function Orders() {
  const [orders, setOrders] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  const fetchOrders = async () => {
    const token = localStorage.getItem("token");

    if (!token) {
      setLoading(false);
      setError("Please login to view your orders.");
      return;
    }

    try {
         const response = await fetch(
         `${import.meta.env.VITE_API_URL}/api/orders/my-orders`,
        {
          headers: {
            Authorization: `Bearer ${token}`,
          }
     }
      );

      const data = await response.json();

      if (!response.ok) {
        throw new Error(
          data.message || "Failed to fetch orders"
        );
      }

      setOrders(data.orders || []);
    } catch (error) {
      console.error("Orders error:", error);
      setError(error.message);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchOrders();
  }, []);

  if (loading) {
    return (
      <section className="min-h-screen bg-black text-white flex items-center justify-center">
        <p className="text-gray-400">
          Loading your orders...
        </p>
      </section>
    );
  }

  return (
    <section className="min-h-screen bg-black text-white py-20 px-6">

      <div className="max-w-6xl mx-auto">

        {/* Header */}
        <div className="mb-10">

          <div className="flex items-center gap-3">

            <FiPackage
              size={32}
              className="text-purple-400"
            />

            <h1 className="text-4xl font-bold">
              My Orders
            </h1>

          </div>

          <p className="text-gray-400 mt-2">
            View your Game Garage purchase history.
          </p>

        </div>

        {/* Error */}
        {error && (
          <div className="bg-red-500/10 border border-red-500/30 text-red-400 rounded-xl p-4 mb-6">
            {error}
          </div>
        )}

        {/* Empty */}
        {!error && orders.length === 0 && (
          <div className="text-center py-20">

            <div className="text-6xl mb-5">
              📦
            </div>

            <h2 className="text-2xl font-bold">
              No Orders Yet
            </h2>

            <p className="text-gray-400 mt-2">
              Your purchased games will appear here.
            </p>

            <Link
              to="/games"
              className="inline-block mt-6 bg-purple-600 hover:bg-purple-700 px-6 py-3 rounded-lg font-semibold"
            >
              Browse Games
            </Link>

          </div>
        )}

        {/* Orders */}
        <div className="space-y-6">

          {orders.map((order) => (

            <div
              key={order._id}
              className="bg-zinc-900 border border-zinc-800 rounded-2xl p-6"
            >

              {/* Order header */}
              <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 border-b border-zinc-800 pb-5">

                <div>

                  <p className="text-gray-400 text-sm">
                    Order ID
                  </p>

                  <p className="font-mono mt-1">
                    #{order._id.slice(-8)}
                  </p>

                </div>

                <div className="flex items-center gap-2 text-gray-400">

                  <FiCalendar size={17} />

                  {new Date(
                    order.createdAt
                  ).toLocaleDateString()}

                </div>

                <span
                  className={`px-3 py-1 rounded-full text-sm font-semibold ${
                    order.status === "Completed"
                      ? "bg-green-500/20 text-green-400"
                      : order.status === "Cancelled"
                      ? "bg-red-500/20 text-red-400"
                      : "bg-yellow-500/20 text-yellow-400"
                  }`}
                >
                  {order.status}
                </span>

              </div>

              {/* Games */}
              <div className="py-6">

                <h2 className="font-bold text-lg mb-4">
                  Purchased Games
                </h2>

                <div className="space-y-3">

                  {order.items?.map((game) => (

                    <div
                      key={game.id}
                      className="flex items-center gap-4 bg-zinc-800 rounded-xl p-3"
                    >

                      <img
                        src={game.image}
                        alt={game.title}
                        className="w-24 h-16 object-cover rounded-lg"
                      />

                      <div className="flex-1">

                        <h3 className="font-semibold">
                          {game.title}
                        </h3>

                        <p className="text-sm text-gray-400">
                          {game.platform}
                        </p>

                      </div>

                      <span className="font-bold">
                        ₹{game.price}
                      </span>

                    </div>

                  ))}

                </div>

              </div>

              {/* Footer */}
              <div className="border-t border-zinc-800 pt-5 flex flex-col sm:flex-row sm:items-center justify-between gap-4">

                <div className="flex items-center gap-2 text-gray-400">

                  <FiCreditCard />

                  {order.paymentMethod}

                </div>

                <div className="text-right">

                  <p className="text-gray-400 text-sm">
                    Total
                  </p>

                  <p className="text-2xl font-bold text-purple-400">
                    ₹{order.totalAmount}
                  </p>

                </div>

              </div>

            </div>

          ))}

        </div>

      </div>

    </section>
  );
}

export default Orders;