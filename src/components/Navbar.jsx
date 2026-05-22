import { Link } from "react-router-dom";

export default function Navbar({
  setIsOpen = () => {},
}) {
  const navStyle =
    "relative text-lg font-semibold text-white hover:text-orange-400 transition duration-300 hover:scale-105 after:absolute after:left-0 after:-bottom-1 after:w-0 after:h-[2px] after:bg-gradient-to-r after:from-white after:via-orange-400 after:to-red-500 after:transition-all after:duration-300 hover:after:w-full";

  return (
    <nav className="sticky top-0 z-50 bg-[#0B1424]/95 backdrop-blur-md border-b border-gray-800 shadow-xl">
      <div className="max-w-7xl mx-auto px-6 py-4 flex justify-between items-center">
        
        {/* Logo */}
        <h1 className="text-4xl font-extrabold bg-gradient-to-r from-white via-orange-400 to-red-500 bg-clip-text text-transparent tracking-wider cursor-pointer hover:scale-105 transition duration-300">
          Foodie
        </h1>

        {/* Menu */}
        <div className="hidden md:flex items-center gap-10">
          <Link to="/" className={navStyle}>
            Home
          </Link>

          <Link to="/restaurants" className={navStyle}>
            Restaurants
          </Link>

          <Link to="/profile" className={navStyle}>
            Profile
          </Link>

          <Link to="/login" className={navStyle}>
            Login
          </Link>
        </div>

        {/* Cart Button */}
        <button
          onClick={() => setIsOpen(true)}
          className="bg-gradient-to-r from-orange-500 to-red-500 text-white px-6 py-2 rounded-full font-bold shadow-lg hover:scale-105 hover:shadow-orange-500/30 transition duration-300"
        >
          🛒 Cart
        </button>
      </div>
    </nav>
  );
}