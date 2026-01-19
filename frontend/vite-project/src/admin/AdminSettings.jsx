import React, { useState } from "react";
import AdminLayout from "./AdminLayout";
import api from "../Api";

const AdminSettings = () => {
  const [oldPass, setOldPass] = useState("");
  const [newPass, setNewPass] = useState("");
  const [confirmPass, setConfirmPass] = useState("");

  // CHANGE PASSWORD
  const changePassword = async () => {
    if (!oldPass || !newPass || !confirmPass)
      return alert("Please fill all fields");

    if (newPass !== confirmPass)
      return alert("New passwords do not match!");

    try {
      const res = await api.post(
        "/api/admin/change-password",
        { oldPass, newPass },
        {
          headers: { Authorization: localStorage.getItem("token") },
        }
      );

      if (!res.data.success) return alert(res.data.message);

      alert("Password changed successfully!");
      setOldPass("");
      setNewPass("");
      setConfirmPass("");

    } catch (err) {
      console.log(err);
      alert("Server error");
    }
  };

  // LOGOUT
  const handleLogout = () => {
    localStorage.removeItem("token");
    localStorage.removeItem("alreadySignedUp");
    alert("Logged out successfully!");
    window.location.href = "/Login";
  };

  // RESET ALL VOTERS
  const resetAllVoters = async () => {
    if (!confirm("Are you sure you want to reset ALL voter votes?"))
      return;

    try {
      const res = await api.post(
        "/api/admin/reset-voters",
        {},
        { headers: { Authorization: localStorage.getItem("token") } }
      );

      alert(res.data.message || "Voters reset successfully!");
    } catch (error) {
      console.log(error);
      alert("Error resetting voters");
    }
  };

  return (
    <AdminLayout>
      <div className="text-white">

        <h1 className="text-3xl font-bold mb-8 text-black">
          Admin Settings
        </h1>

        {/* CHANGE PASSWORD */}
        <div className="max-w-xl bg-[#1a1f2e] shadow-xl p-6 rounded-xl border border-gray-700 mb-10">
          <h2 className="text-xl font-semibold mb-4 text-blue-400">
            Change Password
          </h2>

          <input
            type="password"
            className="w-full bg-[#0f1420] border border-gray-600 p-2 mb-3 rounded text-white"
            placeholder="Old Password"
            value={oldPass}
            onChange={(e) => setOldPass(e.target.value)}
          />

          <input
            type="password"
            className="w-full bg-[#0f1420] border border-gray-600 p-2 mb-3 rounded text-white"
            placeholder="New Password"
            value={newPass}
            onChange={(e) => setNewPass(e.target.value)}
          />

          <input
            type="password"
            className="w-full bg-[#0f1420] border border-gray-600 p-2 mb-4 rounded text-white"
            placeholder="Confirm New Password"
            value={confirmPass}
            onChange={(e) => setConfirmPass(e.target.value)}
          />

          <button
            onClick={changePassword}
            className="bg-blue-600 text-white px-6 py-2 rounded-lg hover:bg-blue-700 transition shadow-md hover:shadow-blue-700/40"
          >
            Update Password
          </button>
        </div>

        {/* LOGOUT */}
        <div className="max-w-xl bg-[#1a1f2e] shadow-xl p-6 rounded-xl border border-gray-700 mb-10">
          <h2 className="text-xl font-semibold mb-4 text-red-400">
            Logout
          </h2>

          <button
            onClick={handleLogout}
            className="bg-red-600 text-white px-6 py-2 rounded-lg hover:bg-red-700 transition shadow-md hover:shadow-red-700/40"
          >
            Logout
          </button>
        </div>

        {/* RESET ALL VOTERS */}
        <div className="max-w-xl bg-[#1a1f2e] shadow-xl p-6 rounded-xl border border-gray-700">
          <h2 className="text-xl font-semibold mb-4 text-yellow-400">
            Reset All Voters
          </h2>

          <button
            onClick={resetAllVoters}
            className="bg-yellow-500 text-black px-6 py-2 rounded-lg hover:bg-yellow-600 transition shadow-md hover:shadow-yellow-600/40"
          >
            Reset Voter Status
          </button>
        </div>

      </div>
    </AdminLayout>
  );
};

export default AdminSettings;