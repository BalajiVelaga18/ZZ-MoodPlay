
import React from 'react'
import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../hooks/useAuth';


const Register = () => {
   
  const [username, setUsername] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const navigate = useNavigate();

  const { loading , handleRegister } = useAuth();

  const submitHandler =async (e) => {
    e.preventDefault();
    // Handle form submission logic here
    console.log('Form submitted:', { username, email, password });
    await handleRegister({ email, username, password });
    navigate('/home'); // Navigate to the dashboard after registration
    
  }  




  return (
    <div className="min-h-screen bg-black flex items-center justify-center relative overflow-hidden">

      {/* Background Glow Effects */}
      <div className="absolute w-80 h-80 bg-blue-600 rounded-full blur-3xl opacity-20 top-10 left-10 animate-pulse"></div>
      <div className="absolute w-72 h-72 bg-purple-600 rounded-full blur-3xl opacity-25 bottom-10 right-20 animate-pulse"></div>

      {/* Register Card */}
      <div className="relative z-10 w-[400px] p-8 rounded-3xl 
        bg-white/10 backdrop-blur-xl border border-white/20 
        shadow-[0_0_40px_rgba(59,130,246,0.4)]">

        {/* Heading */}
        <h1 className="text-4xl font-bold text-center text-white mb-2 whitespace-nowrap">
          Create Account ✨
        </h1>
        <p className="text-gray-400 text-center mb-8">
          Join us and start your journey
        </p>

        {/* Form */}
        <form className="flex flex-col gap-5" onSubmit={submitHandler} >

          {/* Username */}
          <input
            type="text"
            name="username"
            placeholder="Username"
            className="w-full px-4 py-3 rounded-xl bg-black/40 text-white 
            border border-gray-700 outline-none 
            focus:border-blue-500 focus:ring-2 focus:ring-blue-500 
            transition duration-300"
            onChange={(e)=>{setUsername(e.target.value)}}
          />

          {/* Email */}
          <input
            type="email"
            name="email"
            placeholder="Email"
            className="w-full px-4 py-3 rounded-xl bg-black/40 text-white 
            border border-gray-700 outline-none 
            focus:border-purple-500 focus:ring-2 focus:ring-purple-500 
            transition duration-300"
            onChange={(e)=>{setEmail(e.target.value)}}
          />

          {/* Password */}
          <input
            type="password"
            name="password"
            placeholder="Password"
            className="w-full px-4 py-3 rounded-xl bg-black/40 text-white 
            border border-gray-700 outline-none 
            focus:border-pink-500 focus:ring-2 focus:ring-pink-500 
            transition duration-300"
            onChange={(e)=>{setPassword(e.target.value)}}
          />

          {/* Button */}
          <button
            type="submit"
            className="w-full py-3 rounded-xl bg-gradient-to-r 
            from-blue-500 via-purple-500 to-pink-500 
            text-white font-semibold text-lg shadow-lg 
            hover:scale-105 hover:shadow-blue-500/50 
            transition duration-300"

            
          >
            Register 🚀
          </button>
        </form>

        {/* Footer */}
        <p className="text-gray-400 text-center mt-6 text-sm">
          Already have an account?{" "}
          <span className="text-blue-400 cursor-pointer hover:underline">
           <Link to="/login">Login</Link>
          </span>
        </p>
      </div>
    </div>
  );
};

export default Register;
