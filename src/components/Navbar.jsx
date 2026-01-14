import { useState } from "react";

function Navbar({ cartCount, onSearch, onCartOpen, onSignupOpen, onLoginOpen }) {
  const [search, setSearch] = useState("");

  const handleSearch = (e) => {
    setSearch(e.target.value);
    onSearch(e.target.value);
  };

  return (
    <nav className="bg-gradient-to-r from-purple-600 to-indigo-600 text-white px-6 py-4 shadow-lg">
      <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4">
        
        {/* Logo */}
        <h1 className="text-2xl font-extrabold tracking-widest md:text-3xl">
          🛒 Simple Shop
        </h1>

        {/* Search */}
        <input
          type="text"
          placeholder="Search products..."
          value={search}
          onChange={handleSearch}
          className="w-full md:w-1/3 px-4 py-2 rounded-full focus:outline-none focus:ring-2 focus:ring-white shadow"
        />

        {/* Actions */}
        <div className="flex items-center gap-4 justify-center md:justify-end">
          <button
            onClick={onLoginOpen}  // <-- call prop
            className="bg-white text-purple-600 font-semibold px-4 py-2 rounded-full shadow hover:bg-gray-100 transition"
          >
            Login
          </button>

          <button
            onClick={onSignupOpen} // <-- call prop
            className="bg-yellow-400 text-purple-900 font-bold px-4 py-2 rounded-full shadow hover:bg-yellow-300 transition"
          >
            Sign Up
          </button>

          <button
            onClick={onCartOpen} // <-- call prop
            className="font-semibold bg-purple-800 px-3 py-1 rounded-full hover:bg-purple-700 transition"
          >
            🛒 {cartCount}
          </button>
        </div>
      </div>
    </nav>
  );
}

export default Navbar;
