import { useEffect, useState } from "react";
import { useParams, NavLink } from "react-router";

function ProductDetail() {
  const { id } = useParams();

  const [visible, setVisible] = useState(false);
  const [quantity, setQuantity] = useState(1);
  const [addedToCart, setAddedToCart] = useState(false);

  const addToCart = (goToCart = false) => {
    try {
      const savedCart =
        JSON.parse(localStorage.getItem("hassanTechCart")) || [];

      const existingProduct = savedCart.find(
        (item) => item.id === product.id
      );

      let updatedCart;

      if (existingProduct) {
        updatedCart = savedCart.map((item) =>
          item.id === product.id
            ? {
                ...item,
                quantity: item.quantity + quantity,
              }
            : item
        );
      } else {
        updatedCart = [
          ...savedCart,
          {
            id: product.id,
            name: product.name,
            price: product.price,
            image: product.imageURL,
            quantity: quantity,
          },
        ];
      }

      localStorage.setItem(
        "hassanTechCart",
        JSON.stringify(updatedCart)
      );

      window.dispatchEvent(new Event("cartUpdated"));

      if (goToCart) {
        window.location.href = "/cart";
      } else {
        setAddedToCart(true);

        setTimeout(() => {
          setAddedToCart(false);
        }, 1000);
      }
    } catch (error) {
      console.error("Cart error:", error);
    }
  };

  // Sirf finalized 25 products — Products.jsx ke sath order/IDs match karte hain
  const productData = [
    {
      name: "Samsung Galaxy S25 Ultra",
      price: 329999,
      image: "/image.png",
      brand: "Samsung",
      color: "Dark Gray",
      storage: "256GB",
      specifications: [
        "Display: 6.9-inch Dynamic AMOLED 2X",
        "Processor: Snapdragon 8 Elite",
        "RAM: 12GB",
        "Storage: 256GB",
        "Camera: 200MP Main Camera",
        "Battery: 5000mAh",
        "Connectivity: 5G, Wi-Fi 7, Bluetooth",
        "Security: Ultrasonic Fingerprint + Face Recognition",
        "Refresh Rate: 120Hz",
        "S Pen: Supported",
      ],
    },
    {
      name: "iPhone 17 Pro Max",
      price: 499999,
      image: "/image copy.png",
      brand: "Apple",
      color: "Orange",
      storage: "512GB",
      specifications: [
        "Display: 6.9-inch Super Retina XDR",
        "Chip: Apple A19 Pro",
        "RAM: 12GB",
        "Storage: 512GB",
        "Camera: 48MP Triple Camera System",
        "Battery: All-Day Battery",
        "Connectivity: 5G, Wi-Fi, Bluetooth",
        "Security: Face ID",
        "Refresh Rate: 120Hz ProMotion",
        "Operating System: iOS",
      ],
    },
    {
      name: "Google Pixel 10 Pro",
      price: 299999,
      image: "/image copy 4.png",
      brand: "Google",
      color: "Black",
      storage: "256GB",
      specifications: [
        "Display: 6.3-inch OLED",
        "Processor: Google Tensor",
        "RAM: 12GB",
        "Storage: 256GB",
        "Camera: 50MP Main Camera",
        "Battery: High-Capacity Battery",
        "Connectivity: 5G, Wi-Fi, Bluetooth",
        "Security: Face Unlock + Fingerprint",
        "Refresh Rate: 120Hz",
        "Operating System: Android",
      ],
    },
    {
      name: "OnePlus 13",
      price: 229999,
      image: "/image copy 5.png",
      brand: "OnePlus",
      color: "Black",
      storage: "256GB",
      specifications: [
        "Display: 6.82-inch AMOLED",
        "Processor: Snapdragon 8 Elite",
        "RAM: 12GB",
        "Storage: 256GB",
        "Camera: 50MP Triple Camera",
        "Battery: 6000mAh",
        "Charging: 100W Fast Charging",
        "Connectivity: 5G, Wi-Fi, Bluetooth",
        "Security: In-Display Fingerprint",
        "Refresh Rate: 120Hz",
      ],
    },
    {
      name: "Gaming Laptop",
      price: 249999,
      image: "/image copy 8.png",
      brand: "Various Brands",
      color: "Black",
      storage: "512GB",
      specifications: [
        "Display: 15.6-inch Full HD",
        "Processor: Intel Core i7",
        "RAM: 16GB",
        "Storage: 512GB SSD",
        "Graphics: NVIDIA GeForce RTX",
        "Refresh Rate: 144Hz",
        "Keyboard: RGB Gaming Keyboard",
        "Operating System: Windows 11",
        "Connectivity: Wi-Fi 6, Bluetooth",
        "Cooling: Dual Fan Cooling",
      ],
    },
    {
      name: "HP EliteBook Laptop",
      price: 189999,
      image: "/image copy 12.png",
      brand: "HP",
      color: "Silver",
      storage: "512GB",
      specifications: [
        "Display: 14-inch Full HD",
        "Processor: Intel Core i7",
        "RAM: 16GB",
        "Storage: 512GB SSD",
        "Graphics: Intel Integrated Graphics",
        "Keyboard: Backlit Keyboard",
        "Camera: HD Webcam",
        "Operating System: Windows 11 Pro",
        "Connectivity: Wi-Fi 6, Bluetooth",
        "Security: Fingerprint Reader",
      ],
    },
    {
      name: "Dell Inspiron Laptop",
      price: 169999,
      image: "/image copy 13.png",
      brand: "Dell",
      color: "Black",
      storage: "512GB",
      specifications: [
        "Display: 15.6-inch Full HD",
        "Processor: Intel Core i5",
        "RAM: 16GB",
        "Storage: 512GB SSD",
        "Graphics: Intel Iris Graphics",
        "Camera: HD Webcam",
        "Keyboard: Full-Size Keyboard",
        "Operating System: Windows 11",
        "Connectivity: Wi-Fi 6, Bluetooth",
        "Audio: Stereo Speakers",
      ],
    },
    {
      name: "ASUS ROG Gaming Laptop",
      price: 399999,
      image: "/image copy 15.png",
      brand: "ASUS",
      color: "Black",
      storage: "1TB",
      specifications: [
        "Display: 16-inch QHD",
        "Processor: Intel Core i9",
        "RAM: 32GB",
        "Storage: 1TB SSD",
        "Graphics: NVIDIA GeForce RTX",
        "Refresh Rate: 240Hz",
        "Keyboard: RGB Gaming Keyboard",
        "Cooling: Advanced Cooling System",
        "Operating System: Windows 11",
        "Connectivity: Wi-Fi 6E, Bluetooth",
      ],
    },
    {
      name: "Wireless Gaming Headset",
      price: 12999,
      image: "/image copy 22.png",
      brand: "Various Brands",
      color: "Black",
      storage: null,
      specifications: [
        "Connection: 2.4GHz Wireless",
        "Audio: Surround Sound",
        "Microphone: Noise-Cancelling Microphone",
        "Drivers: 40mm Audio Drivers",
        "Battery: Long Battery Life",
        "Headband: Adjustable Headband",
        "Latency: Low-Latency Audio",
        "Charging: USB-C",
        "Controls: On-Headset Controls",
        "Use: Gaming and Multimedia",
      ],
    },
    {
      name: "Wireless Headphones",
      price: 9999,
      image: "/image copy 35.png",
      brand: "Various Brands",
      color: "Black",
      storage: null,
      specifications: [
        "Noise Cancellation: Active Noise Cancellation",
        "Bluetooth: Bluetooth 5.3",
        "Audio: High Quality Audio",
        "Drivers: 40mm Drivers",
        "Battery: Long Battery Life",
        "Microphone: Built-in Microphone",
        "Charging: USB-C",
        "Cushions: Comfortable Ear Cushions",
        "Connection: Wireless",
        "Use: Music, Calls and Entertainment",
      ],
    },
    {
      name: "Premium Wireless Earbuds",
      price: 7999,
      image: "/image copy 31.png",
      brand: "Various Brands",
      color: "Black",
      storage: null,
      specifications: [
        "Noise Cancellation: Active Noise Cancellation",
        "Bluetooth: Bluetooth 5.3",
        "Audio: Premium Sound Quality",
        "Controls: Touch Controls",
        "Case: Wireless Charging Case",
        "Microphones: Multiple Microphones",
        "Gaming: Low Latency Mode",
        "Water Resistance: Supported",
        "Connection: True Wireless",
        "Use: Music, Calls and Gaming",
      ],
    },
    {
      name: "Smart Watch",
      price: 12999,
      image: "/image copy 32.png",
      brand: "Various Brands",
      color: "Black",
      storage: null,
      specifications: [
        "Display: AMOLED Touch Display",
        "Health: Heart Rate Monitoring",
        "Health: Blood Oxygen Monitoring",
        "Health: Sleep Tracking",
        "Connectivity: Bluetooth",
        "Sports: Multiple Sports Modes",
        "Water Resistance: Supported",
        "Battery: Long Battery Life",
        "Controls: Touchscreen",
        "Features: Smart Notifications",
      ],
    },
    {
      name: "Fitness Smart Band",
      price: 6999,
      image: "/image copy 37.png",
      brand: "Various Brands",
      color: "Black",
      storage: null,
      specifications: [
        "Display: Color AMOLED",
        "Health: Heart Rate Monitoring",
        "Activity: Step Counter",
        "Health: Sleep Tracking",
        "Fitness: Workout Tracking",
        "Water Resistance: Supported",
        "Connectivity: Bluetooth",
        "Battery: Long Battery Life",
        "Controls: Touchscreen",
        "Features: Activity Notifications",
      ],
    },
    {
      name: "DSLR Camera",
      price: 149999,
      image: "/image copy 38.png",
      brand: "Various Brands",
      color: "Black",
      storage: null,
      specifications: [
        "Sensor: APS-C Image Sensor",
        "Resolution: 24MP",
        "Lens: Interchangeable Lens",
        "Viewfinder: Optical Viewfinder",
        "Video: Full HD / 4K Video",
        "Focus: Autofocus System",
        "Controls: Manual Controls",
        "Flash: External Flash Support",
        "Storage: SD Memory Card Support",
        "Use: Professional Photography",
      ],
    },
    {
      name: "Mirrorless Camera",
      price: 199999,
      image: "/image copy 40.png",
      brand: "Various Brands",
      color: "Black",
      storage: null,
      specifications: [
        "Sensor: Full-Frame Image Sensor",
        "Resolution: 24MP",
        "Lens: Interchangeable Lens",
        "Viewfinder: Electronic Viewfinder",
        "Video: 4K Video Recording",
        "Focus: Fast Autofocus",
        "Stabilization: Image Stabilization",
        "Connectivity: Wi-Fi",
        "Storage: Memory Card Support",
        "Use: Photography and Video",
      ],
    },
    {
      name: "RTX 5070 Graphics Card",
      price: 239999,
      image: "/image copy 18.png",
      brand: "NVIDIA",
      color: "Black",
      storage: null,
      specifications: [
        "Architecture: NVIDIA Blackwell",
        "VRAM: 12GB GDDR7",
        "Ray Tracing: Supported",
        "Upscaling: DLSS 4",
        "Interface: PCIe 5.0",
        "AI Cores: NVIDIA Tensor Cores",
        "Memory: High-Speed GDDR7",
        "Cooling: Advanced GPU Cooling",
        "Output: DisplayPort + HDMI",
        "Use: Gaming and AI Workloads",
      ],
    },
    {
      name: "RTX 5080 Graphics Card",
      price: 449999,
      image: "/image copy 19.png",
      brand: "NVIDIA",
      color: "Black",
      storage: null,
      specifications: [
        "Architecture: NVIDIA Blackwell",
        "VRAM: 16GB GDDR7",
        "Ray Tracing: Supported",
        "Upscaling: DLSS 4",
        "Interface: PCIe 5.0",
        "AI Cores: NVIDIA Tensor Cores",
        "Memory: High-Speed GDDR7",
        "Cooling: Advanced GPU Cooling",
        "Output: DisplayPort + HDMI",
        "Use: High-End Gaming and AI",
      ],
    },
    {
      name: "Gaming PC",
      price: 399999,
      image: "/image copy 52.png",
      brand: "Various Brands",
      color: "Black",
      storage: "1TB",
      specifications: [
        "Processor: Intel Core i7",
        "RAM: 32GB",
        "Storage: 1TB SSD",
        "Graphics: NVIDIA GeForce RTX",
        "Motherboard: High Performance Gaming Motherboard",
        "Case: RGB Gaming Case",
        "Cooling: Liquid Cooling",
        "Operating System: Windows 11",
        "Connectivity: Wi-Fi, Ethernet, Bluetooth",
        "Use: Gaming and Heavy Workloads",
      ],
    },
    {
      name: "4K Smart LED TV",
      price: 129999,
      image: "/image copy 24.png",
      brand: "Various Brands",
      color: "Black",
      storage: null,
      specifications: [
        "Display: LED Panel",
        "Resolution: 4K Ultra HD",
        "HDR: HDR Support",
        "Smart Features: Smart TV Platform",
        "HDMI: Multiple HDMI Ports",
        "Connectivity: Wi-Fi",
        "Audio: Built-in Stereo Speakers",
        "USB: USB Media Support",
        "Remote: Smart Remote Control",
        "Use: Streaming and Entertainment",
      ],
    },
    {
      name: "LG OLED TV",
      price: 249999,
      image: "/image copy 27.png",
      brand: "LG",
      color: "Silver",
      storage: null,
      specifications: [
        "Display: OLED Panel",
        "Resolution: 4K Ultra HD",
        "HDR: Dolby Vision + HDR",
        "Audio: Dolby Atmos",
        "Platform: webOS",
        "Processor: AI Picture Processor",
        "Connectivity: Wi-Fi, Bluetooth",
        "HDMI: HDMI 2.1",
        "Gaming: High Refresh Gaming Support",
        "Smart Features: Voice Control",
      ],
    },
    {
      name: "Mechanical Gaming Keyboard",
      price: 8999,
      image: "/image copy 20.png",
      brand: "Various Brands",
      color: "Black",
      storage: null,
      specifications: [
        "Switch Type: Mechanical Switches",
        "Backlight: RGB Lighting",
        "Layout: Full-Size",
        "Anti-Ghosting: Supported",
        "Key Rollover: N-Key Rollover",
        "Connection: USB Wired",
        "Controls: Dedicated Media Controls",
        "Design: Gaming Design",
        "Build: Durable Construction",
        "Compatibility: Windows, macOS",
      ],
    },
    {
      name: "RGB Gaming Mouse",
      price: 4999,
      image: "/image copy 21.png",
      brand: "Various Brands",
      color: "Black",
      storage: null,
      specifications: [
        "Sensor: High Precision Optical Sensor",
        "Lighting: RGB Lighting",
        "DPI: Adjustable DPI",
        "Buttons: Programmable Buttons",
        "Design: Ergonomic Gaming Design",
        "Connection: USB Wired",
        "Tracking: High-Speed Tracking",
        "Response: Low-Latency Response",
        "Grip: Comfortable Grip",
        "Compatibility: Windows, macOS",
      ],
    },
    {
      name: "Gaming Controller",
      price: 9999,
      image: "/image copy 23.png",
      brand: "Various Brands",
      color: "Black",
      storage: null,
      specifications: [
        "Connection: Wireless Connectivity",
        "Controls: Dual Analog Sticks",
        "Feedback: Vibration Feedback",
        "Buttons: Responsive Buttons",
        "Design: Ergonomic Design",
        "Charging: USB-C",
        "Latency: Low Latency",
        "Compatibility: PC Compatible",
        "Controls: Trigger Buttons",
        "Use: Gaming",
      ],
    },
    {
      name: "Fast Charger",
      price: 3999,
      image: "/image copy 42.png",
      brand: "Various Brands",
      color: "Black",
      storage: null,
      specifications: [
        "Charging: Fast Charging Technology",
        "Port: USB-C",
        "Power: High Power Output",
        "Protection: Overcharge Protection",
        "Protection: Overheat Protection",
        "Safety: Short Circuit Protection",
        "Design: Compact Design",
        "Compatibility: Wide Device Compatibility",
        "Input: AC Power",
        "Use: Smartphones, Tablets and Accessories",
      ],
    },
    {
      name: "Wireless Charger",
      price: 4999,
      image: "/image copy 43.png",
      brand: "Various Brands",
      color: "Black",
      storage: null,
      specifications: [
        "Technology: Qi Wireless Charging",
        "Charging: Fast Wireless Charging",
        "Indicator: LED Charging Indicator",
        "Protection: Overheat Protection",
        "Protection: Overcharge Protection",
        "Design: Compact Design",
        "Input: USB-C",
        "Compatibility: Wide Device Compatibility",
        "Connection: Wireless",
        "Use: Smartphones and Compatible Devices",
      ],
    },
  ];

  const products = productData.map((item, index) => {
    const { name, price, image, brand, color, storage, specifications } =
      item;

    return {
      id: index + 1,
      name,
      price,

      rating: Number((4.1 + (index % 9) / 10).toFixed(1)),
      reviews: 50 + index * 17,
      brand,
      category: "Hassan Tech Store",
      color,
      storage,

      warranty: "1 Year Warranty",
      delivery: "Free Delivery",
      stock: "In Stock",

      seller: "Hassan Tech Official Store",

      description: `Buy the ${name} from Hassan Tech Store at an attractive price. This product is designed with quality materials and modern technology. It offers excellent performance, reliable build quality and a premium user experience. Perfect for personal use, work, entertainment and everyday activities.`,

      specifications,

      imageURL: image,
      images: [image],
    };
  });

  const product = products.find((item) => item.id === Number(id));

  const [selectedImage, setSelectedImage] = useState(product?.imageURL);

  useEffect(() => {
    const timer = setTimeout(() => setVisible(true), 50);
    return () => clearTimeout(timer);
  }, []);

  useEffect(() => {
    setSelectedImage(product?.imageURL);
    setQuantity(1);
    setAddedToCart(false);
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
            visible ? "translate-y-0 opacity-100" : "translate-y-6 opacity-0"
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
              <span className="text-yellow-500">★ {product.rating}</span>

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
                <span className="text-sm text-gray-500">Brand</span>

                <span className="text-right text-sm font-semibold text-gray-800">
                  {product.brand}
                </span>
              </div>

              <div className="flex items-start justify-between gap-4">
                <span className="text-sm text-gray-500">Color</span>

                <span className="text-right text-sm font-semibold text-gray-800">
                  {product.color}
                </span>
              </div>

              {product.storage && (
                <div className="flex items-start justify-between gap-4">
                  <span className="text-sm text-gray-500">Storage</span>

                  <span className="text-right text-sm font-semibold text-gray-800">
                    {product.storage}
                  </span>
                </div>
              )}

              <div className="flex items-start justify-between gap-4">
                <span className="text-sm text-gray-500">Warranty</span>

                <span className="text-right text-sm font-semibold text-gray-800">
                  {product.warranty}
                </span>
              </div>

              <div className="flex items-start justify-between gap-4">
                <span className="text-sm text-gray-500">Delivery</span>

                <span className="text-right text-sm font-semibold text-green-600">
                  {product.delivery}
                </span>
              </div>
            </div>

            <div className="mt-6">
              <p className="mb-3 text-sm font-bold text-gray-700">Quantity</p>

              <div className="flex items-center">
                <button
                  onClick={() => setQuantity((q) => Math.max(1, q - 1))}
                  className="h-10 w-10 rounded-l border border-gray-300 bg-gray-100 text-lg font-bold text-gray-700 transition-all duration-200 hover:bg-gray-200 active:scale-95"
                >
                  -
                </button>

                <span className="flex h-10 w-14 items-center justify-center border-y border-gray-300 bg-white font-semibold">
                  {quantity}
                </span>

                <button
                  onClick={() => setQuantity((q) => q + 1)}
                  className="h-10 w-10 rounded-r border border-gray-300 bg-gray-100 text-lg font-bold text-gray-700 transition-all duration-200 hover:bg-gray-200 active:scale-95"
                >
                  +
                </button>
              </div>
            </div>

            <div className="mt-6 grid gap-3 sm:grid-cols-2">
              <button
                type="button"
                onClick={() => addToCart(false)}
                className={`rounded-lg border-2 py-3 font-bold transition-all duration-300 active:translate-y-0 ${
                  addedToCart
                    ? "border-green-500 bg-green-500 text-white hover:bg-green-600 hover:shadow-lg"
                    : "border-orange-500 text-orange-500 hover:-translate-y-0.5 hover:bg-orange-50 hover:shadow-sm"
                }`}
              >
                {addedToCart ? "Added to Cart" : "Add to Cart"}
              </button>

              <button
                type="button"
                onClick={() => addToCart(true)}
                className="rounded-lg bg-orange-500 py-3 font-bold text-white transition-all duration-300 hover:-translate-y-0.5 hover:bg-orange-600 hover:shadow-lg active:translate-y-0"
              >
                Buy Now
              </button>
            </div>
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-3 pb-6 sm:px-4 sm:pb-8">
        <div
          className={`rounded-xl bg-white p-4 shadow-sm transition-all duration-700 ease-out hover:shadow-md sm:p-6 ${
            visible ? "translate-y-0 opacity-100" : "translate-y-5 opacity-0"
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
            visible ? "translate-y-0 opacity-100" : "translate-y-5 opacity-0"
          }`}
          style={{ transitionDelay: "250ms" }}
        >
          <h2 className="text-lg font-black text-gray-800 sm:text-xl">
            Specifications
          </h2>

          <div className="mt-5 grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
            {product.specifications.map((specification, index) => (
              <div
                key={index}
                className="rounded-lg bg-gray-50 p-4 text-sm font-semibold text-gray-700 transition-all duration-300 hover:-translate-y-0.5 hover:bg-orange-50 hover:text-gray-800"
              >
                {specification}
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-3 pb-8 sm:px-4 sm:pb-10">
        <div
          className={`rounded-xl bg-white p-4 shadow-sm transition-all duration-700 ease-out hover:shadow-md sm:p-6 ${
            visible ? "translate-y-0 opacity-100" : "translate-y-5 opacity-0"
          }`}
          style={{ transitionDelay: "350ms" }}
        >
          <h2 className="text-lg font-black text-gray-800 sm:text-xl">
            Seller Information
          </h2>

          <div className="mt-4 flex flex-col items-start justify-between gap-4 sm:flex-row sm:items-center">
            <div>
              <p className="font-bold text-gray-800">{product.seller}</p>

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