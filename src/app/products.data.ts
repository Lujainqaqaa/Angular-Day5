type Category = 'Electronics' | 'Accessories';

interface Product {
  id: number;
  name: string;
  price: number;
  category: Category;
  isAvailable: boolean;
  discount: number;
  image: string;
}

export const products: Product[] = [
  { id: 1, name: 'Laptop', price: 850, category: 'Electronics', isAvailable: true, discount: 15, image: 'laptop.png' },
  { id: 2, name: 'Smartphone', price: 450, category: 'Electronics', isAvailable: true, discount: 0, image: 'smartphone.png' },
  { id: 3, name: 'Headphones', price: 120, category: 'Accessories', isAvailable: false, discount: 10, image: 'headphones.png' },
  { id: 4, name: 'Smart Watch', price: 180, category: 'Accessories', isAvailable: true, discount: 20, image: 'smart-watch.png' },
  { id: 5, name: 'Tablet', price: 300, category: 'Electronics', isAvailable: false, discount: 5, image: 'tablet.png' },
  { id: 6, name: 'Keyboard', price: 65, category: 'Accessories', isAvailable: true, discount: 0, image: 'keyboard.png' },
  { id: 7, name: 'Gaming Mouse', price: 45, category: 'Accessories', isAvailable: true, discount: 10, image: 'gaming-mouse.png' },
  { id: 8, name: 'Monitor', price: 220, category: 'Electronics', isAvailable: false, discount: 0, image: 'monitor.png' },
];
