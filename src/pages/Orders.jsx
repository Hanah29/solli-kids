import { Link } from "react-router-dom";

function Orders() {
  const orders = JSON.parse(
    localStorage.getItem("solliOrders") || "[]"
  );

  return (
    <main className="min-h-screen bg-purple-50 px-6 py-16">

      <div className="mx-auto max-w-6xl">

        {/* HEADER */}

        <div className="mb-10">

          <p className="text-sm font-semibold uppercase tracking-[0.3em] text-purple-600">
            SOLLI KIDS
          </p>

          <h1 className="mt-2 text-4xl font-bold text-gray-900">
            My Orders
          </h1>

          <p className="mt-3 text-gray-600">
            View your order history and order status.
          </p>

        </div>


        {/* NO ORDERS */}

        {orders.length === 0 ? (

         <div className="animate-scale-in rounded-3xl bg-white px-6 py-20 text-center shadow-sm">

            <div className="mx-auto flex h-24 w-24 items-center justify-center rounded-full bg-purple-50 text-5xl">
  📦
</div>
            <h2 className="mt-6 text-2xl font-bold text-gray-900">
              No Orders Yet
            </h2>

            <p className="mt-3 text-gray-500">
              You haven't placed an order yet.
            </p>

            <Link
              to="/shop"
              className="mt-8 inline-block rounded-full bg-purple-600 px-8 py-3 font-semibold text-white transition hover:bg-purple-700"
            >
              Start Shopping
            </Link>

          </div>

        ) : (

          <div className="space-y-6">

            {orders.map((order) => (

              <div
                key={order.id}
                className="rounded-3xl bg-white p-7 shadow-sm"
              >

                {/* ORDER HEADER */}

                <div className="flex flex-col gap-4 border-b border-gray-100 pb-5 sm:flex-row sm:items-center sm:justify-between">

                  <div>

                    <p className="text-sm text-gray-500">
                      Order Number
                    </p>

                    <h2 className="mt-1 font-bold text-gray-900">
                      {order.id}
                    </h2>

                  </div>


                  <div>

                    <p className="text-sm text-gray-500">
                      Order Date
                    </p>

                    <p className="mt-1 font-semibold text-gray-900">
                      {order.date}
                    </p>

                  </div>


                  <span className="w-fit rounded-full bg-purple-100 px-4 py-2 text-sm font-semibold text-purple-700">
                    {order.status}
                  </span>

                </div>


                {/* PRODUCTS */}

                <div className="mt-6 space-y-4">

                  {order.items.map((item) => (

                    <div
                      key={`${order.id}-${item.id}-${item.size}`}
                      className="flex items-center gap-4"
                    >

                      <div className="flex h-20 w-20 shrink-0 items-center justify-center rounded-2xl bg-purple-50 text-4xl">
                        {item.emoji}
                      </div>


                      <div className="min-w-0 flex-1">

                        <h3 className="font-semibold text-gray-900">
                          {item.name}
                        </h3>

                        <p className="mt-1 text-sm text-gray-500">
                          Size: {item.size}
                        </p>

                        <p className="text-sm text-gray-500">
                          Quantity: {item.quantity}
                        </p>

                      </div>


                      <p className="font-semibold text-gray-900">
                        ${(item.price * item.quantity).toFixed(2)}
                      </p>

                    </div>

                  ))}

                </div>


                {/* ORDER TOTAL */}

                <div className="mt-6 flex items-center justify-between border-t border-gray-100 pt-5">

                  <div>

                    <p className="text-sm text-gray-500">
                      Payment Method
                    </p>

                    <p className="mt-1 font-semibold capitalize text-gray-900">
                      {order.paymentMethod === "cash"
                        ? "Cash on Delivery"
                        : "Credit / Debit Card"}
                    </p>

                  </div>


                  <div className="text-right">

                    <p className="text-sm text-gray-500">
                      Total
                    </p>

                    <p className="mt-1 text-2xl font-bold text-purple-700">
                      ${order.total.toFixed(2)}
                    </p>

                  </div>

                </div>

              </div>

            ))}

          </div>

        )}

      </div>

    </main>
  );
}

export default Orders;