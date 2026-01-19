import React, { useEffect, useState } from "react";
import AdminLayout from "./AdminLayout";
import api from "../Api.jsx";  // 👈 API import karna mat bhoolna

const AdminDashboard = () => {
  const [stats, setStats] = useState({
    totalVoters: 0,
    totalCandidates: 0,
    totalVotes: 0,
  });

  useEffect(() => {
    api
      .get("/api/admin/stats")
      .then((res) => {
        if (res.data.success) {
          setStats(res.data);
        }
      })
      .catch((err) => {
        console.log("Error fetching admin stats:", err);
      });
  }, []);

  return (
    <AdminLayout>
      <h1 className="text-3xl font-bold mb-4">Dashboard Overview</h1>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-8">

        <div className="bg-white shadow p-6 rounded-xl border-l-4 border-blue-500">
          <h2 className="text-xl font-semibold">Total Voters</h2>
          <p className="text-4xl font-bold mt-3">{stats.totalVoters}</p>
        </div>

        <div className="bg-white shadow p-6 rounded-xl border-l-4 border-green-500">
          <h2 className="text-xl font-semibold">Candidates</h2>
          <p className="text-4xl font-bold mt-3">{stats.totalCandidates}</p>
        </div>

        <div className="bg-white shadow p-6 rounded-xl border-l-4 border-purple-500">
          <h2 className="text-xl font-semibold">Total Votes</h2>
          <p className="text-4xl font-bold mt-3">{stats.totalVotes}</p>
        </div>

      </div>
    </AdminLayout>
  );
};

export default AdminDashboard;
