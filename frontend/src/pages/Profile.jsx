import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";

function Profile() {
  const navigate = useNavigate();

  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchProfile = async () => {
      const token = localStorage.getItem("token");

      if (!token) {
        navigate("/login");
        return;
      }


      try {
        const response = await fetch(
          `${import.meta.env.VITE_API_URL}/api/auth/profile`,

          {
            headers: {
              Authorization: `Bearer ${token}`,
            },
          }
        );
        const data = await response.json();

        if (!response.ok) {
          throw new Error(data.message);
        }

        setUser(data.user);
      } catch (error) {
        console.error(error);

        localStorage.removeItem("token");
        localStorage.removeItem("user");

        navigate("/login");
      } finally {
        setLoading(false);
      }
    };

    fetchProfile();
  }, [navigate]);

  const handleLogout = () => {
    localStorage.removeItem("token");
    localStorage.removeItem("user");

    navigate("/login");
  };

  if (loading) {
    return (
      <div className="min-h-screen bg-black flex items-center justify-center text-white">
        <p className="text-gray-400">Loading profile...</p>
      </div>
    );
  }

  if (!user) return null;

  return (
    <section className="min-h-screen bg-black text-white py-20 px-6">
      <div className="max-w-5xl mx-auto">

        {/* Profile Header */}
        <div className="bg-zinc-900 border border-zinc-800 rounded-2xl p-8">

          <div className="flex flex-col md:flex-row md:items-center justify-between gap-6">

            <div className="flex items-center gap-6">

              {/* Avatar */}
              <div className="w-24 h-24 rounded-full bg-purple-600 flex items-center justify-center text-4xl font-bold">
                {user.username.charAt(0).toUpperCase()}
              </div>

              <div>
                <p className="text-purple-400 font-medium">
                  Game Garage Member
                </p>

                <h1 className="text-4xl font-bold mt-1">
                  {user.username}
                </h1>

                <p className="text-gray-400 mt-2">
                  {user.email}
                </p>
              </div>

            </div>

          </div>

          {/* Account Info */}
          <div className="grid md:grid-cols-2 gap-5 mt-10">

            <div className="bg-zinc-800 rounded-xl p-5">
              <p className="text-gray-400 text-sm">
                Username
              </p>

              <p className="text-xl font-semibold mt-2">
                {user.username}
              </p>
            </div>

            <div className="bg-zinc-800 rounded-xl p-5">
              <p className="text-gray-400 text-sm">
                Email
              </p>

              <p className="text-xl font-semibold mt-2">
                {user.email}
              </p>
            </div>

          </div>

          {/* Actions */}
          <div className="flex flex-wrap gap-4 mt-8">

            <button
              onClick={() => navigate("/dashboard")}
              className="bg-purple-600 hover:bg-purple-700 px-6 py-3 rounded-lg font-semibold transition"
            >
              Dashboard
            </button>

            <button
              onClick={handleLogout}
              className="bg-red-600 hover:bg-red-700 px-6 py-3 rounded-lg font-semibold transition"
            >
              Logout
            </button>

          </div>

        </div>

      </div>
    </section>
  );
}

export default Profile;