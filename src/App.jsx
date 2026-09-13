import { NavLink } from "react-router";
import { useEffect, useState } from "react";

function App() {
  const [visible, setVisible] = useState(false);
  const [currentSlide, setCurrentSlide] = useState(0);
  const [direction, setDirection] = useState("next");

  const categories = [
    { name: "Mobiles", image: "/image copy.png" },
    { name: "Laptops", image: "/image copy 9.png" },
    { name: "Headphones", image: "/image copy 50.png" },
    { name: "Watches", image: "/image copy 2.png" },
    { name: "Cameras", image: "/image copy 36.png" },
    { name: "Accessories", image: "/image copy 39.png" },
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

  // =========================================================
  // WELCOME BOY VOICE
  // =========================================================
  //
  // Voice:
  // - Fresh website open par play hogi
  // - Browser refresh par play hogi
  // - Website close karke dobara open karne par play hogi
  // - Mobile par first touch par retry hogi
  //
  // Voice:
  // - Home -> Products -> Home par dobara nahi chalegi
  // - Home -> Details -> Home par dobara nahi chalegi
  // - React Router remount par dobara nahi chalegi
  //
  // =========================================================

  useEffect(() => {
    setVisible(true);

    if (!("speechSynthesis" in window)) {
      return;
    }

    // Already played on this page lifetime
    if (window.__hassanTechWelcomePlayed === true) {
      return;
    }

    // Another App instance is already speaking
    if (window.__hassanTechWelcomePlaying === true) {
      return;
    }

    let hasPlayed = false;
    let speechStarted = false;

    // =========================================================
    // FEMALE VOICE FILTER
    // =========================================================

    const femaleVoicePattern =
      /female|zira|samantha|susan|hazel|aria|jenny|libby|sonia|eva|emma|sarah|linda|heera|microsoft zira|google us english female/i;

    // =========================================================
    // KNOWN MALE VOICES
    // =========================================================

    const maleVoicePattern =
      /david|mark|guy|ryan|george|daniel|alex|fred|tom|james|microsoft david|microsoft mark|microsoft guy|google uk english male|google us english male|male/i;

    // =========================================================
    // FIND BEST MALE VOICE
    // =========================================================

    const getMaleVoice = () => {
      const voices = window.speechSynthesis.getVoices();

      if (!voices || voices.length === 0) {
        return null;
      }

      // -------------------------------------------------------
      // 1. Known male voice
      // -------------------------------------------------------

      const knownMaleVoice = voices.find(
        (voice) =>
          maleVoicePattern.test(voice.name) &&
          !femaleVoicePattern.test(voice.name)
      );

      if (knownMaleVoice) {
        return knownMaleVoice;
      }

      // -------------------------------------------------------
      // 2. English male voice
      // -------------------------------------------------------

      const englishMaleVoice = voices.find(
        (voice) =>
          voice.lang &&
          voice.lang.toLowerCase().startsWith("en") &&
          maleVoicePattern.test(voice.name) &&
          !femaleVoicePattern.test(voice.name)
      );

      if (englishMaleVoice) {
        return englishMaleVoice;
      }

      // -------------------------------------------------------
      // 3. Pakistani English voice
      // -------------------------------------------------------

      const pakistanVoice = voices.find(
        (voice) =>
          voice.lang &&
          voice.lang.toLowerCase() === "en-pk" &&
          !femaleVoicePattern.test(voice.name)
      );

      if (pakistanVoice) {
        return pakistanVoice;
      }

      // -------------------------------------------------------
      // 4. Urdu male voice
      // -------------------------------------------------------

      const urduMaleVoice = voices.find(
        (voice) =>
          voice.lang &&
          voice.lang.toLowerCase() === "ur-pk" &&
          maleVoicePattern.test(voice.name) &&
          !femaleVoicePattern.test(voice.name)
      );

      if (urduMaleVoice) {
        return urduMaleVoice;
      }

      // -------------------------------------------------------
      // 5. Safe English fallback
      // -------------------------------------------------------

      const safeEnglishVoice = voices.find(
        (voice) =>
          voice.lang &&
          voice.lang.toLowerCase().startsWith("en") &&
          !femaleVoicePattern.test(voice.name)
      );

      if (safeEnglishVoice) {
        return safeEnglishVoice;
      }

      // -------------------------------------------------------
      // 6. Final non-female fallback
      // -------------------------------------------------------

      const safeVoice = voices.find(
        (voice) => !femaleVoicePattern.test(voice.name)
      );

      return safeVoice || null;
    };

    // =========================================================
    // PLAY WELCOME VOICE
    // =========================================================

    const playWelcome = () => {
      if (hasPlayed || speechStarted) {
        return;
      }

      if (window.__hassanTechWelcomePlayed === true) {
        hasPlayed = true;
        return;
      }

      // Prevent duplicate speech
      if (window.__hassanTechWelcomePlaying === true) {
        return;
      }

      const maleVoice = getMaleVoice();

      // Voices may not be loaded yet
      if (!maleVoice) {
        return;
      }

      // Stop previous speech
      window.speechSynthesis.cancel();

      const speech = new SpeechSynthesisUtterance(
        "Assalam Alaikum Sir Or Mam Welcome to Hassan Tech Store."
      );

      speech.voice = maleVoice;
      speech.lang = maleVoice.lang || "en-US";

      // Slightly deep and smooth voice
      speech.rate = 0.82;
      speech.pitch = 0.65;
      speech.volume = 1;

      // IMPORTANT:
      // Set this BEFORE speak()
      // so React StrictMode cannot create duplicate speech
      window.__hassanTechWelcomePlaying = true;

      // =======================================================
      // SPEECH START
      // =======================================================

      speech.onstart = () => {
        speechStarted = true;
        hasPlayed = true;

        window.__hassanTechWelcomePlayed = true;
        window.__hassanTechWelcomePlaying = false;
      };

      // =======================================================
      // SPEECH END
      // =======================================================

      speech.onend = () => {
        speechStarted = true;
        hasPlayed = true;

        window.__hassanTechWelcomePlayed = true;
        window.__hassanTechWelcomePlaying = false;
      };

      // =======================================================
      // SPEECH ERROR
      // =======================================================

      speech.onerror = () => {
        speechStarted = false;
        hasPlayed = false;

        // Allow another attempt after mobile interaction
        window.__hassanTechWelcomePlaying = false;
      };

      // =======================================================
      // START SPEECH
      // =======================================================

      window.speechSynthesis.speak(speech);
    };

    // =========================================================
    // VOICES LOADED
    // =========================================================

    const handleVoicesChanged = () => {
      if (!hasPlayed && !speechStarted) {
        playWelcome();
      }
    };

    window.speechSynthesis.addEventListener(
      "voiceschanged",
      handleVoicesChanged
    );

    // =========================================================
    // INITIAL ATTEMPT
    // =========================================================

    setTimeout(() => {
      playWelcome();
    }, 300);

    // =========================================================
    // MOBILE + DESKTOP USER INTERACTION
    // =========================================================

    const handleUserInteraction = () => {
      if (
        !hasPlayed &&
        !speechStarted &&
        window.__hassanTechWelcomePlayed !== true
      ) {
        playWelcome();
      }

      // Remove listeners after first interaction
      window.removeEventListener(
        "click",
        handleUserInteraction
      );

      window.removeEventListener(
        "touchstart",
        handleUserInteraction
      );

      window.removeEventListener(
        "touchend",
        handleUserInteraction
      );

      window.removeEventListener(
        "pointerdown",
        handleUserInteraction
      );

      window.removeEventListener(
        "keydown",
        handleUserInteraction
      );
    };

    // Desktop
    window.addEventListener(
      "click",
      handleUserInteraction
    );

    // Mobile
    window.addEventListener(
      "touchstart",
      handleUserInteraction,
      { passive: true }
    );

    window.addEventListener(
      "touchend",
      handleUserInteraction,
      { passive: true }
    );

    window.addEventListener(
      "pointerdown",
      handleUserInteraction,
      { passive: true }
    );

    // Keyboard
    window.addEventListener(
      "keydown",
      handleUserInteraction
    );

    // =========================================================
    // CLEANUP
    // =========================================================

    return () => {
      window.speechSynthesis.removeEventListener(
        "voiceschanged",
        handleVoicesChanged
      );

      window.removeEventListener(
        "click",
        handleUserInteraction
      );

      window.removeEventListener(
        "touchstart",
        handleUserInteraction
      );

      window.removeEventListener(
        "touchend",
        handleUserInteraction
      );

      window.removeEventListener(
        "pointerdown",
        handleUserInteraction
      );

      window.removeEventListener(
        "keydown",
        handleUserInteraction
      );
    };
  }, []);

  // =========================================================
  // CAROUSEL
  // =========================================================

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
    <main className="min-h-screen overflow-x-hidden bg-gray-100">

      {/* =====================================================
          HERO
      ===================================================== */}

      <section className="relative overflow-hidden bg-gradient-to-r from-orange-500 via-orange-500 to-orange-400">

        <div className="absolute -right-20 -top-20 h-60 w-60 rounded-full bg-white/10 blur-3xl sm:h-80 sm:w-80" />

        <div className="absolute -bottom-32 left-1/3 h-60 w-60 rounded-full bg-yellow-300/10 blur-3xl sm:h-72 sm:w-72" />

        <div
          className={`relative mx-auto flex max-w-7xl flex-col items-center justify-between gap-8 px-3 py-10 transition-all duration-700 ease-out sm:gap-10 sm:px-4 sm:py-14 md:flex-row md:py-20 ${
            visible
              ? "translate-y-0 opacity-100"
              : "translate-y-8 opacity-0"
          }`}
        >

          <div className="w-full max-w-2xl text-center md:text-left">

            <p className="mb-3 text-xs font-bold uppercase tracking-[0.2em] text-orange-100 sm:text-sm sm:tracking-[0.25em]">
              Welcome to Hassan Tech Store
            </p>

            <h1 className="text-3xl font-black leading-tight text-white sm:text-5xl md:text-6xl">
              Everything You Need,
              <span className="block text-yellow-200">
                All in One Place
              </span>
            </h1>

            <p className="mx-auto mt-5 max-w-xl text-sm leading-6 text-orange-50 sm:leading-7 sm:text-base md:mx-0">
              Discover the latest technology, premium electronics,
              gaming products and much more at amazing prices.
            </p>

            <div className="mt-6 flex flex-wrap justify-center gap-3 sm:mt-7 md:justify-start">

              <NavLink
                to="/products"
                className="rounded-full bg-white px-5 py-3 text-xs font-bold text-orange-600 shadow-lg transition-all duration-300 hover:-translate-y-1 hover:bg-orange-50 hover:shadow-xl active:translate-y-0 sm:px-7 sm:text-sm"
              >
                Shop Now
              </NavLink>

              <NavLink
                to="/products"
                className="rounded-full border border-white/70 px-5 py-3 text-xs font-bold text-white transition-all duration-300 hover:-translate-y-1 hover:bg-white/10 active:translate-y-0 sm:px-7 sm:text-sm"
              >
                Explore Products
              </NavLink>

            </div>
          </div>

          {/* =================================================
              HERO CAROUSEL
          ================================================= */}

          <div className="w-full max-w-sm md:max-w-lg">

            <div className="relative">

              <div className="absolute -inset-2 rounded-[2rem] bg-white/20 blur-xl" />

              <div className="relative overflow-hidden rounded-[1.5rem] border border-white/30 bg-white/10 p-1.5 shadow-2xl backdrop-blur-sm sm:rounded-[2rem] sm:p-2">

                <div className="relative h-[230px] overflow-hidden rounded-[1.2rem] bg-white sm:h-[330px] sm:rounded-[1.5rem] md:h-[350px]">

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
                      index ===
                        (currentSlide + 1) % heroImages.length
                    ) {
                      slidePosition = "translate-x-full";
                    }

                    return (
                      <img
                        key={index}
                        src={image}
                        alt={`Hassan Tech Store Product ${index + 1}`}
                        className={`absolute inset-0 h-full w-full object-contain p-1 transition-transform duration-700 ease-in-out sm:p-2 ${slidePosition}`}
                      />
                    );
                  })}

                  {/* LEFT ARROW */}

                  <button
                    type="button"
                    onClick={previousSlide}
                    aria-label="Previous image"
                    className="absolute left-2 top-1/2 z-30 flex h-8 w-8 -translate-y-1/2 items-center justify-center rounded-full border border-white/30 bg-black/30 text-2xl font-light leading-none text-white shadow-lg backdrop-blur-md transition-all duration-300 hover:scale-110 hover:bg-black/50 active:scale-95"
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
                    className="absolute right-2 top-1/2 z-30 flex h-8 w-8 -translate-y-1/2 items-center justify-center rounded-full border border-white/30 bg-black/30 text-2xl font-light leading-none text-white shadow-lg backdrop-blur-md transition-all duration-300 hover:scale-110 hover:bg-black/50 active:scale-95"
                  >
                    <span className="flex h-full w-full items-center justify-center pb-1">
                      ›
                    </span>
                  </button>

                  {/* SLIDER DOTS */}

                  <div className="absolute bottom-2 left-1/2 z-20 flex -translate-x-1/2 items-center gap-1 rounded-full border border-white/20 bg-black/25 px-2 py-1 backdrop-blur-md sm:bottom-0">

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

      <section className="mx-auto max-w-7xl px-3 py-7 sm:px-4 sm:py-8">

        <div
          className={`mb-5 flex items-end justify-between gap-3 transition-all duration-700 ${
            visible
              ? "translate-y-0 opacity-100"
              : "translate-y-5 opacity-0"
          }`}
        >

          <div className="min-w-0">

            <p className="text-xs font-bold uppercase tracking-widest text-orange-500">
              Explore
            </p>

            <h2 className="mt-1 text-xl font-black text-gray-800 sm:text-2xl">
              Categories
            </h2>

          </div>

          <NavLink
            to="/products"
            className="shrink-0 text-xs font-bold text-orange-500 transition-all duration-300 hover:translate-x-1 hover:text-orange-600 sm:text-sm"
          >
            View All
          </NavLink>

        </div>

        <div className="grid grid-cols-3 gap-2.5 sm:grid-cols-4 sm:gap-4 md:grid-cols-6">

          {categories.map((category, index) => (

            <NavLink
              key={category.name}
              to="/products"
              style={{
                transitionDelay: `${index * 70}ms`,
              }}
              className={`group min-w-0 rounded-xl bg-white p-2.5 text-center shadow-sm transition-all duration-500 hover:-translate-y-1 hover:shadow-lg sm:rounded-2xl sm:p-4 ${
                visible
                  ? "translate-y-0 opacity-100"
                  : "translate-y-5 opacity-0"
              }`}
            >

              <div className="mx-auto flex h-16 w-16 items-center justify-center overflow-hidden rounded-lg bg-gray-50 sm:h-24 sm:w-24 sm:rounded-xl">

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

        {/* ===================================================
            TRENDING
        =================================================== */}

        <div className="mt-8 sm:mt-10">

          <div
            className={`mb-5 flex items-center justify-between gap-3 transition-all duration-700 ${
              visible
                ? "translate-y-0 opacity-100"
                : "translate-y-5 opacity-0"
            }`}
          >

            <div className="min-w-0">

              <p className="text-xs font-bold uppercase tracking-widest text-orange-500">
                Featured
              </p>

              <h2 className="mt-1 text-xl font-black text-gray-800 sm:text-2xl">
                Trending Now
              </h2>

            </div>

            <NavLink
              to="/products"
              className="shrink-0 text-xs font-bold text-orange-500 transition-all duration-300 hover:translate-x-1 hover:text-orange-600 sm:text-sm"
            >
              View All
            </NavLink>

          </div>

          <div className="flex gap-3 overflow-x-auto pb-4 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden sm:gap-4">

            {trendingProducts.map((product, index) => (

              <div
                key={product.id}
                style={{
                  transitionDelay: `${index * 70}ms`,
                }}
                className={`group min-w-[200px] overflow-hidden rounded-xl bg-white shadow-sm transition-all duration-500 hover:-translate-y-1 hover:shadow-xl sm:min-w-[260px] sm:rounded-2xl ${
                  visible
                    ? "translate-y-0 opacity-100"
                    : "translate-y-5 opacity-0"
                }`}
              >

                <div className="flex h-40 items-center justify-center overflow-hidden bg-gray-50 p-4 sm:h-48 sm:p-5">

                  <img
                    src={product.image}
                    alt={product.name}
                    className="h-full w-full object-contain transition-all duration-500 group-hover:scale-110"
                  />

                </div>

                <div className="p-3 sm:p-4">

                  <h3 className="line-clamp-2 min-h-10 text-xs font-semibold text-gray-700 sm:text-sm">
                    {product.name}
                  </h3>

                  <p className="mt-2 text-base font-black text-orange-500 sm:mt-3 sm:text-lg">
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

      {/* =====================================================
          POPULAR
      ===================================================== */}

      <section className="bg-white py-8 sm:py-10">

        <div className="mx-auto max-w-7xl px-3 sm:px-4">

          <div
            className={`mb-5 flex items-center justify-between gap-3 transition-all duration-700 sm:mb-6 ${
              visible
                ? "translate-y-0 opacity-100"
                : "translate-y-5 opacity-0"
            }`}
          >

            <div className="min-w-0">

              <p className="text-xs font-bold uppercase tracking-widest text-orange-500">
                Featured Collection
              </p>

              <h2 className="mt-1 text-xl font-black text-gray-800 sm:text-2xl">
                Popular Products
              </h2>

            </div>

            <NavLink
              to="/products"
              className="shrink-0 text-xs font-bold text-orange-500 transition-all duration-300 hover:translate-x-1 hover:text-orange-600 sm:text-sm"
            >
              View All
            </NavLink>

          </div>

          <div className="grid grid-cols-2 gap-2.5 sm:grid-cols-3 sm:gap-4 md:grid-cols-4 lg:grid-cols-5 xl:grid-cols-6">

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

                <div className="flex h-32 items-center justify-center overflow-hidden rounded-t-xl bg-white p-3 sm:h-40 sm:rounded-t-2xl sm:p-4">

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

                  <NavLink
                    to={`/products/${product.id}`}
                    className="mt-3 block rounded-full bg-orange-500 py-2 text-center text-[11px] font-bold text-white transition-all duration-300 hover:-translate-y-0.5 hover:bg-orange-600 hover:shadow-md sm:text-xs"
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
          WHY SHOP WITH US
      ===================================================== */}

      <section className="mx-auto max-w-7xl px-3 py-8 sm:px-4 sm:py-10">

        <div className="mb-5 text-center sm:mb-6">

          <p className="text-xs font-bold uppercase tracking-widest text-orange-500">
            Shop With Confidence
          </p>

          <h2 className="mt-2 text-xl font-black text-gray-800 sm:text-2xl">
            Why Choose Hassan Tech Store?
          </h2>

        </div>

        <div className="grid gap-3 sm:grid-cols-2 sm:gap-4 md:grid-cols-4">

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

              <div className="mx-auto flex h-11 w-11 items-center justify-center rounded-full bg-orange-100 text-lg text-orange-500 transition-all duration-300 hover:scale-110 sm:h-12 sm:w-12 sm:text-xl">
                {item.symbol}
              </div>

              <h3 className="mt-3 text-sm font-bold text-gray-800 sm:mt-4">
                {item.title}
              </h3>

              <p className="mt-2 text-xs leading-5 text-gray-500">
                {item.text}
              </p>

            </div>

          ))}

        </div>
      </section>

      {/* =====================================================
          EXPLORE MORE
      ===================================================== */}

      <section className="mx-auto max-w-7xl px-3 pb-8 sm:px-4 sm:pb-12">

        <div
          className={`rounded-xl bg-white px-4 py-8 text-center shadow-sm transition-all duration-700 hover:shadow-md sm:rounded-2xl sm:px-6 sm:py-10 ${
            visible
              ? "translate-y-0 opacity-100"
              : "translate-y-5 opacity-0"
          }`}
        >

          <p className="text-xs font-bold uppercase tracking-widest text-orange-500 sm:text-sm">
            Hassan Tech Store
          </p>

          <h2 className="mt-3 text-2xl font-black text-gray-800 sm:text-3xl">
            Discover More Products
          </h2>

          <p className="mx-auto mt-3 max-w-xl text-sm leading-6 text-gray-500">
            Browse our complete collection and find the products
            you are looking for.
          </p>

          <NavLink
            to="/products"
            className="mt-5 inline-block rounded-full bg-orange-500 px-6 py-3 text-xs font-bold text-white transition-all duration-300 hover:-translate-y-1 hover:bg-orange-600 hover:shadow-lg active:translate-y-0 sm:mt-6 sm:px-8 sm:text-sm"
          >
            Explore Products
          </NavLink>

        </div>
      </section>

    </main>
  );
}

export default App;