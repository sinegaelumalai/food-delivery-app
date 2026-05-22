import { motion } from "framer-motion";
import Navbar from "../components/Navbar";
import Hero from "../components/Hero";

export default function LandingPage() {
  return (
    <div className="min-h-screen bg-[#0B1424] text-white">
      <Navbar />
      <Hero />

      <section className="max-w-7xl mx-auto py-16 px-6">
        
        {/* Heading Animation */}
        <motion.h2
          initial={{
            opacity: 0,
            y: 40,
          }}
          animate={{
            opacity: 1,
            y: 0,
          }}
          transition={{
            duration: 0.7,
          }}
          className="text-4xl font-bold mb-10 text-white"
        >
          Popular Restaurants
        </motion.h2>

        <div className="grid sm:grid-cols-2 md:grid-cols-3 gap-8">
          
          {/* Card 1 */}
          <motion.div
            initial={{
              opacity: 0,
              y: 60,
            }}
            animate={{
              opacity: 1,
              y: 0,
            }}
            transition={{
              duration: 0.5,
              delay: 0.2,
            }}
            whileHover={{
              scale: 1.05,
            }}
            className="bg-[#111827] rounded-2xl shadow-xl border border-gray-800 p-6"
          >
            <h3 className="font-bold text-2xl text-white">
              Burger House
            </h3>

            <p className="text-gray-400 mt-2">
              Fast Food
            </p>

            <p className="text-orange-400 font-semibold mt-3">
              ⭐ 4.5
            </p>
          </motion.div>

          {/* Card 2 */}
          <motion.div
            initial={{
              opacity: 0,
              y: 60,
            }}
            animate={{
              opacity: 1,
              y: 0,
            }}
            transition={{
              duration: 0.5,
              delay: 0.4,
            }}
            whileHover={{
              scale: 1.05,
            }}
            className="bg-[#111827] rounded-2xl shadow-xl border border-gray-800 p-6"
          >
            <h3 className="font-bold text-2xl text-white">
              Pizza Hub
            </h3>

            <p className="text-gray-400 mt-2">
              Italian
            </p>

            <p className="text-orange-400 font-semibold mt-3">
              ⭐ 4.7
            </p>
          </motion.div>

          {/* Card 3 */}
          <motion.div
            initial={{
              opacity: 0,
              y: 60,
            }}
            animate={{
              opacity: 1,
              y: 0,
            }}
            transition={{
              duration: 0.5,
              delay: 0.6,
            }}
            whileHover={{
              scale: 1.05,
            }}
            className="bg-[#111827] rounded-2xl shadow-xl border border-gray-800 p-6"
          >
            <h3 className="font-bold text-2xl text-white">
              Spicy Biryani
            </h3>

            <p className="text-gray-400 mt-2">
              Indian
            </p>

            <p className="text-orange-400 font-semibold mt-3">
              ⭐ 4.8
            </p>
          </motion.div>
        </div>
      </section>
    </div>
  );
}