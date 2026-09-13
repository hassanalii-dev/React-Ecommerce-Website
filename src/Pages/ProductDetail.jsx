// ProductDetail.jsx

import { useEffect, useState } from "react";
import { useParams, NavLink } from "react-router";

function ProductDetail() {
  const { id } = useParams();

  const [visible, setVisible] = useState(false);
  const [quantity, setQuantity] = useState(1);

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
    "Hassan Tech Store",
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
    const mainImage = imageList[index % imageList.length];

    return {
      id: index + 1,
      name,
      price,

      rating: Number(
        (4.1 + (index % 9) / 10).toFixed(1)
      ),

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
        "Dark Gray",
        "Orange",
        "Black",
        "Black",
        "Black",
        "Black",
        "Gold",
        "Black",
        "Black",
        "Silver",
        "Black",
        "Black",
        "Black",
        "Black",
        "White",
        "Black",
        "Black",
        "Black",
        "Black",
        "Black",
        "Black",
        "Black",
        "Black",
        "Black",
        "Black",
        "Black",
        "Silver",
        "Black",
        "Black",
        "Black",
        "Black",
        "Black",
        "Black",
        "Black",
        "Black",
        "Black",
        "Black",
        "Black",
        "Black",
        "Black",
        "Black",
        "Black",
        "Silver",
        "Space Gray",
        "Silver",
      ][index],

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

      imageURL: mainImage,
      images: [mainImage],
    };
  });

  const product = products.find(
    (item) => item.id === Number(id)
  );

  const [selectedImage, setSelectedImage] = useState(
    product?.imageURL
  );

  useEffect(() => {
    const timer = setTimeout(() => setVisible(true), 50);

    return () => clearTimeout(timer);
  }, []);

  useEffect(() => {
    setSelectedImage(product?.imageURL);
    setQuantity(1);
  }, [product?.imageURL]);

  if (!product) {
    return (
      <main className="flex min-h-screen items-center justify-center bg-gray-100 px-4">
        <div className="rounded-xl bg-white p-10 text-center shadow-lg transition-all duration-500 hover:shadow-xl">
          <h1 className="text-3xl font-black text-gray-800">
            Product Not Found
          </h1>

          <p className="mt-3 text-gray-500">
            The product you are looking for does not exist.
          </p>

          <NavLink
            to="/products"
            className="mt-6 inline-block rounded bg-orange-500 px-6 py-3 font-bold text-white transition-all duration-300 hover:-translate-y-0.5 hover:bg-orange-600 hover:shadow-md"
          >
            Back to Products
          </NavLink>
        </div>
      </main>
    );
  }

  return (
    <main className="min-h-screen bg-gray-100">
      <section className="mx-auto max-w-7xl px-4 py-8">
        <div
          className={`grid gap-6 transition-all duration-700 ease-out lg:grid-cols-2 ${
            visible
              ? "translate-y-0 opacity-100"
              : "translate-y-6 opacity-0"
          }`}
        >
          <div className="rounded-xl bg-white p-5 shadow-sm transition-all duration-500 hover:shadow-md">
            <div className="flex h-[430px] items-center justify-center overflow-hidden rounded-lg bg-gray-50">
              <img
                src={selectedImage}
                alt={product.name}
                className="h-full w-full object-contain p-8 transition-all duration-500 ease-out hover:scale-105"
              />
            </div>

            <div className="mt-4 grid grid-cols-1 gap-3">
              {product.images.map((image, index) => (
                <button
                  key={index}
                  onClick={() => setSelectedImage(image)}
                  className={`flex h-28 items-center justify-center overflow-hidden rounded-lg border-2 bg-gray-50 transition-all duration-300 hover:-translate-y-0.5 ${
                    selectedImage === image
                      ? "border-orange-500 shadow-sm"
                      : "border-gray-200 hover:border-orange-300"
                  }`}
                >
                  <img
                    src={image}
                    alt={product.name}
                    className="h-full w-full object-contain p-2 transition-transform duration-300 hover:scale-105"
                  />
                </button>
              ))}
            </div>
          </div>

          <div
            className="rounded-xl bg-white p-6 shadow-sm transition-all duration-500 hover:shadow-md"
            style={{ transitionDelay: "100ms" }}
          >
            <p className="text-sm font-semibold text-orange-500">
              {product.category}
            </p>

            <h1 className="mt-2 text-2xl font-black leading-tight text-gray-800 md:text-3xl">
              {product.name}
            </h1>

            <div className="mt-4 flex flex-wrap items-center gap-4">
              <span className="text-yellow-500">
                ★ {product.rating}
              </span>

              <span className="text-sm text-gray-400">
                {product.reviews} Reviews
              </span>

              <span className="text-sm font-semibold text-green-600">
                {product.stock}
              </span>
            </div>

            <div className="mt-6 rounded-lg bg-orange-50 p-5 transition-all duration-300 hover:bg-orange-100">
              <span className="text-3xl font-black text-orange-500">
                Rs. {product.price.toLocaleString()}
              </span>
            </div>

            <div className="mt-6 space-y-3 border-y border-gray-100 py-5">
              <div className="flex justify-between gap-4">
                <span className="text-sm text-gray-500">
                  Brand
                </span>

                <span className="text-sm font-semibold text-gray-800">
                  {product.brand}
                </span>
              </div>

              <div className="flex justify-between gap-4">
                <span className="text-sm text-gray-500">
                  Color
                </span>

                <span className="text-sm font-semibold text-gray-800">
                  {product.color}
                </span>
              </div>

              <div className="flex justify-between gap-4">
                <span className="text-sm text-gray-500">
                  Storage
                </span>

                <span className="text-sm font-semibold text-gray-800">
                  {product.storage}
                </span>
              </div>

              <div className="flex justify-between gap-4">
                <span className="text-sm text-gray-500">
                  Warranty
                </span>

                <span className="text-sm font-semibold text-gray-800">
                  {product.warranty}
                </span>
              </div>

              <div className="flex justify-between gap-4">
                <span className="text-sm text-gray-500">
                  Delivery
                </span>

                <span className="text-sm font-semibold text-green-600">
                  {product.delivery}
                </span>
              </div>
            </div>

            <div className="mt-6">
              <p className="mb-3 text-sm font-bold text-gray-700">
                Quantity
              </p>

              <div className="flex items-center">
                <button
                  onClick={() =>
                    setQuantity((q) => Math.max(1, q - 1))
                  }
                  className="h-10 w-10 rounded-l border border-gray-300 bg-gray-100 text-lg font-bold text-gray-700 transition-all duration-200 hover:bg-gray-200 active:scale-95"
                >
                  -
                </button>

                <span className="flex h-10 w-14 items-center justify-center border-y border-gray-300 bg-white font-semibold">
                  {quantity}
                </span>

                <button
                  onClick={() =>
                    setQuantity((q) => q + 1)
                  }
                  className="h-10 w-10 rounded-r border border-gray-300 bg-gray-100 text-lg font-bold text-gray-700 transition-all duration-200 hover:bg-gray-200 active:scale-95"
                >
                  +
                </button>
              </div>
            </div>

            <div className="mt-6 grid gap-3 sm:grid-cols-2">
              <button className="rounded-lg border-2 border-orange-500 py-3 font-bold text-orange-500 transition-all duration-300 hover:-translate-y-0.5 hover:bg-orange-50 hover:shadow-sm active:translate-y-0">
                Add to Cart
              </button>

              <button className="rounded-lg bg-orange-500 py-3 font-bold text-white transition-all duration-300 hover:-translate-y-0.5 hover:bg-orange-600 hover:shadow-lg active:translate-y-0">
                Buy Now
              </button>
            </div>
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-4 pb-8">
        <div
          className={`rounded-xl bg-white p-6 shadow-sm transition-all duration-700 ease-out hover:shadow-md ${
            visible
              ? "translate-y-0 opacity-100"
              : "translate-y-5 opacity-0"
          }`}
          style={{ transitionDelay: "150ms" }}
        >
          <h2 className="text-xl font-black text-gray-800">
            Product Description
          </h2>

          <p className="mt-4 leading-7 text-gray-600">
            {product.description}
          </p>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-4 pb-8">
        <div
          className={`rounded-xl bg-white p-6 shadow-sm transition-all duration-700 ease-out hover:shadow-md ${
            visible
              ? "translate-y-0 opacity-100"
              : "translate-y-5 opacity-0"
          }`}
          style={{ transitionDelay: "250ms" }}
        >
          <h2 className="text-xl font-black text-gray-800">
            Specifications
          </h2>

          <div className="mt-5 grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
            {product.specifications.map(
              (specification, index) => (
                <div
                  key={index}
                  className="rounded-lg bg-gray-50 p-4 text-sm font-semibold text-gray-700 transition-all duration-300 hover:-translate-y-0.5 hover:bg-orange-50 hover:text-gray-800"
                >
                  {specification}
                </div>
              )
            )}
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-4 pb-10">
        <div
          className={`rounded-xl bg-white p-6 shadow-sm transition-all duration-700 ease-out hover:shadow-md ${
            visible
              ? "translate-y-0 opacity-100"
              : "translate-y-5 opacity-0"
          }`}
          style={{ transitionDelay: "350ms" }}
        >
          <h2 className="text-xl font-black text-gray-800">
            Seller Information
          </h2>

          <div className="mt-4 flex flex-wrap items-center justify-between gap-4">
            <div>
              <p className="font-bold text-gray-800">
                {product.seller}
              </p>

              <p className="mt-1 text-sm text-gray-500">
                Trusted ShopHub Seller
              </p>
            </div>

            <span className="rounded-full bg-green-100 px-4 py-2 text-sm font-semibold text-green-600 transition-all duration-300 hover:scale-105">
              Verified Seller
            </span>
          </div>
        </div>
      </section>
    </main>
  );
}

export default ProductDetail;