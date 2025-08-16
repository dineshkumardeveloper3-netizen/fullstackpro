import { createContext, useContext, useReducer, ReactNode, useEffect } from 'react';
import { toast } from '@/hooks/use-toast';
import { emailService } from '@/services/emailService';

export interface User {
  id: string;
  email: string;
  firstName: string;
  lastName: string;
  role: 'customer' | 'admin';
  avatar?: string;
  phone?: string;
  bio?: string;
  location?: string;
  website?: string;
  dateJoined: string;
  lastLogin?: string;
  preferences: {
    notifications: boolean;
    newsletter: boolean;
    currency: string;
    language: string;
    darkMode: boolean;
    emailMarketing: boolean;
    smsNotifications: boolean;
    pushNotifications: boolean;
  };
  addresses: Address[];
}

export interface Address {
  id: string;
  type: 'billing' | 'shipping';
  isDefault: boolean;
  firstName: string;
  lastName: string;
  company?: string;
  address1: string;
  address2?: string;
  city: string;
  state: string;
  postalCode: string;
  country: string;
  phone?: string;
}

export interface Order {
  id: string;
  orderNumber: string;
  status: 'pending' | 'confirmed' | 'processing' | 'shipped' | 'delivered' | 'cancelled';
  date: string;
  total: number;
  currency: string;
  items: OrderItem[];
  shippingAddress: Address;
  billingAddress: Address;
  paymentMethod: string;
  trackingNumber?: string;
  estimatedDelivery?: string;
}

export interface OrderItem {
  id: string;
  productId: number;
  name: string;
  brand: string;
  image: string;
  price: number;
  quantity: number;
  color: string;
  size: string;
}

interface AuthState {
  user: User | null;
  isAuthenticated: boolean;
  isLoading: boolean;
  orders: Order[];
}

type AuthAction =
  | { type: 'LOGIN_START' }
  | { type: 'LOGIN_SUCCESS'; payload: User }
  | { type: 'LOGIN_FAILURE' }
  | { type: 'LOGOUT' }
  | { type: 'UPDATE_PROFILE'; payload: User }
  | { type: 'ADD_ORDER'; payload: Order }
  | { type: 'SET_ORDERS'; payload: Order[] }
  | { type: 'UPDATE_ORDER_STATUS'; payload: { orderId: string; status: Order['status'] } };

const initialState: AuthState = {
  user: null,
  isAuthenticated: false,
  isLoading: false,
  orders: [],
};

function authReducer(state: AuthState, action: AuthAction): AuthState {
  switch (action.type) {
    case 'LOGIN_START':
      return {
        ...state,
        isLoading: true,
      };

    case 'LOGIN_SUCCESS':
      return {
        ...state,
        user: action.payload,
        isAuthenticated: true,
        isLoading: false,
      };

    case 'LOGIN_FAILURE':
      return {
        ...state,
        user: null,
        isAuthenticated: false,
        isLoading: false,
      };

    case 'LOGOUT':
      return {
        ...state,
        user: null,
        isAuthenticated: false,
        isLoading: false,
        orders: [],
      };

    case 'UPDATE_PROFILE':
      return {
        ...state,
        user: action.payload as User,
      };

    case 'ADD_ORDER':
      return {
        ...state,
        orders: [action.payload, ...state.orders],
      };

    case 'SET_ORDERS':
      return {
        ...state,
        orders: action.payload,
      };

    case 'UPDATE_ORDER_STATUS':
      return {
        ...state,
        orders: state.orders.map(order =>
          order.id === action.payload.orderId
            ? { ...order, status: action.payload.status }
            : order
        ),
      };

    default:
      return state;
  }
}

const AuthContext = createContext<{
  state: AuthState;
  dispatch: React.Dispatch<AuthAction>;
  login: (email: string, password: string) => Promise<boolean>;
  signup: (userData: {
    email: string;
    password: string;
    firstName: string;
    lastName: string;
  }) => Promise<boolean>;
  logout: () => void;
  updateProfile: (updates: Partial<User>) => void;
  createOrder: (orderData: Omit<Order, 'id' | 'orderNumber' | 'date'>) => string;
} | null>(null);

