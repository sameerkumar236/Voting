import React, { useEffect, useState } from "react";
import AdminLayout from "./AdminLayout";
import api from "../Api";

const AdminCandidates = () => {
  const [candidates, setCandidates] = useState([]);
  const [form, setForm] = useState({ name: "", party: "", img: "" });

  // Popup States
  const [showPopup, setShowPopup] = useState(false);
  const [deleteId, setDeleteId] = useState(null);

  const getCandidates = async () => {
    const res = await api.get("/api/candidates");
    setCandidates(res.data);
  };

  useEffect(() => {
    getCandidates();
  }, []);

  const addCandidate = async () => {
    if (!form.name || !form.party || !form.img)
      return alert("Fill all fields");

    await api.post(
      "/api/candidates",
      form,
      { headers: { Authorization: localStorage.getItem("token") } }
    );

    setForm({ name: "", party: "", img: "" });
    getCandidates();
  };

  // Delete Popup
  const handleDeleteClick = (id) => {
    setDeleteId(id);
    setShowPopup(true);
  };

  const confirmDelete = async () => {
    await api.delete(`/api/candidates/${deleteId}`, {
      headers: { Authorization: localStorage.getItem("token") },
    });
    setShowPopup(false);
    setDeleteId(null);
    getCandidates();
  };

  return (
    <AdminLayout>
      <h1 className="text-3xl font-bold mb-6 text-black">Manage Candidates</h1>

      {/* ADD CANDIDATE FORM */}
      <div className="bg-[#1a1f2e] shadow-xl border border-gray-700 p-6 rounded-xl mb-8 max-w-xl text-white">
        <h2 className="text-xl font-semibold mb-4 text-blue-400">Add New Candidate</h2>

        <input
          placeholder="Name"
          className="w-full mb-3 bg-[#0f1420] border border-gray-600 p-2 rounded text-white"
          value={form.name}
          onChange={(e) => setForm({ ...form, name: e.target.value })}
        />

        <input
          placeholder="Party"
          className="w-full mb-3 bg-[#0f1420] border border-gray-600 p-2 rounded text-white"
          value={form.party}
          onChange={(e) => setForm({ ...form, party: e.target.value })}
        />

        <input
          placeholder="Image URL"
          className="w-full mb-3 bg-[#0f1420] border border-gray-600 p-2 rounded text-white"
          value={form.img}
          onChange={(e) => setForm({ ...form, img: e.target.value })}
        />

        <button
          onClick={addCandidate}
          className="bg-blue-600 text-white px-6 py-2 rounded-lg hover:bg-blue-700 transition shadow-md hover:shadow-blue-700/40"
        >
          Add Candidate
        </button>
      </div>

      {/* CANDIDATES LIST */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {candidates.map((c) => (
          <div
            key={c._id}
            className="bg-[#1a1f2e] text-white shadow-xl border border-gray-700 p-4 rounded-xl text-center"
          >
            <img
              src={c.img}
              className="w-24 h-24 rounded-full mx-auto mb-3 border border-gray-500"
            />

            <h3 className="font-bold text-lg">{c.name}</h3>
            <p className="text-gray-400">{c.party}</p>

            <button
              onClick={() => handleDeleteClick(c._id)}
              className="mt-3 bg-red-600 text-white px-4 py-1 rounded hover:bg-red-700 transition"
            >
              Delete
            </button>
          </div>
        ))}
      </div>

      {/* DELETE CONFIRMATION POPUP */}
      {showPopup && (
        <div className="fixed inset-0 bg-black/60 backdrop-blur-md flex items-center justify-center">
          <div className="bg-[#1a1f2e] p-6 rounded-xl shadow-xl w-80 text-center border border-gray-700 text-white">

            <h2 className="text-xl font-bold mb-4 text-red-400">Are you sure?</h2>
            <p className="mb-4 text-gray-300">
              Do you really want to delete this candidate?
            </p>

            <button
              onClick={confirmDelete}
              className="bg-red-600 text-white px-4 py-2 rounded mr-2 hover:bg-red-700 transition"
            >
              Yes, Delete
            </button>

            <button
              onClick={() => setShowPopup(false)}
              className="bg-gray-500 text-white px-4 py-2 rounded hover:bg-gray-600 transition"
            >
              Cancel
            </button>

          </div>
        </div>
      )}
    </AdminLayout>
  );
};

export default AdminCandidates;
