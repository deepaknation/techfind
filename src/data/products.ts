export interface Product {
  id: string;
  name: string;
  price: number;
  description: string;
  image: string;
  category: string;
}

export const products: Product[] = [
  {
    id: "1",
    name: "iPhone 15 Pro",
    price: 999,
    description: "Latest Apple flagship with A17 Pro chip, titanium design, and advanced camera system.",
    image: "https://images.unsplash.com/photo-1592750475338-74b7b21085ab?w=400&h=400&fit=crop",
    category: "Phone"
  },
  {
    id: "2",
    name: "Samsung Galaxy S24",
    price: 799,
    description: "Premium Android phone with AI features, stunning display, and excellent camera.",
    image: "https://images.unsplash.com/photo-1610945265064-0e34e5519bbf?w=400&h=400&fit=crop",
    category: "Phone"
  },
  {
    id: "3",
    name: "Google Pixel 8",
    price: 699,
    description: "Pure Android experience with exceptional AI photography and 7 years of updates.",
    image: "https://images.unsplash.com/photo-1598327105666-5b89351aff97?w=400&h=400&fit=crop",
    category: "Phone"
  },
  {
    id: "4",
    name: "OnePlus 12",
    price: 449,
    description: "Flagship killer with Snapdragon 8 Gen 3, fast charging, and smooth display.",
    image: "https://images.unsplash.com/photo-1511707171634-5f897ff02aa9?w=400&h=400&fit=crop",
    category: "Phone"
  },
  {
    id: "5",
    name: "MacBook Pro 14",
    price: 1999,
    description: "Professional laptop with M3 Pro chip, stunning Liquid Retina XDR display.",
    image: "https://images.unsplash.com/photo-1517336714731-489689fd1ca8?w=400&h=400&fit=crop",
    category: "Laptop"
  },
  {
    id: "6",
    name: "Dell XPS 15",
    price: 1299,
    description: "Premium Windows laptop with OLED display and powerful Intel processor.",
    image: "https://images.unsplash.com/photo-1593642632559-0c6d3fc62b89?w=400&h=400&fit=crop",
    category: "Laptop"
  },
  {
    id: "7",
    name: "ASUS ROG Zephyrus",
    price: 1599,
    description: "Gaming laptop with RTX 4070, AMD Ryzen 9, and 165Hz display.",
    image: "https://images.unsplash.com/photo-1603302576837-37561b2e2302?w=400&h=400&fit=crop",
    category: "Laptop"
  },
  {
    id: "8",
    name: "Lenovo ThinkPad X1",
    price: 1449,
    description: "Business ultrabook with legendary keyboard, security features, and all-day battery.",
    image: "https://images.unsplash.com/photo-1588872657578-7efd1f1555ed?w=400&h=400&fit=crop",
    category: "Laptop"
  },
  {
    id: "9",
    name: "Sony WH-1000XM5",
    price: 349,
    description: "Industry-leading noise cancellation with exceptional sound quality and comfort.",
    image: "https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=400&h=400&fit=crop",
    category: "Headphones"
  },
  {
    id: "10",
    name: "AirPods Pro 2",
    price: 249,
    description: "Apple's premium earbuds with adaptive audio, noise cancellation, and spatial audio.",
    image: "https://images.unsplash.com/photo-1600294037681-c80b4cb5b434?w=400&h=400&fit=crop",
    category: "Headphones"
  },
  {
    id: "11",
    name: "Bose QuietComfort Ultra",
    price: 429,
    description: "Premium headphones with world-class noise cancellation and immersive audio.",
    image: "https://images.unsplash.com/photo-1546435770-a3e426bf472b?w=400&h=400&fit=crop",
    category: "Headphones"
  },
  {
    id: "12",
    name: "Budget Android Phone",
    price: 199,
    description: "Affordable smartphone with decent camera, long battery life, and essential features.",
    image: "https://images.unsplash.com/photo-1585060544812-6b45742d762f?w=400&h=400&fit=crop",
    category: "Phone"
  },
  {
    id: "13",
    name: "Samsung Galaxy Z Flip 5",
    price: 999,
    description: "Compact foldable phone with a large cover screen and versatile camera.",
    image: "https://images.unsplash.com/photo-1692823617343-6c84c361665f?w=400&h=400&fit=crop",
    category: "Phone"
  },
  {
    id: "14",
    name: "Google Pixel 7a",
    price: 499,
    description: "Best value Android phone with excellent camera and clean software.",
    image: "https://images.unsplash.com/photo-1683833894819-09405625442e?w=400&h=400&fit=crop",
    category: "Phone"
  },
  {
    id: "15",
    name: "Xiaomi 13 Pro",
    price: 1099,
    description: "High-end smartphone with Leica camera system and Snapdragon 8 Gen 2.",
    image: "https://images.unsplash.com/photo-1678911820864-e2c567c655d7?w=400&h=400&fit=crop",
    category: "Phone"
  },
  {
    id: "16",
    name: "Sony Xperia 1 V",
    price: 1399,
    description: "Professional-grade camera phone with 4K OLED display and dedicated shutter button.",
    image: "https://images.unsplash.com/photo-1689212623869-d754297d3771?w=400&h=400&fit=crop",
    category: "Phone"
  }
];
