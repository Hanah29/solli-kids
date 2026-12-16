
import { Link, useNavigate } from "react-router-dom";
import { useState } from "react";
import { useCart } from "../context/CartContext";
import { useAuth } from "../context/AuthContext";

const API_URL = "http://localhost:5000/api/orders";

// Reusable input field
function FormField({
  label,
  name,
  type = "text",
  value,
  onChange,
  placeholder,
}) {
  return (
    <div>
      <label
        htmlFor={name}
        className="mb-2 block text-sm font-semibold text-gray-700"
      >
        {label}
      </label>

      <input
        id={name}
        name={name}
        type={type}
        value={value}
        onChange={onChange}
        required
        placeholder={placeholder}
        className="w-full rounded-xl border border-gray-200 px-4 py-3 outline-none transition focus:border-purple-500 focus:ring-2 focus:ring-purple-100"
      />
    </div>
  );
}

function Checkout() {
  const navigate = useNavigate();

  const { cartItems, cartTotal, clearCart } = useCart();

  const { user, token, loading: authLoading } = useAuth();

  const [paymentMethod] = useState("cash");
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState("");

  const [formData, setFormData] = useState({
    firstName: "",
    lastName: "",
    email: user?.email || "",
    phone: "",
    address: "",
    city: "",
    country: "",
  });

  const handleChange = (event) => {
    const { name, value } = event.target;

    setFormData((current) => ({
      ...current,
      [name]: value,
    }));
  };

  // PLACE ORDER - SAVE TO MONGODB
  const handleSubmit = async (event) => {
    event.preventDefault();

    setError("");

    if (cartItems.length === 0) {
      setError("Your cart is empty.");
      return;
    }

    if (authLoading) {
      setError("Please wait while we check your login.");
      return;
    }

    if (!token) {
      navigate("/login");
      return;
    }

    // Prepare products for the backend
    const orderItems = cartItems.map((item) => ({
      product: item._id || item.id,
      quantity: Number(item.quantity),
      size: item.size || "",
    }));

    // Check that every cart item has a MongoDB product ID
    if (orderItems.some((item) => !item.product)) {
      setError(
        "A product is missing its database ID. Please remove it from your cart and add it again."
      );
      return;
    }

    const orderData = {
      items: orderItems,

      customer: {
        firstName: formData.firstName.trim(),
        lastName: formData.lastName.trim(),
        email: formData.email.trim(),
        phone: formData.phone.trim(),
      },

      shippingAddress: {
        address: formData.address.trim(),
        city: formData.city.trim(),
        country: formData.country.trim(),
      },

      paymentMethod,
    };

    try {
      setSubmitting(true);

      const response = await fetch(API_URL, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${token}`,
        },
        body: JSON.stringify(orderData),
      });

      const data = await response.json();

      if (!response.ok) {
        throw new Error(
          data.message || "Unable to place your order."
        );
      }

      // Clear cart ONLY after backend successfully saves the order
      clearCart();

      alert(
        `🎉 Your SOLLI KIDS order has been placed successfully!\nOrder Number: ${
          data.order?.orderNumber || "Confirmed"
        }`
      );

      navigate("/orders");
    } catch (error) {
      console.error("Order submission error:", error);

      setError(
        error.message ||
          "Unable to place your order. Please try again."
      );
    } finally {
      setSubmitting(false);
    }
  };

  // WAIT FOR LOGIN CHECK
  if (authLoading) {
    return (
      <main className="flex min-h-screen items-center justify-center bg-purple-50">
        <p className="text-lg font-semibold text-purple-700">
          Checking your account...
        </p>
      </main>
    );
  }

  // CUSTOMER MUST BE LOGGED IN
  if (!token) {
    return (
      <main className="flex min-h-screen items-center justify-center bg-purple-50 px-6">
        <div className="max-w-md rounded-3xl bg-white p-10 text-center shadow-sm">
          <div className="text-6xl">🔐</div>

          <h1 className="mt-5 text-2xl font-bold text-gray-900">
            Login Required
          </h1>

          <p className="mt-3 text-gray-600">
            Please log in to your SOLLI KIDS account before placing an order.
          </p>

          <Link
            to="/login"
            className="mt-7 inline-block rounded-full bg-purple-600 px-8 py-3 font-semibold text-white hover:bg-purple-700"
          >
            Login
          </Link>
        </div>
      </main>
    );
  }

  // EMPTY CART
  if (cartItems.length === 0) {
    return (
      <main className="min-h-screen bg-purple-50 px-6 py-20">
        <div className="mx-auto max-w-xl rounded-3xl bg-white p-10 text-center shadow-sm">
          <div className="text-7xl">🛒</div>

          <h1 className="mt-6 text-3xl font-bold text-gray-900">
            Your Cart Is Empty
          </h1>

          <p className="mt-3 text-gray-600">
            Add some cute products before checking out.
          </p>

          <Link
            to="/shop"
            className="mt-7 inline-block rounded-full bg-purple-600 px-8 py-3 font-semibold text-white transition hover:bg-purple-700"
          >
            Continue Shopping
          </Link>
        </div>
      </main>
    );
  }

  return (
    <main className="min-h-screen bg-purple-50 px-6 py-12">
      <div className="mx-auto max-w-7xl">

        {/* HEADER */}
        <div className="mb-10">
          <p className="text-sm font-semibold uppercase tracking-[0.3em] text-purple-600">
            SOLLI KIDS
          </p>

          <h1 className="mt-2 text-4xl font-bold text-gray-900">
            Checkout
          </h1>

          <p className="mt-2 text-gray-600">
            Complete your order below.
          </p>
        </div>

        <form onSubmit={handleSubmit}>
          <div className="grid gap-8 lg:grid-cols-3">

            {/* LEFT SIDE */}
            <div className="space-y-8 lg:col-span-2">

              {/* CUSTOMER INFORMATION */}
              <section className="rounded-3xl bg-white p-7 shadow-sm">
                <h2 className="text-xl font-bold text-gray-900">
                  Customer Information
                </h2>

                <div className="mt-6 grid gap-5 sm:grid-cols-2">
                  <FormField
                    label="First Name"
                    name="firstName"
                    value={formData.firstName}
                    onChange={handleChange}
                    placeholder="First name"
                  />

                  <FormField
                    label="Last Name"
                    name="lastName"
                    value={formData.lastName}
                    onChange={handleChange}
                    placeholder="Last name"
                  />

                  <FormField
                    label="Email Address"
                    name="email"
                    type="email"
                    value={formData.email}
                    onChange={handleChange}
                    placeholder="you@example.com"
                  />

                  <FormField
                    label="Phone Number"
                    name="phone"
                    type="tel"
                    value={formData.phone}
                    onChange={handleChange}
                    placeholder="+251 900 000 000"
                  />
                </div>
              </section>

              {/* SHIPPING ADDRESS */}
              <section className="rounded-3xl bg-white p-7 shadow-sm">
                <h2 className="text-xl font-bold text-gray-900">
                  Shipping Address
                </h2>

                <div className="mt-6 space-y-5">
                  <FormField
                    label="Street Address"
                    name="address"
                    value={formData.address}
                    onChange={handleChange}
                    placeholder="Your street address"
                  />

                  <div className="grid gap-5 sm:grid-cols-2">
                    <FormField
                      label="City"
                      name="city"
                      value={formData.city}
                      onChange={handleChange}
                      placeholder="City"
                    />

                    <FormField
                      label="Country"
                      name="country"
                      value={formData.country}
                      onChange={handleChange}
                      placeholder="Country"
                    />
                  </div>
                </div>
              </section>

              {/* PAYMENT METHOD */}
              <section className="rounded-3xl bg-white p-7 shadow-sm">
                <h2 className="text-xl font-bold text-gray-900">
                  Payment Method
                </h2>

                <div className="mt-6 space-y-4">
                  <label className="flex cursor-pointer items-center gap-4 rounded-2xl border border-purple-600 bg-purple-50 p-5">
                    <input
                      type="radio"
                      name="payment"
                      value="cash"
                      checked={paymentMethod === "cash"}
                      readOnly
                      className="h-5 w-5 accent-purple-600"
                    />

                    <div>
                      <p className="font-semibold text-gray-900">
                        Cash on Delivery
                      </p>

                      <p className="mt-1 text-sm text-gray-500">
                        Pay when your order arrives.
                      </p>
                    </div>
                  </label>

                  <div className="flex items-center gap-4 rounded-2xl border border-gray-200 bg-gray-50 p-5 opacity-60">
                    <input
                      type="radio"
                      disabled
                      className="h-5 w-5"
                    />

                    <div>
                      <p className="font-semibold text-gray-900">
                        Credit / Debit Card
                      </p>

                      <p className="mt-1 text-sm text-gray-500">
                        Coming soon. Online payment is not available yet.
                      </p>
                    </div>
                  </div>
                </div>
              </section>
            </div>

            {/* RIGHT SIDE - ORDER SUMMARY */}
            <div>
              <section className="sticky top-6 rounded-3xl bg-white p-7 shadow-sm">
                <h2 className="text-xl font-bold text-gray-900">
                  Order Summary
                </h2>

                {/* PRODUCTS */}
                <div className="mt-6 space-y-5">
                  {cartItems.map((item) => (
                    <div
                      key={`${item._id || item.id}-${item.size}`}
                      className="flex gap-4"
                    >
                      <div className="flex h-16 w-16 shrink-0 items-center justify-center rounded-xl bg-purple-50 text-3xl">
                        {item.emoji || "🧸"}
                      </div>

                      <div className="min-w-0 flex-1">
                        <p className="truncate font-semibold text-gray-900">
                          {item.name}
                        </p>

                        <p className="mt-1 text-sm text-gray-500">
                          Size: {item.size || "N/A"}
                        </p>

                        <p className="text-sm text-gray-500">
                          Qty: {item.quantity}
                        </p>
                      </div>

                      <p className="font-semibold text-gray-900">
                        ${(Number(item.price) * item.quantity).toFixed(2)}
                      </p>
                    </div>
                  ))}
                </div>

                {/* TOTAL */}
                <div className="mt-7 border-t border-gray-100 pt-6">
                  <div className="flex justify-between text-sm text-gray-600">
                    <span>Subtotal</span>
                    <span>${Number(cartTotal).toFixed(2)}</span>
                  </div>

                  <div className="mt-3 flex justify-between text-sm text-gray-600">
                    <span>Shipping</span>
                    <span className="font-medium text-purple-600">
                      FREE
                    </span>
                  </div>

                  <div className="mt-5 flex justify-between">
                    <span className="text-lg font-bold text-gray-900">
                      Total
                    </span>

                    <span className="text-2xl font-bold text-purple-700">
                      ${Number(cartTotal).toFixed(2)}
                    </span>
                  </div>
                </div>

                {/* ERROR MESSAGE */}
                {error && (
                  <div className="mt-5 rounded-xl bg-red-50 p-4 text-sm text-red-700">
                    {error}
                  </div>
                )}

                {/* PLACE ORDER */}
                <button
                  type="submit"
                  disabled={submitting}
                  className="mt-7 w-full rounded-full bg-purple-600 py-4 font-semibold text-white transition hover:bg-purple-700 disabled:cursor-not-allowed disabled:bg-purple-300"
                >
                  {submitting ? "Placing Your Order..." : "Place Order"}
                </button>

                <Link
                  to="/cart"
                  className="mt-4 block text-center text-sm font-semibold text-purple-600 hover:text-purple-700"
                >
                  ← Back to Cart
                </Link>
              </section>
            </div>
          </div>
        </form>
      </div>
    </main>
  );
}

export default Checkout;
