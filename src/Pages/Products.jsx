// Products.jsx

import ProductCard from "../components/ProductCard.jsx";
import { useEffect, useState } from "react";
import { useSearchParams } from "react-router";

function Products() {
  const [visible, setVisible] = useState(false);
  const [searchParams] = useSearchParams();

  const searchQuery = searchParams.get("search") || "";

  useEffect(() => {
    setVisible(false);

    const timer = setTimeout(() => {
      setVisible(true);
    }, 50);

    return () => clearTimeout(timer);
  }, [searchQuery]);

  // Sirf finalized 25 products (name + price + image sath rakhe hain
  // taake index mismatch na ho)
  const productData = [
    { name: "Samsung Galaxy S25 Ultra", price: 329999, image: "/image.png" },
    { name: "iPhone 17 Pro Max", price: 499999, image: "/image copy.png" },
    { name: "Google Pixel 10 Pro", price: 299999, image: "/image copy 4.png" },
    { name: "OnePlus 13", price: 229999, image: "/image copy 5.png" },

    { name: "Gaming Laptop", price: 249999, image: "/image copy 8.png" },
    { name: "HP EliteBook Laptop", price: 189999, image: "/image copy 12.png" },
    { name: "Dell Inspiron Laptop", price: 169999, image: "/image copy 13.png" },
    { name: "ASUS ROG Gaming Laptop", price: 399999, image: "/image copy 15.png" },

    { name: "Wireless Gaming Headset", price: 12999, image: "/image copy 22.png" },
    { name: "Wireless Headphones", price: 9999, image: "/image copy 35.png" },
    { name: "Premium Wireless Earbuds", price: 7999, image: "/image copy 31.png" },

    { name: "Smart Watch", price: 12999, image: "/image copy 32.png" },
    { name: "Fitness Smart Band", price: 6999, image: "/image copy 37.png" },

    { name: "DSLR Camera", price: 149999, image: "/image copy 38.png" },
    { name: "Mirrorless Camera", price: 199999, image: "/image copy 40.png" },

    { name: "RTX 5070 Graphics Card", price: 239999, image: "/image copy 18.png" },
    { name: "RTX 5080 Graphics Card", price: 449999, image: "/image copy 19.png" },
    { name: "Gaming PC", price: 399999, image: "/image copy 52.png" },

    { name: "4K Smart LED TV", price: 129999, image: "/image copy 24.png" },
    { name: "LG OLED TV", price: 249999, image: "/image copy 27.png" },

    { name: "Mechanical Gaming Keyboard", price: 8999, image: "/image copy 20.png" },
    { name: "RGB Gaming Mouse", price: 4999, image: "/image copy 21.png" },
    { name: "Gaming Controller", price: 9999, image: "/image copy 23.png" },
    { name: "Fast Charger", price: 3999, image: "/image copy 42.png" },
    { name: "Wireless Charger", price: 4999, image: "/image copy 43.png" },
  ];

  const categories = [
    "Mobiles",
    "Laptops",
    "Computers",
    "Gaming",
    "Electronics",
    "Audio",
    "Smart Watches",
    "Cameras",
    "Tablets",
    "Fashion",
    "Beauty",
    "Home Appliances",
    "Furniture",
    "Sports",
    "Automotive",
    "Accessories",
  ];

  const products = productData.map((item, index) => {
    const { name, price, image } = item;

    return {
      id: index + 1,
      name,
      desc: `Premium ${name} with modern design, excellent quality and reliable performance for everyday use.`,
      price,
      rating: Number((4.1 + (index % 9) / 10).toFixed(1)),
      reviews: 50 + index * 17,

      brand: [
        "Samsung",
        "Apple",
        "Sony",
        "Xiaomi",
        "HP",
        "Dell",
        "Lenovo",
        "ASUS",
        "TechPro",
        "SmartTech",
      ][index % 10],

      category: categories[index % categories.length],

      color: [
        "Black",
        "White",
        "Silver",
        "Blue",
        "Gray",
      ][index % 5],

      storage:
        index % 3 === 0
          ? "256GB"
          : index % 3 === 1
          ? "512GB"
          : "1TB",

      warranty: "1 Year Warranty",
      delivery: "Free Delivery",
      stock: "In Stock",
      seller: "ShopHub Official Store",

      description: `Buy the ${name} from ShopHub at an attractive price. This product is designed with quality materials and modern technology. It offers excellent performance, reliable build quality and a premium user experience. Perfect for personal use, work, entertainment and everyday activities.`,

      specifications: [
        "Premium Build Quality",
        "Modern Design",
        "High Performance",
        "Easy to Use",
        "Energy Efficient",
        "Long Lasting",
        "Reliable Performance",
        "ShopHub Verified Product",
      ],

      imageURL: image,

      images: [image],
    };
  });

  const filteredProducts = products.filter((product) =>
    product.name
      .toLowerCase()
      .includes(searchQuery.trim().toLowerCase())
  );

  return (
    <main className="min-h-screen overflow-x-hidden bg-gray-100">
      <section
        className={`bg-white shadow-sm transition-all duration-700 ease-out ${
          visible
            ? "translate-y-0 opacity-100"
            : "translate-y-5 opacity-0"
        }`}
      >
        <div className="mx-auto max-w-7xl px-3 py-6 sm:px-4 sm:py-8">
          <p className="text-xs font-bold tracking-widest text-orange-500 sm:text-sm">
            HASSAN TECH STORE
          </p>

          <h1 className="mt-2 text-2xl font-black text-gray-800 sm:text-3xl">
            All Products
          </h1>

          <p className="mt-2 max-w-2xl text-sm leading-6 text-gray-500">
            Discover products, amazing deals and premium quality items.
          </p>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-3 py-6 sm:px-4 sm:py-7">
        {searchQuery && (
          <div
            className={`mb-5 rounded-xl bg-white p-4 shadow-sm transition-all duration-700 ease-out sm:mb-6 sm:p-5 ${
              visible
                ? "translate-y-0 opacity-100"
                : "translate-y-5 opacity-0"
            }`}
          >
            <p className="text-xs text-gray-500 sm:text-sm">
              Search results for:
            </p>

            <h2 className="mt-1 break-words text-lg font-black text-gray-800 sm:text-xl">
              "{searchQuery}"
            </h2>
          </div>
        )}

        <div
          className={`mb-5 flex flex-wrap items-center justify-between gap-3 transition-all duration-700 ease-out sm:mb-6 ${
            visible
              ? "translate-y-0 opacity-100"
              : "translate-y-5 opacity-0"
          }`}
        >
          <h2 className="text-lg font-bold text-gray-800 sm:text-xl">
            {searchQuery ? "Search Results" : "Products"}
          </h2>

          <span className="rounded-full bg-orange-100 px-3 py-1.5 text-xs font-semibold text-orange-600 transition-all duration-300 hover:scale-105 sm:px-4 sm:py-2 sm:text-sm">
            {filteredProducts.length}{" "}
            {filteredProducts.length === 1 ? "Product" : "Products"}
          </span>
        </div>

        {filteredProducts.length === 0 ? (
          <div
            className={`rounded-2xl bg-white px-4 py-12 text-center shadow-sm transition-all duration-700 ease-out sm:px-6 sm:py-16 ${
              visible
                ? "translate-y-0 opacity-100"
                : "translate-y-5 opacity-0"
            }`}
          >
            <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-full bg-orange-100 text-xl font-black text-orange-500 sm:h-16 sm:w-16 sm:text-2xl">
              !
            </div>

            <h2 className="mt-4 text-xl font-black text-gray-800 sm:mt-5 sm:text-2xl">
              Result not found
            </h2>

            <p className="mx-auto mt-2 max-w-md text-sm leading-6 text-gray-500">
              We couldn't find any product matching "{searchQuery}".
              Please try another product name.
            </p>
          </div>
        ) : (
          <div className="grid grid-cols-2 gap-2.5 sm:grid-cols-3 sm:gap-4 md:grid-cols-4 lg:grid-cols-5 xl:grid-cols-6">
            {filteredProducts.map((product, index) => (
              <div
                key={product.id}
                className={`min-w-0 transition-all duration-700 ease-out ${
                  visible
                    ? "translate-y-0 opacity-100"
                    : "translate-y-6 opacity-0"
                }`}
                style={{
                  transitionDelay: `${index * 70}ms`,
                }}
              >
                <ProductCard
                  product={product}
                  index={index}
                />
              </div>
            ))}
          </div>
        )}
      </section>
    </main>
  );
}

export default Products;