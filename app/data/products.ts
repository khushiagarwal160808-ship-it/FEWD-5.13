export type Product = {
  id: string;
  name: string;
  price: number;
  category: string;
  description: string;
  image: string;
  rating: number;
  inStock: boolean;
};

export const products: Product[] = [
  {
    id: "wave-runner",
    name: "Wave Runner",
    price: 2499,
    category: "Shoes",
    description: "Comfortable running shoes designed for everyday use.",
    image: "https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=600",
    rating: 4.5,
    inStock: true,
  },
  {
    id: "urban-backpack",
    name: "Urban Backpack",
    price: 1599,
    category: "Accessories",
    description: "A stylish backpack with plenty of storage space.",
    image: "https://images.unsplash.com/photo-1553062407-98eeb64c6a62?w=600",
    rating: 4.3,
    inStock: true,
  },
  {
    id: "classic-watch",
    name: "Classic Watch",
    price: 3299,
    category: "Watches",
    description: "A classic watch suitable for everyday occasions.",
    image: "https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=600",
    rating: 4.7,
    inStock: true,
  },
  {
    id: "wireless-headphones",
    name: "Wireless Headphones",
    price: 2999,
    category: "Electronics",
    description: "Wireless headphones with immersive sound quality.",
    image: "https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=600",
    rating: 4.6,
    inStock: true,
  },
  {
    id: "sunglasses",
    name: "Classic Sunglasses",
    price: 999,
    category: "Accessories",
    description: "Modern sunglasses for everyday styling.",
    image: "https://images.unsplash.com/photo-1511499767150-a48a237f0083?w=600",
    rating: 4.2,
    inStock: false,
  },
  {
    id: "smart-speaker",
    name: "Smart Speaker",
    price: 2199,
    category: "Electronics",
    description: "A compact speaker with excellent audio performance.",
    image: "https://images.unsplash.com/photo-1608043152269-423dbba4e7e1?w=600",
    rating: 4.4,
    inStock: true,
  },
  {
    id: "leather-wallet",
    name: "Leather Wallet",
    price: 799,
    category: "Accessories",
    description: "A minimal wallet with a timeless design.",
    image: "https://images.unsplash.com/photo-1627123424574-724758594e93?w=600",
    rating: 4.1,
    inStock: true,
  },
  {
    id: "running-shoes",
    name: "Street Sneakers",
    price: 1899,
    category: "Shoes",
    description: "Lightweight sneakers for casual everyday wear.",
    image: "https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=600",
    rating: 4.5,
    inStock: true,
  },
];

// Function to find a product using its ID
export function getProduct(id: string): Product | undefined {
  return products.find((product) => product.id === id);
}