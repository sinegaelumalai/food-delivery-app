import {
  BrowserRouter as Router,
  Routes,
  Route,
} from "react-router-dom";
import { useState, useEffect } from "react";

import LandingPage from "./pages/LandingPage";
import RestaurantListing from "./pages/RestaurantListing";
import RestaurantDetails from "./pages/RestaurantDetails";
import Login from "./pages/Login";
import Signup from "./pages/Signup";
import Profile from "./pages/Profile";
import { CartProvider } from "./context/CartContext";

export default function App() {
  const [darkMode, setDarkMode] =
    useState(true); // default dark

  useEffect(() => {
    if (darkMode) {
      document.documentElement.classList.add(
        "dark"
      );
    } else {
      document.documentElement.classList.remove(
        "dark"
      );
    }
  }, [darkMode]);

  return (
    <CartProvider>
      <Router>
        {/* MAIN BACKGROUND */}
        <div className="min-h-screen bg-white text-black dark:bg-[#0B1424] dark:text-white transition-all duration-300">
          
          {/* Toggle Button */}
          <button
            onClick={() =>
              setDarkMode(!darkMode)
            }
            className="fixed bottom-6 right-6 bg-gradient-to-r from-orange-500 to-red-500 text-white px-4 py-3 rounded-full z-50 shadow-lg"
          >
            {darkMode ? "☀" : "🌙"}
          </button>

          <Routes>
            <Route
              path="/"
              element={<LandingPage />}
            />
            <Route
              path="/restaurants"
              element={<RestaurantListing />}
            />
            <Route
              path="/restaurant/:id"
              element={<RestaurantDetails />}
            />
            <Route
              path="/login"
              element={<Login />}
            />
            <Route
              path="/signup"
              element={<Signup />}
            />
            <Route
              path="/profile"
              element={<Profile />}
            />
          </Routes>
        </div>
      </Router>
    </CartProvider>
  );
}