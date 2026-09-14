// ProductCard.jsx

import { NavLink } from "react-router";
import { useEffect, useState } from "react";

function ProductCard({ product, index = 0 }) {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const timer = setTimeout(() => {
      setVisible(true);
    }, index * 45);

    return () => clearTimeout(timer);
  }, [index]);

  const addToCart = () => {
    try {
      const savedCart =
        JSON.parse(localStorage.getItem("hassanTechCart")) || [];

      const existingProduct = savedCart.find(
        (item) => item.id === product.id
      );

      let updatedCart;

      if (existingProduct) {
        updatedCart = savedCart.map((item) =>
          item.id === product.id
            ? {
                ...item,
                quantity: item.quantity + 1,
              }
            : item
        );
      } else {
        updatedCart = [
          ...savedCart,
          {
            id: product.id,
            name: product.name,
            price: product.price,
            image: product.imageURL,
            quantity: 1,
          },
        ];
      }

      localStorage.setItem(
        "hassanTechCart",
        JSON.stringify(updatedCart)
      );

      window.dispatchEvent(new Event("cartUpdated"));

    } catch (error) {
      console.error("Cart error:", error);
    }
  };

  return (
    <div
      style={{
        transitionDelay: `${index * 25}ms`,
      }}
      className={`group overflow-hidden rounded-md bg-white shadow-sm transition-all duration-500 ease-out hover:-translate-y-1 hover:shadow-xl ${
        visible
          ? "translate-y-0 scale-100 opacity-100"
          : "translate-y-4 scale-[0.98] opacity-0"
      }`}
    >
      <div className="flex h-40 items-center justify-center overflow-hidden bg-gray-50 p-3 sm:h-48 sm:p-4">

        <img
          src={product.imageURL}
          alt={product.name}
          className="h-full w-full object-contain transition-all duration-500 ease-out group-hover:scale-110"
        />

      </div>

      <div className="p-3 sm:p-4">

        <h2 className="line-clamp-2 min-h-10 text-sm text-gray-700 transition-colors duration-300 group-hover:text-gray-900">
          {product.name}
        </h2>

        <div className="mt-3">

          <p className="text-base font-bold text-orange-500 transition-all duration-300 group-hover:translate-x-0.5 group-hover:text-orange-600 sm:text-lg">
            Rs. {product.price.toLocaleString()}
          </p>

        </div>

        <div className="mt-2">

          <span className="text-xs text-yellow-500">
            ★ {product.rating}
          </span>

        </div>

        {/* ADD TO CART */}

        <button
          type="button"
          onClick={addToCart}
          className="mt-3 w-full rounded-full border-2 border-orange-500 py-2 text-xs font-bold text-orange-500 transition-all duration-300 hover:-translate-y-0.5 hover:bg-orange-50 hover:shadow-md active:scale-[0.98]"
        >
          Add to Cart
        </button>

        {/* VIEW DETAILS */}

        <NavLink
          to={`/products/${product.id}`}
          className="mt-2 block rounded-full bg-orange-500 py-2 text-center text-xs font-bold text-white transition-all duration-300 hover:-translate-y-0.5 hover:bg-orange-600 hover:shadow-md active:scale-[0.98]"
        >
          View Details
        </NavLink>

      </div>
    </div>
  );
}

export default ProductCard;