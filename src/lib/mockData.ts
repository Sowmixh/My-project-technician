// Mock Database and API Simulation
export interface User {
  id: string;
  name: string;
  email: string;
  phone: string;
  role: 'customer' | 'technician' | 'delivery' | 'admin';
  password_hash: string;
  verified_status: boolean;
  created_at: string;
}

export interface Order {
  id: string;
  user_id: string;
  item: string;
  status: 'ordered' | 'shipped' | 'delivered';
  price: number;
  created_at: string;
  delivery_address?: string;
  customer_name?: string;
  customer_phone?: string;
}

export interface Service {
  id: string;
  user_id: string;
  appliance: string;
  issue: string;
  technician_id?: string;
  status: 'pending' | 'accepted' | 'completed';
  created_at: string;
  customer_name?: string;
  customer_phone?: string;
  address?: string;
}

export interface Payment {
  id: string;
  order_id: string;
  user_id: string;
  gateway: string;
  txn_id: string;
  amount: number;
  status: 'success' | 'failed' | 'pending';
  created_at: string;
}

export interface Technician {
  id: string;
  name: string;
  phone: string;
  verified: boolean;
  earnings: number;
  rating: number;
}

export interface Delivery {
  id: string;
  agent_id: string;
  order_id: string;
  status: 'pending' | 'in_transit' | 'delivered';
  created_at: string;
}

export interface Product {
  id: string;
  name: string;
  category: string;
  brand: string;
  price: number;
  originalPrice?: number;
  image: string;
  description: string;
  rating: number;
  reviews: number;
  features: string[];
  inStock: boolean;
}

// Data Storage - Now uses real user registration
export const mockUsers: User[] = [];

export const mockOrders: Order[] = [];

export const mockServices: Service[] = [];

export const mockPayments: Payment[] = [];

export const mockTechnicians: Technician[] = [];

export const mockDeliveries: Delivery[] = [];

