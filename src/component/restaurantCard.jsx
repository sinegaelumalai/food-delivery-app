const RestaurantCard = ({ name, cuisine, rating, image }) => {
  return (
    <div className="bg-white rounded-2xl shadow-md overflow-hidden hover:scale-105 transition duration-300">
      <img
        src={image}
        alt={name}
        className="w-full h-48 object-cover"
      />

      <div className="p-4">
        <h2 className="text-xl font-bold text-gray-800">{name}</h2>
        <p className="text-gray-500 mt-1">{cuisine}</p>

        <div className="flex justify-between items-center mt-3">
          <span className="text-orange-500 font-semibold">⭐ {rating}</span>
          <button className="bg-orange-500 text-white px-4 py-2 rounded-lg">
            View
          </button>
        </div>
      </div>
    </div>
  );
};

export default RestaurantCard;