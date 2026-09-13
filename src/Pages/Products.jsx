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

  const imageList = [
    "/image.png",
    "/image copy.png",
    "/image copy 4.png",
    "/image copy 5.png",
    "/image copy 6.png",
    "/image copy 7.png",
    "/image copy 10.png",
    "/image copy 11.png",
    "/image copy 8.png",
    "/image copy 12.png",
    "/image copy 13.png",
    "/image copy 14.png",
    "/image copy 15.png",
    "/image copy 16.png",
    "/image copy 53.png",
    "/image copy 17.png",
    "/image copy 18.png",
    "/image copy 19.png",
    "/image copy 25.png",
    "/image copy 52.png",
    "/image copy 20.png",
    "/image copy 21.png",
    "/image copy 22.png",
    "/image copy 23.png",
    "/image copy 24.png",
    "/image copy 26.png",
    "/image copy 27.png",
    "/image copy 29.png",
    "/image copy 28.png",
    "/image copy 33.png",
    "/image copy 35.png",
    "/image copy 31.png",
    "/image copy 32.png",
    "/image copy 37.png",
    "/image copy 34.png",
    "/image copy 38.png",
    "/image copy 40.png",
    "/image copy 41.png",
    "/image copy 42.png",
    "/image copy 39.png",
    "/image copy 43.png",
    "/image copy 3.png",
    "/image copy 44.png",
    "/image copy 45.png",
    "/image copy 46.png",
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

  const prices = [
    329999, // Samsung Galaxy S25 Ultra
    499999, // iPhone 17 Pro Max
    299999, // Google Pixel 10 Pro
    229999, // OnePlus 13
    299999, // Xiaomi 15 Ultra
    249999, // Oppo Find X8 Pro
    219999, // Vivo X200 Pro
    169999, // Realme GT 7 Pro

    249999, // Gaming Laptop
    189999, // HP EliteBook Laptop
    169999, // Dell Inspiron Laptop
    199999, // Lenovo ThinkPad Laptop
    399999, // ASUS ROG Gaming Laptop
    279999, // Acer Nitro Gaming Laptop

    399999, // MacBook Air M4
    549999, // MacBook Pro M4

    239999, // RTX 5070 Graphics Card
    449999, // RTX 5080 Graphics Card
    229999, // AMD Radeon RX 9070
    399999, // Gaming PC

    8999, // Mechanical Gaming Keyboard
    4999, // RGB Gaming Mouse
    12999, // Wireless Gaming Headset
    9999, // Gaming Controller

    129999, // 4K Smart LED TV
    109999, // Samsung Smart TV
    249999, // LG OLED TV
    199999, // Sony Bravia TV

    14999, // Bluetooth Speaker
    49999, // Home Theater System
    9999, // Wireless Headphones
    7999, // Premium Wireless Earbuds

    12999, // Smart Watch
    6999, // Fitness Smart Band

    89999, // Digital Camera
    149999, // DSLR Camera
    199999, // Mirrorless Camera

    6999, // Power Bank 20000mAh
    3999, // Fast Charger
    1999, // USB Type-C Cable
    4999, // Wireless Charger

    59999, // Tablet
    44999, // Android Tablet
    199999, // iPad Air
    349999, // iPad Pro
  ];

  const products = productNames.map((name, index) => {
    const price = prices[index];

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

      imageURL: imageList[index % imageList.length],

      images: [
        imageList[index % imageList.length],
      ],
    };
  });

  const filteredProducts = products.filter((product) =>
    product.name
      .toLowerCase()
      .includes(searchQuery.trim().toLowerCase())
  );

  return (
    <main className="min-h-screen bg-gray-100">
      <section
        className={`bg-white shadow-sm transition-all duration-700 ease-out ${
          visible
            ? "translate-y-0 opacity-100"
            : "translate-y-5 opacity-0"
        }`}
      >
        <div className="mx-auto max-w-7xl px-4 py-8">
          <p className="text-sm font-bold tracking-widest text-orange-500">
            HASSAN TECH STORE
          </p>

          <h1 className="mt-2 text-3xl font-black text-gray-800">
            All Products
          </h1>

          <p className="mt-2 text-sm text-gray-500">
            Discover products, amazing deals and premium quality items.
          </p>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-4 py-7">
        {searchQuery && (
          <div
            className={`mb-6 rounded-xl bg-white p-5 shadow-sm transition-all duration-700 ease-out ${
              visible
                ? "translate-y-0 opacity-100"
                : "translate-y-5 opacity-0"
            }`}
          >
            <p className="text-sm text-gray-500">
              Search results for:
            </p>

            <h2 className="mt-1 text-xl font-black text-gray-800">
              "{searchQuery}"
            </h2>
          </div>
        )}

        <div
          className={`mb-6 flex flex-wrap items-center justify-between gap-3 transition-all duration-700 ease-out ${
            visible
              ? "translate-y-0 opacity-100"
              : "translate-y-5 opacity-0"
          }`}
        >
          <h2 className="text-xl font-bold text-gray-800">
            {searchQuery ? "Search Results" : "Products"}
          </h2>

          <span className="rounded-full bg-orange-100 px-4 py-2 text-sm font-semibold text-orange-600 transition-all duration-300 hover:scale-105">
            {filteredProducts.length}{" "}
            {filteredProducts.length === 1 ? "Product" : "Products"}
          </span>
        </div>

        {filteredProducts.length === 0 ? (
          <div
            className={`rounded-2xl bg-white px-6 py-16 text-center shadow-sm transition-all duration-700 ease-out ${
              visible
                ? "translate-y-0 opacity-100"
                : "translate-y-5 opacity-0"
            }`}
          >
            <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-full bg-orange-100 text-2xl font-black text-orange-500">
              !
            </div>

            <h2 className="mt-5 text-2xl font-black text-gray-800">
              Result not found
            </h2>

            <p className="mx-auto mt-2 max-w-md text-sm leading-6 text-gray-500">
              We couldn't find any product matching "{searchQuery}".
              Please try another product name.
            </p>
          </div>
        ) : (
          <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 xl:grid-cols-6">
            {filteredProducts.map((product, index) => (
              <div
                key={product.id}
                className={`transition-all duration-700 ease-out ${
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