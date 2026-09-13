// About.jsx

import { useEffect, useState } from "react";

function About() {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const timer = setTimeout(() => setVisible(true), 50);
    return () => clearTimeout(timer);
  }, []);

  const features = [
    {
      number: "01",
      title: "Quality Products",
      text: "Explore a wide range of useful products selected for quality, performance and everyday needs.",
    },
    {
      number: "02",
      title: "Great Prices",
      text: "Shop your favorite products at competitive prices with convenient options for different budgets.",
    },
    {
      number: "03",
      title: "Easy Shopping",
      text: "Enjoy a clean and simple shopping experience with easy product browsing and detailed product information.",
    },
  ];

  return (
    <main className="min-h-screen bg-gray-100 px-3 py-6 sm:px-4 sm:py-10">
      <div
        className={`mx-auto max-w-6xl transition-all duration-700 ease-out ${
          visible
            ? "translate-y-0 opacity-100"
            : "translate-y-6 opacity-0"
        }`}
      >
        <div className="rounded-xl bg-white p-4 shadow-sm transition-all duration-500 hover:shadow-md sm:p-6 md:p-10">
          <div className="max-w-3xl">
            <p className="text-xs font-semibold tracking-wide text-orange-500 sm:text-sm">
              ABOUT HASSAN TECH STORE
            </p>

            <h1 className="mt-3 text-2xl font-black leading-tight text-gray-800 sm:text-3xl md:text-4xl">
              Your Online Technology Store
            </h1>

            <p className="mt-5 text-sm leading-6 text-gray-600 sm:leading-7 md:text-base">
              Hassan Tech Store is a modern online shopping store designed
              to make everyday technology shopping simple and convenient.
              Browse a wide range of products, explore product details and
              find everything you need in one place.
            </p>
          </div>

          <div className="mt-8 grid gap-4 sm:mt-10 sm:gap-5 md:grid-cols-3">
            {features.map((feature, index) => (
              <div
                key={feature.number}
                style={{
                  transitionDelay: `${150 + index * 100}ms`,
                }}
                className={`group rounded-lg border border-gray-100 bg-gray-50 p-5 transition-all duration-500 hover:-translate-y-1 hover:bg-white hover:shadow-md sm:p-6 ${
                  visible
                    ? "translate-y-0 opacity-100"
                    : "translate-y-5 opacity-0"
                }`}
              >
                <div className="mb-5 flex h-10 w-10 items-center justify-center rounded bg-orange-100 font-bold text-orange-500 transition-all duration-300 group-hover:scale-110">
                  {feature.number}
                </div>

                <h2 className="text-base font-bold text-gray-800 sm:text-lg">
                  {feature.title}
                </h2>

                <p className="mt-3 text-sm leading-6 text-gray-500">
                  {feature.text}
                </p>
              </div>
            ))}
          </div>

          <div
            style={{ transitionDelay: "450ms" }}
            className={`mt-8 rounded-lg bg-orange-50 p-5 transition-all duration-500 hover:bg-orange-100/70 sm:mt-10 sm:p-6 ${
              visible
                ? "translate-y-0 opacity-100"
                : "translate-y-5 opacity-0"
            }`}
          >
            <h2 className="text-lg font-bold text-gray-800 sm:text-xl">
              Why Hassan Tech Store?
            </h2>

            <p className="mt-3 text-sm leading-6 text-gray-600 sm:leading-7">
              Hassan Tech Store brings products, prices and useful information
              together in one simple platform. Our goal is to provide a smooth
              and enjoyable shopping experience for every customer.
            </p>
          </div>
        </div>
      </div>
    </main>
  );
}

export default About;