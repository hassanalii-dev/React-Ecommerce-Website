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
    329999,
    499999,
    299999,
    229999,
    299999,
    249999,
    219999,
    169999,
    249999,
    189999,
    169999,
    199999,
    399999,
    279999,
    399999,
    549999,
    239999,
    449999,
    229999,
    399999,
    8999,
    4999,
    12999,
    9999,
    129999,
    109999,
    249999,
    199999,
    14999,
    49999,
    9999,
    7999,
    12999,
    6999,
    89999,
    149999,
    199999,
    6999,
    3999,
    1999,
    4999,
    59999,
    44999,
    199999,
    349999,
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
      seller: "Hassan Tech Store Official Store",

      description: `Buy the ${name} from Hassan Tech Store at an attractive price. This product is designed with quality materials and modern technology. It offers excellent performance, reliable build quality and a premium user experience. Perfect for personal use, work, entertainment and everyday activities.`,

      specifications: [
        "Premium Build Quality",
        "Modern Design",
        "High Performance",
        "Easy to Use",
        "Energy Efficient",
        "Long Lasting",
        "Reliable Performance",
        "Hassan Tech Store Verified Product",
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
      <main className="flex min-h-screen items-center justify-center bg-gray-100 px-3 sm:px-4">
        <div className="w-full max-w-md rounded-xl bg-white p-6 text-center shadow-lg transition-all duration-500 hover:shadow-xl sm:p-10">
          <h1 className="text-2xl font-black text-gray-800 sm:text-3xl">
            Product Not Found
          </h1>

          <p className="mt-3 text-sm leading-6 text-gray-500">
            The product you are looking for does not exist.
          </p>

          <NavLink
            to="/products"
            className="mt-6 inline-block rounded bg-orange-500 px-5 py-3 text-sm font-bold text-white transition-all duration-300 hover:-translate-y-0.5 hover:bg-orange-600 hover:shadow-md sm:px-6"
          >
            Back to Products
          </NavLink>
        </div>
      </main>
    );
  }

  return (
    <main className="min-h-screen bg-gray-100">
      <section className="mx-auto max-w-7xl px-3 py-6 sm:px-4 sm:py-8">
        <div
          className={`grid gap-5 transition-all duration-700 ease-out sm:gap-6 lg:grid-cols-2 ${
            visible
              ? "translate-y-0 opacity-100"
              : "translate-y-6 opacity-0"
          }`}
        >
          <div className="rounded-xl bg-white p-3 shadow-sm transition-all duration-500 hover:shadow-md sm:p-5">
            <div className="flex h-[300px] items-center justify-center overflow-hidden rounded-lg bg-gray-50 sm:h-[380px] md:h-[430px]">
              <img
                src={selectedImage}
                alt={product.name}
                className="h-full w-full object-contain p-5 transition-all duration-500 ease-out hover:scale-105 sm:p-8"
              />
            </div>

            <div className="mt-4 grid grid-cols-1 gap-3">
              {product.images.map((image, index) => (
                <button
                  key={index}
                  onClick={() => setSelectedImage(image)}
                  className={`flex h-24 items-center justify-center overflow-hidden rounded-lg border-2 bg-gray-50 transition-all duration-300 hover:-translate-y-0.5 sm:h-28 ${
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
            className="rounded-xl bg-white p-4 shadow-sm transition-all duration-500 hover:shadow-md sm:p-6"
            style={{ transitionDelay: "100ms" }}
          >
            <p className="text-sm font-semibold text-orange-500">
              {product.category}
            </p>

            <h1 className="mt-2 text-xl font-black leading-tight text-gray-800 sm:text-2xl md:text-3xl">
              {product.name}
            </h1>

            <div className="mt-4 flex flex-wrap items-center gap-3 sm:gap-4">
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

            <div className="mt-5 rounded-lg bg-orange-50 p-4 transition-all duration-300 hover:bg-orange-100 sm:mt-6 sm:p-5">
              <span className="text-2xl font-black text-orange-500 sm:text-3xl">
                Rs. {product.price.toLocaleString()}
              </span>
            </div>

            <div className="mt-6 space-y-3 border-y border-gray-100 py-5">
              <div className="flex items-start justify-between gap-4">
                <span className="text-sm text-gray-500">
                  Brand
                </span>

                <span className="text-right text-sm font-semibold text-gray-800">
                  {product.brand}
                </span>
              </div>

              <div className="flex items-start justify-between gap-4">
                <span className="text-sm text-gray-500">
                  Color
                </span>

                <span className="text-right text-sm font-semibold text-gray-800">
                  {product.color}
                </span>
              </div>

              <div className="flex items-start justify-between gap-4">
                <span className="text-sm text-gray-500">
                  Storage
                </span>

                <span className="text-right text-sm font-semibold text-gray-800">
                  {product.storage}
                </span>
              </div>

              <div className="flex items-start justify-between gap-4">
                <span className="text-sm text-gray-500">
                  Warranty
                </span>

                <span className="text-right text-sm font-semibold text-gray-800">
                  {product.warranty}
                </span>
              </div>

              <div className="flex items-start justify-between gap-4">
                <span className="text-sm text-gray-500">
                  Delivery
                </span>

                <span className="text-right text-sm font-semibold text-green-600">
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

      <section className="mx-auto max-w-7xl px-3 pb-6 sm:px-4 sm:pb-8">
        <div
          className={`rounded-xl bg-white p-4 shadow-sm transition-all duration-700 ease-out hover:shadow-md sm:p-6 ${
            visible
              ? "translate-y-0 opacity-100"
              : "translate-y-5 opacity-0"
          }`}
          style={{ transitionDelay: "150ms" }}
        >
          <h2 className="text-lg font-black text-gray-800 sm:text-xl">
            Product Description
          </h2>

          <p className="mt-4 text-sm leading-6 text-gray-600 sm:leading-7">
            {product.description}
          </p>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-3 pb-6 sm:px-4 sm:pb-8">
        <div
          className={`rounded-xl bg-white p-4 shadow-sm transition-all duration-700 ease-out hover:shadow-md sm:p-6 ${
            visible
              ? "translate-y-0 opacity-100"
              : "translate-y-5 opacity-0"
          }`}
          style={{ transitionDelay: "250ms" }}
        >
          <h2 className="text-lg font-black text-gray-800 sm:text-xl">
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

      <section className="mx-auto max-w-7xl px-3 pb-8 sm:px-4 sm:pb-10">
        <div
          className={`rounded-xl bg-white p-4 shadow-sm transition-all duration-700 ease-out hover:shadow-md sm:p-6 ${
            visible
              ? "translate-y-0 opacity-100"
              : "translate-y-5 opacity-0"
          }`}
          style={{ transitionDelay: "350ms" }}
        >
          <h2 className="text-lg font-black text-gray-800 sm:text-xl">
            Seller Information
          </h2>

          <div className="mt-4 flex flex-col items-start justify-between gap-4 sm:flex-row sm:items-center">
            <div>
              <p className="font-bold text-gray-800">
                {product.seller}
              </p>

              <p className="mt-1 text-sm text-gray-500">
                Trusted Hassan Tech Store Seller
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