import React, { useEffect, useState } from "react";
import AdminLayout from "./AdminLayout";
import api from "../Api";

const AdminVoters = () => {
  const [voters, setVoters] = useState([]);
  const [loading, setLoading] = useState(true);

  // Fetch voters from backend
  const loadVoters = async () => {
    try {
      const res = await api.get("/api/voters", {
        headers: {
          Authorization: localStorage.getItem("token"),
        },
      });

      if (res.data.success === false) {
        alert(res.data.message || "Admin access only");
        return;
      }

      setVoters(res.data);
    } catch (error) {
      console.error(error);
      alert("Server error while fetching voters");
    }

    setLoading(false);
  };

  useEffect(() => {
    loadVoters();
  }, []);

  return (
    <AdminLayout>
      <h1 className="text-3xl font-bold mb-6 text-black">
        Registered Voters
      </h1>

      {loading ? (
        <p className="text-lg font-semibold text-gray-200">
          Loading voters...
        </p>
      ) : (
        <table className="w-full bg-gray-900 shadow-lg rounded-xl border border-gray-700 overflow-hidden">
          <thead className="bg-blue-900 text-white">
            <tr>
              <th className="p-3">Name</th>
              <th>Aadhar</th>
              <th>Phone</th>
              <th>Has Voted</th>
            </tr>
          </thead>

          <tbody>
            {voters.length === 0 ? (
              <tr>
                <td
                  colSpan="4"
                  className="text-center p-4 text-gray-300"
                >
                  No voters found
                </td>
              </tr>
            ) : (
              voters.map((v) => (
                <tr
                  key={v._id}
                  className="text-center border-b border-gray-700 hover:bg-gray-800 transition"
                >
                  <td className="p-3 text-gray-200">{v.name}</td>
                  <td className="text-gray-300">{v.aadhar}</td>
                  <td className="text-gray-300">{v.phone}</td>
                  <td
                    className={
                      v.hasVoted
                        ? "text-green-400 font-semibold"
                        : "text-red-400 font-semibold"
                    }
                  >
                    {v.hasVoted ? "Yes" : "No"}
                  </td>
                </tr>
              ))
            )}
          </tbody>
        </table>
      )}
    </AdminLayout>
  );
};

export default AdminVoters;