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

  const categories = ["Hassan Tech Store"];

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

  const brands = [
    "Samsung",
    "Apple",
    "Google",
    "OnePlus",
    "Xiaomi",
    "Oppo",
    "Vivo",
    "Realme",
    "Various Brands",
    "HP",
    "Dell",
    "Lenovo",
    "ASUS",
    "Acer",
    "Apple",
    "Apple",
    "NVIDIA",
    "NVIDIA",
    "AMD",
    "Various Brands",
    "Various Brands",
    "Various Brands",
    "Various Brands",
    "Various Brands",
    "Various Brands",
    "Samsung",
    "LG",
    "Sony",
    "Various Brands",
    "Various Brands",
    "Various Brands",
    "Various Brands",
    "Various Brands",
    "Various Brands",
    "Various Brands",
    "Various Brands",
    "Various Brands",
    "Various Brands",
    "Various Brands",
    "Various Brands",
    "Various Brands",
    "Various Brands",
    "Various Brands",
    "Apple",
    "Apple",
  ];

  const colors = [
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
  ];

  const storageList = [
    "256GB",
    "512GB",
    "256GB",
    "256GB",
    "512GB",
    "256GB",
    "512GB",
    "256GB",
    "512GB",
    "512GB",
    "512GB",
    "512GB",
    "1TB",
    "512GB",
    "256GB",
    "512GB",
    null,
    null,
    null,
    "1TB",
    null,
    null,
    null,
    null,
    null,
    null,
    null,
    null,
    null,
    null,
    null,
    null,
    null,
    null,
    null,
    null,
    null,
    null,
    null,
    null,
    null,
    "256GB",
    "128GB",
    "256GB",
    "256GB",
  ];

  const specificationsList = [
    [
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
    [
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
    [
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
    [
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
    [
      "Display: 6.73-inch AMOLED",
      "Processor: Snapdragon 8 Elite",
      "RAM: 16GB",
      "Storage: 512GB",
      "Camera: 200MP Telephoto Camera",
      "Battery: 5410mAh",
      "Charging: 90W Fast Charging",
      "Connectivity: 5G, Wi-Fi, Bluetooth",
      "Security: In-Display Fingerprint",
      "Refresh Rate: 120Hz",
    ],
    [
      "Display: 6.78-inch AMOLED",
      "Processor: MediaTek Dimensity 9400",
      "RAM: 12GB",
      "Storage: 256GB",
      "Camera: 50MP Quad Camera",
      "Battery: 5910mAh",
      "Charging: 80W Fast Charging",
      "Connectivity: 5G, Wi-Fi, Bluetooth",
      "Security: In-Display Fingerprint",
      "Refresh Rate: 120Hz",
    ],
    [
      "Display: 6.78-inch AMOLED",
      "Processor: MediaTek Dimensity 9400",
      "RAM: 16GB",
      "Storage: 512GB",
      "Camera: 200MP Telephoto Camera",
      "Battery: 6000mAh",
      "Charging: 90W Fast Charging",
      "Connectivity: 5G, Wi-Fi, Bluetooth",
      "Security: In-Display Fingerprint",
      "Refresh Rate: 120Hz",
    ],
    [
      "Display: 6.78-inch AMOLED",
      "Processor: Snapdragon 8 Elite",
      "RAM: 12GB",
      "Storage: 256GB",
      "Camera: 50MP Main Camera",
      "Battery: 6500mAh",
      "Charging: 120W Fast Charging",
      "Connectivity: 5G, Wi-Fi, Bluetooth",
      "Security: In-Display Fingerprint",
      "Refresh Rate: 120Hz",
    ],
    [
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
    [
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
    [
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
    [
      "Display: 14-inch Full HD",
      "Processor: Intel Core i5",
      "RAM: 16GB",
      "Storage: 512GB SSD",
      "Graphics: Intel Iris Xe Graphics",
      "Keyboard: Backlit Keyboard",
      "Security: Fingerprint Reader",
      "Operating System: Windows 11 Pro",
      "Connectivity: Wi-Fi 6, Bluetooth",
      "Camera: HD Webcam",
    ],
    [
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
    [
      "Display: 15.6-inch Full HD",
      "Processor: Intel Core i7",
      "RAM: 16GB",
      "Storage: 512GB SSD",
      "Graphics: NVIDIA GeForce RTX",
      "Refresh Rate: 165Hz",
      "Keyboard: RGB Gaming Keyboard",
      "Cooling: Dual Fan Cooling",
      "Operating System: Windows 11",
      "Connectivity: Wi-Fi 6, Bluetooth",
    ],
    [
      "Display: 13.6-inch Liquid Retina",
      "Chip: Apple M4",
      "Memory: 16GB Unified Memory",
      "Storage: 256GB SSD",
      "Camera: 1080p FaceTime HD Camera",
      "Battery: All-Day Battery",
      "Connectivity: Wi-Fi 6E, Bluetooth",
      "Security: Touch ID",
      "Operating System: macOS",
      "Ports: USB-C / Thunderbolt",
    ],
    [
      "Display: 14.2-inch Liquid Retina XDR",
      "Chip: Apple M4 Pro",
      "Memory: 24GB Unified Memory",
      "Storage: 512GB SSD",
      "Camera: 12MP Center Stage Camera",
      "Battery: Long Battery Life",
      "Connectivity: Wi-Fi 6E, Bluetooth",
      "Security: Touch ID",
      "Operating System: macOS",
      "Ports: Thunderbolt / USB-C",
    ],
    [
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
    [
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
    [
      "Architecture: AMD RDNA 4",
      "VRAM: 16GB GDDR6",
      "Ray Tracing: Supported",
      "Upscaling: AMD FSR",
      "Interface: PCIe 5.0",
      "Memory: High-Speed GDDR6",
      "Output: DisplayPort + HDMI",
      "Cooling: Advanced GPU Cooling",
      "Performance: High-End Gaming",
      "Technology: AMD Smart Technologies",
    ],
    [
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
    [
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
    [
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
    [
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
    [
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
    [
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
    [
      "Display: 4K UHD",
      "Processor: Samsung Crystal Processor",
      "Platform: Samsung Smart TV",
      "HDR: HDR Support",
      "Connectivity: Wi-Fi, Bluetooth",
      "HDMI: Multiple HDMI Ports",
      "Audio: Built-in Speakers",
      "Remote: Smart Remote",
      "Streaming: Smart Streaming Apps",
      "Resolution: 3840 × 2160",
    ],
    [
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
    [
      "Display: 4K HDR OLED",
      "Processor: Sony XR Processor",
      "Platform: Google TV",
      "HDR: Dolby Vision",
      "Audio: Dolby Atmos",
      "HDMI: HDMI 2.1",
      "Connectivity: Wi-Fi, Bluetooth",
      "Voice: Voice Control",
      "Gaming: HDMI 2.1 Gaming Support",
      "Resolution: 4K Ultra HD",
    ],
    [
      "Bluetooth: Bluetooth 5.3",
      "Audio: Powerful Stereo Sound",
      "Design: Portable Design",
      "Water Resistance: Supported",
      "Battery: Long Battery Life",
      "Microphone: Built-in Microphone",
      "Charging: USB-C",
      "Connection: Wireless",
      "Controls: Physical Audio Controls",
      "Use: Indoor and Outdoor Audio",
    ],
    [
      "Audio: 5.1 Channel Surround Sound",
      "Subwoofer: Powerful Subwoofer",
      "Sound: Dolby Audio",
      "Connection: Wireless Connectivity",
      "Port: HDMI ARC",
      "Bluetooth: Supported",
      "Control: Remote Control",
      "Speakers: Multi-Speaker Setup",
      "Mode: Cinema Sound",
      "Use: Home Entertainment",
    ],
    [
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
    [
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
    [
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
    [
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
    [
      "Sensor: High Resolution Image Sensor",
      "Zoom: Optical Zoom",
      "Video: 4K Video Recording",
      "Focus: Autofocus System",
      "Stabilization: Image Stabilization",
      "Display: LCD Display",
      "Connectivity: Wi-Fi",
      "Port: USB-C",
      "Storage: SD Memory Card Support",
      "Use: Photography and Video",
    ],
    [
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
    [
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
    [
      "Battery Capacity: 20000mAh",
      "Charging: Fast Charging Support",
      "Input: USB-C Input",
      "Output: USB-A Output",
      "Ports: Multiple Charging Ports",
      "Indicator: LED Battery Indicator",
      "Protection: Overcharge Protection",
      "Safety: Overheat Protection",
      "Design: Compact Portable Design",
      "Compatibility: Smartphones and USB Devices",
    ],
    [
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
    [
      "Connector: USB Type-C",
      "Charging: Fast Charging Support",
      "Data: High-Speed Data Transfer",
      "Build: Durable Cable Construction",
      "Compatibility: Universal USB-C Compatibility",
      "Design: Flexible Cable",
      "Connection: Stable Connection",
      "Length: Standard Charging Cable Length",
      "Use: Charging and Data Transfer",
      "Port Type: USB Type-C",
    ],
    [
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
    [
      "Display: 10.9-inch Touch Display",
      "Processor: Octa-Core Processor",
      "RAM: 8GB",
      "Storage: 256GB",
      "Camera: High Resolution Camera",
      "Connectivity: Wi-Fi",
      "Port: USB-C",
      "Battery: Long Battery Life",
      "Operating System: Android",
      "Use: Study, Work and Entertainment",
    ],
    [
      "Display: 11-inch AMOLED",
      "Processor: Octa-Core Processor",
      "RAM: 8GB",
      "Storage: 128GB",
      "Operating System: Android",
      "Camera: Dual Camera System",
      "Connectivity: Wi-Fi 6, Bluetooth",
      "Charging: Fast Charging",
      "Port: USB-C",
      "Use: Study, Work and Entertainment",
    ],
    [
      "Display: 11-inch Liquid Retina",
      "Chip: Apple M3",
      "RAM: 8GB",
      "Storage: 256GB",
      "Camera: 12MP Camera",
      "Connectivity: Wi-Fi, Bluetooth",
      "Port: USB-C",
      "Accessory: Apple Pencil Support",
      "Operating System: iPadOS",
      "Use: Study, Work and Creativity",
    ],
    [
      "Display: 13-inch Ultra Retina XDR",
      "Chip: Apple M4",
      "RAM: 8GB",
      "Storage: 256GB",
      "Camera: 12MP Wide Camera",
      "Connectivity: Wi-Fi, Bluetooth",
      "Port: Thunderbolt USB-C",
      "Accessory: Apple Pencil Pro Support",
      "Operating System: iPadOS",
      "Use: Professional Work and Creativity",
    ],
  ];

  const products = productNames.map((name, index) => {
    const mainImage = imageList[index];

    return {
      id: index + 1,
      name,
      price: prices[index],

      rating: Number(
        (4.1 + (index % 9) / 10).toFixed(1)
      ),

      reviews: 50 + index * 17,
      brand: brands[index],
      category: categories[index % categories.length],
      color: colors[index],
      storage: storageList[index],

      warranty: "1 Year Warranty",
      delivery: "Free Delivery",
      stock: "In Stock",

      seller: "Hassan Tech Official Store",

      description: `Buy the ${name} from Hassan Tech Store at an attractive price. This product is designed with quality materials and modern technology. It offers excellent performance, reliable build quality and a premium user experience. Perfect for personal use, work, entertainment and everyday activities.`,

      specifications: specificationsList[index],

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
    const timer = setTimeout(
      () => setVisible(true),
      50
    );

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
            style={{
              transitionDelay: "100ms",
            }}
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

              {product.storage && (
                <div className="flex items-start justify-between gap-4">
                  <span className="text-sm text-gray-500">
                    Storage
                  </span>

                  <span className="text-right text-sm font-semibold text-gray-800">
                    {product.storage}
                  </span>
                </div>
              )}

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
                    setQuantity((q) =>
                      Math.max(1, q - 1)
                    )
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
            visible
              ? "translate-y-0 opacity-100"
              : "translate-y-5 opacity-0"
          }`}
          style={{
            transitionDelay: "150ms",
          }}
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
          style={{
            transitionDelay: "250ms",
          }}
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
          style={{
            transitionDelay: "350ms",
          }}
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