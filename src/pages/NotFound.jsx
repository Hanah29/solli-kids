import { Link } from "react-router-dom";

function NotFound() {
  return (
    <main className="flex min-h-[70vh] items-center justify-center bg-purple-50 px-6 py-16">

      <div className="mx-auto max-w-2xl text-center">

        {/* ICON */}
        <div className="mx-auto flex h-28 w-28 items-center justify-center rounded-full bg-purple-100 text-6xl shadow-sm">
          🧸
        </div>

        {/* 404 */}
        <p className="mt-8 text-7xl font-bold text-purple-600 sm:text-8xl">
          404
        </p>

        <h1 className="mt-4 text-3xl font-bold text-gray-900 sm:text-4xl">
          Page Not Found
        </h1>

        <p className="mx-auto mt-4 max-w-lg text-gray-600">
          Oops! We couldn't find the page you're looking for.
          It may have been moved or no longer exists.
        </p>

        {/* BUTTONS */}
        <div className="mt-8 flex flex-col justify-center gap-4 sm:flex-row">

          <Link
            to="/"
            className="rounded-full bg-purple-600 px-8 py-3 font-semibold text-white transition hover:bg-purple-700"
          >
            Back Home
          </Link>

          <Link
            to="/shop"
            className="rounded-full border border-purple-600 px-8 py-3 font-semibold text-purple-600 transition hover:bg-purple-100"
          >
            Shop Now
          </Link>

        </div>

      </div>

    </main>
  );
}

export default NotFound;