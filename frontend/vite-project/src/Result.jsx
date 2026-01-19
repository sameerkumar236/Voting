import React, { useEffect, useState } from "react";

// ======================
// REAL-TIME TIMER (BACKGROUND ME BHI CHALTA HAI)
// ======================
const FancyTimer = ({ onFinish }) => {
  const FULL_TIME = 3600; // 1 day (in seconds)

  const getRemainingTime = () => {
    const start = localStorage.getItem("timerStart");

    if (!start) {
      const now = Date.now();
      localStorage.setItem("timerStart", now);
      return FULL_TIME;
    }

    const elapsed = Math.floor((Date.now() - Number(start)) / 1000);
    const remaining = FULL_TIME - elapsed;

    return remaining > 0 ? remaining : 0;
  };

  const [timeLeft, setTimeLeft] = useState(getRemainingTime);

  useEffect(() => {
    const interval = setInterval(() => {
      const remaining = getRemainingTime();
      setTimeLeft(remaining);

      if (remaining <= 0) {
        clearInterval(interval);
        onFinish();
      }
    }, 1000);

    return () => clearInterval(interval);
  }, []);

  // Format HH:MM:SS
  const formatTime = (seconds) => {
    const h = String(Math.floor(seconds / 3600)).padStart(2, "0");
    const m = String(Math.floor((seconds % 3600) / 60)).padStart(2, "0");
    const s = String(seconds % 60).padStart(2, "0");
    return `${h}:${m}:${s}`;
  };

  if (timeLeft <= 0) {
    localStorage.removeItem("timerStart");
    onFinish();
    return null;
  }

  return (
    <div className="min-h-screen flex items-center justify-center bg-[#0a0a1a]">
      <div
        className="
          w-[280px] h-[320px]
          rounded-[50px]
          relative flex items-center justify-center
          text-white text-4xl font-bold
          animate-pulse
        "
        style={{
          background:
            "linear-gradient(160deg, #ff007f 0%, #ff6a00 50%, #a200ff 100%)",
          boxShadow:
            "0 0 80px rgba(255, 0, 128, 0.6), inset 0 0 40px rgba(255,150,0,0.4)",
        }}
      >
        <p className="tracking-widest">{formatTime(timeLeft)}</p>
      </div>
    </div>
  );
};

// ======================
// MAIN RESULT PAGE
// ======================
const Result = () => {
  const [candidates, setCandidates] = useState([]);
  const [showResult, setShowResult] = useState(false);

  useEffect(() => {
    fetch("http://localhost:5000/api/candidates")
      .then((res) => res.json())
      .then((data) => setCandidates(data));
  }, []);

  if (!showResult) {
    return <FancyTimer onFinish={() => setShowResult(true)} />;
  }

  // Timer complete → Clear
  localStorage.removeItem("timerStart");

  const totalVotes = candidates.reduce((sum, c) => sum + c.votes, 0);

  return (
    <div className="min-h-screen flex items-center justify-center bg-linear-to-br from-[#4338ca] via-[#1e3a8a] to-[#ea580c] px-3 py-4">

      <div className="bg-[#0f1e3b]/90 backdrop-blur-xl w-[90%] max-w-[380px] rounded-4xl shadow-xl px-11 py-11 border-2 border-white mb-20">

        <h2 className="text-center text-white text-xl font-extrabold tracking-wide mb-3">
          ELECTION RESULTS
        </h2>

        <div className="bg-white/10 rounded-lg py-5 mb-4 text-center border border-white/10">
          <p className="text-white/70 text-[15px] tracking-widest">TOTAL VOTES</p>
          <p className="text-white text-xl font-bold">{totalVotes}</p>
        </div>

        <div className="space-y-3">
          {candidates.map((c, index) => {
            const percentage =
              totalVotes === 0 ? 0 : ((c.votes / totalVotes) * 100).toFixed(1);

            return (
              <div key={index} className="bg-white/5 rounded-2xl p-5 border border-white/10 shadow">
                <div className="flex items-center justify-between mb-1">
                  <div className="flex items-center gap-2">
                    <img src={c.img} className="w-8 h-8 rounded-full border border-white/20" />

                    <div>
                      <p className="text-white text-sm font-semibold leading-tight">{c.name}</p>
                      <p className="text-white/60 text-[10px] leading-tight">{c.party}</p>
                    </div>
                  </div>

                  <p className="text-white text-sm font-semibold">{percentage}%</p>
                </div>

                <div className="w-full bg-white/10 rounded-full h-2.5 overflow-hidden">
                  <div
                    className="h-2.5 rounded-full"
                    style={{
                      width: `${percentage}%`,
                      backgroundColor: ["#3b82f6", "#f97316", "#a855f7"][index] || "#3b82f6",
                    }}
                  ></div>
                </div>

              </div>
            );
          })}
        </div>

      </div>
    </div>
  );
};

export default Result;
