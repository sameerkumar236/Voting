import React, { useEffect, useState } from "react";

function Candidate() {
  const [candidateList, setCandidateList] = useState([]);
  const [aadhar, setAadhar] = useState("");
  const [selectedCandidate, setSelectedCandidate] = useState(null);
  const [showPopup, setShowPopup] = useState(false);

  // ============================
  // FETCH CANDIDATES FROM BACKEND
  // ============================
  useEffect(() => {
    fetch("http://localhost:5000/api/candidates")
      .then((res) => res.json())
      .then((data) => setCandidateList(data));
  }, []);

  // ============================
  // ON VOTE BUTTON CLICK
  // ============================
  const handleVoteClick = (id) => {
    setSelectedCandidate(id);
    setShowPopup(true);
  };

  // ============================
  // SUBMIT VOTE
  // ============================
  const submitVote = async () => {
    if (aadhar.trim().length !== 12) {
      alert("Please enter a valid 12-digit Aadhar Number!");
      return;
    }

    const res = await fetch("http://localhost:5000/api/vote", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        candidateId: selectedCandidate,
        aadhar,
      }),
    });

    const data = await res.json();

    if (data.success) {
      alert("Vote Submitted Successfully!");
      setShowPopup(false);
      setAadhar("");
    } else {
      alert(data.message);
    }
  };

  return (
    <div className="min-h-screen bg-linear-to-b">
      {/* Candidate List */}
      <div className="flex flex-col items-center py-10 bg-white rounded-t-3xl mx-4 my-6">
        <h2 className="text-3xl font-bold text-blue-900 mb-10">
          Candidate List
        </h2>

        <div className="flex flex-wrap justify-center gap-10">
          {candidateList.map((person, index) => (
            <div
              key={index}
              className="bg-black/95 shadow-2xl p-6 rounded-2xl w-64 text-center border border-gray-200 shadow-black transition-all duration-300"
            >
              <img
                src={person.img}
                alt={person.name}
                className="w-24 h-24 rounded-full mx-auto mb-4 bg-blue-100 p-2"
              />
              <h3 className="text-xl font-bold text-blue-900">{person.name}</h3>
              <p className="text-gray-600 mb-4">{person.party}</p>

              <button
                onClick={() => handleVoteClick(person._id)}
                className="bg-blue-600 text-white px-5 py-2 rounded-lg hover:bg-blue-700 transition"
              >
                Vote
              </button>
            </div>
          ))}
        </div>
      </div>

      {/* ============================
          Aadhar Popup Box
       ============================ */}
      {showPopup && (
       <div className="fixed inset-0 bg-black/30 backdrop-blur-md flex items-center justify-center">
          <div className="bg-white p-6 rounded-xl shadow-lg w-80 text-center">
            <h2 className="text-xl font-bold mb-4 text-blue-900">
              Enter Aadhar Number
            </h2>

            <input
              type="text"
              placeholder="Aadhar Number"
              className="border p-2 w-full rounded mb-4"
              value={aadhar}
              onChange={(e) => setAadhar(e.target.value)}
            />

            <button
              className="bg-blue-600 text-white px-4 py-2 rounded mr-2"
              onClick={submitVote}
            >
              Submit Vote
            </button>

            <button
              className="bg-red-600 text-white px-4 py-2 rounded"
              onClick={() => setShowPopup(false)}
            >
              Cancel
            </button>
          </div>
        </div>
      )}
    </div>
  );
}

export default Candidate;