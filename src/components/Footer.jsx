// Footer.jsx

import { NavLink } from "react-router";

function Footer() {
  return (
    <footer className="bg-gray-900 text-white">

      {/* FOOTER CONTENT */}

      <div className="mx-auto grid max-w-7xl grid-cols-1 gap-8 px-4 py-10 sm:grid-cols-2 sm:gap-10 md:grid-cols-3 md:py-12">

        {/* BRAND */}

        <div className="text-center sm:text-left">

          <div className="flex items-center justify-center gap-3 sm:justify-start">

            {/* LOGO */}

            <div className="relative flex h-10 w-10 shrink-0 items-center justify-center overflow-hidden rounded-xl bg-orange-600 shadow-lg transition-all duration-300 hover:rotate-3 hover:bg-orange-700 hover:shadow-xl">

              <img
                src="/image copy 47.png"
                alt="Hassan Tech Store"
              />

            </div>

            {/* BRAND NAME */}

            <h2 className="text-xl font-black leading-tight sm:text-2xl md:text-3xl">
              <span className="text-orange-500">
                Hassan
              </span>{" "}
              <span className="text-white">
                Tech Store
              </span>
            </h2>

          </div>

          {/* DESCRIPTION */}

          <p className="mx-auto mt-4 max-w-sm text-sm leading-6 text-gray-400 sm:mx-0 sm:leading-7">
            Your trusted destination for the latest technology, premium products, great prices and easy shopping.
          </p>

        </div>

        {/* QUICK LINKS */}

        <div className="text-center sm:text-left">

          <h3 className="font-bold text-white">
            Quick Links
          </h3>

          <div className="mt-4 flex flex-col items-center gap-3 text-sm text-gray-400 sm:items-start">

            {[
              ["/home", "Home"],
              ["/products", "Products"],
              ["/about", "About"],
              ["/contact", "Contact"],
            ].map(([path, name]) => (

              <NavLink
                key={path}
                to={path}
                className="transition-all duration-300 hover:translate-x-1 hover:text-orange-500"
              >
                {name}
              </NavLink>

            ))}

          </div>

        </div>

        {/* CUSTOMER SERVICE */}

        <div className="text-center sm:col-span-2 sm:text-left md:col-span-1">

          <h3 className="font-bold text-white">
            Customer Service
          </h3>

          <p className="mx-auto mt-4 max-w-sm text-sm leading-6 text-gray-400 sm:mx-0 sm:leading-7">
          We're here to help you shop with confidence. From product questions to order support, Hassan Tech Store is always ready to assist.


          </p>

        </div>

      </div>

      {/* COPYRIGHT */}

      <div className="border-t border-gray-800 px-4 py-5 text-center text-xs leading-5 text-gray-500">
        © 2026 Hassan Tech Store. All Rights Reserved.
      </div>

    </footer>
  );
}

export default Footer;