export function AuthProvider({ children }: { children: ReactNode }) {
  const [state, dispatch] = useReducer(authReducer, initialState);

  // Mock users database
  const mockUsers: User[] = [
    {
      id: '1',
      email: 'customer@luxura.com',
      firstName: 'Sophie',
      lastName: 'Anderson',
      role: 'customer',
      avatar: 'https://images.pexels.com/photos/774909/pexels-photo-774909.jpeg',
      phone: '+1 (555) 123-4567',
      bio: 'Luxury fashion enthusiast and style curator',
      location: 'New York, NY',
      website: 'https://sophieanderson.com',
      dateJoined: '2023-06-15',
      lastLogin: '2024-01-20',
      preferences: {
        notifications: true,
        newsletter: true,
        currency: 'USD',
        language: 'English',
        darkMode: false,
        emailMarketing: false,
        smsNotifications: false,
        pushNotifications: true,
      },
      addresses: [
        {
          id: 'addr1',
          type: 'shipping',
          isDefault: true,
          firstName: 'Sophie',
          lastName: 'Anderson',
          address1: '123 Park Avenue',
          city: 'New York',
          state: 'NY',
          postalCode: '10021',
          country: 'United States',
          phone: '+1 (555) 123-4567',
        },
      ],
    },
    {
      id: '2',
      email: 'admin@luxura.com',
      firstName: 'James',
      lastName: 'Wilson',
      role: 'admin',
      avatar: 'https://images.pexels.com/photos/2379004/pexels-photo-2379004.jpeg',
      phone: '+1 (555) 987-6543',
      bio: 'Luxura Admin - Managing the finest luxury marketplace',
      location: 'San Francisco, CA',
      website: 'https://luxura.com',
      dateJoined: '2023-01-01',
      lastLogin: '2024-01-20',
      preferences: {
        notifications: true,
        newsletter: false,
        currency: 'USD',
        language: 'English',
        darkMode: false,
        emailMarketing: false,
        smsNotifications: true,
        pushNotifications: true,
      },
      addresses: [],
    },
  ];

  // Load user from localStorage on app start
  useEffect(() => {
    const savedUser = localStorage.getItem('luxura_user');
    if (savedUser) {
      try {
        const user = JSON.parse(savedUser);
        dispatch({ type: 'LOGIN_SUCCESS', payload: user });
        loadUserOrders(user.id);
      } catch (error) {
        localStorage.removeItem('luxura_user');
      }
    }
  }, []);

  const loadUserOrders = (userId: string) => {
    // Mock orders - in real app would fetch from API
    const mockOrders: Order[] = [
      {
        id: 'order1',
        orderNumber: 'LUX-2024-001',
        status: 'delivered',
        date: '2024-01-15',
        total: 890,
        currency: 'USD',
        items: [
          {
            id: 'item1',
            productId: 1,
            name: 'Cashmere Silk Scarf',
            brand: 'HERMÈS',
            image: 'https://images.pexels.com/photos/7594732/pexels-photo-7594732.jpeg',
            price: 890,
            quantity: 1,
            color: 'Rose',
            size: 'One Size',
          },
        ],
        shippingAddress: mockUsers[0].addresses[0],
        billingAddress: mockUsers[0].addresses[0],
        paymentMethod: '**** 4567',
        trackingNumber: 'LUX1234567890',
        estimatedDelivery: '2024-01-18',
      },
    ];
    
    dispatch({ type: 'SET_ORDERS', payload: mockOrders });
  };

  const login = async (email: string, password: string): Promise<boolean> => {
    dispatch({ type: 'LOGIN_START' });

    // Mock authentication - in real app would call API
    await new Promise(resolve => setTimeout(resolve, 1000));

    const user = mockUsers.find(u => u.email === email);
    
    if (user && password === 'password') {
      const updatedUser = { ...user, lastLogin: new Date().toISOString() };
      localStorage.setItem('luxura_user', JSON.stringify(updatedUser));
      dispatch({ type: 'LOGIN_SUCCESS', payload: updatedUser });
      loadUserOrders(user.id);
      
      toast({
        title: 'Welcome back!',
        description: `Hello ${user.firstName}, you're now signed in.`,
      });
      
      return true;
    } else {
      dispatch({ type: 'LOGIN_FAILURE' });
      toast({
        title: 'Login failed',
        description: 'Invalid email or password. Try: customer@luxura.com / password',
        variant: 'destructive',
      });
      return false;
    }
  };

  const signup = async (userData: {
    email: string;
    password: string;
    firstName: string;
    lastName: string;
  }): Promise<boolean> => {
    dispatch({ type: 'LOGIN_START' });

    // Mock registration - in real app would call API
    await new Promise(resolve => setTimeout(resolve, 1000));

    const newUser: User = {
      id: Date.now().toString(),
      email: userData.email,
      firstName: userData.firstName,
      lastName: userData.lastName,
      role: 'customer',
      dateJoined: new Date().toISOString(),
      lastLogin: new Date().toISOString(),
      preferences: {
        notifications: true,
        newsletter: true,
        currency: 'USD',
        language: 'English',
        darkMode: false,
        emailMarketing: true,
        smsNotifications: false,
        pushNotifications: true,
      },
      addresses: [],
    };

    localStorage.setItem('luxura_user', JSON.stringify(newUser));
    dispatch({ type: 'LOGIN_SUCCESS', payload: newUser });

    // Send welcome email
    try {
      await emailService.sendWelcomeEmail(newUser.email, newUser.firstName);
      console.log('Welcome email sent successfully');
    } catch (error) {
      console.error('Failed to send welcome email:', error);
    }

    toast({
      title: 'Account created!',
      description: `Welcome to Luxura, ${newUser.firstName}! Check your email for next steps.`,
    });

    return true;
  };

  const logout = () => {
    localStorage.removeItem('luxura_user');
    dispatch({ type: 'LOGOUT' });
    toast({
      title: 'Signed out',
      description: 'You have been successfully signed out.',
    });
  };

  const updateProfile = (updates: Partial<User>) => {
    if (state.user) {
      // Deep merge for nested objects like preferences
      const updatedUser = {
        ...state.user,
        ...updates,
        preferences: {
          ...state.user.preferences,
          ...(updates.preferences || {})
        }
      };

      localStorage.setItem('luxura_user', JSON.stringify(updatedUser));
      dispatch({ type: 'UPDATE_PROFILE', payload: updatedUser });

      // Only show toast for explicit profile updates, not preference changes
      if (!updates.preferences || Object.keys(updates).length > 1) {
        toast({
          title: 'Profile updated',
          description: 'Your profile has been successfully updated.',
        });
      }
    }
  };

  const createOrder = (orderData: Omit<Order, 'id' | 'orderNumber' | 'date'>): string => {
    const orderId = `order_${Date.now()}`;
    const orderNumber = `LUX-${new Date().getFullYear()}-${String(Date.now()).slice(-3)}`;

    const newOrder: Order = {
      ...orderData,
      id: orderId,
      orderNumber,
      date: new Date().toISOString(),
      status: 'confirmed',
    };

    dispatch({ type: 'ADD_ORDER', payload: newOrder });

    // Send order confirmation email (async without await to avoid blocking)
    if (state.user) {
      emailService.sendOrderConfirmationEmail(state.user.email, {
        firstName: state.user.firstName,
        orderNumber: newOrder.orderNumber,
        items: newOrder.items,
        total: newOrder.total,
        estimatedDelivery: new Date(Date.now() + 3 * 24 * 60 * 60 * 1000).toLocaleDateString('en-US', {
          weekday: 'long',
          year: 'numeric',
          month: 'long',
          day: 'numeric'
        }),
      }).then(() => {
        console.log('Order confirmation email sent successfully');
      }).catch((error) => {
        console.error('Failed to send order confirmation email:', error);
      });
    }

    toast({
      title: 'Order confirmed!',
      description: `Order ${orderNumber} has been placed successfully. Check your email for details.`,
    });

    return orderId;
  };

  return (
    <AuthContext.Provider value={{
      state,
      dispatch,
      login,
      signup,
      logout,
      updateProfile,
      createOrder,
    }}>
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error('useAuth must be used within an AuthProvider');
  }
  return context;
}
