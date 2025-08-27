import React, { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";

export default function LoginPage() {
  const [showForm, setShowForm] = useState(true);
  const navigate = useNavigate();
  useEffect(() => {
    if (!showForm) {
      const timer = setTimeout(() => navigate("/"), 400); 
      return () => clearTimeout(timer);
    }
  }, [showForm, navigate]);

  return (
<div className="fixed inset-0 flex items-center justify-end backdrop-blur-sm bg-black/60 z-50">
      
      <div
        className={`bg-white w-80 md:w-96 h-full p-6 shadow-xl transform transition-transform duration-500 ease-in-out ${
          showForm ? "translate-x-0" : "translate-x-full"
        }`}
      >
        
        <div className="flex justify-between items-center mb-6">
          <h2 className="text-2xl font-bold text-gray-800">Login</h2>
          <button
            onClick={() => setShowForm(false)}
            className="text-gray-500 hover:text-red-500 text-xl"> ✕ </button>
        </div>
        <form className="space-y-4">
          <input
            type="email"
            placeholder="Email"
            className="w-full p-3 border rounded focus:outline-none focus:ring-2 focus:ring-orange-400"
          />
          <input
            type="password"
            placeholder="Password"
            className="w-full p-3 border rounded focus:outline-none focus:ring-2 focus:ring-orange-400"
          />
          <button
            type="submit"
            className="w-full bg-orange-500 hover:bg-orange-600 text-white py-3 rounded-lg shadow-md transition" >
            Login
          </button>
        </form>
        <div className="mt-6 text-center text-gray-600 text-sm">
          <p>
            Don’t have an account?{" "}
            <span className="text-orange-500 cursor-pointer hover:underline">
              Sign up
            </span>
          </p>
        </div>
      </div>
    </div>
  );
}