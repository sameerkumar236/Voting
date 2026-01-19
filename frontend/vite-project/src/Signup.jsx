import { useState, useEffect } from "react";
import api from "./Api.jsx";

function Signup() {
  const [step, setStep] = useState(1);
  const [isAdmin, setIsAdmin] = useState(false);

  useEffect(() => {
    const token = localStorage.getItem("token");
    if (!token) return;

    api
      .post(
        "/api/verify",
        {},
        { headers: { Authorization: token } }
      )
      .then((res) => {
        if (res.data.loggedIn) {
          window.location.href = "/Home";
        }
      });
  }, []);

  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [aadhar, setAadhar] = useState("");
  const [phone, setPhone] = useState("");

  const handleNext = () => {
    if (isAdmin) {
      alert("Admins cannot register. Please Login.");
      window.location.href = "/Login";
      return;
    }

    if (!name) return alert("Please enter your name");
    if (!email) return alert("Please enter your email");

    const emailCheck = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailCheck.test(email)) return alert("Invalid email");

    if (!password) return alert("Please enter your password");

    setStep(2);
  };

  const handleSubmit = async () => {
    if (!aadhar || aadhar.length !== 12)
      return alert("Enter valid 12-digit Aadhaar");

    if (!phone || phone.length !== 10)
      return alert("Enter valid 10-digit phone");

    try {
      const response = await api.post("/api/signup", {
        name,
        email,
        password,
        aadhar,
        phone,
        role: "user",
      });

      if (response.data.success) {
        alert("Signup successful!");
        localStorage.setItem("alreadySignedUp", "true");
        window.location.href = "/Login";
      } else {
        alert(response.data.message || "Signup failed");
      }
    } catch (error) {
      console.error(error);
      alert("Server error");
    }
  };

  return (
    <div className="flex flex-row justify-center items-center h-screen bg-gray-100">
      <div className="w-80 bg-white rounded-2xl shadow-2xl shadow-black p-10">
        <h1 className="font-bold text-2xl mb-8 text-center text-gray-800">
          Signup
        </h1>

        {step === 1 && (
          <>
            <label className="block font-medium text-gray-700 mb-1">
              Name
            </label>
            <input
              type="text"
              value={name}
              onChange={(e) => setName(e.target.value)}
              placeholder="Enter your name"
              className="pb-1 italic border-b-2 border-gray-400 w-full outline-none mb-4 text-sm"
            />

            <label className="block font-medium text-gray-700 mb-1">
              Email
            </label>
            <input
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="Enter your email"
              className="pb-1 italic border-b-2 border-gray-400 w-full outline-none mb-4 text-sm"
            />

            <label className="block font-medium text-gray-700 mb-1">
              Password
            </label>
            <input
              type="password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              placeholder="Enter your password"
              className="pb-1 italic border-b-2 border-gray-400 w-full outline-none mb-4 text-sm"
            />

            {/* 🔥 Checkbox moved BELOW password */}
            <label className="flex items-center gap-2 mb-4">
              <input
                type="checkbox"
                checked={isAdmin}
                onChange={() => setIsAdmin(!isAdmin)}
              />
              <span>Login as Admin</span>
            </label>

            <button
              onClick={handleNext}
              className="bg-fuchsia-800 text-white w-full py-2 rounded-lg hover:bg-fuchsia-700 transition-all"
            >
              Next
            </button>
          </>
        )}

        {/* STEP 2 SAME */}
        {step === 2 && (
          <>
            <label className="block font-medium text-gray-700 mb-1">
              Aadhaar Number
            </label>
            <input
              type="number"
              value={aadhar}
              onChange={(e) => setAadhar(e.target.value)}
              placeholder="Enter your Aadhaar number"
              className="pb-1 italic border-b-2 border-gray-400 w-full outline-none mb-4 text-sm"
            />

            <label className="block font-medium text-gray-700 mb-1">
              Phone Number
            </label>
            <input
              type="number"
              value={phone}
              onChange={(e) => setPhone(e.target.value)}
              placeholder="Enter your phone number"
              className="pb-1 italic border-b-2 border-gray-400 w-full outline-none mb-6 text-sm"
            />

            <div className="flex justify-between">
              <button
                onClick={() => setStep(1)}
                className="px-5 py-2 bg-gray-300 text-gray-800 rounded-lg"
              >
                Back
              </button>

              <button
                onClick={handleSubmit}
                className="px-5 py-2 bg-fuchsia-800 text-white rounded-lg hover:bg-fuchsia-700"
              >
                Submit
              </button>
            </div>
          </>
        )}
      </div>
    </div>
  );
}

export default Signup;
