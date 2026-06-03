import { useEffect, useState } from "react";
import axios from "axios";

function Dashboard() {

  const [dashboard, setDashboard] = useState(null);

  useEffect(() => {
    fetchDashboard();
  }, []);

  async function fetchDashboard() {
    try {

      const token = localStorage.getItem("token");

      const res = await axios.get(
        "https://skillit-backend-q2x5.onrender.com/api/auth/dashboard",
        {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        }
      );

      setDashboard(res.data.dashboard);

    } catch (error) {
      console.log(error);
    }
  }

  if (!dashboard) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <h1 className="text-3xl font-bold">
          Loading...
        </h1>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-100 p-8">

      {/* Top Navbar */}
      <div className="flex justify-between items-center mb-8">

        <h1 className="text-3xl font-bold text-blue-600">
          Skillit Dashboard 🚀
        </h1>

        <button
          onClick={() => {
            localStorage.removeItem("token");
            window.location.href = "/login";
          }}
          className="bg-red-500 text-white px-5 py-2 rounded-lg hover:bg-red-600 transition"
        >
          Logout
        </button>
      </div>

      {/* Welcome Card */}
      <div className="bg-white p-6 rounded-2xl shadow-md mb-6">

        <h2 className="text-2xl font-bold mb-2">
          Welcome {dashboard.name}
        </h2>

        <p className="text-gray-600">
          {dashboard.email}
        </p>
      </div>

      {/* Status Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-6">

        <div className="bg-white p-6 rounded-2xl shadow-md">
          <h3 className="text-xl font-semibold mb-2">
            Payment Status
          </h3>

          <p
            className={`font-bold ${
              dashboard.isPaid
                ? "text-green-600"
                : "text-red-500"
            }`}
          >
            {dashboard.isPaid
              ? "Completed"
              : "Pending"}
          </p>
        </div>

        <div className="bg-white p-6 rounded-2xl shadow-md">
          <h3 className="text-xl font-semibold mb-2">
            Onboarding Status
          </h3>

          <p
            className={`font-bold ${
              dashboard.isOnboarded
                ? "text-green-600"
                : "text-red-500"
            }`}
          >
            {dashboard.isOnboarded
              ? "Completed"
              : "Pending"}
          </p>
        </div>
      </div>

      {/* Joined Card */}
      <div className="bg-white p-6 rounded-2xl shadow-md mb-6">

        <h3 className="text-xl font-semibold mb-2">
          Joined At
        </h3>

        <p className="text-gray-600">
          {new Date(
            dashboard.joinedAt
          ).toLocaleString()}
        </p>
      </div>

      {/* Action Buttons */}
      <div className="flex gap-4">

        <button
          onClick={() => {
            window.location.href = "/onboarding";
          }}
          className="bg-blue-600 text-white px-6 py-3 rounded-lg hover:bg-blue-700 transition"
        >
          Update Profile
        </button>

        <button
          onClick={() => {
            window.location.href = "/payment";
          }}
          className="bg-green-600 text-white px-6 py-3 rounded-lg hover:bg-green-700 transition"
        >
          Payment Page
        </button>
      </div>
    </div>
  );
}

export default Dashboard;