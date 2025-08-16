import { createContext, useContext, useReducer, ReactNode } from 'react';
import { toast } from '@/hooks/use-toast';

export interface Product {
  id: number;
  name: string;
  brand: string;
  price: number;
  originalPrice?: number;
  image: string;
  rating: number;
  isNew?: boolean;
  category: string;
  color: string;
  size: string;
  stock?: number;
  sales?: number;
  status?: 'active' | 'low_stock' | 'out_of_stock' | 'inactive';
  description?: string;
  sku?: string;
  createdAt?: string;
}

export interface CartItem extends Product {
  quantity: number;
}

interface AppState {
  cart: CartItem[];
  wishlist: Product[];
  products: Product[];
  isSearchOpen: boolean;
  searchQuery: string;
  isUserMenuOpen: boolean;
}

type AppAction =
  | { type: 'ADD_TO_CART'; payload: Product }
  | { type: 'REMOVE_FROM_CART'; payload: number }
  | { type: 'UPDATE_CART_QUANTITY'; payload: { id: number; quantity: number } }
  | { type: 'TOGGLE_WISHLIST'; payload: Product }
  | { type: 'TOGGLE_SEARCH'; payload?: boolean }
  | { type: 'SET_SEARCH_QUERY'; payload: string }
  | { type: 'TOGGLE_USER_MENU'; payload?: boolean }
  | { type: 'CLEAR_CART' }
  | { type: 'CLEAR_WISHLIST' }
  | { type: 'ADD_PRODUCT'; payload: Product }
  | { type: 'UPDATE_PRODUCT'; payload: Product }
  | { type: 'DELETE_PRODUCT'; payload: number }
  | { type: 'SET_PRODUCTS'; payload: Product[] };

const initialState: AppState = {
  cart: [],
  wishlist: [],
  products: [
    {
      id: 1,
      name: 'Cashmere Silk Scarf',
      brand: 'HERMÈS',
      price: 890,
      originalPrice: null,
      image: 'https://images.pexels.com/photos/7594732/pexels-photo-7594732.jpeg',
      rating: 5,
      isNew: true,
      category: 'Accessories',
      color: 'Rose',
      size: 'One Size',
      stock: 15,
      sales: 127,
      status: 'active',
      description: 'Luxurious cashmere and silk blend scarf with timeless elegance.',
      sku: 'HER-CS-001',
      createdAt: '2024-01-15',
    },
    {
      id: 2,
      name: 'Leather Handbag',
      brand: 'CHANEL',
      price: 4200,
      originalPrice: null,
      image: 'https://images.pexels.com/photos/8365688/pexels-photo-8365688.jpeg',
      rating: 5,
      isNew: false,
      category: 'Handbags',
      color: 'Taupe',
      size: 'Medium',
      stock: 8,
      sales: 89,
      status: 'active',
      description: 'Premium leather handbag with iconic quilted design.',
      sku: 'CHA-LH-002',
      createdAt: '2024-01-10',
    },
    {
      id: 3,
      name: 'Pearl Necklace',
      brand: 'MIKIMOTO',
      price: 1650,
      originalPrice: 2100,
      image: 'https://images.pexels.com/photos/33342835/pexels-photo-33342835.jpeg',
      rating: 5,
      isNew: false,
      category: 'Jewelry',
      color: 'Pearl White',
      size: '18 inches',
      stock: 12,
      sales: 156,
      status: 'active',
      description: 'Cultured pearl necklace with lustrous finish and elegant clasp.',
      sku: 'MIK-PN-003',
      createdAt: '2024-01-05',
    },
    {
      id: 4,
      name: 'Silk Evening Dress',
      brand: 'VALENTINO',
      price: 3200,
      originalPrice: null,
      image: 'https://images.pexels.com/photos/9767824/pexels-photo-9767824.jpeg',
      rating: 5,
      isNew: false,
      category: 'Dresses',
      color: 'Black',
      size: 'Medium',
      stock: 5,
      sales: 67,
      status: 'low_stock',
      description: 'Elegant silk evening dress with sophisticated draping.',
      sku: 'VAL-SED-004',
      createdAt: '2024-01-01',
    },
    {
      id: 5,
      name: 'Diamond Earrings',
      brand: 'TIFFANY & CO.',
      price: 2800,
      originalPrice: null,
      image: 'https://images.pexels.com/photos/691046/pexels-photo-691046.jpeg',
      rating: 5,
      isNew: true,
      category: 'Jewelry',
      color: 'Diamond',
      size: 'Small',
      stock: 20,
      sales: 234,
      status: 'active',
      description: 'Stunning diamond stud earrings with brilliant cut diamonds.',
      sku: 'TIF-DE-005',
      createdAt: '2024-01-20',
    },
    {
      id: 6,
      name: 'Italian Leather Boots',
      brand: 'GUCCI',
      price: 1500,
      originalPrice: 1800,
      image: 'https://images.pexels.com/photos/3746327/pexels-photo-3746327.jpeg',
      rating: 4.8,
      isNew: false,
      category: 'Shoes',
      color: 'Brown',
      size: '8',
      stock: 14,
      sales: 98,
      status: 'active',
      description: 'Handcrafted Italian leather boots with premium craftsmanship.',
      sku: 'GUC-ILB-006',
      createdAt: '2024-01-08',
    },
  ],
  isSearchOpen: false,
  searchQuery: '',
  isUserMenuOpen: false,
};