export const mockProducts: Product[] = [
  {
    id: 'PROD001',
    name: 'Samsung 500L Smart Refrigerator',
    category: 'Refrigerator',
    brand: 'Samsung',
    price: 85000,
    originalPrice: 95000,
    image: 'https://images.unsplash.com/photo-1758488438758-5e2eedf769ce?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxtb2Rlcm4lMjByZWZyaWdlcmF0b3IlMjBhcHBsaWFuY2V8ZW58MXx8fHwxNzYzMDE1MDExfDA&ixlib=rb-4.1.0&q=80&w=1080',
    description: 'Premium smart refrigerator with AI-powered cooling and built-in camera',
    rating: 4.5,
    reviews: 234,
    features: ['500L Capacity', 'Digital Inverter', 'Twin Cooling Plus', 'Smart Wi-Fi'],
    inStock: true
  },
  {
    id: 'PROD002',
    name: 'LG 8kg Front Load Washing Machine',
    category: 'Washing Machine',
    brand: 'LG',
    price: 32000,
    originalPrice: 38000,
    image: 'https://images.unsplash.com/photo-1754732693535-7ffb5e1a51d6?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHx3YXNoaW5nJTIwbWFjaGluZSUyMGFwcGxpYW5jZXxlbnwxfHx8fDE3NjMwNTcwODV8MA&ixlib=rb-4.1.0&q=80&w=1080',
    description: 'Energy-efficient front load washing machine with steam technology',
    rating: 4.3,
    reviews: 156,
    features: ['8kg Capacity', 'AI Direct Drive', 'Steam Wash', '1400 RPM'],
    inStock: true
  },
  {
    id: 'PROD003',
    name: 'Whirlpool 25L Convection Microwave',
    category: 'Microwave',
    brand: 'Whirlpool',
    price: 12500,
    originalPrice: 14500,
    image: 'https://images.unsplash.com/photo-1608384156808-418b5c079968?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxtaWNyb3dhdmUlMjBvdmVuJTIwa2l0Y2hlbnxlbnwxfHx8fDE3NjMxMTE5NDR8MA&ixlib=rb-4.1.0&q=80&w=1080',
    description: 'Versatile convection microwave with multi-stage cooking',
    rating: 4.4,
    reviews: 189,
    features: ['25L Capacity', 'Convection Mode', 'Auto Cook Menu', 'Child Lock'],
    inStock: true
  },
  {
    id: 'PROD004',
    name: 'Daikin 1.5 Ton Inverter AC',
    category: 'Air Conditioner',
    brand: 'Daikin',
    price: 42000,
    originalPrice: 48000,
    image: 'https://images.unsplash.com/photo-1637327534911-ee8057d51aec?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxhaXIlMjBjb25kaXRpb25lciUyMGFjfGVufDF8fHx8MTc2MzExMTk0NHww&ixlib=rb-4.1.0&q=80&w=1080',
    description: 'Energy-efficient split AC with PM 2.5 filter and smart control',
    rating: 4.6,
    reviews: 312,
    features: ['1.5 Ton', '5 Star Rating', 'Inverter Technology', 'Wi-Fi Control'],
    inStock: true
  },
  {
    id: 'PROD005',
    name: 'Kent Supreme RO Water Purifier',
    category: 'Water Purifier',
    brand: 'Kent',
    price: 15000,
    originalPrice: 18000,
    image: 'https://images.unsplash.com/photo-1662647344062-b0cdb1ed7227?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHx3YXRlciUyMHB1cmlmaWVyJTIwZmlsdGVyfGVufDF8fHx8MTc2MzExMTk0NXww&ixlib=rb-4.1.0&q=80&w=1080',
    description: 'Advanced RO+UV+UF purification with mineral retention technology',
    rating: 4.4,
    reviews: 267,
    features: ['8L Storage', 'RO+UV+UF', 'TDS Controller', 'Wall Mounted'],
    inStock: true
  },
  {
    id: 'PROD006',
    name: 'Dyson Pure Cool Air Purifier',
    category: 'Air Purifier',
    brand: 'Dyson',
    price: 38000,
    originalPrice: 42000,
    image: 'https://images.unsplash.com/photo-1586801199339-3de994fcf442?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxhaXIlMjBwdXJpZmllciUyMGhvbWV8ZW58MXx8fHwxNzYzMDE3NjgwfDA&ixlib=rb-4.1.0&q=80&w=1080',
    description: 'HEPA air purifier with real-time air quality monitoring',
    rating: 4.7,
    reviews: 198,
    features: ['HEPA Filter', '360° Filtration', 'App Control', 'Auto Mode'],
    inStock: true
  },
  {
    id: 'PROD007',
    name: 'Bosch 12 Place Settings Dishwasher',
    category: 'Dishwasher',
    brand: 'Bosch',
    price: 35000,
    originalPrice: 40000,
    image: 'https://images.unsplash.com/photo-1758631130778-42d518bf13aa?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxkaXNod2FzaGVyJTIwa2l0Y2hlbiUyMGFwcGxpYW5jZXxlbnwxfHx8fDE3NjMwMDc3NTZ8MA&ixlib=rb-4.1.0&q=80&w=1080',
    description: 'Fully integrated dishwasher with multiple wash programs',
    rating: 4.5,
    reviews: 143,
    features: ['12 Place Settings', '6 Wash Programs', 'Half Load Option', 'Delay Start'],
    inStock: true
  },
  {
    id: 'PROD008',
    name: 'Sony Bravia 55" 4K Smart TV',
    category: 'Television',
    brand: 'Sony',
    price: 68000,
    originalPrice: 75000,
    image: 'https://images.unsplash.com/photo-1601944177325-f8867652837f?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxzbWFydCUyMHRlbGV2aXNpb24lMjB0dnxlbnwxfHx8fDE3NjMxMTE5NDZ8MA&ixlib=rb-4.1.0&q=80&w=1080',
    description: 'Premium 4K HDR smart TV with Google TV and Dolby Vision',
    rating: 4.8,
    reviews: 421,
    features: ['55" 4K Display', 'HDR Support', 'Google TV', 'Dolby Atmos'],
    inStock: true
  }
];

