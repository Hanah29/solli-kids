import { Link } from "react-router-dom";

import { useCart } from "../context/CartContext";

function Cart() {
  const {
    cartItems,
    cartTotal,
    increaseQuantity,
    decreaseQuantity,
    removeFromCart,
  } = useCart();

  return (
    <main className="min-h-screen bg-purple-50 py-16">

      <div className="mx-auto max-w-7xl px-6">

        {/* HEADER */}
        <div className="mb-10">

          <p className="text-sm font-semibold uppercase tracking-[0.3em] text-purple-600">
            SOLLI KIDS
          </p>

          <h1 className="mt-2 text-4xl font-bold text-gray-900">
            Your Shopping Cart
          </h1>

        </div>


        {/* EMPTY CART */}
        {cartItems.length === 0 ? (

          <div className="animate-scale-in rounded-3xl bg-white px-6 py-20 text-center shadow-sm">

 <div className="mx-auto flex h-24 w-24 items-center justify-center rounded-full bg-purple-50 text-5xl">
  🛒
</div>
            <h2 className="mt-6 text-2xl font-bold text-gray-900">
              Your cart is empty
            </h2>

            <p className="mt-3 text-gray-500">
              Looks like you haven't added anything yet.
            </p>

            <Link
              to="/shop"
              className="mt-8 inline-block rounded-full bg-purple-600 px-8 py-3 font-semibold text-white transition hover:bg-purple-700"
            >
              Start Shopping
            </Link>

          </div>

        ) : (

          <div className="grid gap-8 lg:grid-cols-3">

            {/* PRODUCTS */}
            <div className="space-y-5 lg:col-span-2">

              {cartItems.map((item) => (

                <div
                  key={`${item.id}-${item.size}`}
                  className="rounded-3xl bg-white p-5 shadow-sm"
                >

                  <div className="flex flex-col gap-5 sm:flex-row sm:items-center">

                    {/* IMAGE */}
                    <div className="flex h-32 w-32 shrink-0 items-center justify-center rounded-2xl bg-purple-50">

                      <span className="text-6xl">
                        {item.emoji}
                      </span>

                    </div>


                    {/* INFORMATION */}
                    <div className="flex-1">

                      <p className="text-xs font-semibold uppercase tracking-wider text-purple-600">
                        {item.category}
                      </p>

                      <h2 className="mt-1 text-xl font-bold text-gray-900">
                        {item.name}
                      </h2>

                      <p className="mt-2 text-sm text-gray-500">
                        Size:{" "}
                        <span className="font-semibold text-gray-700">
                          {item.size}
                        </span>
                      </p>

                      <p className="mt-2 font-semibold text-purple-700">
                       ${Number(item.price).toFixed(2)}
                      </p>

                    </div>


                    {/* QUANTITY */}
                    <div>

                      <p className="mb-2 text-xs font-medium text-gray-500">
                        Quantity
                      </p>

                      <div className="flex items-center overflow-hidden rounded-xl border border-gray-200">

                        <button
                          onClick={() =>
                            decreaseQuantity(
                              item.id,
                              item.size
                            )
                          }
                          className="px-4 py-2 text-lg hover:bg-purple-50"
                        >
                          −
                        </button>

                        <span className="min-w-10 text-center font-semibold">
                          {item.quantity}
                        </span>

                        <button
                          onClick={() =>
                            increaseQuantity(
                              item.id,
                              item.size
                            )
                          }
                          className="px-4 py-2 text-lg hover:bg-purple-50"
                        >
                          +
                        </button>

                      </div>

                    </div>


                    {/* REMOVE */}
                    <button
                      onClick={() =>
                        removeFromCart(
                          item.id,
                          item.size
                        )
                      }
                      className="text-sm font-medium text-red-500 hover:text-red-700"
                    >
                      Remove
                    </button>

                  </div>

                </div>

              ))}

            </div>


            {/* SUMMARY */}
            <div className="h-fit rounded-3xl bg-white p-7 shadow-sm">

              <h2 className="text-2xl font-bold text-gray-900">
                Order Summary
              </h2>


              <div className="mt-7 space-y-4">

                <div className="flex justify-between text-gray-600">

                  <span>
                    Subtotal
                  </span>

                  <span className="font-semibold text-gray-900">
                    ${cartTotal.toFixed(2)}
                  </span>

                </div>


                <div className="flex justify-between text-gray-600">

                  <span>
                    Shipping
                  </span>

                  <span className="font-semibold text-green-600">
                    Free
                  </span>

                </div>


                <div className="border-t border-gray-100 pt-5">

                  <div className="flex justify-between">

                    <span className="text-lg font-bold">
                      Total
                    </span>

                    <span className="text-xl font-bold text-purple-700">
                      ${cartTotal.toFixed(2)}
                    </span>

                  </div>

                </div>

              </div>


              {/* CHECKOUT */}
              <Link
                to="/checkout"
                className="mt-8 block rounded-full bg-purple-600 py-4 text-center font-semibold text-white transition hover:bg-purple-700"
              >
                Proceed to Checkout
              </Link>


              {/* CONTINUE SHOPPING */}
              <Link
                to="/shop"
                className="mt-3 block rounded-full border border-purple-600 py-4 text-center font-semibold text-purple-600 transition hover:bg-purple-50"
              >
                Continue Shopping
              </Link>

            </div>

          </div>

        )}

      </div>

    </main>
  );
}

export default Cart;