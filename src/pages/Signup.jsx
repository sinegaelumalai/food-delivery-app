import { useState } from "react";
import { toast } from "react-toastify";
import { motion } from "framer-motion";
import Navbar from "../components/Navbar";

export default function Signup() {
  const [form, setForm] = useState({
    name: "",
    email: "",
    password: "",
  });

  const handleSubmit = (e) => {
    e.preventDefault();

    if (
      !form.name ||
      !form.email ||
      !form.password
    ) {
      toast.error("Fill all fields");
      return;
    }

    toast.success(
      "Account Created Successfully 🎉"
    );
  };

  return (
    <div className="min-h-screen bg-[#0B1424] text-white">
      <Navbar />

      <div className="flex justify-center items-center py-16 px-6">
        
        {/* Animation Form */}
        <motion.form
          initial={{
            opacity: 0,
            y: 80,
            scale: 0.9,
          }}
          animate={{
            opacity: 1,
            y: 0,
            scale: 1,
          }}
          transition={{
            duration: 0.7,
          }}
          onSubmit={handleSubmit}
          className="bg-[#111827] p-8 rounded-2xl shadow-2xl w-full max-w-md border border-gray-800 hover:shadow-orange-500/20 transition-all duration-300"
        >
          <h2 className="text-4xl font-bold mb-2 text-center text-white">
            Create Account ✨
          </h2>

          <p className="text-gray-400 text-center mb-8">
            Signup to continue
          </p>

          {/* Name */}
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

          {/* Email */}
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

          {/* Password */}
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

          {/* Button */}
          <button className="w-full bg-gradient-to-r from-orange-500 to-red-500 text-white py-3 rounded-xl font-semibold shadow-lg hover:scale-105 transition duration-300">
            Signup
          </button>
        </motion.form>
      </div>
    </div>
  );
}