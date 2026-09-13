// App.jsx

import { NavLink } from "react-router";
import { useEffect, useState } from "react";

function App() {
  const [visible, setVisible] = useState(false);
  const [currentSlide, setCurrentSlide] = useState(0);
  const [direction, setDirection] = useState("next");

  const categories = [
    {
      name: "Mobiles",
      image: "/image copy.png",
    },
    {
      name: "Laptops",
      image: "/image copy 9.png",
    },
    {
      name: "Headphones",
      image: "/image copy 50.png",
    },
    {
      name: "Watches",
      image: "/image copy 2.png",
    },
    {
      name: "Cameras",
      image: "/image copy 36.png",
    },
    {
      name: "Accessories",
      image: "/image copy 39.png",
    },
  ];

  const trendingProducts = [
    {
      id: 1,
      name: "Samsung Galaxy S25 Ultra",
      price: "329,999",
      rating: 4.8,
      image: "/image.png",
    },
    {
      id: 9,
      name: "Gaming Laptop",
      price: "249,999",
      rating: 4.7,
      image: "/image copy 8.png",
    },
    {
      id: 31,
      name: "Wireless Headphones",
      price: "9,999",
      rating: 4.5,
      image: "/image copy 35.png",
    },
    {
      id: 33,
      name: "Smart Watch",
      price: "12,999",
      rating: 4.6,
      image: "/image copy 32.png",
    },
    {
      id: 22,
      name: "RGB Gaming Mouse",
      price: "4,999",
      rating: 4.7,
      image: "/image copy 21.png",
    },
    {
      id: 21,
      name: "Mechanical Gaming Keyboard",
      price: "8,999",
      rating: 4.6,
      image: "/image copy 20.png",
    },
    {
      id: 32,
      name: "Premium Wireless Earbuds",
      price: "7,999",
      rating: 4.4,
      image: "/image copy 31.png",
    },
    {
      id: 35,
      name: "Digital Camera",
      price: "89,999",
      rating: 4.8,
      image: "/image copy 34.png",
    },
  ];

  const popularProducts = [
    {
      id: 15,
      name: "MacBook Air M4",
      price: "399,999",
      rating: 4.9,
      image: "/image copy 53.png",
    },
    {
      id: 20,
      name: "Gaming PC",
      price: "399,999",
      rating: 4.8,
      image: "/image copy 52.png",
    },
    {
      id: 25,
      name: "4K Smart LED TV",
      price: "129,999",
      rating: 4.6,
      image: "/image copy 24.png",
    },
    {
      id: 29,
      name: "Bluetooth Speaker",
      price: "14,999",
      rating: 4.5,
      image: "/image copy 28.png",
    },
    {
      id: 24,
      name: "Gaming Controller",
      price: "9,999",
      rating: 4.7,
      image: "/image copy 23.png",
    },
    {
      id: 42,
      name: "Tablet",
      price: "59,999",
      rating: 4.6,
      image: "/image copy 3.png",
    },
  ];

  const heroImages = trendingProducts.map(
    (product) => product.image
  );

  useEffect(() => {
    const timer = setTimeout(() => {
      setVisible(true);
    }, 50);

    return () => clearTimeout(timer);
  }, []);

  const nextSlide = () => {
    setDirection("next");

    setCurrentSlide((prev) =>
      prev === heroImages.length - 1 ? 0 : prev + 1
    );
  };

  const previousSlide = () => {
    setDirection("prev");

    setCurrentSlide((prev) =>
      prev === 0 ? heroImages.length - 1 : prev - 1
    );
  };

  return (
    <main className="min-h-screen overflow-hidden bg-gray-100">
      {/* HERO */}

      <section className="relative overflow-hidden bg-gradient-to-r from-orange-500 via-orange-500 to-orange-400">
        <div className="absolute -right-20 -top-20 h-80 w-80 rounded-full bg-white/10 blur-3xl" />

        <div className="absolute -bottom-32 left-1/3 h-72 w-72 rounded-full bg-yellow-300/10 blur-3xl" />

        <div
          className={`relative mx-auto flex max-w-7xl flex-col items-center justify-between gap-10 px-4 py-12 transition-all duration-700 ease-out sm:py-14 md:flex-row md:py-20 ${
            visible
              ? "translate-y-0 opacity-100"
              : "translate-y-8 opacity-0"
          }`}
        >
          <div className="max-w-2xl text-center md:text-left">
            <p className="mb-3 text-sm font-bold uppercase tracking-[0.25em] text-orange-100">
              Welcome to Hassan Tech Store
            </p>

            <h1 className="text-4xl font-black leading-tight text-white sm:text-5xl md:text-6xl">
              Everything You Need,
              <span className="block text-yellow-200">
                All in One Place
              </span>
            </h1>

            <p className="mt-5 max-w-xl text-sm leading-7 text-orange-50 sm:text-base">
              Discover the latest tech accessories,
              home appliances and much more at amazing prices.
            </p>

            <div className="mt-7 flex flex-wrap justify-center gap-3 md:justify-start">
              <NavLink
                to="/products"
                className="rounded-full bg-white px-7 py-3 text-sm font-bold text-orange-600 shadow-lg transition-all duration-300 hover:-translate-y-1 hover:bg-orange-50 hover:shadow-xl active:translate-y-0"
              >
                Shop Now
              </NavLink>

              <NavLink
                to="/products"
                className="rounded-full border border-white/70 px-7 py-3 text-sm font-bold text-white transition-all duration-300 hover:-translate-y-1 hover:bg-white/10 active:translate-y-0"
              >
                Explore Products
              </NavLink>
            </div>
          </div>

          {/* HERO CAROUSEL */}

          <div className="w-full max-w-md md:max-w-lg">
            <div className="relative">
              <div className="absolute -inset-2 rounded-[2rem] bg-white/20 blur-xl" />

              <div className="relative overflow-hidden rounded-[2rem] border border-white/30 bg-white/10 p-2 shadow-2xl backdrop-blur-sm">
                <div className="relative h-[280px] overflow-hidden rounded-[1.5rem] bg-white sm:h-[330px] md:h-[350px]">
                  {heroImages.map((image, index) => {
                    let slidePosition = "translate-x-full";

                    if (index === currentSlide) {
                      slidePosition = "translate-x-0";
                    }

                    if (
                      direction === "next" &&
                      index ===
                        (currentSlide - 1 + heroImages.length) %
                          heroImages.length
                    ) {
                      slidePosition = "-translate-x-full";
                    }

                    if (
                      direction === "prev" &&
                      index === (currentSlide + 1) % heroImages.length
                    ) {
                      slidePosition = "translate-x-full";
                    }

                    return (
                      <img
                        key={index}
                        src={image}
                        alt={`Hassan Tech Store Product ${index + 1}`}
                        className={`absolute inset-0 h-full w-full object-contain p-1 transition-transform duration-700 ease-in-out ${slidePosition}`}
                      />
                    );
                  })}

                  {/* LEFT ARROW */}

                  <button
                    type="button"
                    onClick={previousSlide}
                    aria-label="Previous image"
                    className="absolute left-1 top-1/2 z-10 flex h-7 w-7 -translate-y-1/2 items-center justify-center rounded-full border border-white/20 bg-black/25 text-3xl font-light text-white shadow-lg backdrop-blur-md transition-all duration-300 hover:scale-110 hover:bg-black/45 active:scale-95"
                  >
                    <span className="-translate-y-1">‹</span>
                  </button>

                  {/* RIGHT ARROW */}

                  <button
                    type="button"
                    onClick={nextSlide}
                    aria-label="Next image"
                    className="absolute right-1 top-1/2 z-10 flex h-7 w-7 -translate-y-1/2 items-center justify-center rounded-full border border-white/20 bg-black/25 text-3xl font-light text-white shadow-lg backdrop-blur-md transition-all duration-300 hover:scale-110 hover:bg-black/45 active:scale-95"
                  >
                    <span className="-translate-y-1">›</span>
                  </button>

                  {/* SLIDER DOTS */}

                  <div className="absolute bottom-0 left-1/2 z-20 flex -translate-x-1/2 items-center gap-1 rounded-full border border-white/20 bg-black/25 px-2 py-1 backdrop-blur-md">
                    {heroImages.map((_, index) => (
                      <button
                        key={index}
                        type="button"
                        onClick={() => {
                          setDirection(
                            index > currentSlide
                              ? "next"
                              : "prev"
                          );

                          setCurrentSlide(index);
                        }}
                        aria-label={`Go to image ${index + 1}`}
                        className={`h-2 rounded-full shadow-sm transition-all duration-300 ${
                          index === currentSlide
                            ? "w-5 bg-orange-500"
                            : "w-2 bg-white/80 hover:bg-white"
                        }`}
                      />
                    ))}
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* CATEGORIES */}

      <section className="mx-auto max-w-7xl px-4 py-8">
        <div
          className={`mb-5 flex items-end justify-between transition-all duration-700 ${
            visible
              ? "translate-y-0 opacity-100"
              : "translate-y-5 opacity-0"
          }`}
        >
          <div>
            <p className="text-xs font-bold uppercase tracking-widest text-orange-500">
              Explore
            </p>

            <h2 className="mt-1 text-2xl font-black text-gray-800">
              Categories
            </h2>
          </div>

          <NavLink
            to="/products"
            className="text-sm font-bold text-orange-500 transition-all duration-300 hover:translate-x-1 hover:text-orange-600"
          >
            View All
          </NavLink>
        </div>

        <div className="grid grid-cols-3 gap-4 sm:grid-cols-4 md:grid-cols-6">
          {categories.map((category, index) => (
            <NavLink
              key={category.name}
              to="/products"
              style={{
                transitionDelay: `${index * 70}ms`,
              }}
              className={`group rounded-2xl bg-white p-4 text-center shadow-sm transition-all duration-500 hover:-translate-y-1 hover:shadow-lg ${
                visible
                  ? "translate-y-0 opacity-100"
                  : "translate-y-5 opacity-0"
              }`}
            >
              <div className="mx-auto flex h-20 w-20 items-center justify-center overflow-hidden rounded-full bg-gray-50 sm:h-24 sm:w-24">
                <img
                  src={category.image}
                  alt={category.name}
                  className="h-full w-full object-cover transition-all duration-500 group-hover:scale-110"
                />
              </div>

              <p className="mt-3 text-xs font-bold text-gray-700 sm:text-sm">
                {category.name}
              </p>
            </NavLink>
          ))}
        </div>

        {/* TRENDING */}

        <div className="mt-10">
          <div
            className={`mb-5 flex items-center justify-between transition-all duration-700 ${
              visible
                ? "translate-y-0 opacity-100"
                : "translate-y-5 opacity-0"
            }`}
          >
            <div>
              <p className="text-xs font-bold uppercase tracking-widest text-orange-500">
                Featured
              </p>

              <h2 className="mt-1 text-2xl font-black text-gray-800">
                Trending Now
              </h2>
            </div>

            <NavLink
              to="/products"
              className="text-sm font-bold text-orange-500 transition-all duration-300 hover:translate-x-1 hover:text-orange-600"
            >
              View All
            </NavLink>
          </div>

          <div className="flex gap-4 overflow-x-auto pb-4 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden">
            {trendingProducts.map((product, index) => (
              <div
                key={product.id}
                style={{
                  transitionDelay: `${index * 70}ms`,
                }}
                className={`group min-w-[230px] overflow-hidden rounded-2xl bg-white shadow-sm transition-all duration-500 hover:-translate-y-1 hover:shadow-xl sm:min-w-[260px] ${
                  visible
                    ? "translate-y-0 opacity-100"
                    : "translate-y-5 opacity-0"
                }`}
              >
                <div className="flex h-48 items-center justify-center overflow-hidden bg-gray-50 p-5">
                  <img
                    src={product.image}
                    alt={product.name}
                    className="h-full w-full object-contain transition-all duration-500 group-hover:scale-110"
                  />
                </div>

                <div className="p-4">
                  <h3 className="line-clamp-2 min-h-10 text-sm font-semibold text-gray-700">
                    {product.name}
                  </h3>

                  <p className="mt-3 text-lg font-black text-orange-500">
                    Rs. {product.price}
                  </p>

                  <p className="mt-2 text-xs text-yellow-500">
                    ★ {product.rating}
                  </p>

                  <NavLink
                    to={`/products/${product.id}`}
                    className="mt-3 block rounded-full bg-orange-500 py-2 text-center text-xs font-bold text-white transition-all duration-300 hover:-translate-y-0.5 hover:bg-orange-600 hover:shadow-md"
                  >
                    View Details
                  </NavLink>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* POPULAR */}

      <section className="bg-white py-10">
        <div className="mx-auto max-w-7xl px-4">
          <div
            className={`mb-6 flex items-center justify-between transition-all duration-700 ${
              visible
                ? "translate-y-0 opacity-100"
                : "translate-y-5 opacity-0"
            }`}
          >
            <div>
              <p className="text-xs font-bold uppercase tracking-widest text-orange-500">
                Featured Collection
              </p>

              <h2 className="mt-1 text-2xl font-black text-gray-800">
                Popular Products
              </h2>
            </div>

            <NavLink
              to="/products"
              className="text-sm font-bold text-orange-500 transition-all duration-300 hover:translate-x-1 hover:text-orange-600"
            >
              View All
            </NavLink>
          </div>

          <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 xl:grid-cols-6">
            {popularProducts.map((product, index) => (
              <div
                key={product.id}
                style={{
                  transitionDelay: `${index * 80}ms`,
                }}
                className={`group overflow-hidden rounded-2xl bg-gray-50 shadow-sm transition-all duration-500 hover:-translate-y-1 hover:shadow-lg ${
                  visible
                    ? "translate-y-0 opacity-100"
                    : "translate-y-5 opacity-0"
                }`}
              >
                <div className="flex h-40 items-center justify-center overflow-hidden rounded-t-2xl bg-white p-4">
                  <img
                    src={product.image}
                    alt={product.name}
                    className="h-full w-full object-contain transition-all duration-500 group-hover:scale-110"
                  />
                </div>

                <div className="p-3">
                  <h3 className="line-clamp-2 min-h-10 text-xs font-semibold text-gray-700">
                    {product.name}
                  </h3>

                  <p className="mt-3 text-base font-black text-orange-500">
                    Rs. {product.price}
                  </p>

                  <p className="mt-2 text-xs text-yellow-500">
                    ★ {product.rating}
                  </p>

                  <NavLink
                    to={`/products/${product.id}`}
                    className="mt-3 block rounded-full bg-orange-500 py-2 text-center text-xs font-bold text-white transition-all duration-300 hover:-translate-y-0.5 hover:bg-orange-600"
                  >
                    View Details
                  </NavLink>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* WHY SHOP WITH US */}

      <section className="mx-auto max-w-7xl px-4 py-10">
        <div className="mb-6 text-center">
          <p className="text-xs font-bold uppercase tracking-widest text-orange-500">
            Shop With Confidence
          </p>

          <h2 className="mt-2 text-2xl font-black text-gray-800">
            Why Choose Hassan Tech Store?
          </h2>
        </div>

        <div className="grid gap-4 sm:grid-cols-2 md:grid-cols-4">
          {[
            {
              symbol: "✓",
              title: "Quality Products",
              text: "Carefully selected products with reliable quality.",
            },
            {
              symbol: "$",
              title: "Best Prices",
              text: "Great deals and competitive prices every day.",
            },
            {
              symbol: "Fast",
              title: "Fast Delivery",
              text: "Get your orders delivered quickly and safely.",
            },
            {
              symbol: "24",
              title: "Customer Support",
              text: "Helpful support whenever you need assistance.",
            },
          ].map((item, index) => (
            <div
              key={item.title}
              style={{
                transitionDelay: `${index * 90}ms`,
              }}
              className={`rounded-2xl bg-white p-6 text-center shadow-sm transition-all duration-500 hover:-translate-y-1 hover:shadow-md ${
                visible
                  ? "translate-y-0 opacity-100"
                  : "translate-y-5 opacity-0"
              }`}
            >
              <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-full bg-orange-100 text-xl text-orange-500 transition-all duration-300 hover:scale-110">
                {item.symbol}
              </div>

              <h3 className="mt-4 font-bold text-gray-800">
                {item.title}
              </h3>

              <p className="mt-2 text-xs leading-5 text-gray-500">
                {item.text}
              </p>
            </div>
          ))}
        </div>
      </section>

      {/* EXPLORE MORE */}

      <section className="mx-auto max-w-7xl px-4 pb-12">
        <div
          className={`rounded-2xl bg-white px-6 py-10 text-center shadow-sm transition-all duration-700 hover:shadow-md ${
            visible
              ? "translate-y-0 opacity-100"
              : "translate-y-5 opacity-0"
          }`}
        >
          <p className="text-sm font-bold uppercase tracking-widest text-orange-500">
            Hassan Tech Store
          </p>

          <h2 className="mt-3 text-3xl font-black text-gray-800">
            Discover More Products
          </h2>

          <p className="mx-auto mt-3 max-w-xl text-sm leading-6 text-gray-500">
            Browse our complete collection and find the products
            you are looking for.
          </p>

          <NavLink
            to="/products"
            className="mt-6 inline-block rounded-full bg-orange-500 px-8 py-3 text-sm font-bold text-white transition-all duration-300 hover:-translate-y-1 hover:bg-orange-600 hover:shadow-lg active:translate-y-0"
          >
            Explore Products
          </NavLink>
        </div>
      </section>
    </main>
  );
}

export default App;