function appReducer(state: AppState, action: AppAction): AppState {
  switch (action.type) {
    case 'ADD_TO_CART':
      const existingItem = state.cart.find(item => item.id === action.payload.id);
      if (existingItem) {
        return {
          ...state,
          cart: state.cart.map(item =>
            item.id === action.payload.id
              ? { ...item, quantity: item.quantity + 1 }
              : item
          ),
        };
      }
      return {
        ...state,
        cart: [...state.cart, { ...action.payload, quantity: 1 }],
      };

    case 'REMOVE_FROM_CART':
      return {
        ...state,
        cart: state.cart.filter(item => item.id !== action.payload),
      };

    case 'UPDATE_CART_QUANTITY':
      return {
        ...state,
        cart: state.cart.map(item =>
          item.id === action.payload.id
            ? { ...item, quantity: action.payload.quantity }
            : item
        ).filter(item => item.quantity > 0),
      };

    case 'TOGGLE_WISHLIST':
      const isInWishlist = state.wishlist.some(item => item.id === action.payload.id);
      if (isInWishlist) {
        return {
          ...state,
          wishlist: state.wishlist.filter(item => item.id !== action.payload.id),
        };
      }
      return {
        ...state,
        wishlist: [...state.wishlist, action.payload],
      };

    case 'TOGGLE_SEARCH':
      return {
        ...state,
        isSearchOpen: action.payload !== undefined ? action.payload : !state.isSearchOpen,
      };

    case 'SET_SEARCH_QUERY':
      return {
        ...state,
        searchQuery: action.payload,
      };

    case 'TOGGLE_USER_MENU':
      return {
        ...state,
        isUserMenuOpen: action.payload !== undefined ? action.payload : !state.isUserMenuOpen,
      };

    case 'CLEAR_CART':
      return {
        ...state,
        cart: [],
      };

    case 'CLEAR_WISHLIST':
      return {
        ...state,
        wishlist: [],
      };

    case 'ADD_PRODUCT':
      return {
        ...state,
        products: [...state.products, action.payload],
      };

    case 'UPDATE_PRODUCT':
      return {
        ...state,
        products: state.products.map(product =>
          product.id === action.payload.id ? action.payload : product
        ),
      };

    case 'DELETE_PRODUCT':
      return {
        ...state,
        products: state.products.filter(product => product.id !== action.payload),
      };

    case 'SET_PRODUCTS':
      return {
        ...state,
        products: action.payload,
      };

    default:
      return state;
  }
}

const AppContext = createContext<{
  state: AppState;
  dispatch: React.Dispatch<AppAction>;
  addToCart: (product: Product) => void;
  removeFromCart: (id: number) => void;
  toggleWishlist: (product: Product) => void;
  isInWishlist: (id: number) => boolean;
  getCartTotal: () => number;
  getCartItemCount: () => number;
  addProduct: (product: Omit<Product, 'id'>) => void;
  updateProduct: (product: Product) => void;
  deleteProduct: (id: number) => void;
  getProducts: () => Product[];
  getProductsByCategory: (category: string) => Product[];
  getFeaturedProducts: () => Product[];
} | null>(null);

