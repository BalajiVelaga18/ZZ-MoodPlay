import React from "react";
import { useNavigate } from "react-router-dom";

const WelcomePage = () => {
  const navigate = useNavigate();

  return (
    <div className="w-full h-screen bg-black text-white relative overflow-hidden flex flex-col items-center justify-center px-6">

      {/* Background Glow */}
      <div className="absolute top-0 left-0 w-96 h-96 bg-pink-600/20 rounded-full blur-3xl"></div>
      <div className="absolute bottom-0 right-0 w-96 h-96 bg-purple-600/20 rounded-full blur-3xl"></div>

      {/* Badge */}
      <div className="relative z-10 inline-flex items-center px-5 py-2 rounded-full bg-white/10 border border-white/20 text-sm text-gray-300 mb-8">
        🎵 Expression-Based Music Experience
      </div>

      {/* Title */}
      <h1 className="relative z-10 text-5xl md:text-7xl font-extrabold text-center leading-tight">
        Welcome to{" "}
        <span className="bg-gradient-to-r from-pink-500 via-purple-500 to-blue-500 bg-clip-text text-transparent">
          MoodPlay
        </span>
      </h1>

      {/* Description */}
      <p className="relative z-10 mt-8 text-lg md:text-2xl text-gray-300 text-center leading-relaxed max-w-4xl">
        MoodPlay transforms your emotions into music. By analyzing your facial
        expressions, it plays songs that match your current mood — making every
        listening experience more personal and immersive.
      </p>

      {/* Features */}
      <div className="relative z-10 grid md:grid-cols-3 gap-6 mt-14 w-full max-w-5xl">
        <div className="p-6 rounded-2xl bg-white/5 border border-white/10 hover:bg-white/10 transition text-center">
          😊 Expression Detection
        </div>

        <div className="p-6 rounded-2xl bg-white/5 border border-white/10 hover:bg-white/10 transition text-center">
          🎶 Mood-Matched Songs
        </div>

        <div className="p-6 rounded-2xl bg-white/5 border border-white/10 hover:bg-white/10 transition text-center">
          ⚡ Seamless Playback
        </div>
      </div>

      {/* Buttons */}
      <div className="relative z-10 flex flex-col sm:flex-row gap-6 mt-14">
        <button
         onClick={() => navigate("/login")}
         className="px-10 py-4 rounded-xl bg-gradient-to-r from-pink-500 to-purple-600 font-semibold shadow-lg hover:scale-105 transition duration-300">
          Login
        </button>

        <button 
         onClick={() => navigate("/register")}
         className="px-10 py-4 rounded-xl border border-white/20 bg-white/5 font-semibold hover:bg-white/10 transition duration-300">
          Register
        </button>
      </div>

      {/* Footer */}
      <p className="relative z-10 mt-10 text-gray-400 text-sm">
        Feel it. Hear it. Live it.
      </p>
    </div>
  );
};

export default WelcomePage;