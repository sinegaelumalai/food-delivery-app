import {
  useContext,
  useState,
  useEffect,
} from "react";
import { useParams } from "react-router-dom";
import { toast } from "react-toastify";
import Navbar from "../components/Navbar";
import CartSidebar from "../components/CartSidebar";
import { CartContext } from "../context/CartContext";
import API from "../api/axios";

export default function RestaurantDetails() {
  const { id } = useParams();
  const { addToCart } =
    useContext(CartContext);

  const [restaurant, setRestaurant] =
    useState(null);
  const [wishlist, setWishlist] =
    useState(false);
  const [qty, setQty] = useState(1);
  const [isOpen, setIsOpen] =
    useState(false);
  const [loading, setLoading] =
    useState(true);

  useEffect(() => {
    fetchRestaurant();
  }, [id]);

  const fetchRestaurant =
    async () => {
      try {
        setLoading(true);

        // THEMEALDB DETAILS API
        const res =
          await API.get(
            `/lookup.php?i=${id}`
          );

        const meal =
          res.data.meals?.[0];

        if (!meal) {
          setRestaurant(null);
          return;
        }

        setRestaurant({
          id: meal.idMeal,
          name: meal.strMeal,
          category:
            meal.strCategory,
          rating: 4.5,
          price: 199,
          image:
            meal.strMealThumb,
          description:
            meal.strInstructions,
        });
      } catch (err) {
        console.log(
          "Details Error:",
          err
        );
      } finally {
        setLoading(false);
      }
    };

  const handleAdd = () => {
    addToCart({
      ...restaurant,
      qty,
    });

    toast.success(
      "Added to Cart 🛒"
    );

    setIsOpen(true);
  };

  if (loading) {
    return (
      <div className="min-h-screen bg-[#0B1424] text-white flex justify-center items-center text-2xl">
        Loading...
      </div>
    );
  }

  if (!restaurant) {
    return (
      <div className="min-h-screen bg-[#0B1424] text-white flex justify-center items-center text-2xl">
        Restaurant Not Found
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-[#0B1424] text-white">
      {/* Navbar */}
      <Navbar
        setIsOpen={setIsOpen}
      />

      {/* Cart Sidebar */}
      <CartSidebar
        isOpen={isOpen}
        setIsOpen={setIsOpen}
      />

      {/* Main Section */}
      <div className="max-w-6xl mx-auto px-6 py-12 grid md:grid-cols-2 gap-12 items-center">
        {/* Image */}
        <img
          src={restaurant.image}
          alt={restaurant.name}
          className="rounded-3xl shadow-2xl w-full h-[420px] object-cover border border-gray-800"
        />

        {/* Details */}
        <div className="bg-[#111827] p-8 rounded-3xl shadow-xl border border-gray-800">
          <h1 className="text-5xl font-bold">
            {restaurant.name}
          </h1>

          <p className="text-gray-400 mt-3 text-lg">
            {
              restaurant.category
            }
          </p>

          <p className="text-orange-400 mt-3 text-xl">
            ⭐{" "}
            {
              restaurant.rating
            }
          </p>

          <p className="text-3xl font-bold mt-5">
            ₹
            {
              restaurant.price
            }
          </p>

          <p className="text-gray-300 mt-5 line-clamp-4">
            {
              restaurant.description
            }
          </p>

          {/* Quantity */}
          <div className="flex items-center gap-5 mt-8">
            <button
              onClick={() =>
                qty > 1 &&
                setQty(
                  qty - 1
                )
              }
              className="px-5 py-2 bg-[#1F2937] rounded-xl hover:bg-gray-700 transition"
            >
              -
            </button>

            <span className="text-2xl font-bold">
              {qty}
            </span>

            <button
              onClick={() =>
                setQty(
                  qty + 1
                )
              }
              className="px-5 py-2 bg-[#1F2937] rounded-xl hover:bg-gray-700 transition"
            >
              +
            </button>
          </div>

          {/* Buttons */}
          <div className="flex gap-4 mt-10">
            <button
              onClick={
                handleAdd
              }
              className="bg-gradient-to-r from-orange-500 to-red-500 px-7 py-3 rounded-xl font-semibold shadow-lg hover:scale-105 transition"
            >
              Add to Cart
            </button>

            <button
              onClick={() => {
                setWishlist(!wishlist);

                let favorites =
                  JSON.parse(
                    localStorage.getItem(
                      "favorites"
                    )
                  ) || [];

                if (!wishlist) {
                  favorites.push(
                    restaurant
                  );
                  toast.success(
                    "Added to Wishlist ❤️"
                  );
                } else {
                  favorites =
                    favorites.filter(
                      (item) =>
                        item.id !==
                        restaurant.id
                    );
                  toast.info(
                    "Removed from Wishlist"
                  );
                }

                localStorage.setItem(
                  "favorites",
                  JSON.stringify(
                    favorites
                  )
                );
              }}
              className={`px-7 py-3 rounded-xl font-semibold transition ${wishlist
                  ? "bg-red-500 text-white"
                  : "bg-[#1F2937] text-white"
                }`}
            >
              {wishlist
                ? "❤️ Added"
                : "🤍 Wishlist"}
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}