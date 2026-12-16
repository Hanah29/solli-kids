import { Link } from "react-router-dom";
import SearchBar from "./SearchBar";
import { useCart } from "../context/CartContext";
import { useWishlist } from "../context/WishlistContext";
import { useAuth } from "../context/AuthContext";

function Navbar() {
  const { cartCount } = useCart();
  const { wishlistItems } = useWishlist();
  const { user, logout } = useAuth();

  return (
    <nav className="border-b border-purple-100 bg-white">

      <div className="mx-auto flex max-w-7xl items-center justify-between gap-4 px-4 py-4 sm:px-6">

        {/* LOGO */}
        <Link
          to="/"
          className="shrink-0 text-xl font-bold tracking-wide text-purple-700 sm:text-2xl"
        >
          SOLLI KIDS
        </Link>


        {/* DESKTOP NAVIGATION */}
        <div className="hidden items-center gap-6 lg:flex">

          <Link
            to="/"
            className="text-sm font-medium text-gray-700 transition hover:text-purple-600"
          >
            Home
          </Link>

          <Link
            to="/shop"
            className="text-sm font-medium text-gray-700 transition hover:text-purple-600"
          >
            Shop
          </Link>

          <Link
            to="/shop"
            className="text-sm font-medium text-gray-700 transition hover:text-purple-600"
          >
            Categories
          </Link>

          <Link
            to="/orders"
            className="text-sm font-medium text-gray-700 transition hover:text-purple-600"
          >
            My Orders
          </Link>

          <a
            href="#"
            className="text-sm font-medium text-gray-700 transition hover:text-purple-600"
          >
            About
          </a>

        </div>


        {/* DESKTOP SEARCH */}
        <div className="hidden xl:block">
          <SearchBar />
        </div>


        {/* ACTIONS */}
        <div className="flex items-center gap-3 sm:gap-4">

          {/* MOBILE SEARCH */}
          <Link
            to="/shop"
            className="text-lg text-gray-700 transition hover:text-purple-600 xl:hidden"
          >
            🔎
          </Link>


          {/* WISHLIST */}
          <Link
            to="/wishlist"
            className="relative text-xl text-gray-700 transition hover:text-purple-600"
          >
            {wishlistItems.length > 0 ? "♥" : "♡"}

            {wishlistItems.length > 0 && (
              <span className="absolute -right-3 -top-3 flex h-5 min-w-5 items-center justify-center rounded-full bg-purple-600 px-1 text-[10px] font-bold text-white">
                {wishlistItems.length}
              </span>
            )}
          </Link>


          {/* CART */}
          <Link
            to="/cart"
            className="relative text-xl text-gray-700 transition hover:text-purple-600"
          >
            🛒

            {cartCount > 0 && (
              <span className="absolute -right-3 -top-3 flex h-5 min-w-5 items-center justify-center rounded-full bg-purple-600 px-1 text-[10px] font-bold text-white">
                {cartCount}
              </span>
            )}
          </Link>


          {/* ACCOUNT */}
          {user ? (
  <Link
    to="/profile"
    className="hidden rounded-full bg-purple-600 px-4 py-2 text-sm font-semibold text-white transition hover:bg-purple-700 sm:block"
  >
    👤 My Account
  </Link>
) : (
  <Link
    to="/login"
    className="hidden rounded-full bg-purple-600 px-5 py-2 text-sm font-semibold text-white transition hover:bg-purple-700 sm:block"
  >
    Login
  </Link>
)}

        </div>

      </div>


      {/* MOBILE NAVIGATION */}

      <div className="border-t border-purple-50 px-4 py-3 lg:hidden">

        <div className="flex items-center justify-center gap-5 overflow-x-auto whitespace-nowrap">

          <Link
            to="/"
            className="text-xs font-medium text-gray-700 hover:text-purple-600 sm:text-sm"
          >
            Home
          </Link>

          <Link
            to="/shop"
            className="text-xs font-medium text-gray-700 hover:text-purple-600 sm:text-sm"
          >
            Shop
          </Link>

          <Link
            to="/shop"
            className="text-xs font-medium text-gray-700 hover:text-purple-600 sm:text-sm"
          >
            Categories
          </Link>

          <Link
            to="/orders"
            className="text-xs font-medium text-gray-700 hover:text-purple-600 sm:text-sm"
          >
            Orders
          </Link>

          <Link
            to="/profile"
            className="text-xs font-medium text-gray-700 hover:text-purple-600 sm:text-sm"
          >
            Account
          </Link>

        </div>

      </div>

    </nav>
  );
}

export default Navbar;