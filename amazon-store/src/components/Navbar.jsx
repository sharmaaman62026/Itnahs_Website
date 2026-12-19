import { useState } from "react";
import { FaShoppingCart, FaSearch, FaMapMarkerAlt } from "react-icons/fa";
import { useSelector } from "react-redux";
import { Link, useNavigate } from "react-router-dom";
import { FaShoppingBag } from "react-icons/fa";
function Navbar() {
  const [search, setSearch] = useState("");

  const cartItems = useSelector((state) => state.cart.items);
  const wishlistCount = useSelector((state) => state.wishlist.items.length);

  const navigate = useNavigate();

  const cartCount = cartItems.reduce((total, item) => total + item.quantity, 0);

  const handleSearch = (e) => {
    e.preventDefault();

    if (search.trim()) {
      navigate(`/?search=${encodeURIComponent(search.trim())}`);
    }
    setSearch("");
  };

  return (
    <nav className="bg-slate-900 text-white p-4">
      <div className="max-w-7xl mx-auto flex items-center justify-between gap-5">
        <Link
          to="/"
          className="flex items-center gap-2 text-2xl font-bold text-white"
        >
          <FaShoppingBag className="text-yellow-400" size={26} />
          Itnahs
        </Link>

        <div className="hidden md:flex items-center gap-2">
          <FaMapMarkerAlt />
          <span className="text-sm">Deliver to India</span>
        </div>

        {/* Search Bar */}
        <form onSubmit={handleSearch} className="flex flex-1 max-w-xl">
          <input
            type="text"
            placeholder="Search products..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="w-full p-2 text-white rounded-l-md outline-none bg-slate-800 focus:ring-2 focus:ring-orange-400"
          />

          <button
            type="submit"
            className="bg-orange-400 px-4 rounded-r-md text-black"
          >
            <FaSearch />
          </button>
        </form>

        {/* Cart */}
        <Link
          to={cartItems.length === 0 ? "/" : "/cart"}
          className="flex items-center gap-2 cursor-pointer"
        >
          <FaShoppingCart size={22} />
          <span>Cart ({cartCount})</span>
        </Link>

        {/* Wishlist */}
        <Link
          to={wishlistCount === 0 ? "/" : "/wishlist"}
          className="cursor-pointer"
        >
          ♥ Wishlist ({wishlistCount})
        </Link>
        {/* Login */}
        <Link to="/login" className="text-white hover:text-yellow-400">
          Login
        </Link>
      </div>
    </nav>
  );
}

export default Navbar;
