import { useState } from "react";
import axios from "axios";

function Login({ onLogin }) {
  const [username, setUsername] = useState("");

  const handleLogin = async (e) => {
    e.preventDefault();
    if (!username.trim()) return;

    try {
      const res = await axios.post("http://localhost:3001/api/users/login", {
        username,
      });
      onLogin(res.data); // user set karo App.jsx me
    } catch (err) {
      alert("Login failed");
      console.error(err);
    }
  };

  return (
    <div className="flex items-center justify-center h-screen bg-gradient-to-br from-indigo-500 via-purple-500 to-pink-500 animate-gradient-slow relative overflow-hidden">
      <div className="absolute inset-0 bg-[url('https://www.transparenttextures.com/patterns/cubes.png')] opacity-10 pointer-events-none"></div>

      <form
        onSubmit={handleLogin}
        className="relative bg-white/90 backdrop-blur-md p-8 rounded-2xl shadow-2xl max-w-md w-full z-10 border border-white/20">
          
        <h1 className="text-3xl font-bold text-center text-gray-800 mb-6 tracking-wide animate-fade-in">
          Enter Username
        </h1>
        <input
          type="text"
          value={username}
          onChange={(e) => setUsername(e.target.value)}
          className="w-full px-4 py-2.5 border border-gray-300 rounded-lg mb-4 focus:outline-none focus:ring-2 focus:ring-purple-500 text-gray-700 placeholder-gray-400 transition"
          placeholder="Your name"
        />
        <button
          type="submit"
          className="w-full bg-purple-600 text-white py-2.5 rounded-lg hover:bg-purple-700 transition font-medium"
        >
          Join Chat
        </button>
      </form>
    </div>
  );
}

export default Login;
