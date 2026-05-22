export default function SearchBar({
  search,
  setSearch,
}) {
  return (
    <div className="relative group w-full md:w-96">
      
      {/* Gradient Border */}
      <div className="absolute -inset-[2px] rounded-2xl bg-gradient-to-r from-white via-orange-400 to-red-500 blur-sm opacity-70 group-hover:opacity-100 transition duration-300"></div>

      {/* Input */}
      <input
        type="text"
        placeholder="🔍 Search restaurants..."
        value={search}
        onChange={(e) =>
          setSearch(
            e.target.value
          )
        }
        className="relative w-full px-5 py-4 bg-[#111827]/90 backdrop-blur-md text-white placeholder-gray-400 rounded-2xl border border-gray-700 shadow-xl outline-none focus:ring-2 focus:ring-orange-400 focus:scale-[1.02] transition duration-300"
      />
    </div>
  );
}