import { useState } from "react";
import { toast } from "react-toastify";
import Navbar from "../components/Navbar";
import { Link, useNavigate } from "react-router-dom";
import { motion } from "framer-motion";

export default function Login() {
  const navigate = useNavigate();

  const [form, setForm] = useState({
    name: "",
    email: "",
    password: "",
  });

  const handleSubmit = (e) => {
    e.preventDefault();

    if (!form.name || !form.email || !form.password) {
      toast.error("Fill all fields");
      return;
    }

    localStorage.setItem(
      "user",
      JSON.stringify({
        name: form.name,
        email: form.email,
      })
    );

    toast.success("Login Successful 🎉");
    navigate("/profile");
  };

  return (
    <div className="min-h-screen bg-[#0B1424] text-white">
      <Navbar />

      <div className="flex justify-center items-center py-20 px-6">
        {/* Animation */}
        <motion.form
          initial={{ opacity: 0, y: 80, scale: 0.9 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          transition={{ duration: 0.7 }}
          onSubmit={handleSubmit}
          className="bg-[#111827] p-10 rounded-3xl shadow-2xl w-full max-w-md border border-gray-800 hover:shadow-orange-500/20 transition-all duration-300"
        >
          <h2 className="text-4xl font-bold mb-2 text-center">
            Welcome Back 👋
          </h2>

          <p className="text-gray-400 text-center mb-8">
            Login to continue ordering food
          </p>

          <input
            type="text"
            placeholder="Enter Name"
            className="w-full p-4 bg-[#1F2937] text-white border border-gray-700 rounded-xl mb-5 focus:outline-none focus:border-orange-500"
            onChange={(e) =>
              setForm({
                ...form,
                name: e.target.value,
              })
            }
          />

          <input
            type="email"
            placeholder="Enter Email"
            className="w-full p-4 bg-[#1F2937] text-white border border-gray-700 rounded-xl mb-5 focus:outline-none focus:border-orange-500"
            onChange={(e) =>
              setForm({
                ...form,
                email: e.target.value,
              })
            }
          />

          <input
            type="password"
            placeholder="Enter Password"
            className="w-full p-4 bg-[#1F2937] text-white border border-gray-700 rounded-xl mb-7 focus:outline-none focus:border-orange-500"
            onChange={(e) =>
              setForm({
                ...form,
                password: e.target.value,
              })
            }
          />

          <button className="w-full bg-gradient-to-r from-orange-500 to-red-500 text-white py-3 rounded-xl font-semibold hover:scale-105 transition duration-300">
            Login
          </button>

          <p className="text-gray-400 text-center mt-6">
            Don’t have an account?{" "}
            <Link to="/signup">
              <span className="text-orange-400 hover:underline">
                Signup
              </span>
            </Link>
          </p>
        </motion.form>
      </div>
    </div>
  );
}