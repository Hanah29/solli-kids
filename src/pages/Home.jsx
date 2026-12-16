import logo from "../assets/solli-logo.jpeg";
import products from "../data/products";
import ProductCard from "../components/ProductCard";


function Home() {
  return (
    <main>

      {/* ================= HERO SECTION ================= */}
      <section className="bg-purple-50">
       <div className="mx-auto grid min-h-[600px] max-w-7xl items-center gap-10 px-4 py-12 sm:px-6 sm:py-16 md:grid-cols-2">

          {/* LEFT SIDE */}
        <div className="animate-fade-up text-center md:text-left">

            <p className="mb-4 text-sm font-semibold uppercase tracking-[0.3em] text-purple-600">
              Welcome to SOLLI KIDS
            </p>

            <h1 className="text-4xl font-bold leading-tight text-gray-900 sm:text-5xl md:text-6xl">
              Little Styles,
              <br />

              <span className="text-purple-600">
                Big Smiles!
              </span>
            </h1>

            <p className="mx-auto mt-6 max-w-lg text-lg leading-8 text-gray-600 md:mx-0">
              Discover adorable clothing, shoes and accessories
              designed for happy little ones.
            </p>

            {/* BUTTONS */}
            <div className="mt-8 flex flex-col gap-4 sm:flex-row md:justify-start">

              <button className="rounded-full bg-purple-600 px-8 py-3 font-semibold text-white transition hover:bg-purple-700">
                Shop Girls
              </button>

              <button className="rounded-full border-2 border-purple-600 px-8 py-3 font-semibold text-purple-600 transition hover:bg-purple-600 hover:text-white">
                Shop Boys
              </button>

            </div>

          </div>


          {/* RIGHT SIDE — SOLLI KIDS LOGO */}
          <div className="animate-scale-in flex justify-center">

            <div className="rounded-full bg-purple-100 p-6 shadow-2xl">

              <img
                src={logo}
                alt="SOLLI KIDS"
                className="h-80 w-80 rounded-full object-contain"
              />

            </div>

          </div>

        </div>
      </section>


      {/* ================= CATEGORIES ================= */}
      <section className="bg-white py-20">

        <div className="mx-auto max-w-7xl px-6">

          {/* Heading */}
          <div className="text-center">

            <p className="text-sm font-semibold uppercase tracking-[0.3em] text-purple-600">
              Explore
            </p>

            <h2 className="mt-3 text-3xl font-bold text-gray-900 md:text-4xl">
              Shop by Category
            </h2>

            <p className="mx-auto mt-4 max-w-xl text-gray-600">
              Find something special for every little one.
            </p>

          </div>


          {/* Category Cards */}
          <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-5">


            {/* GIRLS */}
            <div className="group cursor-pointer rounded-3xl bg-purple-50 p-8 text-center transition duration-300 hover:-translate-y-2 hover:shadow-xl">

              <div className="text-6xl">
                👗
              </div>

              <h3 className="mt-5 text-lg font-semibold text-gray-900">
                Girls
              </h3>

              <p className="mt-2 text-sm text-gray-500">
                Dresses & More
              </p>

            </div>


            {/* BOYS */}
            <div className="group cursor-pointer rounded-3xl bg-purple-50 p-8 text-center transition duration-300 hover:-translate-y-2 hover:shadow-xl">

              <div className="text-6xl">
                👕
              </div>

              <h3 className="mt-5 text-lg font-semibold text-gray-900">
                Boys
              </h3>

              <p className="mt-2 text-sm text-gray-500">
                Cool Everyday Styles
              </p>

            </div>


            {/* BABY */}
            <div className="group cursor-pointer rounded-3xl bg-purple-50 p-8 text-center transition duration-300 hover:-translate-y-2 hover:shadow-xl">

              <div className="text-6xl">
                👶
              </div>

              <h3 className="mt-5 text-lg font-semibold text-gray-900">
                Baby
              </h3>

              <p className="mt-2 text-sm text-gray-500">
                Soft & Comfortable
              </p>

            </div>


            {/* SHOES */}
            <div className="group cursor-pointer rounded-3xl bg-purple-50 p-8 text-center transition duration-300 hover:-translate-y-2 hover:shadow-xl">

              <div className="text-6xl">
                👟
              </div>

              <h3 className="mt-5 text-lg font-semibold text-gray-900">
                Shoes
              </h3>

              <p className="mt-2 text-sm text-gray-500">
                Little Steps
              </p>

            </div>


            {/* ACCESSORIES */}
            <div className="group cursor-pointer rounded-3xl bg-purple-50 p-8 text-center transition duration-300 hover:-translate-y-2 hover:shadow-xl">

              <div className="text-6xl">
                🎒
              </div>

              <h3 className="mt-5 text-lg font-semibold text-gray-900">
                Accessories
              </h3>

              <p className="mt-2 text-sm text-gray-500">
                Complete the Look
              </p>

            </div>

          </div>

        </div>

      </section>

            {/* ================= NEW ARRIVALS ================= */}
      <section className="bg-purple-50 py-20">

        <div className="mx-auto max-w-7xl px-6">

          {/* Section Heading */}
          <div className="text-center">

            <p className="text-sm font-semibold uppercase tracking-[0.3em] text-purple-600">
              Just In
            </p>

            <h2 className="mt-3 text-3xl font-bold text-gray-900 md:text-4xl">
              New Arrivals
            </h2>

            <p className="mx-auto mt-4 max-w-xl text-gray-600">
              Discover our latest styles made for little ones.
            </p>

          </div>


          {/* Products */}
          <div className="mt-12 grid gap-8 sm:grid-cols-2 lg:grid-cols-4">

            {products.map((product) => (
              <ProductCard
                key={product.id}
                product={product}
              />
            ))}

          </div>


          {/* View All Button */}
          <div className="mt-12 text-center">

            <button className="rounded-full border-2 border-purple-600 px-8 py-3 font-semibold text-purple-600 transition hover:bg-purple-600 hover:text-white">
              View All Products
            </button>

          </div>

        </div>

      </section>

    </main>
  );
}

export default Home;