import { Link } from "react-router-dom";
const Navbar = () => {
  return (
    <nav className="flex items-center justify-between px-6 py-4 shadow-md">
      <h1 className="text-2xl font-bold text-orange-500">Foodie</h1>

      <ul className="hidden md:flex gap-6 font-medium">
        <li><Link to="/">Home</Link></li>
        <li><Link to="/restaurants">Restaurants</Link></li>
        <li><Link to="/cart">Cart</Link></li>
        <li><Link to="/profile">Profile</Link></li>
      </ul>

      <button className="bg-orange-500 text-white px-4 py-2 rounded-lg">
        Login
      </button>
    </nav>
  );
};

export default Navbar;