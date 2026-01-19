import React from "react";
import { useNavigate } from "react-router-dom";

function Navbar() {
  const navigate = useNavigate();

  // 🔥 Logout Handler
  const handleLogout = () => {
    localStorage.removeItem("token");
    localStorage.removeItem("alreadySignedUp");
    alert("Logged out successfully!");
    navigate("/Login");
  };

  return (
    <nav className="bg-blue-950 p-4 flex items-center justify-between">
      <div className="flex items-center">
        <svg
          className="w-6 h-6 text-white mr-2"
          fill="none"
          stroke="currentColor"
          viewBox="0 0 24 24"
          xmlns="http://www.w3.org/2000/svg"
        >
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            strokeWidth="2"
            d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z"
          ></path>
        </svg>
        <span className="text-white font-semibold text-lg">
          DIGITAL VOTING SYSTEM
        </span>
      </div>

      <div className="space-x-5 mr-6">

        <button
          onClick={() => navigate("/Home")}
          className="text-white hover:text-blue-200"
        >
          Home
        </button>

        <button
          onClick={() => navigate("/About")}
          className="text-white hover:text-blue-200"
        >
          About
        </button>

        <button
          onClick={() => navigate("/Result")}
          className="text-white hover:text-blue-200"
        >
          Result
        </button>

        {/* 🔥 LOGOUT BUTTON */}
        <button
          onClick={handleLogout}
          className="ml-4 bg-red-600 text-white px-3 py-1 rounded hover:bg-red-700"
        >
          Logout
        </button>

      </div>
    </nav>
  );
}

export default Navbar;
