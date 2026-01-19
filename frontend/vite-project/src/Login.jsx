import { useState } from "react";
import { useNavigate } from "react-router-dom";
import api from "./Api.jsx";
import "./index.css";

function Login() {
  const [name, setName] = useState("");
  const [password, setPassword] = useState("");
  const [isAdmin, setIsAdmin] = useState(false);

  const navigate = useNavigate();

  const handleLogin = async () => {
    if (!name || !password) return alert("Enter name and password");

    try {
      const response = await api.post("/login", { name, password });

      if (!response.data.success) {
        alert(response.data.message || "Login failed");
        return;
      }

      const loggedUser = response.data.user;

      // Save token for future
      localStorage.setItem("token", response.data.token);

      // ===============================
      // 🔥 ADMIN LOGIN FLOW
      // ===============================
      if (isAdmin) {
        if (loggedUser.role !== "admin") {
          alert("This account is not an admin!");
          return;
        }

        alert("Admin Login Successful!");
        navigate("/admin/dashboard");
        return;
      }

      // ===============================
      // 🔥 NORMAL USER LOGIN FLOW
      // ===============================
      if (loggedUser.role !== "user") {
        alert("You cannot login as normal user with an admin account!");
        return;
      }

      alert("Login Successful!");
      navigate("/Home");

    } catch (error) {
      console.error(error);
      alert("Server error");
    }
  };

  return (
    <div className="flex flex-row justify-center items-center h-screen bg-gray-100">
      <div className="w-80 bg-white rounded-2xl shadow-2xl shadow-black p-10">
        <h1 className="font-bold text-2xl mb-8 text-center text-gray-800">
          Login
        </h1>

        <label htmlFor="name" className="block font-medium text-gray-700 mb-1">
          Name
        </label>
        <input
          id="name"
          type="text"
          value={name}
          onChange={(e) => setName(e.target.value)}
          className="pb-1 italic border-b-2 border-gray-400 w-full outline-none mb-4 text-sm placeholder:text-gray-400"
          placeholder="Enter your name"
        />

        <label htmlFor="password" className="block font-medium text-gray-700 mb-1">
          Password
        </label>
        <input
          id="password"
          type="password"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          className="pb-1 italic border-b-2 border-gray-400 w-full outline-none mb-4 text-sm placeholder:text-gray-400"
          placeholder="Enter your password"
        />

        {/* ADMIN CHECKBOX */}
        <label className="flex items-center gap-2 mb-4">
          <input
            type="checkbox"
            checked={isAdmin}
            onChange={() => setIsAdmin(!isAdmin)}
          />
          <span>Login as Admin</span>
        </label>

        <button
          onClick={handleLogin}
          className="bg-fuchsia-800 text-white w-full py-2 rounded-lg hover:bg-fuchsia-700 transition-all"
        >
          Login
        </button>
      </div>
    </div>
  );
}

export default Login;