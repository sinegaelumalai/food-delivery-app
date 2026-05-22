import { Link } from "react-router-dom";

export default function RestaurantCard({
  restaurant,
}) {
  return (
    <Link
      to={`/restaurant/${restaurant.id}`}
    >
      <div className="bg-[#111827] rounded-2xl shadow-xl overflow-hidden border border-gray-800 hover:scale-105 transition duration-300">

        {/* Image */}
        <img
          src={restaurant.image}
          alt={restaurant.name}
          className="h-52 w-full object-cover"
        />

        {/* Content */}
        <div className="p-5">
          <h3 className="font-bold text-2xl text-white mb-2">
            {restaurant.name}
          </h3>

          <p className="text-gray-400 mb-3">
            {restaurant.category}
          </p>

          <p className="text-orange-400 font-semibold">
            ⭐ {restaurant.rating}
          </p>
        </div>
      </div>
    </Link>
  );
}