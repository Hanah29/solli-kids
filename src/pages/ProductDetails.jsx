import { useEffect, useState } from "react";
import { Link, useParams } from "react-router-dom";


import { useCart } from "../context/CartContext";
import { useWishlist } from "../context/WishlistContext";

function ProductDetails() {
const { id } = useParams();

const [product, setProduct] = useState(null);
const [loading, setLoading] = useState(true);
const [error, setError] = useState("");

useEffect(() => {
  const controller = new AbortController();

  const fetchProduct = async () => {
    try {
      setLoading(true);
      setError("");
      setProduct(null);

      const response = await fetch(
        `http://localhost:5000/api/products/${id}`,
        {
          signal: controller.signal,
        }
      );

      const data = await response.json();

      if (!response.ok) {
        throw new Error(
          data.message || "Unable to load product."
        );
      }

      setProduct(data.product);
    } catch (err) {
      if (err.name !== "AbortError") {
        console.error("Product loading error:", err);
        setError(err.message || "Unable to load product.");
      }
    } finally {
      if (!controller.signal.aborted) {
        setLoading(false);
      }
    }
  };

  fetchProduct();

  return () => controller.abort();
}, [id]);

  const { addToCart } = useCart();

  const {
    addToWishlist,
    removeFromWishlist,
    isInWishlist,
  } = useWishlist();

  const [selectedSize, setSelectedSize] = useState("");

  const [quantity, setQuantity] = useState(1);

 if (loading) {
  return (
    <main className="flex min-h-screen items-center justify-center bg-purple-50">
      <p className="text-lg font-semibold text-purple-600">
        Loading product...
      </p>
    </main>
  );
}

if (error || !product) {
  return (
    <main className="flex min-h-screen items-center justify-center bg-purple-50 px-6">
      <div className="text-center">
        <div className="text-7xl">🔎</div>

        <h1 className="mt-6 text-3xl font-bold text-gray-900">
          {error ? "Unable to Load Product" : "Product Not Found"}
        </h1>

        <p className="mt-3 text-gray-600">
          {error || "Sorry, this product does not exist."}
        </p>

        <Link
          to="/shop"
          className="mt-6 inline-block rounded-full bg-purple-600 px-7 py-3 font-semibold text-white hover:bg-purple-700"
        >
          Back to Shop
        </Link>
      </div>
    </main>
  );
}

  const saved = isInWishlist(product.id);

  const handleWishlist = () => {
    if (saved) {
      removeFromWishlist(product.id);
    } else {
      addToWishlist(product);
    }
  };

  const handleAddToCart = () => {
    if (!selectedSize) {
      alert("Please select a size first.");
      return;
    }

    addToCart(
      product,
      selectedSize,
      quantity
    );
  };

  return (
    <main className="bg-purple-50 py-16">

      <div className="mx-auto max-w-7xl px-6">

        {/* BREADCRUMB */}

        <div className="mb-8 text-sm text-gray-500">

          <Link
            to="/"
            className="hover:text-purple-600"
          >
            Home
          </Link>

          <span className="mx-2">
            /
          </span>

          <Link
            to="/shop"
            className="hover:text-purple-600"
          >
            Shop
          </Link>

          <span className="mx-2">
            /
          </span>

          <span className="text-gray-700">
            {product.name}
          </span>

        </div>


        {/* PRODUCT */}

        <div className="grid gap-10 rounded-3xl bg-white p-6 shadow-sm md:p-10 lg:grid-cols-2">


          {/* LEFT — PRODUCT IMAGE */}

          <div className="relative flex min-h-[500px] items-center justify-center rounded-3xl bg-purple-50">

            {/* WISHLIST */}

            <button
              type="button"
              onClick={handleWishlist}
              aria-label={
                saved
                  ? "Remove from wishlist"
                  : "Add to wishlist"
              }
              className={`absolute right-6 top-6 z-10 flex h-12 w-12 items-center justify-center rounded-full bg-white text-2xl shadow-md transition-all duration-200 ${
                saved
                  ? "scale-110 text-purple-600"
                  : "text-gray-700 hover:scale-110 hover:text-purple-600"
              }`}
            >
              {saved ? "♥" : "♡"}
            </button>


            {/* BADGE */}

            {product.badge && (
              <span className="absolute left-6 top-6 rounded-full bg-purple-600 px-4 py-2 text-xs font-semibold text-white">
                {product.badge}
              </span>
            )}


            {/* IMAGE */}

            <div className="text-[12rem] transition duration-300 hover:scale-110">
              {product.emoji}
            </div>

          </div>


          {/* RIGHT — PRODUCT INFORMATION */}

          <div className="flex flex-col justify-center">

            {/* CATEGORY */}

            <p className="text-sm font-semibold uppercase tracking-[0.2em] text-purple-600">
              {product.category}
            </p>


            {/* NAME */}

            <h1 className="mt-3 text-4xl font-bold leading-tight text-gray-900 md:text-5xl">
              {product.name}
            </h1>


            {/* RATING */}

            <div className="mt-5 flex items-center gap-3">

              <div className="text-lg text-yellow-500">
                ★★★★★
              </div>

              <span className="text-sm text-gray-500">
                4.9 (24 reviews)
              </span>

            </div>


{/* PRICE */}
<div className="mt-6 flex items-center gap-4">
  <span className="text-3xl font-bold text-purple-700">
    ${Number(product.price).toFixed(2)}
  </span>

  {product.oldPrice != null && (
    <span className="text-lg text-gray-400 line-through">
      ${Number(product.oldPrice).toFixed(2)}
    </span>
  )}
</div>


            {/* DESCRIPTION */}

            <p className="mt-6 leading-7 text-gray-600">
              {product.description ||
                "Cute, comfortable and stylish clothing designed for happy little ones."}
            </p>


            {/* SIZE */}

            <div className="mt-8">

              <div className="mb-3 flex items-center justify-between">

                <h3 className="font-semibold text-gray-900">
                  Select Size
                </h3>

                <button className="text-sm font-medium text-purple-600 hover:text-purple-700">
                  Size Guide
                </button>

              </div>


              <div className="flex flex-wrap gap-3">

                {["2Y", "4Y", "6Y", "8Y", "10Y"].map(
                  (size) => (

                    <button
                      key={size}
                      type="button"
                      onClick={() =>
                        setSelectedSize(size)
                      }
                      className={`rounded-xl border px-5 py-3 text-sm font-semibold transition ${
                        selectedSize === size
                          ? "border-purple-600 bg-purple-600 text-white"
                          : "border-gray-200 bg-white text-gray-700 hover:border-purple-400 hover:text-purple-600"
                      }`}
                    >
                      {size}
                    </button>

                  )
                )}

              </div>

            </div>


            {/* QUANTITY */}

            <div className="mt-8">

              <h3 className="mb-3 font-semibold text-gray-900">
                Quantity
              </h3>

              <div className="flex w-fit items-center overflow-hidden rounded-xl border border-gray-200">

                <button
                  type="button"
                  onClick={() =>
                    setQuantity(
                      Math.max(1, quantity - 1)
                    )
                  }
                  className="px-5 py-3 text-lg hover:bg-purple-50"
                >
                  −
                </button>

                <span className="min-w-12 text-center font-semibold">
                  {quantity}
                </span>

                <button
                  type="button"
                  onClick={() =>
                    setQuantity(quantity + 1)
                  }
                  className="px-5 py-3 text-lg hover:bg-purple-50"
                >
                  +
                </button>

              </div>

            </div>


            {/* BUTTONS */}

            <div className="mt-8 flex flex-col gap-3 sm:flex-row">

              {/* ADD TO CART */}

<button
  type="button"
  onClick={handleAddToCart}
  disabled={product.inStock === false}
  className="flex-1 rounded-full bg-purple-600 py-4 font-semibold text-white transition hover:bg-purple-700 disabled:cursor-not-allowed disabled:bg-gray-400"
>
  {product.inStock === false
    ? "Out of Stock"
    : "🛒 Add to Cart"}
</button>


              {/* WISHLIST */}

              <button
                type="button"
                onClick={handleWishlist}
                className={`rounded-full border px-6 py-4 font-semibold transition ${
                  saved
                    ? "border-purple-600 bg-purple-50 text-purple-600"
                    : "border-gray-300 text-gray-700 hover:border-purple-600 hover:text-purple-600"
                }`}
              >
                {saved
                  ? "♥ Saved"
                  : "♡ Wishlist"}
              </button>

            </div>


            {/* PRODUCT BENEFITS */}

            <div className="mt-10 grid gap-4 border-t border-gray-100 pt-8 sm:grid-cols-3">

              <div>
                <div className="text-2xl">
                  🚚
                </div>

                <p className="mt-2 text-sm font-semibold">
                  Fast Delivery
                </p>

                <p className="mt-1 text-xs text-gray-500">
                  Quick and safe delivery
                </p>
              </div>


              <div>
                <div className="text-2xl">
                  💜
                </div>

                <p className="mt-2 text-sm font-semibold">
                  Kid Friendly
                </p>

                <p className="mt-1 text-xs text-gray-500">
                  Comfortable materials
                </p>
              </div>


              <div>
                <div className="text-2xl">
                  ↩️
                </div>

                <p className="mt-2 text-sm font-semibold">
                  Easy Returns
                </p>

                <p className="mt-1 text-xs text-gray-500">
                  Simple return process
                </p>
              </div>

            </div>

          </div>

        </div>

      </div>

    </main>
  );
}

export default ProductDetails;