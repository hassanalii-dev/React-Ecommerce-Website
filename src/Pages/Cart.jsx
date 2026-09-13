// Cart.jsx

import { useEffect, useState } from "react";

function Cart() {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const timer = setTimeout(() => setVisible(true), 50);
    return () => clearTimeout(timer);
  }, []);

  return (
    <main className="min-h-screen bg-gray-100 px-4 py-10">
      <div
        className={`mx-auto max-w-7xl transition-all duration-700 ease-out ${
          visible
            ? "translate-y-0 opacity-100"
            : "translate-y-6 opacity-0"
        }`}
      >
        <h1 className="text-3xl font-bold text-gray-800">
          Shopping Cart
        </h1>

        <div className="mt-8 grid gap-6 md:grid-cols-3">
          <div
            className="rounded-xl bg-white p-6 shadow-sm transition-all duration-500 hover:-translate-y-0.5 hover:shadow-md md:col-span-2"
          >
            <div className="flex items-center gap-5 border-b pb-6">
              <div className="flex h-24 w-24 shrink-0 items-center justify-center rounded-xl bg-orange-50">
                <span className="text-3xl">🛍️</span>
              </div>

              <div className="flex-1">
                <h2 className="font-bold text-gray-800">
                  Your Shopping Cart
                </h2>

                <p className="mt-2 text-sm text-gray-500">
                  Products that you add to cart will appear here.
                </p>
              </div>
            </div>

            <p className="mt-8 rounded-xl bg-gray-50 py-8 text-center text-gray-500 transition-all duration-300 hover:bg-orange-50">
              Your cart is currently empty.
            </p>
          </div>

          <div className="h-fit rounded-xl bg-white p-6 shadow-sm transition-all duration-500 hover:-translate-y-0.5 hover:shadow-md">
            <h2 className="text-xl font-bold text-gray-800">
              Order Summary
            </h2>

            <div className="mt-6 flex justify-between text-sm text-gray-500">
              <span>Subtotal</span>
              <span>Rs. 0</span>
            </div>

            <div className="mt-3 flex justify-between text-sm text-gray-500">
              <span>Delivery</span>
              <span>Rs. 0</span>
            </div>

            <div className="my-5 border-t"></div>

            <div className="flex justify-between font-bold text-gray-800">
              <span>Total</span>
              <span>Rs. 0</span>
            </div>

            <button
              className="mt-6 w-full rounded-full bg-orange-500 py-3 text-sm font-bold text-white shadow-sm transition-all duration-300 hover:-translate-y-0.5 hover:bg-orange-600 hover:shadow-md active:translate-y-0"
            >
              Proceed to Checkout
            </button>
          </div>
        </div>
      </div>
    </main>
  );
}

export default Cart;