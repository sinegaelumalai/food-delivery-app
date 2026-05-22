import { useEffect, useState } from "react";
import { motion } from "framer-motion";
import Navbar from "../components/Navbar";

export default function Profile() {
  const orders = [
    {
      id: 1,
      name: "Burger Combo",
      price: 299,
      status: "Delivered",
    },
    {
      id: 2,
      name: "Chicken Biryani",
      price: 249,
      status: "On the way",
    },
  ];

  const [favorites, setFavorites] =
    useState([]);
  const [user, setUser] =
    useState({
      name: "",
      email: "",
    });

  useEffect(() => {
    const savedFavorites =
      JSON.parse(
        localStorage.getItem(
          "favorites"
        )
      ) || [];
    setFavorites(
      savedFavorites
    );

    const savedUser =
      JSON.parse(
        localStorage.getItem(
          "user"
        )
      ) || {
        name: "Guest",
        email:
          "guest@email.com",
      };

    setUser(savedUser);
  }, []);

  return (
    <div className="min-h-screen bg-[#0B1424] text-white">
      <Navbar />

      <div className="max-w-6xl mx-auto px-6 py-10 grid md:grid-cols-3 gap-8">

        {/* User Card */}
        <motion.div
          initial={{
            opacity: 0,
            x: -80,
          }}
          animate={{
            opacity: 1,
            x: 0,
          }}
          transition={{
            duration: 0.7,
          }}
          className="bg-[#111827] shadow-xl rounded-2xl p-6 border border-gray-800"
        >
          <div className="w-24 h-24 rounded-full bg-gradient-to-r from-orange-500 to-red-500 text-white flex items-center justify-center text-3xl font-bold mx-auto shadow-lg">
            {user.name.charAt(0)}
          </div>

          <h2 className="text-2xl font-bold text-center mt-4">
            {user.name}
          </h2>

          <p className="text-gray-400 text-center">
            {user.email}
          </p>
        </motion.div>

        {/* Orders */}
        <motion.div
          initial={{
            opacity: 0,
            x: 80,
          }}
          animate={{
            opacity: 1,
            x: 0,
          }}
          transition={{
            duration: 0.8,
          }}
          className="bg-[#111827] shadow-xl rounded-2xl p-6 md:col-span-2 border border-gray-800"
        >
          <h2 className="text-2xl font-bold mb-6">
            Recent Orders
          </h2>

          {orders.map(
            (item) => (
              <div
                key={item.id}
                className="border-b border-gray-700 py-4 flex justify-between items-center hover:bg-[#1F2937] px-3 rounded-xl transition"
              >
                <div>
                  <h3 className="font-bold">
                    {item.name}
                  </h3>

                  <p className="text-gray-400">
                    ₹
                    {
                      item.price
                    }
                  </p>
                </div>

                <span className="text-orange-400 font-semibold">
                  {
                    item.status
                  }
                </span>
              </div>
            )
          )}
        </motion.div>
      </div>

      {/* Favorites */}
      <motion.div
        initial={{
          opacity: 0,
          y: 80,
        }}
        animate={{
          opacity: 1,
          y: 0,
        }}
        transition={{
          duration: 0.9,
        }}
        className="max-w-6xl mx-auto px-6 pb-10"
      >
        <div className="bg-[#111827] shadow-xl rounded-2xl p-6 border border-gray-800">
          <h2 className="text-2xl font-bold mb-6">
            Favorites ❤️
          </h2>

          {favorites.length ===
            0 ? (
            <p className="text-gray-400">
              No wishlist
              items yet 💔
            </p>
          ) : (
            <div className="grid md:grid-cols-3 gap-6">
              {favorites.map(
                (item) => (
                  <motion.div
                    key={
                      item.id
                    }
                    whileHover={{
                      scale: 1.05,
                    }}
                    className="bg-[#1F2937] p-5 rounded-xl border border-gray-700 shadow-lg"
                  >
                    <img
                      src={
                        item.image
                      }
                      alt={
                        item.name
                      }
                      className="w-full h-40 object-cover rounded-xl mb-4"
                    />

                    <h3 className="font-bold text-lg">
                      {
                        item.name
                      }
                    </h3>

                    <p className="text-gray-400 mt-2">
                      {
                        item.category
                      }
                    </p>

                    <p className="text-orange-400 mt-2">
                      ❤️ Saved
                    </p>
                  </motion.div>
                )
              )}
            </div>
          )}
        </div>
      </motion.div>
    </div>
  );
}