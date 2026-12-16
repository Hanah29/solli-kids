
import { Link } from "react-router-dom";
import { useWishlist } from "../context/WishlistContext";
import { useCart } from "../context/CartContext";

function ProductCard({ product }) {
  const {
    addToWishlist,
    removeFromWishlist,
    isInWishlist,
  } = useWishlist();

  const { addToCart } = useCart();

  // Support both MongoDB _id and regular id
  const productId = product._id || product.id;

  const saved = isInWishlist(productId);

  const handleWishlist = (event) => {
    event.preventDefault();
    event.stopPropagation();

    if (saved) {
      removeFromWishlist(productId);
    } else {
      addToWishlist(product);
    }
  };

  const handleAddToCart = () => {
    addToCart(product, "6Y", 1);
  };

  return (
    <div className="group overflow-hidden rounded-3xl bg-white shadow-sm transition duration-300 hover:-translate-y-2 hover:shadow-xl">

      {/* PRODUCT IMAGE */}
      <div className="relative flex h-72 items-center justify-center bg-purple-50">
        <Link
          to={`/product/${productId}`}
          className="flex h-full w-full items-center justify-center"
        >
          {product.badge && (
            <span className="absolute left-4 top-4 z-10 rounded-full bg-purple-600 px-3 py-1 text-xs font-semibold text-white">
              {product.badge}
            </span>
          )}

          <div className="text-8xl transition duration-300 group-hover:scale-110">
            {product.emoji || "🧸"}
          </div>
        </Link>

        {/* WISHLIST */}
        <button
          type="button"
          onClick={handleWishlist}
          aria-label={saved ? "Remove from wishlist" : "Add to wishlist"}
          className={`absolute right-4 top-4 z-20 flex h-11 w-11 items-center justify-center rounded-full bg-white text-2xl shadow-md transition-all duration-200 ${
            saved
              ? "scale-110 text-purple-600"
              : "text-gray-700 hover:scale-110 hover:text-purple-600"
          }`}
        >
          {saved ? "♥" : "♡"}
        </button>
      </div>

      {/* PRODUCT INFORMATION */}
      <div className="p-5">
        <p className="text-xs font-semibold uppercase tracking-wider text-purple-600">
          {product.category}
        </p>

        <Link to={`/product/${productId}`}>
          <h3 className="mt-2 text-lg font-semibold text-gray-900 transition hover:text-purple-600">
            {product.name}
          </h3>
        </Link>

        {/* PRICE */}
        <div className="mt-3 flex items-center gap-3">
          <span className="text-lg font-bold text-gray-900">
            ${Number(product.price).toFixed(2)}
          </span>

          {product.oldPrice != null && (
            <span className="text-sm text-gray-400 line-through">
              ${Number(product.oldPrice).toFixed(2)}
            </span>
          )}
        </div>

        {/* ADD TO CART */}
        <button
          type="button"
          onClick={handleAddToCart}
          disabled={product.inStock === false}
          className="mt-5 w-full rounded-full bg-purple-600 py-3 text-sm font-semibold text-white transition hover:bg-purple-700 disabled:cursor-not-allowed disabled:bg-gray-400"
        >
          {product.inStock === false
            ? "Out of Stock"
            : "🛒 Add to Cart"}
        </button>
      </div>
    </div>
  );
}

export default ProductCard;
