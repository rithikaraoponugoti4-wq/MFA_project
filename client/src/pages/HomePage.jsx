import React from "react";
import { useNavigate } from "react-router-dom";

const HomePage = () => {
  const navigate = useNavigate();

  const username =
    sessionStorage.getItem("username") || "User";

  const handleLogout = () => {

    sessionStorage.clear();

    navigate("/login");
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-black via-gray-900 to-slate-950">

      <div className="bg-white rounded-lg shadow-lg w-full max-w-lg p-7">

        <h2 className="text-2xl font-semibold text-gray-800">
          Welcome, {username}!
        </h2>

        <p className="text-gray-600 mt-5">
          You have successfully logged in and verified your 2FA
        </p>

        <button
          onClick={handleLogout}
          className="mt-5 bg-red-500 text-white font-semibold px-5 py-2 rounded-md"
        >
          Logout
        </button>

      </div>

    </div>
  );
};

export default HomePage;