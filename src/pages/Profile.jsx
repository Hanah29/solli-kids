
import { Link, Navigate, useNavigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext";

function Profile() {
  const navigate = useNavigate();
  const { user, logout } = useAuth();

  // Redirect users who are not logged in.
  if (!user) {
    return <Navigate to="/login" replace />;
  }

  const handleLogout = () => {
    logout();
    navigate("/login");
  };

  return (
    <main className="min-h-screen bg-purple-50 px-6 py-16">
      <div className="mx-auto max-w-6xl">
        <div className="mb-10">
          <p className="text-sm font-semibold uppercase tracking-[0.3em] text-purple-600">
            SOLLI KIDS
          </p>

          <h1 className="mt-2 text-4xl font-bold text-gray-900">
            My Account
          </h1>

          <p className="mt-3 text-gray-600">
            Welcome back, {user.name || user.fullName || user.email}! 👋
          </p>
        </div>

        <div className="grid gap-6 md:grid-cols-3">
          <div className="rounded-3xl bg-white p-7 shadow-sm">
            <div className="flex h-20 w-20 items-center justify-center rounded-full bg-purple-100 text-3xl">
              👤
            </div>

            <h2 className="mt-5 text-xl font-bold text-gray-900">
              {user.name || user.fullName || "My Account"}
            </h2>

            <p className="mt-2 break-words text-sm text-gray-500">
              {user.email}
            </p>

            <button
              onClick={handleLogout}
              className="mt-6 w-full rounded-full border border-red-200 py-3 text-sm font-semibold text-red-500 transition hover:bg-red-50"
            >
              Logout
            </button>
          </div>

          <div className="grid gap-5 sm:grid-cols-2 md:col-span-2">
            <Link
              to="/orders"
              className="rounded-3xl bg-white p-7 shadow-sm transition hover:-translate-y-1 hover:shadow-lg"
            >
              <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-purple-100 text-2xl">
                📦
              </div>
              <h2 className="mt-5 text-xl font-bold text-gray-900">
                My Orders
              </h2>
              <p className="mt-2 text-sm text-gray-500">
                View your previous orders and order status.
              </p>
              <p className="mt-5 font-semibold text-purple-600">
                View Orders →
              </p>
            </Link>

            <Link
              to="/wishlist"
              className="rounded-3xl bg-white p-7 shadow-sm transition hover:-translate-y-1 hover:shadow-lg"
            >
              <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-purple-100 text-2xl">
                ♥
              </div>
              <h2 className="mt-5 text-xl font-bold text-gray-900">
                Wishlist
              </h2>
              <p className="mt-2 text-sm text-gray-500">
                View products you saved for later.
              </p>
              <p className="mt-5 font-semibold text-purple-600">
                View Wishlist →
              </p>
            </Link>

            <Link
              to="/shop"
              className="rounded-3xl bg-white p-7 shadow-sm transition hover:-translate-y-1 hover:shadow-lg"
            >
              <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-purple-100 text-2xl">
                🛍️
              </div>
              <h2 className="mt-5 text-xl font-bold text-gray-900">
                Continue Shopping
              </h2>
              <p className="mt-2 text-sm text-gray-500">
                Discover our latest kids' clothing and accessories.
              </p>
              <p className="mt-5 font-semibold text-purple-600">
                Shop Now →
              </p>
            </Link>

            <Link
              to="/cart"
              className="rounded-3xl bg-white p-7 shadow-sm transition hover:-translate-y-1 hover:shadow-lg"
            >
              <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-purple-100 text-2xl">
                🛒
              </div>
              <h2 className="mt-5 text-xl font-bold text-gray-900">
                Shopping Cart
              </h2>
              <p className="mt-2 text-sm text-gray-500">
                Check the products you have added to your cart.
              </p>
              <p className="mt-5 font-semibold text-purple-600">
                View Cart →
              </p>
            </Link>
          </div>
        </div>
      </div>
    </main>
  );
}

export default Profile;
