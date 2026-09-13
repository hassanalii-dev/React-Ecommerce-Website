// Navbar.jsx

import { NavLink, useNavigate } from "react-router";
import { useState } from "react";

function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [search, setSearch] = useState("");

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
    `rounded-lg px-4 py-2 text-sm font-semibold transition-all duration-300 ${
      isActive
        ? "bg-orange-700 text-white shadow-sm"
        : "text-white hover:bg-orange-600 hover:-translate-y-0.5"
    }`;

  return (
    <nav className="sticky top-0 z-50 bg-orange-500 shadow-md">
      <div className="mx-auto flex max-w-7xl items-center justify-between px-4 py-4">

        {/* PREMIUM BRAND */}

        <NavLink
          to="/home"
          onClick={() => setMenuOpen(false)}
          className="group shrink-0 transition-all duration-300 hover:scale-[1.02]"
        >
          <div className="flex items-center gap-2.5">

           {/* Brand Icon */}

<div className="relative flex h-10 w-10 items-center justify-center overflow-hidden rounded-xl border border-white/20 bg-orange-600 shadow-lg backdrop-blur-sm transition-all duration-300 group-hover: group-hover:bg-orange-700 group-hover:shadow-xl">
  <div className="absolute -right-2 -top-2 h-6 w-6 rounded-full bg-yellow-200/20 blur-md" />

  <img
    src="/image copy 47.png"
    alt="Hassan Tech Store"
  />
</div>

            {/* Brand Text */}

            <div className="leading-none">

              <div className="text-xl font-black tracking-tight sm:text-2xl">
                <span className="text-yellow-200 transition-colors duration-300 group-hover:text-yellow-100">
                  Hassan
                </span>

                <span className="ml-1.5 text-white">
                  Tech Store
                </span>
              </div>

            </div>
          </div>
        </NavLink>

        {/* DESKTOP SEARCH */}

        <div className="hidden flex-1 px-8 md:block">
          <div className="flex overflow-hidden rounded-full bg-white shadow-sm transition-all duration-300 focus-within:shadow-lg">

            <input
              type="text"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              onKeyDown={handleKeyDown}
              placeholder="Search in Hassan Tech Store..."
              className="w-full px-5 py-3 text-sm text-gray-700 outline-none"
            />

            <button
              type="button"
              onClick={handleSearch}
              className="bg-yellow-100 px-6 text-sm font-semibold text-orange-600 transition-all duration-300 hover:bg-yellow-200"
            >
              Search
            </button>

          </div>
        </div>

        {/* DESKTOP CART */}

        <NavLink
          to="/cart"
          className="hidden rounded-full bg-white px-7 py-3 text-sm font-bold text-orange-600 shadow-lg transition-all duration-300 hover:-translate-y-0.5 hover:bg-orange-50 hover:shadow-xl md:block"
        >
          Cart
        </NavLink>

        {/* MOBILE MENU BUTTON */}

        <button
          type="button"
          onClick={() => setMenuOpen(!menuOpen)}
          aria-label="Toggle menu"
          aria-expanded={menuOpen}
          className="relative flex h-10 w-10 items-center justify-center rounded-md bg-orange-600 text-white transition-all duration-300 hover:bg-orange-700 md:hidden"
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
          className={`px-4 pb-5 pt-3 transition-all duration-500 ${
            menuOpen
              ? "translate-y-0 opacity-100"
              : "-translate-y-3 opacity-0"
          }`}
        >

          {/* MOBILE SEARCH */}

          <div className="mb-4 flex overflow-hidden rounded-full bg-white shadow-sm">

            <input
              type="text"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              onKeyDown={handleKeyDown}
              placeholder="Search in Hassan Tech Store..."
              className="min-w-0 flex-1 px-4 py-3 text-sm text-gray-700 outline-none"
            />

            <button
              type="button"
              onClick={handleSearch}
              className="shrink-0 bg-yellow-100 px-4 text-sm font-semibold text-orange-600 transition-all duration-300 hover:bg-yellow-200"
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
              className="mt-2 rounded-full bg-white px-4 py-3 text-center text-sm font-bold text-orange-600 shadow-sm transition-all duration-300 hover:-translate-y-0.5 hover:bg-orange-50"
            >
              Cart
            </NavLink>

          </div>
        </div>
      </div>

      {/* DESKTOP NAVIGATION */}

      <div className="hidden border-t border-orange-400 md:block">
        <div className="mx-auto flex max-w-7xl gap-2 px-4 py-2">

          <NavLink
            to="/home"
            className={linkClass}
          >
            Home
          </NavLink>

          <NavLink
            to="/products"
            className={linkClass}
          >
            Products
          </NavLink>

          <NavLink
            to="/about"
            className={linkClass}
          >
            About
          </NavLink>

          <NavLink
            to="/contact"
            className={linkClass}
          >
            Contact
          </NavLink>

        </div>
      </div>
    </nav>
  );
}

export default Navbar;