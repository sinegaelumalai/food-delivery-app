export default function FilterBar({
  filter,
  setFilter,
}) {
  return (
    <div className="relative group">
      {/* Gradient Border */}
      <div className="absolute -inset-[2px] rounded-2xl bg-gradient-to-r from-orange-500 via-pink-500 to-red-500 blur-sm opacity-70"></div>

      <select
        value={filter}
        onChange={(e) =>
          setFilter(e.target.value)
        }
        className="
          relative
          appearance-none
          bg-[#111827]
          text-white
          px-6 py-4 pr-12
          rounded-2xl
          border border-gray-700
          shadow-2xl
          outline-none
          cursor-pointer
          font-semibold
          hover:scale-105
          transition
          duration-300
        "
      >
        <option className="bg-[#111827] text-white py-3">
          All Food
        </option>
        <option
          value="Chicken"
          className="bg-[#111827] text-orange-300"
        >
          🍗 Chicken
        </option>
        <option
          value="Beef"
          className="bg-[#111827] text-red-300"
        >
          🥩 Beef
        </option>

        <option
          value="Dessert"
          className="bg-[#111827] text-pink-300"
        >
          🍰 Dessert
        </option>
        <option
          value="Vegetarian"
          className="bg-[#111827] text-green-300"
        >
          🥗 Vegetarian
        </option>
      </select>

      {/* Arrow */}
      <span className="absolute right-4 top-1/2 -translate-y-1/2 text-orange-400 pointer-events-none">
        ▼
      </span>
    </div>
  );
}