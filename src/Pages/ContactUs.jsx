// ContactUs.jsx

import { useEffect, useState } from "react";

function ContactUs() {
  const [sent, setSent] = useState(false);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const timer = setTimeout(() => setVisible(true), 50);
    return () => clearTimeout(timer);
  }, []);

  function handleSubmit(e) {
    e.preventDefault();
    setSent(true);
  }

  return (
    <main className="min-h-screen bg-gray-100 px-3 py-8 sm:px-4 sm:py-12">
      <div
        className={`mx-auto max-w-6xl transition-all duration-700 ease-out ${
          visible
            ? "translate-y-0 opacity-100"
            : "translate-y-6 opacity-0"
        }`}
      >
        <div className="mb-7 text-center sm:mb-8">
          <p className="text-xs font-bold tracking-[0.2em] text-orange-500 sm:text-sm sm:tracking-[0.25em]">
            Hassan Tech Store
          </p>

          <h1 className="mt-3 text-2xl font-black text-gray-800 sm:text-3xl md:text-4xl">
            Contact Us
          </h1>

          <p className="mx-auto mt-3 max-w-2xl text-sm leading-6 text-gray-500">
            Contact Hassan Tech Store for any questions about our products,
            orders or services.
          </p>
        </div>

        <div className="grid overflow-hidden rounded-2xl bg-white shadow-xl md:grid-cols-5">
          <div className="relative overflow-hidden bg-orange-500 p-6 text-white transition-all duration-500 sm:p-8 md:col-span-2 md:p-10">
            <div className="absolute -right-16 -top-16 h-40 w-40 rounded-full bg-white/10 transition-transform duration-700 hover:scale-125" />

            <div className="absolute -bottom-20 -left-16 h-48 w-48 rounded-full bg-white/10 transition-transform duration-700 hover:scale-125" />

            <div className="relative z-10">
              <p className="text-xs font-bold tracking-widest text-orange-100 sm:text-sm">
                Hassan Tech Store
              </p>

              <h2 className="mt-4 text-2xl font-black leading-tight sm:text-3xl">
                We are here to help.
              </h2>

              <p className="mt-4 text-sm leading-6 text-orange-50">
                Get in touch with Hassan Tech Store for product information,
                order support and other queries.
              </p>

              <div className="mt-8 space-y-5 sm:mt-10 sm:space-y-6">
                <div className="break-words transition-transform duration-300 hover:translate-x-1">
                  <p className="text-xs font-semibold uppercase tracking-wider text-orange-100">
                    Email
                  </p>

                  <p className="mt-1 break-all text-sm font-semibold">
                    support@hassantechstore.com
                  </p>
                </div>

                <div className="transition-transform duration-300 hover:translate-x-1">
                  <p className="text-xs font-semibold uppercase tracking-wider text-orange-100">
                    Phone
                  </p>

                  <p className="mt-1 text-sm font-semibold">
                    +92 300 1234567
                  </p>
                </div>

                <div className="transition-transform duration-300 hover:translate-x-1">
                  <p className="text-xs font-semibold uppercase tracking-wider text-orange-100">
                    Location
                  </p>

                  <p className="mt-1 text-sm font-semibold">
                    Lahore, Pakistan
                  </p>
                </div>
              </div>
            </div>
          </div>

          <div className="p-5 sm:p-6 md:col-span-3 md:p-10">
            <div className="mb-6 sm:mb-7">
              <h2 className="text-xl font-black text-gray-800 sm:text-2xl">
                Send Us A Message
              </h2>

              <p className="mt-2 text-sm leading-6 text-gray-500">
                Fill in the details below to contact Hassan Tech Store.
              </p>
            </div>

            <form onSubmit={handleSubmit} className="space-y-5">
              <div>
                <label className="text-sm font-bold text-gray-700">
                  Name
                </label>

                <input
                  type="text"
                  placeholder="Enter your name"
                  required
                  className="mt-2 w-full rounded-lg border border-gray-200 bg-gray-50 px-4 py-3 text-sm text-gray-800 outline-none transition-all duration-300 placeholder:text-gray-400 focus:border-orange-500 focus:bg-white focus:shadow-sm"
                />
              </div>

              <div>
                <label className="text-sm font-bold text-gray-700">
                  Email
                </label>

                <input
                  type="email"
                  placeholder="Enter your email"
                  required
                  className="mt-2 w-full rounded-lg border border-gray-200 bg-gray-50 px-4 py-3 text-sm text-gray-800 outline-none transition-all duration-300 placeholder:text-gray-400 focus:border-orange-500 focus:bg-white focus:shadow-sm"
                />
              </div>

              <div>
                <label className="text-sm font-bold text-gray-700">
                  Message
                </label>

                <textarea
                  rows="5"
                  placeholder="Write your message..."
                  required
                  className="mt-2 w-full resize-none rounded-lg border border-gray-200 bg-gray-50 px-4 py-3 text-sm text-gray-800 outline-none transition-all duration-300 placeholder:text-gray-400 focus:border-orange-500 focus:bg-white focus:shadow-sm"
                />
              </div>

              <button
                type="submit"
                className="w-full rounded-lg bg-orange-500 py-3.5 text-sm font-bold text-white transition-all duration-300 hover:-translate-y-0.5 hover:bg-orange-600 hover:shadow-md active:translate-y-0"
              >
                Send Message
              </button>

              <div
                className={`overflow-hidden transition-all duration-500 ${
                  sent
                    ? "max-h-40 translate-y-0 opacity-100"
                    : "max-h-0 translate-y-2 opacity-0"
                }`}
              >
                <div className="rounded-lg border border-green-200 bg-green-50 p-4 text-center">
                  <p className="text-sm font-bold text-green-600">
                    Message sent successfully!
                  </p>

                  <p className="mt-1 text-xs text-green-500">
                    Thank you for contacting Hassan Tech Store.
                  </p>
                </div>
              </div>
            </form>
          </div>
        </div>
      </div>
    </main>
  );
}

export default ContactUs;