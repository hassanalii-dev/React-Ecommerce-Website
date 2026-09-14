// Cart.jsx

import { useEffect, useState } from "react";
import { NavLink } from "react-router";

function Cart() {
  const [visible, setVisible] = useState(false);
  const [cart, setCart] = useState([]);

  useEffect(() => {
    const timer = setTimeout(() => setVisible(true), 50);

    return () => clearTimeout(timer);
  }, []);

  const loadCart = () => {
    try {
      const savedCart =
        JSON.parse(localStorage.getItem("hassanTechCart")) || [];

      setCart(Array.isArray(savedCart) ? savedCart : []);
    } catch {
      setCart([]);
    }
  };

  useEffect(() => {
    loadCart();

    const handleCartUpdate = () => {
      loadCart();
    };

    window.addEventListener("cartUpdated", handleCartUpdate);
    window.addEventListener("storage", handleCartUpdate);

    return () => {
      window.removeEventListener(
        "cartUpdated",
        handleCartUpdate
      );

      window.removeEventListener(
        "storage",
        handleCartUpdate
      );
    };
  }, []);

  const updateQuantity = (id, amount) => {
    const updatedCart = cart.map((item) => {
      if (item.id === id) {
        return {
          ...item,
          quantity: Math.max(
            1,
            item.quantity + amount
          ),
        };
      }

      return item;
    });

    setCart(updatedCart);

    localStorage.setItem(
      "hassanTechCart",
      JSON.stringify(updatedCart)
    );

    window.dispatchEvent(new Event("cartUpdated"));
  };

  const removeItem = (id) => {
    const updatedCart = cart.filter(
      (item) => item.id !== id
    );

    setCart(updatedCart);

    localStorage.setItem(
      "hassanTechCart",
      JSON.stringify(updatedCart)
    );

    window.dispatchEvent(new Event("cartUpdated"));
  };

  const subtotal = cart.reduce(
    (total, item) =>
      total + item.price * item.quantity,
    0
  );

  const delivery = cart.length > 0 ? 0 : 0;

  const total = subtotal + delivery;

  const totalItems = cart.reduce(
    (total, item) => total + item.quantity,
    0
  );

  return (
    <main className="min-h-screen bg-gray-100 px-3 py-6 sm:px-4 sm:py-10">

      <div
        className={`mx-auto max-w-7xl transition-all duration-700 ease-out ${
          visible
            ? "translate-y-0 opacity-100"
            : "translate-y-6 opacity-0"
        }`}
      >

        <div className="flex flex-wrap items-center justify-between gap-3">

          <div>
            <h1 className="text-2xl font-bold text-gray-800 sm:text-3xl">
              Shopping Cart
            </h1>

            {cart.length > 0 && (
              <p className="mt-1 text-sm text-gray-500">
                {totalItems}{" "}
                {totalItems === 1
                  ? "item"
                  : "items"}{" "}
                in your cart
              </p>
            )}
          </div>

        </div>

        {cart.length === 0 ? (

          /* EMPTY CART */

          <div className="mt-6 grid gap-5 sm:mt-8 md:grid-cols-3 sm:gap-6">

            <div className="rounded-xl bg-white p-4 shadow-sm transition-all duration-500 hover:-translate-y-0.5 hover:shadow-md sm:p-6 md:col-span-2">

              <div className="flex flex-col items-center gap-4 border-b pb-6 text-center sm:flex-row sm:items-center sm:gap-5 sm:text-left">

                <div className="flex h-20 w-20 shrink-0 items-center justify-center rounded-xl bg-orange-50 sm:h-24 sm:w-24">

                  <span className="text-3xl">
                    🛍️
                  </span>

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

              <NavLink
                to="/products"
                className="mx-auto mt-5 block w-fit rounded-full bg-orange-500 px-6 py-3 text-sm font-bold text-white transition-all duration-300 hover:-translate-y-0.5 hover:bg-orange-600 hover:shadow-md"
              >
                Continue Shopping
              </NavLink>

            </div>

            <div className="h-fit rounded-xl bg-white p-4 shadow-sm sm:p-6">

              <h2 className="text-lg font-bold text-gray-800 sm:text-xl">
                Order Summary
              </h2>

              <div className="mt-5 flex justify-between text-sm text-gray-500">
                <span>Subtotal</span>
                <span>Rs. 0</span>
              </div>

              <div className="mt-3 flex justify-between text-sm text-gray-500">
                <span>Delivery</span>
                <span>Rs. 0</span>
              </div>

              <div className="my-5 border-t" />

              <div className="flex justify-between font-bold text-gray-800">
                <span>Total</span>
                <span>Rs. 0</span>
              </div>

            </div>

          </div>

        ) : (

          /* CART WITH PRODUCTS */

          <div className="mt-6 grid gap-5 sm:mt-8 sm:gap-6 md:grid-cols-3">

            {/* PRODUCTS */}

            <div className="space-y-4 md:col-span-2">

              {cart.map((item) => (

                <div
                  key={item.id}
                  className="rounded-xl bg-white p-3 shadow-sm transition-all duration-300 hover:shadow-md sm:p-5"
                >

                  <div className="flex gap-3 sm:gap-5">

                    {/* IMAGE */}

                    <div className="flex h-24 w-24 shrink-0 items-center justify-center overflow-hidden rounded-lg bg-gray-50 sm:h-32 sm:w-32">

                      <img
                        src={item.image}
                        alt={item.name}
                        className="h-full w-full object-contain p-2 transition-transform duration-300 hover:scale-105 sm:p-3"
                      />

                    </div>

                    {/* INFO */}

                    <div className="min-w-0 flex-1">

                      <div className="flex items-start justify-between gap-2">

                        <h2 className="line-clamp-2 text-sm font-bold text-gray-800 sm:text-base">
                          {item.name}
                        </h2>

                        <button
                          type="button"
                          onClick={() => removeItem(item.id)}
                          className="shrink-0 rounded-lg px-2 py-1 text-xs font-semibold text-red-500 transition-all duration-300 hover:bg-red-50 hover:text-red-600"
                        >
                          Remove
                        </button>

                      </div>

                      <p className="mt-2 text-base font-black text-orange-500 sm:text-lg">
                        Rs. {item.price.toLocaleString()}
                      </p>

                      <div className="mt-3 flex flex-wrap items-center justify-between gap-3">

                        {/* QUANTITY */}

                        <div className="flex items-center">

                          <button
                            type="button"
                            onClick={() =>
                              updateQuantity(
                                item.id,
                                -1
                              )
                            }
                            className="flex h-9 w-9 items-center justify-center rounded-l border border-gray-300 bg-gray-100 text-lg font-bold text-gray-700 transition-all duration-200 hover:bg-gray-200 active:scale-95"
                          >
                            -
                          </button>

                          <span className="flex h-9 min-w-12 items-center justify-center border-y border-gray-300 bg-white px-2 text-sm font-semibold">
                            {item.quantity}
                          </span>

                          <button
                            type="button"
                            onClick={() =>
                              updateQuantity(
                                item.id,
                                1
                              )
                            }
                            className="flex h-9 w-9 items-center justify-center rounded-r border border-gray-300 bg-gray-100 text-lg font-bold text-gray-700 transition-all duration-200 hover:bg-gray-200 active:scale-95"
                          >
                            +
                          </button>

                        </div>

                        {/* ITEM TOTAL */}

                        <p className="text-sm font-bold text-gray-800 sm:text-base">
                          Rs.{" "}
                          {(
                            item.price *
                            item.quantity
                          ).toLocaleString()}
                        </p>

                      </div>

                    </div>

                  </div>

                </div>

              ))}

              <NavLink
                to="/products"
                className="inline-block rounded-full border-2 border-orange-500 px-5 py-2.5 text-sm font-bold text-orange-500 transition-all duration-300 hover:-translate-y-0.5 hover:bg-orange-50"
              >
                Continue Shopping
              </NavLink>

            </div>

            {/* ORDER SUMMARY */}

            <div className="h-fit rounded-xl bg-white p-4 shadow-sm transition-all duration-500 hover:-translate-y-0.5 hover:shadow-md sm:p-6">

              <h2 className="text-lg font-bold text-gray-800 sm:text-xl">
                Order Summary
              </h2>

              <div className="mt-5 flex justify-between gap-4 text-sm text-gray-500 sm:mt-6">
                <span>Subtotal</span>

                <span>
                  Rs. {subtotal.toLocaleString()}
                </span>
              </div>

              <div className="mt-3 flex justify-between gap-4 text-sm text-gray-500">

                <span>
                  Delivery
                </span>

                <span className="font-semibold text-green-600">
                  Free
                </span>

              </div>

              <div className="my-5 border-t" />

              <div className="flex justify-between gap-4 font-bold text-gray-800">

                <span>
                  Total
                </span>

                <span className="text-orange-500">
                  Rs. {total.toLocaleString()}
                </span>

              </div>

              <button
                type="button"
                onClick={() =>
                  alert(
                    "Checkout system can be connected here."
                  )
                }
                className="mt-6 w-full rounded-full bg-orange-500 py-3 text-sm font-bold text-white shadow-sm transition-all duration-300 hover:-translate-y-0.5 hover:bg-orange-600 hover:shadow-md active:translate-y-0"
              >
                Proceed to Checkout
              </button>

            </div>

          </div>

        )}

      </div>

    </main>
  );
}

export default Cart;