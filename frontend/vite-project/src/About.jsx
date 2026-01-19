import React from "react";
import realvote from "./assets/realvote.png"
import { Lock, BarChart2, Monitor, BarChart3 } from "lucide-react";


const About = () => {
  return (
    <>
<section className="h-[calc(100vh-64px)] bg-blue-50 flex flex-col md:flex-row items-center justify-center px-8 py-4">

  {/* Left Side */}
  <div className="lg:w-1/2 space-y-6 text-blue-950 mb-10 ml-4">
    <h2 className="text-5xl font-bold mb-4">About Our <br /> Voting System</h2>

    <p className="text-lg leading-relaxed text-gray-700">
      Our Online Election Voting System allows citizens to cast their votes
      securely from anywhere. This platform ensures transparency, speed, and
      accuracy in counting votes using modern digital solutions.
    </p>

    <ul className="space-y-4 mt-6">
      <li className="flex items-center gap-3">
        <Lock className="text-blue-600" size={22} />
        <span className="text-gray-800 text-lg">
          Secure and private voting system
        </span>
      </li>

      <li className="flex items-center gap-3">
        <BarChart2 className="text-blue-600" size={22} />
        <span className="text-gray-800 text-lg">Real-time vote counting</span>
      </li>

      <li className="flex items-center gap-3">
        <Monitor className="text-blue-600" size={22} />
        <span className="text-gray-800 text-lg">
          Easy candidate management for admins
        </span>
      </li>

      <li className="flex items-center gap-3">
        <BarChart3 className="text-blue-600" size={22} />
        <span className="text-gray-800 text-lg">
          Transparent live result display
        </span>
      </li>
    </ul>
  </div>

  {/* Right Side */}
  <div className="md:w-1/2 flex justify-center mt-10 md:mt-0">
    <img
      src={realvote}
      alt="Voting Illustration"
      className="w-[300px] md:w-[300px] object-contain "
    />
  </div>
</section>

    </>
  );
};

export default About;