
import React from 'react'
import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import {Link} from 'react-router-dom';
import { useAuth } from '../hooks/useAuth';

const Login = () => {

  
  const { loading, handleLogin } = useAuth()
  
      const navigate = useNavigate()
  
      const [ email, setEmail ] = useState("")
      const [ password, setPassword ] = useState("")
  
      async function submitHandler(e) {
          e.preventDefault()
          await handleLogin({ email, password })
          navigate("/home")
      }
  return (
    <div className="min-h-screen bg-black flex items-center justify-center relative overflow-hidden">

      {/* Background Glow Effects */}
      <div className="absolute w-72 h-72 bg-purple-600 rounded-full blur-3xl opacity-30 top-10 left-20"></div>
      <div className="absolute w-72 h-72 bg-pink-500 rounded-full blur-3xl opacity-20 bottom-10 right-20"></div>

      {/* Login Card */}
      <div className="relative z-10 w-[380px] p-8 rounded-3xl 
        bg-white/10 backdrop-blur-xl border border-white/20 
        shadow-[0_0_40px_rgba(168,85,247,0.5)]">

        {/* Heading */}
        <h1 className="text-4xl font-bold text-center text-white mb-2 whitespace-nowrap">
          Welcome Back 👋
        </h1>
        <p className="text-gray-400 text-center mb-8">
          Login to continue your journey
        </p>

        {/* Form */}
        <form className="flex flex-col gap-5" onSubmit={submitHandler} >

          {/* Username */}
          {/* <input
            type="text"
            name="username"
            placeholder="Username or Email"
            className="w-full px-4 py-3 rounded-xl bg-black/40 text-white 
            border border-gray-700 outline-none 
            focus:border-purple-500 focus:ring-2 focus:ring-purple-500 
            transition duration-300"

            onChange={(e) => {
                const value = e.target.value;

                if (value.includes("@")) {
                  setEmail(value);
                  setUsername("");
                } else {
                  setUsername(value);
                  setEmail("");
                }
              } 
            } 
          /> */}

          {/* Email */}
          <input
            type="email"
            name="email"
            placeholder="Email"
            className="w-full px-4 py-3 rounded-xl bg-black/40 text-white 
            border border-gray-700 outline-none 
            focus:border-pink-500 focus:ring-2 focus:ring-pink-500 
            transition duration-300"
            onChange={(e) => setEmail(e.target.value)}
          />

          {/* Password */}
          <input
            type="password"
            name="password"
            placeholder="Password"
            className="w-full px-4 py-3 rounded-xl bg-black/40 text-white 
            border border-gray-700 outline-none 
            focus:border-blue-500 focus:ring-2 focus:ring-blue-500 
            transition duration-300"
            onChange={(e)=>{setPassword(e.target.value)}}
          />

          {/* Button */}
          <button
            type="submit"
            className="w-full py-3 rounded-xl bg-gradient-to-r from-purple-600 via-pink-500 to-blue-500 
            text-white font-semibold text-lg shadow-lg 
            hover:scale-105 hover:shadow-purple-500/50 
            transition duration-300"
          >
            Login 🚀
          </button>
        </form>

        {/* Footer */}
        <p className="text-gray-400 text-center mt-6 text-sm">
          Don’t have an account?{" "}
          <span className="text-purple-400 cursor-pointer hover:underline">
            <Link to="/register">Register</Link>
          </span>
        </p>
      </div>
    </div>
  );
};



export default Login
