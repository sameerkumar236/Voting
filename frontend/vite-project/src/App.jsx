import React from "react";
import { BrowserRouter, Routes, Route, useLocation } from "react-router-dom";

import Signup from "./Signup.jsx";
import Login from "./Login.jsx";
import Home from "./Home.jsx";
import Candidate from "./Candidate.jsx";
import About from "./About.jsx";
import Result from "./Result.jsx";
import Navbar from "./Navbar.jsx";

/* ---- ADMIN PAGES ---- */
import AdminDashboard from "./admin/AdminDashboard.jsx";
import AdminCandidates from "./admin/AdminCandidate.jsx";
import AdminVoters from "./admin/AdminVoters.jsx";
import AdminResults from "./admin/AdminResults.jsx";
import AdminSettings from "./admin/AdminSettings.jsx";

function AppLayout() {
  const location = useLocation();

  // ✔ Navbar hide on: Signup, Login, and ALL admin pages
  const hideNavbar =
    location.pathname === "/" ||
    location.pathname === "/Login" ||
    location.pathname.startsWith("/admin");

  return (
    <>
      {!hideNavbar && <Navbar />}

      <Routes>
        {/* USER ROUTES */}
        <Route path="/" element={<Signup />} />
        <Route path="/Login" element={<Login />} />
        <Route path="/Home" element={<Home />} />
        <Route path="/Candidate" element={<Candidate />} />
        <Route path="/About" element={<About />} />
        <Route path="/Result" element={<Result />} />

        {/* ADMIN ROUTES */}
        <Route path="/admin/dashboard" element={<AdminDashboard />} />
        <Route path="/admin/candidates" element={<AdminCandidates />} />
        <Route path="/admin/voters" element={<AdminVoters />} />
        <Route path="/admin/results" element={<AdminResults />} />
        <Route path="/admin/settings" element={<AdminSettings />} />

      </Routes>
    </>
  );
}

function App() {
  return (
    <BrowserRouter>
      <AppLayout />
    </BrowserRouter>
  );
}

export default App;