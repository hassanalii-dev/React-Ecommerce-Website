import { NavLink } from "react-router";
import { useEffect, useState } from "react";

function App() {
  const [visible, setVisible] = useState(false);
  const [currentSlide, setCurrentSlide] = useState(0);
  const [carouselIndex, setCarouselIndex] = useState(1);
  const [direction, setDirection] = useState("next");
  const [isTransitioning, setIsTransitioning] = useState(true);

  // ================= CATEGORIES =================

  const categories = [
    { name: "Mobiles", image: "/image.png" },
    { name: "Laptops", image: "/image copy 15.png" },
    { name: "Headphones", image: "/image copy 35.png" },
    { name: "Watches", image: "/image copy 32.png" },
    { name: "Cameras", image: "/image copy 40.png" },
    { name: "Accessories", image: "/image copy 20.png" },
  ];

  // ================= TRENDING PRODUCTS =================

  const trendingProducts = [
    {
      id: 1,
      name: "Samsung Galaxy S25 Ultra",
      price: "329,999",
      rating: 4.8,
      image: "/image.png",
    },
    {
      id: 5,
      name: "Gaming Laptop",
      price: "249,999",
      rating: 4.7,
      image: "/image copy 8.png",
    },
    {
      id: 10,
      name: "Wireless Headphones",
      price: "9,999",
      rating: 4.5,
      image: "/image copy 35.png",
    },
    {
      id: 12,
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
      id: 11,
      name: "Premium Wireless Earbuds",
      price: "7,999",
      rating: 4.4,
      image: "/image copy 31.png",
    },
    {
      id: 15,
      name: "Mirrorless Camera",
      price: "199,999",
      rating: 4.8,
      image: "/image copy 40.png",
    },
  ];

  // ================= POPULAR PRODUCTS =================

  const popularProducts = [
    {
      id: 8,
      name: "ASUS ROG Gaming Laptop",
      price: "399,999",
      rating: 4.9,
      image: "/image copy 15.png",
    },
    {
      id: 18,
      name: "Gaming PC",
      price: "399,999",
      rating: 4.8,
      image: "/image copy 52.png",
    },
    {
      id: 19,
      name: "4K Smart LED TV",
      price: "129,999",
      rating: 4.6,
      image: "/image copy 24.png",
    },
    {
      id: 9,
      name: "Wireless Gaming Headset",
      price: "12,999",
      rating: 4.5,
      image: "/image copy 22.png",
    },
    {
      id: 23,
      name: "Gaming Controller",
      price: "9,999",
      rating: 4.7,
      image: "/image copy 23.png",
    },
    {
      id: 17,
      name: "RTX 5080 Graphics Card",
      price: "449,999",
      rating: 4.6,
      image: "/image copy 19.png",
    },
  ];

  // ================= ADD TO CART =================

  const addToCart = (product) => {
    try {
      const storedCart = localStorage.getItem("hassanTechCart");

      let cart = [];

      try {
        cart = storedCart ? JSON.parse(storedCart) : [];
      } catch {
        cart = [];
      }

      if (!Array.isArray(cart)) {
        cart = [];
      }

      const productPrice =
        typeof product.price === "string"
          ? Number(product.price.replace(/,/g, ""))
          : Number(product.price);

      const existingProductIndex = cart.findIndex(
        (item) => Number(item.id) === Number(product.id)
      );

      if (existingProductIndex !== -1) {
        cart[existingProductIndex] = {
          ...cart[existingProductIndex],
          quantity:
            Number(cart[existingProductIndex].quantity || 1) + 1,
        };
      } else {
        cart.push({
          id: product.id,
          name: product.name,
          price: productPrice,
          image: product.image,
          imageURL: product.image,
          quantity: 1,
        });
      }

      localStorage.setItem("hassanTechCart", JSON.stringify(cart));

      window.dispatchEvent(new Event("cartUpdated"));
    } catch (error) {
      console.error("Add to cart error:", error);
    }
  };

  // ================= CAROUSEL =================

  const heroImages = trendingProducts.map(
    (product) => product.image
  );

  const carouselImages = [
    heroImages[heroImages.length - 1],
    ...heroImages,
    heroImages[0],
  ];

  useEffect(() => {
    const timer = setTimeout(() => {
      setVisible(true);
    }, 50);

    return () => clearTimeout(timer);
  }, []);

  const nextSlide = () => {
    if (!isTransitioning) return;

    setDirection("next");

    setCurrentSlide((prev) =>
      prev === heroImages.length - 1 ? 0 : prev + 1
    );

    setCarouselIndex((prev) => prev + 1);
  };

  const previousSlide = () => {
    if (!isTransitioning) return;

    setDirection("prev");

    setCurrentSlide((prev) =>
      prev === 0 ? heroImages.length - 1 : prev - 1
    );

    setCarouselIndex((prev) => prev - 1);
  };

  const handleSlideEnd = () => {
    if (carouselIndex === carouselImages.length - 1) {
      setIsTransitioning(false);
      setCarouselIndex(1);

      requestAnimationFrame(() => {
        requestAnimationFrame(() => {
          setIsTransitioning(true);
        });
      });
    }

    if (carouselIndex === 0) {
      setIsTransitioning(false);
      setCarouselIndex(heroImages.length);

      requestAnimationFrame(() => {
        requestAnimationFrame(() => {
          setIsTransitioning(true);
        });
      });
    }
  };

  const goToSlide = (index) => {
    if (!isTransitioning || index === currentSlide) return;

    setDirection(index > currentSlide ? "next" : "prev");
    setCurrentSlide(index);
    setCarouselIndex(index + 1);
  };

  return (
    <main className="min-h-screen w-full overflow-x-hidden bg-gray-100">

      {/* =====================================================
          HERO SECTION
      ===================================================== */}

      <section className="relative w-full overflow-hidden bg-gradient-to-r from-orange-500 via-orange-500 to-orange-400">

        {/* Background Decoration */}

        <div className="absolute -right-20 -top-20 h-60 w-60 rounded-full bg-white/10 blur-3xl sm:h-80 sm:w-80" />

        <div className="absolute -bottom-32 left-1/3 h-60 w-60 rounded-full bg-yellow-300/10 blur-3xl sm:h-72 sm:w-72" />

        {/* Hero Container */}

        <div
          className={`relative mx-auto flex w-full max-w-7xl flex-col items-center justify-between gap-8 px-4 py-9 transition-all duration-700 ease-out sm:gap-10 sm:px-6 sm:py-12 md:flex-row md:px-8 md:py-16 lg:px-10 lg:py-20 ${
            visible
              ? "translate-y-0 opacity-100"
              : "translate-y-8 opacity-0"
          }`}
        >

          {/* ================= HERO TEXT ================= */}

          <div className="w-full max-w-2xl text-center md:text-left">

            <p className="mb-3 text-[10px] font-bold uppercase tracking-[0.18em] text-orange-100 sm:text-xs sm:tracking-[0.22em] md:text-sm">
              Welcome to Hassan Tech Store
            </p>

            <h1 className="text-[30px] font-black leading-[1.15] text-white sm:text-4xl md:text-5xl lg:text-6xl">
              Everything You Need,
              <span className="block text-yellow-200">
                All in One Place
              </span>
            </h1>

            <p className="mx-auto mt-4 max-w-xl text-xs leading-5 text-orange-50 sm:mt-5 sm:text-sm sm:leading-6 md:mx-0 md:text-base md:leading-7">
              Discover the latest technology, premium electronics,
              gaming products and much more at amazing prices.
            </p>

            <div className="mt-5 flex w-full flex-wrap justify-center gap-2.5 sm:mt-7 sm:gap-3 md:justify-start">

              <NavLink
                to="/products"
                className="rounded-full bg-white px-5 py-2.5 text-[11px] font-bold text-orange-600 shadow-lg transition-all duration-300 hover:-translate-y-1 hover:bg-orange-50 hover:shadow-xl active:translate-y-0 sm:px-6 sm:py-3 sm:text-xs md:px-7 md:text-sm"
              >
                Shop Now
              </NavLink>

              <NavLink
                to="/products"
                className="rounded-full border border-white/70 px-5 py-2.5 text-[11px] font-bold text-white transition-all duration-300 hover:-translate-y-1 hover:bg-white/10 active:translate-y-0 sm:px-6 sm:py-3 sm:text-xs md:px-7 md:text-sm"
              >
                Explore Products
              </NavLink>

            </div>

          </div>

          {/* ================= HERO CAROUSEL ================= */}

          <div className="w-full max-w-[330px] sm:max-w-md md:max-w-lg">

            <div className="relative">

              <div className="absolute -inset-2 rounded-[1.5rem] bg-white/20 blur-xl sm:rounded-[2rem]" />

              <div className="relative overflow-hidden rounded-[1.5rem] border border-white/30 bg-white/10 p-1.5 shadow-2xl backdrop-blur-sm sm:rounded-[2rem] sm:p-2">

                {/* Carousel Window */}

                <div className="relative h-[220px] overflow-hidden rounded-[1.15rem] bg-white sm:h-[300px] sm:rounded-[1.5rem] md:h-[340px] lg:h-[350px]">

                  {/* Carousel Track */}

                  <div
                    onTransitionEnd={handleSlideEnd}
                    className={`flex h-full w-full ${
                      isTransitioning
                        ? "transition-transform duration-700 ease-in-out"
                        : ""
                    }`}
                    style={{
                      transform: `translateX(-${carouselIndex * 100}%)`,
                    }}
                  >

                    {carouselImages.map((image, index) => (
                      <div
                        key={index}
                        className="flex h-full min-w-full flex-shrink-0 items-center justify-center"
                      >

                        {/* CENTERED IMAGE */}

                        <img
                          src={image}
                          alt={`Hassan Tech Store Product ${index + 1}`}
                          className="block max-h-full max-w-full object-contain p-4 sm:p-5 md:p-6"
                        />

                      </div>
                    ))}

                  </div>

                   {/* LEFT ARROW */}

<button
  type="button"
  onClick={previousSlide}
  aria-label="Previous image"
  className="absolute left-1 top-1/2 z-30 flex h-8 w-8 -translate-y-1/2 items-center justify-center rounded-full border border-white/30 bg-black/30 text-2xl font-light leading-none text-white shadow-lg backdrop-blur-md transition-all duration-300 hover:scale-110 hover:bg-black/50 active:scale-95 sm:left-1"
>
  <span className="flex h-full w-full items-center justify-center pb-1">
    ‹
  </span>
</button>

{/* RIGHT ARROW */}

<button
  type="button"
  onClick={nextSlide}
  aria-label="Next image"
  className="absolute right-1 top-1/2 z-30 flex h-8 w-8 -translate-y-1/2 items-center justify-center rounded-full border border-white/30 bg-black/30 text-2xl font-light leading-none text-white shadow-lg backdrop-blur-md transition-all duration-300 hover:scale-110 hover:bg-black/50 active:scale-95 sm:right-1"
>
  <span className="flex h-full w-full items-center justify-center pb-1">
    ›
  </span>
</button>

                  {/* ================= DOTS ================= */}

                  <div className="absolute bottom-2 left-1/2 z-20 flex -translate-x-1/2 items-center gap-1 rounded-full border border-white/20 bg-black/25 px-2 py-1 backdrop-blur-md">

                    {heroImages.map((_, index) => (
                      <button
                        key={index}
                        type="button"
                        onClick={() => goToSlide(index)}
                        aria-label={`Go to image ${index + 1}`}
                        className={`h-1.5 rounded-full shadow-sm transition-all duration-300 sm:h-2 ${
                          index === currentSlide
                            ? "w-4 bg-orange-500 sm:w-5"
                            : "w-1.5 bg-white/80 hover:bg-white sm:w-2"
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

      {/* =====================================================
          CATEGORIES
      ===================================================== */}

      <section className="mx-auto w-full max-w-7xl px-4 py-7 sm:px-6 sm:py-9 md:px-8 lg:px-10">

        <div
          className={`mb-5 flex items-end justify-between gap-3 transition-all duration-700 sm:mb-6 ${
            visible
              ? "translate-y-0 opacity-100"
              : "translate-y-5 opacity-0"
          }`}
        >

          <div className="min-w-0">

            <p className="text-[10px] font-bold uppercase tracking-widest text-orange-500 sm:text-xs">
              Explore
            </p>

            <h2 className="mt-1 text-xl font-black text-gray-800 sm:text-2xl">
              Categories
            </h2>

          </div>

          <NavLink
            to="/products"
            className="shrink-0 text-[11px] font-bold text-orange-500 transition-all duration-300 hover:translate-x-1 hover:text-orange-600 sm:text-sm"
          >
            View All
          </NavLink>

        </div>

        {/* Categories Grid */}

        <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 sm:gap-4 md:grid-cols-6">

          {categories.map((category, index) => (
            <NavLink
              key={category.name}
              to="/products"
              style={{
                transitionDelay: `${index * 70}ms`,
              }}
              className={`group min-w-0 rounded-xl bg-white p-3 text-center shadow-sm transition-all duration-500 hover:-translate-y-1 hover:shadow-lg sm:rounded-2xl sm:p-4 ${
                visible
                  ? "translate-y-0 opacity-100"
                  : "translate-y-5 opacity-0"
              }`}
            >

              <div className="mx-auto flex h-20 w-full max-w-[100px] items-center justify-center overflow-hidden rounded-lg bg-gray-50 sm:h-24 sm:max-w-[110px] sm:rounded-xl">

                <img
                  src={category.image}
                  alt={category.name}
                  className="h-full w-full object-cover transition-all duration-500 group-hover:scale-110"
                />

              </div>

              <p className="mt-2 truncate text-[11px] font-bold text-gray-700 sm:mt-3 sm:text-sm">
                {category.name}
              </p>

            </NavLink>
          ))}

        </div>

        {/* =====================================================
            TRENDING PRODUCTS
        ===================================================== */}

        <div className="mt-9 sm:mt-11">

          <div
            className={`mb-5 flex items-center justify-between gap-3 transition-all duration-700 ${
              visible
                ? "translate-y-0 opacity-100"
                : "translate-y-5 opacity-0"
            }`}
          >

            <div className="min-w-0">

              <p className="text-[10px] font-bold uppercase tracking-widest text-orange-500 sm:text-xs">
                Featured
              </p>

              <h2 className="mt-1 text-xl font-black text-gray-800 sm:text-2xl">
                Trending Now
              </h2>

            </div>

            <NavLink
              to="/products"
              className="shrink-0 text-[11px] font-bold text-orange-500 transition-all duration-300 hover:translate-x-1 hover:text-orange-600 sm:text-sm"
            >
              View All
            </NavLink>

          </div>

          {/* Horizontal Product Scroll */}

          <div className="flex gap-3 overflow-x-auto pb-4 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden sm:gap-4">

            {trendingProducts.map((product, index) => (
              <div
                key={product.id}
                style={{
                  transitionDelay: `${index * 70}ms`,
                }}
                className={`group w-[190px] min-w-[190px] overflow-hidden rounded-xl bg-white shadow-sm transition-all duration-500 hover:-translate-y-1 hover:shadow-xl sm:w-[250px] sm:min-w-[250px] sm:rounded-2xl md:w-[260px] md:min-w-[260px] ${
                  visible
                    ? "translate-y-0 opacity-100"
                    : "translate-y-5 opacity-0"
                }`}
              >

                <div className="flex h-36 items-center justify-center overflow-hidden bg-gray-50 p-3 sm:h-44 sm:p-5 md:h-48">

                  <img
                    src={product.image}
                    alt={product.name}
                    className="h-full w-full object-contain transition-all duration-500 group-hover:scale-110"
                  />

                </div>

                <div className="p-3 sm:p-4">

                  <h3 className="line-clamp-2 min-h-9 text-xs font-semibold text-gray-700 sm:min-h-10 sm:text-sm">
                    {product.name}
                  </h3>

                  <p className="mt-2 text-base font-black text-orange-500 sm:mt-3 sm:text-lg">
                    Rs. {product.price}
                  </p>

                  <p className="mt-2 text-xs text-yellow-500">
                    ★ {product.rating}
                  </p>

                  <button
                    type="button"
                    onClick={() => addToCart(product)}
                    className="mt-3 block w-full rounded-full border border-orange-500 py-2.5 text-center text-[11px] font-bold text-orange-500 transition-all duration-300 hover:-translate-y-0.5 hover:bg-orange-50 hover:shadow-md active:translate-y-0 sm:text-xs"
                  >
                    Add to Cart
                  </button>

                  <NavLink
                    to={`/products/${product.id}`}
                    className="mt-2 block w-full rounded-full bg-orange-500 py-2.5 text-center text-[11px] font-bold text-white transition-all duration-300 hover:-translate-y-0.5 hover:bg-orange-600 hover:shadow-md active:translate-y-0 sm:text-xs"
                  >
                    View Details
                  </NavLink>

                </div>

              </div>
            ))}

          </div>

        </div>

      </section>

      {/* =====================================================
          POPULAR PRODUCTS
      ===================================================== */}

      <section className="w-full bg-white py-8 sm:py-10">

        <div className="mx-auto w-full max-w-7xl px-4 sm:px-6 md:px-8 lg:px-10">

          <div
            className={`mb-5 flex items-center justify-between gap-3 transition-all duration-700 sm:mb-6 ${
              visible
                ? "translate-y-0 opacity-100"
                : "translate-y-5 opacity-0"
            }`}
          >

            <div className="min-w-0">

              <p className="text-[10px] font-bold uppercase tracking-widest text-orange-500 sm:text-xs">
                Featured Collection
              </p>

              <h2 className="mt-1 text-xl font-black text-gray-800 sm:text-2xl">
                Popular Products
              </h2>

            </div>

            <NavLink
              to="/products"
              className="shrink-0 text-[11px] font-bold text-orange-500 transition-all duration-300 hover:translate-x-1 hover:text-orange-600 sm:text-sm"
            >
              View All
            </NavLink>

          </div>

          {/* Popular Grid */}

          <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 sm:gap-4 md:grid-cols-4 lg:grid-cols-5 xl:grid-cols-6">

            {popularProducts.map((product, index) => (
              <div
                key={product.id}
                style={{
                  transitionDelay: `${index * 80}ms`,
                }}
                className={`group min-w-0 overflow-hidden rounded-xl bg-gray-50 shadow-sm transition-all duration-500 hover:-translate-y-1 hover:shadow-lg sm:rounded-2xl ${
                  visible
                    ? "translate-y-0 opacity-100"
                    : "translate-y-5 opacity-0"
                }`}
              >

                <div className="flex h-32 items-center justify-center overflow-hidden rounded-t-xl bg-white p-3 sm:h-40 sm:rounded-t-2xl sm:p-4 md:h-44">

                  <img
                    src={product.image}
                    alt={product.name}
                    className="h-full w-full object-contain transition-all duration-500 group-hover:scale-110"
                  />

                </div>

                <div className="p-2.5 sm:p-3">

                  <h3 className="line-clamp-2 min-h-9 text-[11px] font-semibold text-gray-700 sm:min-h-10 sm:text-xs">
                    {product.name}
                  </h3>

                  <p className="mt-2 text-sm font-black text-orange-500 sm:mt-3 sm:text-base">
                    Rs. {product.price}
                  </p>

                  <p className="mt-2 text-xs text-yellow-500">
                    ★ {product.rating}
                  </p>

                  <button
                    type="button"
                    onClick={() => addToCart(product)}
                    className="mt-3 block w-full rounded-full border border-orange-500 py-2.5 text-center text-[10px] font-bold text-orange-500 transition-all duration-300 hover:-translate-y-0.5 hover:bg-orange-50 hover:shadow-md active:translate-y-0 sm:text-xs"
                  >
                    Add to Cart
                  </button>

                  <NavLink
                    to={`/products/${product.id}`}
                    className="mt-2 block w-full rounded-full bg-orange-500 py-2.5 text-center text-[10px] font-bold text-white transition-all duration-300 hover:-translate-y-0.5 hover:bg-orange-600 hover:shadow-md active:translate-y-0 sm:text-xs"
                  >
                    View Details
                  </NavLink>

                </div>

              </div>
            ))}

          </div>

        </div>

      </section>

      {/* =====================================================
          WHY CHOOSE US
      ===================================================== */}

      <section className="mx-auto w-full max-w-7xl px-4 py-8 sm:px-6 sm:py-10 md:px-8 lg:px-10">

        <div className="mb-5 text-center sm:mb-6">

          <p className="text-[10px] font-bold uppercase tracking-widest text-orange-500 sm:text-xs">
            Shop With Confidence
          </p>

          <h2 className="mt-2 text-xl font-black text-gray-800 sm:text-2xl">
            Why Choose Hassan Tech Store?
          </h2>

        </div>

        <div className="grid grid-cols-2 gap-3 sm:grid-cols-2 sm:gap-4 md:grid-cols-4">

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
              className={`rounded-xl bg-white p-4 text-center shadow-sm transition-all duration-500 hover:-translate-y-1 hover:shadow-md sm:rounded-2xl sm:p-6 ${
                visible
                  ? "translate-y-0 opacity-100"
                  : "translate-y-5 opacity-0"
              }`}
            >

              <div className="mx-auto flex h-10 w-10 items-center justify-center rounded-full bg-orange-100 text-base text-orange-500 transition-all duration-300 hover:scale-110 sm:h-12 sm:w-12 sm:text-xl">
                {item.symbol}
              </div>

              <h3 className="mt-3 text-xs font-bold text-gray-800 sm:mt-4 sm:text-sm">
                {item.title}
              </h3>

              <p className="mt-2 text-[10px] leading-4 text-gray-500 sm:text-xs sm:leading-5">
                {item.text}
              </p>

            </div>
          ))}

        </div>

      </section>

      {/* =====================================================
          CTA
      ===================================================== */}

      <section className="mx-auto w-full max-w-7xl px-4 pb-8 sm:px-6 sm:pb-12 md:px-8 lg:px-10">

        <div
          className={`rounded-xl bg-white px-4 py-8 text-center shadow-sm transition-all duration-700 hover:shadow-md sm:rounded-2xl sm:px-6 sm:py-10 ${
            visible
              ? "translate-y-0 opacity-100"
              : "translate-y-5 opacity-0"
          }`}
        >

          <p className="text-[10px] font-bold uppercase tracking-widest text-orange-500 sm:text-sm">
            Hassan Tech Store
          </p>

          <h2 className="mt-3 text-2xl font-black text-gray-800 sm:text-3xl">
            Discover More Products
          </h2>

          <p className="mx-auto mt-3 max-w-xl text-xs leading-5 text-gray-500 sm:text-sm sm:leading-6">
            Browse our complete collection and find the products
            you are looking for.
          </p>

          <NavLink
            to="/products"
            className="mt-5 inline-block rounded-full bg-orange-500 px-6 py-3 text-[11px] font-bold text-white transition-all duration-300 hover:-translate-y-1 hover:bg-orange-600 hover:shadow-lg active:translate-y-0 sm:mt-6 sm:px-8 sm:text-sm"
          >
            Explore Products
          </NavLink>

        </div>

      </section>

    </main>
  );
}

export default App;