export function AppProvider({ children }: { children: ReactNode }) {
  const [state, dispatch] = useReducer(appReducer, initialState);

  const addToCart = (product: Product) => {
    dispatch({ type: 'ADD_TO_CART', payload: product });
    toast({
      title: 'Added to Cart',
      description: `${product.name} has been added to your cart.`,
    });
  };

  const removeFromCart = (id: number) => {
    const item = state.cart.find(item => item.id === id);
    dispatch({ type: 'REMOVE_FROM_CART', payload: id });
    if (item) {
      toast({
        title: 'Removed from Cart',
        description: `${item.name} has been removed from your cart.`,
      });
    }
  };

  const toggleWishlist = (product: Product) => {
    const isInWishlist = state.wishlist.some(item => item.id === product.id);
    dispatch({ type: 'TOGGLE_WISHLIST', payload: product });
    
    toast({
      title: isInWishlist ? 'Removed from Wishlist' : 'Added to Wishlist',
      description: `${product.name} has been ${isInWishlist ? 'removed from' : 'added to'} your wishlist.`,
    });
  };

  const isInWishlist = (id: number) => {
    return state.wishlist.some(item => item.id === id);
  };

  const getCartTotal = () => {
    return state.cart.reduce((total, item) => total + (item.price * item.quantity), 0);
  };

  const getCartItemCount = () => {
    return state.cart.reduce((total, item) => total + item.quantity, 0);
  };

  const addProduct = (productData: Omit<Product, 'id'>) => {
    const newProduct: Product = {
      ...productData,
      id: Math.max(...state.products.map(p => p.id), 0) + 1,
      stock: productData.stock || 0,
      sales: 0,
      status: (productData.stock || 0) > 10 ? 'active' : (productData.stock || 0) > 0 ? 'low_stock' : 'out_of_stock',
      createdAt: new Date().toISOString().split('T')[0],
    };

    dispatch({ type: 'ADD_PRODUCT', payload: newProduct });
    toast({
      title: 'Product Added',
      description: `${newProduct.name} has been added to the catalog.`,
    });
  };

  const updateProduct = (product: Product) => {
    const updatedProduct = {
      ...product,
      status: (product.stock || 0) > 10 ? 'active' : (product.stock || 0) > 0 ? 'low_stock' : 'out_of_stock',
    };

    dispatch({ type: 'UPDATE_PRODUCT', payload: updatedProduct });
    toast({
      title: 'Product Updated',
      description: `${product.name} has been updated.`,
    });
  };

  const deleteProduct = (id: number) => {
    const product = state.products.find(p => p.id === id);
    dispatch({ type: 'DELETE_PRODUCT', payload: id });

    if (product) {
      toast({
        title: 'Product Deleted',
        description: `${product.name} has been removed from the catalog.`,
      });
    }
  };

  const getProducts = () => {
    return state.products.filter(product => product.status === 'active' || product.status === 'low_stock');
  };

  const getProductsByCategory = (category: string) => {
    return state.products.filter(product =>
      product.category.toLowerCase() === category.toLowerCase() &&
      (product.status === 'active' || product.status === 'low_stock')
    );
  };

  const getFeaturedProducts = () => {
    return state.products
      .filter(product => product.status === 'active' || product.status === 'low_stock')
      .slice(0, 6);
  };

  return (
    <AppContext.Provider value={{
      state,
      dispatch,
      addToCart,
      removeFromCart,
      toggleWishlist,
      isInWishlist,
      getCartTotal,
      getCartItemCount,
      addProduct,
      updateProduct,
      deleteProduct,
      getProducts,
      getProductsByCategory,
      getFeaturedProducts,
    }}>
      {children}
    </AppContext.Provider>
  );
}

export function useApp() {
  const context = useContext(AppContext);
  if (!context) {
    throw new Error('useApp must be used within an AppProvider');
  }
  return context;
}
