import React, { useEffect, useState } from "react";
import AdminLayout from "./AdminLayout";
import api from "../Api";

const AdminResults = () => {
  const [candidates, setCandidates] = useState([]);

  useEffect(() => {
    api.get("/api/candidates").then((res) => setCandidates(res.data));
  }, []);

  return (
    <AdminLayout>
      <h1 className="text-3xl font-bold mb-6">Live Results</h1>

      <div className="space-y-5 max-w-xl">

        {candidates.map((c, index) => (
          <div key={index} className="bg-white p-4 rounded-xl shadow">
            <div className="flex justify-between">
              <h3 className="font-bold">{c.name}</h3>
              <p className="font-semibold">{c.votes} votes</p>
            </div>

            <div className="w-full bg-gray-200 h-3 rounded-full mt-2">
              <div
                className="h-3 bg-blue-600 rounded-full"
                style={{ width: `${c.votes * 2}%` }}
              ></div>
            </div>
          </div>
        ))}

      </div>
    </AdminLayout>
  );
};

export default AdminResults;
