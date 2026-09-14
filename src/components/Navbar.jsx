// Navbar.jsx

import { NavLink, useNavigate } from "react-router";
import { useEffect, useState } from "react";

function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [search, setSearch] = useState("");
  const [cartCount, setCartCount] = useState(0);

  const navigate = useNavigate();

  const productNames = [
    "Samsung Galaxy S25 Ultra",
    "iPhone 17 Pro Max",
    "Google Pixel 10 Pro",
    "OnePlus 13",
    "Xiaomi 15 Ultra",
    "Oppo Find X8 Pro",
    "Vivo X200 Pro",
    "Realme GT 7 Pro",
    "Gaming Laptop",
    "HP EliteBook Laptop",
    "Dell Inspiron Laptop",
    "Lenovo ThinkPad Laptop",
    "ASUS ROG Gaming Laptop",
    "Acer Nitro Gaming Laptop",
    "MacBook Air M4",
    "MacBook Pro M4",
    "RTX 5070 Graphics Card",
    "RTX 5080 Graphics Card",
    "AMD Radeon RX 9070",
    "Gaming PC",
    "Mechanical Gaming Keyboard",
    "RGB Gaming Mouse",
    "Wireless Gaming Headset",
    "Gaming Controller",
    "4K Smart LED TV",
    "Samsung Smart TV",
    "LG OLED TV",
    "Sony Bravia TV",
    "Bluetooth Speaker",
    "Home Theater System",
    "Wireless Headphones",
    "Premium Wireless Earbuds",
    "Smart Watch",
    "Fitness Smart Band",
    "Digital Camera",
    "DSLR Camera",
    "Mirrorless Camera",
    "Power Bank 20000mAh",
    "Fast Charger",
    "USB Type-C Cable",
    "Wireless Charger",
    "Tablet",
    "Android Tablet",
    "iPad Air",
    "iPad Pro",
  ];

  // CART COUNT
  const updateCartCount = () => {
    try {
      const savedCart = JSON.parse(
        localStorage.getItem("hassanTechCart")
      ) || [];

      const totalQuantity = savedCart.reduce(
        (total, item) => total + item.quantity,
        0
      );

      setCartCount(totalQuantity);
    } catch {
      setCartCount(0);
    }
  };

  useEffect(() => {
    updateCartCount();

    const handleStorage = () => {
      updateCartCount();
    };

    window.addEventListener("storage", handleStorage);

    const interval = setInterval(updateCartCount, 300);

    return () => {
      window.removeEventListener("storage", handleStorage);
      clearInterval(interval);
    };
  }, []);

  const handleSearch = () => {
    const searchValue = search.trim();

    if (!searchValue) {
      navigate("/products");
      return;
    }

    const productExists = productNames.some((product) =>
      product.toLowerCase().includes(searchValue.toLowerCase())
    );

    navigate(
      `/products?search=${encodeURIComponent(
        productExists ? searchValue : searchValue
      )}`
    );

    setMenuOpen(false);
  };

  const handleKeyDown = (e) => {
    if (e.key === "Enter") {
      handleSearch();
    }
  };

  const linkClass = ({ isActive }) =>
    `rounded-lg px-3 py-2 text-sm font-semibold transition-all duration-300 sm:px-4 ${
      isActive
        ? "bg-orange-700 text-white shadow-sm"
        : "text-white hover:bg-orange-600 hover:-translate-y-0.5"
    }`;

  return (
    <nav className="sticky top-0 z-50 bg-orange-500 shadow-md">
      <div className="mx-auto flex max-w-7xl items-center justify-between gap-3 px-3 py-3 sm:px-4 sm:py-4">

        {/* PREMIUM BRAND */}

        <NavLink
          to="/home"
          onClick={() => setMenuOpen(false)}
          className="group min-w-0 shrink-0 transition-all duration-300 hover:scale-[1.02]"
        >
          <div className="flex items-center gap-2 sm:gap-2.5">

            <div className="relative flex h-9 w-9 shrink-0 items-center justify-center overflow-hidden rounded-xl border border-white/20 bg-orange-600 shadow-lg backdrop-blur-sm transition-all duration-300 group-hover:bg-orange-700 group-hover:shadow-xl sm:h-10 sm:w-10">

              <div className="absolute -right-2 -top-2 h-6 w-6 rounded-full bg-yellow-200/20 blur-md" />

              <img
                src="/image copy 47.png"
                alt="Hassan Tech Store"
              />

            </div>

            <div className="min-w-0 leading-none">
              <div className="whitespace-nowrap text-base font-black tracking-tight sm:text-xl md:text-2xl">

                <span className="text-yellow-200 transition-colors duration-300 group-hover:text-yellow-100">
                  Hassan
                </span>

                <span className="ml-1 text-white sm:ml-1.5">
                  Tech Store
                </span>

              </div>
            </div>

          </div>
        </NavLink>

        {/* DESKTOP SEARCH */}

        <div className="hidden min-w-0 flex-1 px-4 md:block lg:px-8">

          <div className="flex overflow-hidden rounded-full bg-white shadow-sm transition-all duration-300 focus-within:shadow-lg">

            <input
              type="text"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              onKeyDown={handleKeyDown}
              placeholder="Search in Hassan Tech Store..."
              className="w-full min-w-0 px-5 py-3 text-sm text-gray-700 outline-none"
            />

            <button
              type="button"
              onClick={handleSearch}
              className="shrink-0 bg-yellow-100 px-5 text-sm font-semibold text-orange-600 transition-all duration-300 hover:bg-yellow-200 lg:px-6"
            >
              Search
            </button>

          </div>

        </div>

        {/* DESKTOP CART */}

        <NavLink
          to="/cart"
          className="relative hidden shrink-0 rounded-full bg-white px-5 py-3 text-sm font-bold text-orange-600 shadow-lg transition-all duration-300 hover:-translate-y-0.5 hover:bg-orange-50 hover:shadow-xl md:block lg:px-7"
        >
          Cart

          {cartCount > 0 && (
            <span className="absolute -right-2 -top-2 flex h-6 min-w-6 items-center justify-center rounded-full bg-red-500 px-1.5 text-[11px] font-black text-white shadow-md">
              {cartCount > 99 ? "99+" : cartCount}
            </span>
          )}
        </NavLink>

        {/* MOBILE MENU BUTTON */}

        <button
          type="button"
          onClick={() => setMenuOpen(!menuOpen)}
          aria-label="Toggle menu"
          aria-expanded={menuOpen}
          className="relative flex h-9 w-9 shrink-0 items-center justify-center rounded-md bg-orange-600 text-white transition-all duration-300 hover:bg-orange-700 sm:h-10 sm:w-10 md:hidden"
        >
          <div className="relative h-6 w-6">

            <span
              className={`absolute left-0 top-1/2 block h-0.5 w-6 -translate-y-1/2 bg-white transition-all duration-300 ${
                menuOpen ? "rotate-45" : "-translate-y-2"
              }`}
            />

            <span
              className={`absolute left-0 top-1/2 block h-0.5 w-6 -translate-y-1/2 bg-white transition-all duration-200 ${
                menuOpen ? "opacity-0" : "opacity-100"
              }`}
            />

            <span
              className={`absolute left-0 top-1/2 block h-0.5 w-6 -translate-y-1/2 bg-white transition-all duration-300 ${
                menuOpen ? "-rotate-45" : "translate-y-2"
              }`}
            />

          </div>
        </button>

      </div>

      {/* MOBILE MENU */}

      <div
        className={`overflow-hidden border-t border-orange-400 bg-orange-500 transition-all duration-500 ease-out md:hidden ${
          menuOpen
            ? "max-h-[500px] opacity-100"
            : "max-h-0 opacity-0"
        }`}
      >

        <div
          className={`px-3 pb-5 pt-3 transition-all duration-500 sm:px-4 ${
            menuOpen
              ? "translate-y-0 opacity-100"
              : "-translate-y-3 opacity-0"
          }`}
        >

          {/* MOBILE SEARCH */}

          <div className="mb-4 flex min-w-0 overflow-hidden rounded-full bg-white shadow-sm">

            <input
              type="text"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              onKeyDown={handleKeyDown}
              placeholder="Search in Hassan Tech Store..."
              className="min-w-0 flex-1 px-3 py-3 text-sm text-gray-700 outline-none sm:px-4"
            />

            <button
              type="button"
              onClick={handleSearch}
              className="shrink-0 bg-yellow-100 px-3 text-xs font-semibold text-orange-600 transition-all duration-300 hover:bg-yellow-200 sm:px-4 sm:text-sm"
            >
              Search
            </button>

          </div>

          {/* MOBILE LINKS */}

          <div className="flex flex-col gap-1">

            {[
              ["/home", "Home"],
              ["/products", "Products"],
              ["/about", "About"],
              ["/contact", "Contact"],
            ].map(([path, name]) => (
              <NavLink
                key={path}
                to={path}
                onClick={() => setMenuOpen(false)}
                className="rounded-lg px-4 py-3 text-sm font-semibold text-white transition-all duration-300 hover:translate-x-1 hover:bg-orange-600"
              >
                {name}
              </NavLink>
            ))}

            {/* MOBILE CART */}

            <NavLink
              to="/cart"
              onClick={() => setMenuOpen(false)}
              className="relative mt-2 rounded-full bg-white px-4 py-3 text-center text-sm font-bold text-orange-600 shadow-sm transition-all duration-300 hover:-translate-y-0.5 hover:bg-orange-50"
            >
              Cart

              {cartCount > 0 && (
                <span className="ml-2 inline-flex h-5 min-w-5 items-center justify-center rounded-full bg-red-500 px-1.5 text-[10px] font-black text-white -translate-y-0.4">
                  {cartCount > 99 ? "99+" : cartCount}
                </span>
              )}
            </NavLink>

          </div>
        </div>
      </div>

      {/* DESKTOP NAVIGATION */}

      <div className="hidden border-t border-orange-400 md:block">

        <div className="mx-auto flex max-w-7xl gap-1 px-3 py-2 sm:gap-2 sm:px-4">

          <NavLink to="/home" className={linkClass}>
            Home
          </NavLink>

          <NavLink to="/products" className={linkClass}>
            Products
          </NavLink>

          <NavLink to="/about" className={linkClass}>
            About
          </NavLink>

          <NavLink to="/contact" className={linkClass}>
            Contact
          </NavLink>

        </div>

      </div>
    </nav>
  );
}

export default Navbar;