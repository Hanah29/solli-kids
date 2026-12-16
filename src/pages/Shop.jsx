
import { useEffect, useMemo, useState } from "react";
import { useSearchParams } from "react-router-dom";

import ProductCard from "../components/ProductCard";
import LoadingCard from "../components/LoadingCard";

function Shop() {
  // ================= PRODUCTS =================

  const [products, setProducts] = useState([]);

  // ================= LOADING & ERROR =================

  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  // ================= FETCH PRODUCTS FROM BACKEND =================

  useEffect(() => {
    const controller = new AbortController();

    const fetchProducts = async () => {
      try {
        setLoading(true);
        setError("");

        const response = await fetch(
          "http://localhost:5000/api/products",
          {
            signal: controller.signal,
          }
        );

const data = await response.json();

if (!response.ok) {
  throw new Error(
    data.message || "Unable to load products."
  );
}

if (!Array.isArray(data.products)) {
  throw new Error("Invalid products data received from server.");
}

setProducts(data.products);
      } catch (err) {
        if (err.name !== "AbortError") {
          console.error("Product loading error:", err);

          setError(
            err.message ||
              "Unable to connect to the SOLLI KIDS server."
          );
        }
      } finally {
        if (!controller.signal.aborted) {
          setLoading(false);
        }
      }
    };

    fetchProducts();

    return () => controller.abort();
  }, []);

  // ================= CATEGORY =================

  const [selectedCategory, setSelectedCategory] = useState("All");

  // ================= SEARCH =================

  const [searchParams, setSearchParams] = useSearchParams();

  const searchQuery = searchParams.get("search") || "";

  // ================= CATEGORIES =================

  const categories = [
    "All",
    "Girls",
    "Boys",
    "Baby",
    "Shoes",
  ];

  // ================= FILTER PRODUCTS =================

  const filteredProducts = useMemo(() => {
    const searchText = searchQuery.toLowerCase().trim();

    return products.filter((product) => {
      const matchesCategory =
        selectedCategory === "All" ||
        product.category === selectedCategory;

      const matchesSearch =
        !searchText ||
        product.name.toLowerCase().includes(searchText) ||
        product.category.toLowerCase().includes(searchText);

      return matchesCategory && matchesSearch;
    });
  }, [products, selectedCategory, searchQuery]);

  // ================= CLEAR SEARCH =================

  const clearSearch = () => {
    const newParams = new URLSearchParams(searchParams);
    newParams.delete("search");
    setSearchParams(newParams);
  };

  // ================= PAGE =================

  return (
    <main>
      {/* ================= SHOP HEADER ================= */}

      <section className="bg-purple-50 py-16">
        <div className="mx-auto max-w-7xl px-6 text-center">
          <p className="animate-fade-down text-sm font-semibold uppercase tracking-[0.3em] text-purple-600">
            SOLLI KIDS
          </p>

          <h1 className="animate-fade-up mt-3 text-4xl font-bold text-gray-900 md:text-5xl">
            Shop Our Collection
          </h1>

          <p className="mx-auto mt-4 max-w-2xl text-gray-600">
            Discover cute, comfortable and stylish clothing
            for your little ones.
          </p>
        </div>
      </section>

      {/* ================= SHOP CONTENT ================= */}

      <section className="bg-white py-16">
        <div className="mx-auto max-w-7xl px-6">

          {/* ================= SEARCH RESULT ================= */}

          {searchQuery && (
            <div className="mb-8 flex flex-col gap-3 rounded-2xl bg-purple-50 p-5 sm:flex-row sm:items-center sm:justify-between">
              <p className="text-gray-700">
                Search results for{" "}
                <span className="font-bold text-purple-700">
                  "{searchQuery}"
                </span>
              </p>

              <button
                onClick={clearSearch}
                className="rounded-full bg-white px-5 py-2 text-sm font-semibold text-purple-600 shadow-sm transition-all duration-300 hover:bg-purple-600 hover:text-white"
              >
                Clear Search
              </button>
            </div>
          )}

          {/* ================= CATEGORY FILTER ================= */}

          <div className="mb-12 flex flex-wrap justify-center gap-3">
            {categories.map((category) => (
              <button
                key={category}
                onClick={() => setSelectedCategory(category)}
                className={`rounded-full px-6 py-3 text-sm font-semibold transition-all duration-300 ${
                  selectedCategory === category
                    ? "bg-purple-600 text-white shadow-md"
                    : "border border-purple-200 bg-white text-gray-700 hover:-translate-y-1 hover:bg-purple-50 hover:text-purple-600"
                }`}
              >
                {category}
              </button>
            ))}
          </div>

          {/* ================= ERROR MESSAGE ================= */}

          {error && (
            <div className="mb-8 rounded-2xl bg-red-50 p-6 text-center">
              <p className="font-semibold text-red-600">
                Could not load products.
              </p>

              <p className="mt-2 text-sm text-red-500">
                {error}
              </p>

              <button
                onClick={() => window.location.reload()}
                className="mt-4 rounded-full bg-purple-600 px-6 py-2 text-sm font-semibold text-white hover:bg-purple-700"
              >
                Try Again
              </button>
            </div>
          )}

          {/* ================= PRODUCT COUNT ================= */}

          {!loading && !error && (
            <div className="mb-8">
              <p className="text-sm text-gray-500">
                Showing{" "}
                <span className="font-semibold text-gray-900">
                  {filteredProducts.length}
                </span>{" "}
                {filteredProducts.length === 1
                  ? "product"
                  : "products"}
              </p>
            </div>
          )}

          {/* ================= LOADING ================= */}

          {loading ? (
            <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-4">
              {Array.from({ length: 8 }).map((_, index) => (
                <LoadingCard key={index} />
              ))}
            </div>
          ) : error ? null : filteredProducts.length > 0 ? (

            /* ================= PRODUCTS ================= */

            <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-4">
              {filteredProducts.map((product, index) => (
                <div
                  key={product.id}
                  className="animate-fade-up"
                  style={{
                    animationDelay: `${index * 100}ms`,
                    animationFillMode: "both",
                  }}
                >
                  <ProductCard product={product} />
                </div>
              ))}
            </div>

          ) : (

            /* ================= NO RESULTS ================= */

            <div className="animate-scale-in rounded-3xl bg-purple-50 px-6 py-20 text-center">
              <div className="text-7xl">🔎</div>

              <h2 className="mt-6 text-2xl font-bold text-gray-900">
                No Products Found
              </h2>

              <p className="mx-auto mt-3 max-w-md text-gray-500">
                We couldn't find any products matching your
                search or category.
              </p>

              <button
                onClick={() => {
                  setSelectedCategory("All");
                  clearSearch();
                }}
                className="mt-7 rounded-full bg-purple-600 px-8 py-3 font-semibold text-white transition-all duration-300 hover:-translate-y-1 hover:bg-purple-700 hover:shadow-lg active:scale-95"
              >
                View All Products
              </button>
            </div>
          )}

        </div>
      </section>
    </main>
  );
}

export default Shop;
