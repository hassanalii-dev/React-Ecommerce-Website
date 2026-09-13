// Cart.jsx

import { useEffect, useState } from "react";

function Cart() {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const timer = setTimeout(() => setVisible(true), 50);
    return () => clearTimeout(timer);
  }, []);

  return (
    <main className="min-h-screen bg-gray-100 px-3 py-6 sm:px-4 sm:py-10">
      <div
        className={`mx-auto max-w-7xl transition-all duration-700 ease-out ${
          visible
            ? "translate-y-0 opacity-100"
            : "translate-y-6 opacity-0"
        }`}
      >
        <h1 className="text-2xl font-bold text-gray-800 sm:text-3xl">
          Shopping Cart
        </h1>

        <div className="mt-6 grid gap-5 sm:mt-8 sm:gap-6 md:grid-cols-3">
          <div
            className="rounded-xl bg-white p-4 shadow-sm transition-all duration-500 hover:-translate-y-0.5 hover:shadow-md sm:p-6 md:col-span-2"
          >
            <div className="flex flex-col items-center gap-4 border-b pb-6 text-center sm:flex-row sm:items-center sm:gap-5 sm:text-left">
              <div className="flex h-20 w-20 shrink-0 items-center justify-center rounded-xl bg-orange-50 sm:h-24 sm:w-24">
                <span className="text-3xl">🛍️</span>
              </div>

              <div className="min-w-0 flex-1">
                <h2 className="font-bold text-gray-800">
                  Your Shopping Cart
                </h2>

                <p className="mt-2 text-sm leading-6 text-gray-500">
                  Products that you add to cart will appear here.
                </p>
              </div>
            </div>

            <p className="mt-6 rounded-xl bg-gray-50 px-3 py-6 text-center text-sm text-gray-500 transition-all duration-300 hover:bg-orange-50 sm:mt-8 sm:py-8">
              Your cart is currently empty.
            </p>
          </div>

          <div className="h-fit rounded-xl bg-white p-4 shadow-sm transition-all duration-500 hover:-translate-y-0.5 hover:shadow-md sm:p-6">
            <h2 className="text-lg font-bold text-gray-800 sm:text-xl">
              Order Summary
            </h2>

            <div className="mt-5 flex justify-between gap-4 text-sm text-gray-500 sm:mt-6">
              <span>Subtotal</span>
              <span>Rs. 0</span>
            </div>

            <div className="mt-3 flex justify-between gap-4 text-sm text-gray-500">
              <span>Delivery</span>
              <span>Rs. 0</span>
            </div>

            <div className="my-5 border-t"></div>

            <div className="flex justify-between gap-4 font-bold text-gray-800">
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