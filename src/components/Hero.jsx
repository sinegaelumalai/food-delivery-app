import { motion } from "framer-motion";
import { useNavigate } from "react-router-dom";

export default function Hero() {

  const navigate = useNavigate();

  return (
    <section className="bg-[#0B1424] py-24 text-white">
      <div className="max-w-7xl mx-auto px-6 grid md:grid-cols-2 gap-14 items-center">

        {/* Left Content */}
        <motion.div
          initial={{ opacity: 0, x: -50 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.7 }}
        >
          <h2 className="text-5xl md:text-6xl font-extrabold leading-tight">
            Delicious Food <br />
            <span className="text-orange-400">
              Delivered Fast 🚀
            </span>
          </h2>

          <p className="mt-6 text-gray-300 text-lg leading-8 max-w-lg">
            Order from your favorite restaurants instantly.
            Fresh meals, hot delivery, best taste at your doorstep.
          </p>

          <button
            onClick={() => navigate("/restaurants")}
            className="mt-8 bg-gradient-to-r from-orange-500 to-red-500 text-white px-8 py-4 rounded-full font-semibold shadow-lg hover:scale-105 transition duration-300"
          >
            Order Now
          </button>
        </motion.div>

        {/* Right Image */}
        <motion.div
          initial={{ opacity: 0, x: 60 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.8 }}
          className="relative"
        >
          <img
            src="https://images.unsplash.com/photo-1504674900247-0877df9cc836"
            alt="food"
            className="rounded-3xl shadow-2xl border border-gray-800"
          />

          {/* glow effect */}
          <div className="absolute -z-10 inset-0 bg-orange-500 blur-3xl opacity-20 rounded-full"></div>
        </motion.div>
      </div>
    </section>
  );
}