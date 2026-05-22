import { useEffect, useState } from "react";
import { motion } from "framer-motion";
import Navbar from "../components/Navbar";
import SearchBar from "../components/SearchBar";
import FilterBar from "../components/FilterBar";
import RestaurantCard from "../components/RestaurantCard";
import API from "../api/axios";

export default function RestaurantListing() {
  const [restaurants, setRestaurants] =
    useState([]);
  const [search, setSearch] =
    useState("");
  const [filter, setFilter] =
    useState("all");
  const [loading, setLoading] =
    useState(true);

  useEffect(() => {
    fetchRestaurants();
  }, []);

  const fetchRestaurants =
    async () => {
      try {
        setLoading(true);

        const res =
          await API.get(
            "/search.php?s="
          );

        setRestaurants(
          res.data.meals || []
        );
      } catch (err) {
        console.log(
          "API Error:",
          err
        );
      } finally {
        setLoading(false);
      }
    };

  const filteredRestaurants =
    restaurants.filter(
      (item) => {
        const matchesSearch =
          item.strMeal
            .toLowerCase()
            .includes(
              search.toLowerCase()
            );

        const matchesFilter =
          filter === "all"
            ? true
            : item.strCategory
                ?.toLowerCase()
                .includes(
                  filter.toLowerCase()
                );

        return (
          matchesSearch &&
          matchesFilter
        );
      }
    );

  return (
    <div className="min-h-screen bg-[#0B1424] text-white">
      <Navbar />

      <div className="max-w-7xl mx-auto px-6 py-10">
        
        {/* Search + Filter Animation */}
        <motion.div
          initial={{
            opacity: 0,
            y: -40,
          }}
          animate={{
            opacity: 1,
            y: 0,
          }}
          transition={{
            duration: 0.7,
          }}
          className="flex flex-col md:flex-row gap-4 justify-between mb-10"
        >
          <SearchBar
            search={search}
            setSearch={setSearch}
          />

          <FilterBar
            filter={filter}
            setFilter={setFilter}
          />
        </motion.div>

        {loading ? (
          <p className="text-center text-xl">
            Loading...
          </p>
        ) : (
          <motion.div
            initial={{
              opacity: 0,
            }}
            animate={{
              opacity: 1,
            }}
            transition={{
              duration: 0.8,
            }}
            className="grid sm:grid-cols-2 md:grid-cols-3 gap-8"
          >
            {filteredRestaurants.map(
              (
                restaurant,
                index
              ) => (
                <motion.div
                  key={
                    restaurant.idMeal
                  }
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
                    delay:
                      index *
                      0.12,
                  }}
                  whileHover={{
                    scale: 1.04,
                  }}
                >
                  <RestaurantCard
                    restaurant={{
                      id: restaurant.idMeal,
                      name:
                        restaurant.strMeal,
                      image:
                        restaurant.strMealThumb,
                      category:
                        restaurant.strCategory,
                      rating: 4.5,
                    }}
                  />
                </motion.div>
              )
            )}
          </motion.div>
        )}
      </div>
    </div>
  );
}