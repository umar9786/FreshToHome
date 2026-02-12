export interface User {
  id: string;
  name: string;
  email: string;
  role: 'customer' | 'farmer' | 'admin';
}

export interface Product {
  id: string;
  name: string;
  image: string;
  price: number;
  quantity: number;
  category: 'Fruits' | 'Vegetables' | 'Grains';
  farmerId: string;
  farmerName: string;
}

export interface CartItem {
  product: Product;
  quantity: number;
}

export interface Order {
  id: string;
  customerId: string;
  customerName: string;
  products: {
    productId: string;
    productName: string;
    quantity: number;
    price: number;
  }[];
  totalAmount: number;
  status: 'pending' | 'confirmed' | 'delivered';
  createdAt: string;
}

export interface AuthContextType {
  user: User | null;
  token: string | null;
  login: (email: string, password: string) => Promise<void>;
  register: (name: string, email: string, password: string, role: 'customer' | 'farmer') => Promise<void>;
  logout: () => void;
  isLoading: boolean;
}
