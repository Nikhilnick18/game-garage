import { useEffect, useState } from "react";
import { Link } from "react-router-dom";

function Dashboard() {
  const [orders, setOrders] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  const fetchOrders = async () => {
    const token = localStorage.getItem("token");

    if (!token) {
      setLoading(false);
      return;
    }

    try {
         const response = await fetch(
   `${import.meta.env.VITE_API_URL}/api/orders/my-orders`,
        {
          headers: {
            Authorization: `Bearer ${token}`,
          },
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

  // Statistics
  const totalOrders = orders.length;

  const totalSpent = orders.reduce(
    (sum, order) =>
      sum + Number(order.totalAmount || 0),
    0
  );

  const totalGames = orders.reduce(
    (sum, order) =>
      sum + (order.items?.length || 0),
    0
  );

  if (loading) {
    return (
      <section className="min-h-screen bg-black text-white flex items-center justify-center">
        <p className="text-gray-400 text-lg">
          Loading dashboard...
        </p>
      </section>
    );
  }

  return (
    <section className="min-h-screen bg-black text-white py-20 px-6">

      <div className="max-w-7xl mx-auto">

        {/* Header */}
        <div className="mb-10">

          <h1 className="text-4xl font-bold">
            Dashboard 🎮
          </h1>

          <p className="text-gray-400 mt-2">
            Track your Game Garage purchases and orders.
          </p>

        </div>

        {/* Error */}
        {error && (
          <div className="bg-red-500/10 border border-red-500/30 text-red-400 rounded-xl p-4 mb-8">
            {error}
          </div>
        )}

        {/* ========================= */}
        {/* STAT CARDS */}
        {/* ========================= */}

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-10">

          {/* Orders */}
          <div className="bg-zinc-900 border border-zinc-800 rounded-2xl p-6">

            <p className="text-gray-400">
              Total Orders
            </p>

            <h2 className="text-4xl font-bold mt-2">
              {totalOrders}
            </h2>

          </div>

          {/* Spent */}
          <div className="bg-zinc-900 border border-zinc-800 rounded-2xl p-6">

            <p className="text-gray-400">
              Total Spent
            </p>

            <h2 className="text-4xl font-bold mt-2 text-purple-400">
              ₹{totalSpent}
            </h2>

          </div>

          {/* Games */}
          <div className="bg-zinc-900 border border-zinc-800 rounded-2xl p-6">

            <p className="text-gray-400">
              Games Purchased
            </p>

            <h2 className="text-4xl font-bold mt-2">
              {totalGames}
            </h2>

          </div>

        </div>

        {/* ========================= */}
        {/* ORDERS */}
        {/* ========================= */}

        <div className="bg-zinc-900 border border-zinc-800 rounded-2xl p-6">

          <div className="flex items-center justify-between mb-6">

            <h2 className="text-2xl font-bold">
              Recent Orders
            </h2>

            <Link
              to="/orders"
              className="text-purple-400 hover:text-purple-300"
            >
              View All
            </Link>

          </div>

          {orders.length === 0 ? (

            <div className="text-center py-12">

              <div className="text-5xl mb-4">
                📦
              </div>

              <h3 className="text-xl font-semibold">
                No orders yet
              </h3>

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

          ) : (

            <div className="space-y-4">

              {orders.slice(0, 5).map((order) => (

                <div
                  key={order._id}
                  className="bg-zinc-800 rounded-xl p-5"
                >

                  <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">

                    {/* Order info */}
                    <div>

                      <p className="text-sm text-gray-400">
                        Order ID
                      </p>

                      <p className="font-mono text-sm mt-1">
                        #{order._id.slice(-8)}
                      </p>

                    </div>

                    {/* Date */}
                    <div>

                      <p className="text-sm text-gray-400">
                        Date
                      </p>

                      <p className="mt-1">
                        {new Date(
                          order.createdAt
                        ).toLocaleDateString()}
                      </p>

                    </div>

                    {/* Status */}
                    <div>

                      <span
                        className={`inline-block px-3 py-1 rounded-full text-sm font-semibold ${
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

                    {/* Amount */}
                    <div className="text-right">

                      <p className="text-sm text-gray-400">
                        Total
                      </p>

                      <p className="text-xl font-bold">
                        ₹{order.totalAmount}
                      </p>

                    </div>

                  </div>

                  {/* Games */}
                  <div className="border-t border-zinc-700 mt-4 pt-4">

                    <p className="text-sm text-gray-400 mb-3">
                      Games
                    </p>

                    <div className="flex flex-wrap gap-2">

                      {order.items?.map((game) => (

                        <span
                          key={game.id}
                          className="bg-zinc-900 px-3 py-2 rounded-lg text-sm"
                        >
                          {game.title}
                        </span>

                      ))}

                    </div>

                  </div>

                </div>

              ))}

            </div>

          )}

        </div>

      </div>

    </section>
  );
}

export default Dashboard;