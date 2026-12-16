import { Link } from "react-router-dom";

import { useWishlist } from "../context/WishlistContext";
import { useCart } from "../context/CartContext";

function Wishlist() {
  const {
    wishlistItems,
    removeFromWishlist,
  } = useWishlist();

  const { addToCart } = useCart();

  const handleAddToCart = (product) => {
    addToCart(product, "6Y", 1);

    removeFromWishlist(product.id);
  };

  return (
    <main className="min-h-screen bg-purple-50 py-16">

      <div className="mx-auto max-w-7xl px-6">

        {/* HEADER */}
        <div className="mb-10">

          <p className="text-sm font-semibold uppercase tracking-[0.3em] text-purple-600">
            SOLLI KIDS
          </p>

          <h1 className="mt-2 text-4xl font-bold text-gray-900">
            My Wishlist
          </h1>

          <p className="mt-3 text-gray-600">
            Save your favorite products for later.
          </p>

        </div>


        {/* EMPTY WISHLIST */}
        {wishlistItems.length === 0 ? (

<div className="animate-scale-in rounded-3xl bg-white px-6 py-20 text-center shadow-sm">

  <div className="mx-auto flex h-24 w-24 items-center justify-center rounded-full bg-purple-50 text-5xl">
    ♡
  </div>

  <h2 className="mt-6 text-2xl font-bold text-gray-900">
    Your Wishlist is Empty
  </h2>

  <p className="mx-auto mt-3 max-w-md text-gray-500">
    Save your favorite SOLLI KIDS products here and
    come back to them anytime.
  </p>

  <Link
    to="/shop"
    className="mt-8 inline-block rounded-full bg-purple-600 px-8 py-3 font-semibold text-white transition-all duration-300 hover:-translate-y-1 hover:bg-purple-700 hover:shadow-lg active:scale-95"
  >
    Start Shopping
  </Link>

</div>

        ) : (

          <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-4">

            {wishlistItems.map((product) => (

              <div
                key={product.id}
                className="overflow-hidden rounded-3xl bg-white shadow-sm"
              >

                {/* IMAGE */}
                <Link
                  to={`/product/${product.id}`}
                  className="relative flex h-64 items-center justify-center bg-purple-50"
                >

                  <span className="text-8xl">
                    {product.emoji}
                  </span>

                </Link>


                {/* INFORMATION */}
                <div className="p-5">

                  <p className="text-xs font-semibold uppercase tracking-wider text-purple-600">
                    {product.category}
                  </p>

                  <Link
                    to={`/product/${product.id}`}
                  >
                    <h2 className="mt-2 text-lg font-bold text-gray-900 hover:text-purple-600">
                      {product.name}
                    </h2>
                  </Link>

                  <p className="mt-3 text-lg font-bold text-purple-700">
                    ${product.price.toFixed(2)}
                  </p>


                  {/* ADD TO CART */}
                  <button
                    onClick={() => handleAddToCart(product)}
                    className="mt-5 w-full rounded-full bg-purple-600 py-3 text-sm font-semibold text-white transition hover:bg-purple-700"
                  >
                    🛒 Add to Cart
                  </button>


                  {/* REMOVE */}
                  <button
                    onClick={() =>
                      removeFromWishlist(product.id)
                    }
                    className="mt-3 w-full py-2 text-sm font-medium text-red-500 hover:text-red-700"
                  >
                    Remove
                  </button>

                </div>

              </div>

            ))}

          </div>

        )}

      </div>

    </main>
  );
}

export default Wishlist;