// Mock API Functions
export const mockAPI = {
  auth: {
    // Note: Auth now handled by authService.ts
    login: async (email: string, password: string, role: string) => {
      await new Promise(resolve => setTimeout(resolve, 800));
      return { success: false, error: 'Please use authService for authentication' };
    },
    signup: async (name: string, email: string, phone: string, password: string, role: string) => {
      await new Promise(resolve => setTimeout(resolve, 800));
      return { success: false, error: 'Please use authService for authentication' };
    }
  },
  orders: {
    getByUserId: async (userId: string) => {
      await new Promise(resolve => setTimeout(resolve, 500));
      return mockOrders.filter(o => o.user_id === userId);
    },
    getAll: async () => {
      await new Promise(resolve => setTimeout(resolve, 500));
      return mockOrders;
    },
    create: async (order: Partial<Order>) => {
      await new Promise(resolve => setTimeout(resolve, 500));
      const newOrder: Order = {
        id: `ORD_${Date.now()}`,
        item: order.product_name || order.item || 'Product',
        ...order as Order,
        status: 'ordered',
        created_at: new Date().toISOString()
      };
      mockOrders.push(newOrder);
      return newOrder;
    }
  },
  services: {
    getByUserId: async (userId: string) => {
      await new Promise(resolve => setTimeout(resolve, 500));
      return mockServices.filter(s => s.user_id === userId);
    },
    getByTechnicianId: async (techId: string) => {
      await new Promise(resolve => setTimeout(resolve, 500));
      return mockServices.filter(s => s.technician_id === techId || s.status === 'pending');
    },
    create: async (service: Partial<Service>) => {
      await new Promise(resolve => setTimeout(resolve, 500));
      const newService: Service = {
        id: `SRV_${Date.now()}`,
        ...service as Service,
        status: 'pending',
        created_at: new Date().toISOString()
      };
      mockServices.push(newService);
      return newService;
    },
    update: async (id: string, updates: Partial<Service>) => {
      await new Promise(resolve => setTimeout(resolve, 500));
      const service = mockServices.find(s => s.id === id);
      if (service) {
        Object.assign(service, updates);
        return service;
      }
      return null;
    }
  },
  payments: {
    create: async (payment: Partial<Payment>) => {
      await new Promise(resolve => setTimeout(resolve, 1000));
      const newPayment: Payment = {
        id: `PAY_${Date.now()}`,
        txn_id: `TXN_${Date.now()}`,
        ...payment as Payment,
        status: Math.random() > 0.1 ? 'success' : 'failed',
        created_at: new Date().toISOString()
      };
      mockPayments.push(newPayment);
      return newPayment;
    },
    getByUserId: async (userId: string) => {
      await new Promise(resolve => setTimeout(resolve, 500));
      return mockPayments.filter(p => p.user_id === userId);
    },
    getAll: async () => {
      await new Promise(resolve => setTimeout(resolve, 500));
      return mockPayments;
    }
  },
  technicians: {
    getAll: async () => {
      await new Promise(resolve => setTimeout(resolve, 500));
      return mockTechnicians;
    },
    update: async (id: string, updates: Partial<Technician>) => {
      await new Promise(resolve => setTimeout(resolve, 500));
      const tech = mockTechnicians.find(t => t.id === id);
      if (tech) {
        Object.assign(tech, updates);
        return tech;
      }
      return null;
    }
  },
  deliveries: {
    getByAgentId: async (agentId: string) => {
      await new Promise(resolve => setTimeout(resolve, 500));
      return mockDeliveries.filter(d => d.agent_id === agentId);
    },
    update: async (id: string, updates: Partial<Delivery>) => {
      await new Promise(resolve => setTimeout(resolve, 500));
      const delivery = mockDeliveries.find(d => d.id === id);
      if (delivery) {
        Object.assign(delivery, updates);
        return delivery;
      }
      return null;
    }
  },
  admin: {
    getStats: async () => {
      await new Promise(resolve => setTimeout(resolve, 500));
      return {
        totalUsers: mockUsers.length,
        activeJobs: mockServices.filter(s => s.status !== 'completed').length,
        revenue: mockPayments.reduce((sum, p) => sum + (p.status === 'success' ? p.amount : 0), 0),
        pendingVerifications: mockTechnicians.filter(t => !t.verified).length
      };
    },
    getUsers: async () => {
      await new Promise(resolve => setTimeout(resolve, 500));
      return mockUsers;
    }
  },
  products: {
    getAll: async () => {
      await new Promise(resolve => setTimeout(resolve, 500));
      return mockProducts;
    },
    getByCategory: async (category: string) => {
      await new Promise(resolve => setTimeout(resolve, 500));
      return mockProducts.filter(p => p.category === category);
    },
    getById: async (id: string) => {
      await new Promise(resolve => setTimeout(resolve, 500));
      return mockProducts.find(p => p.id === id);
    }
  }
};
