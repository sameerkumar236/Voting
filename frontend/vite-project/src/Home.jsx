import React from "react";
import { useNavigate } from "react-router-dom";
import newvote from "./assets/newvote.png";

const Home = () => {
   const navigate = useNavigate();
  return (
    <div className="min-h-screen bg-blue-800 w-full overflow-hidden">
    
      <div className="flex flex-col lg:flex-row p-4 lg:p-8 items-center justify-between bg-blue-800 text-white relative">
        <div className="lg:w-1/2 mb-28 text-center lg:text-left ml-2 ">
          <h1 className="text-5xl font-bold mb-4 mt-16">
            Welcome to <br /> Digital Voting System
          </h1>
          <p className="text-lg mb-8">
            Our Online Election Voting System allows citizens to cast their
            votes securely from anywhere. This platform ensures transparency,
            speed and accuracy in counting votes using modern digital solutions.
          </p>
          <button
            onClick={() => navigate("/Candidate")}
            className="bg-blue-600 hover:cursor-pointer text-white font-bold py-2.5 px-8 rounded-full rounded-tl-md transition duration-300 border-3 border-white hover:shadow-[0_0_30px_#22d3ee]"
          >
            Vote Now
          </button>
        </div>

        <div className="lg:w-1/2 flex justify-center relative">
          {/* <div className="relative -right-60 top-52 transform -translate-y-1/2 w-90 h-80 bg-white rounded-full  hidden lg:block"></div> */}

          {/* 👇 Ye hai sahi image tag */}
          <div className="relative z-10">
            <img
              src={newvote}
              alt="Digital Voting Illustration"
              className="w-[380px] h-auto rounded-full bg-amber-100 border-3 border-white  mb-2"
              style={{
                animation: "blackGlow 2s ease-in-out infinite",
                boxShadow: "0 0 30px rgba(0,0,0,0.6), 0 0 60px rgba(0,0,0,0.8)",
              }}
            />
          </div>
        </div>
      </div>
    </div>
  );
};
export default Home;