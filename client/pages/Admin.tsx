import { useState } from 'react';
import { useAuth } from '@/contexts/AuthContext';
import { useApp } from '@/contexts/AppContext';
import { Link, Navigate } from 'react-router-dom';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Badge } from '@/components/ui/badge';
import { Separator } from '@/components/ui/separator';
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogFooter } from '@/components/ui/dialog';
import { Textarea } from '@/components/ui/textarea';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { AlertDialog, AlertDialogAction, AlertDialogCancel, AlertDialogContent, AlertDialogDescription, AlertDialogFooter, AlertDialogHeader, AlertDialogTitle } from '@/components/ui/alert-dialog';
import { toast } from '@/hooks/use-toast';
import { Sheet, SheetContent, SheetDescription, SheetHeader, SheetTitle, SheetTrigger } from '@/components/ui/sheet';

import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  LineChart,
  Line,
  PieChart,
  Pie,
  Cell
} from 'recharts';
import {
  ShoppingBag,
  Users,
  Package,
  TrendingUp,
  DollarSign,
  Star,
  AlertCircle,
  Plus,
  Search,
  Filter,
  Download,
  Edit,
  Trash2,
  Eye,
  Settings,
  Mail,
  Bell,
  Menu,
  X,
  MoreVertical,
  ChevronDown,
  Grid,
  List
} from 'lucide-react';

interface AdminProduct {
  id: number;
  name: string;
  brand: string;
  price: number;
  stock: number;
  sales: number;
  rating: number;
  status: 'active' | 'low_stock' | 'out_of_stock' | 'inactive';
  image: string;
  category: string;
  description?: string;
  sku?: string;
  createdAt?: string;
}

interface Order {
  id: string;
  customer: string;
  email: string;
  total: number;
  status: 'delivered' | 'shipped' | 'processing' | 'confirmed' | 'cancelled';
  date: string;
  items: number;
  products: Array<{ id: number; name: string; price: number; quantity: number; image: string }>;
  shippingAddress: string;
  paymentMethod: string;
  trackingNumber?: string;
  notes?: string;
}

interface Customer {
  id: number;
  name: string;
  email: string;
  orders: number;
  totalSpent: number;
  joinDate: string;
  status: 'premium' | 'active' | 'inactive';
  phone?: string;
  address?: string;
  lastOrderDate?: string;
}

interface AdminSettings {
  siteName: string;
  siteDescription: string;
  currency: string;
  taxRate: number;
  shippingRate: number;
  emailNotifications: boolean;
  orderAutoConfirm: boolean;
  lowStockThreshold: number;
  maintenanceMode: boolean;
}

export default function Admin() {
  const { state } = useAuth();
  const { state: appState, addProduct, updateProduct, deleteProduct } = useApp();
  const [activeTab, setActiveTab] = useState('dashboard');
  const [searchTerm, setSearchTerm] = useState('');
  const [orderSearchTerm, setOrderSearchTerm] = useState('');
  const [customerSearchTerm, setCustomerSearchTerm] = useState('');
  const [isAddProductOpen, setIsAddProductOpen] = useState(false);
  const [isEditProductOpen, setIsEditProductOpen] = useState(false);
  const [selectedProduct, setSelectedProduct] = useState<AdminProduct | null>(null);
  const [isDeleteDialogOpen, setIsDeleteDialogOpen] = useState(false);
  const [productToDelete, setProductToDelete] = useState<AdminProduct | null>(null);
  const [selectedOrder, setSelectedOrder] = useState<Order | null>(null);
  const [isOrderDetailOpen, setIsOrderDetailOpen] = useState(false);
  const [fileInputRef, setFileInputRef] = useState<HTMLInputElement | null>(null);
  const [isUploading, setIsUploading] = useState(false);
  const [isAddingProduct, setIsAddingProduct] = useState(false);
  const [isMobileSidebarOpen, setIsMobileSidebarOpen] = useState(false);
  const [viewMode, setViewMode] = useState<'grid' | 'list'>('list');
  
  const [settings, setSettings] = useState<AdminSettings>({
    siteName: 'LuxeMarket',
    siteDescription: 'Premium Luxury Marketplace',
    currency: 'USD',
    taxRate: 8.5,
    shippingRate: 25,
    emailNotifications: true,
    orderAutoConfirm: false,
    lowStockThreshold: 10,
    maintenanceMode: false,
  });

  // Redirect if not admin
  if (!state.user || state.user.role !== 'admin') {
    return <Navigate to="/" replace />;
  }

  // Mock data for charts and tables
  const salesData = [
    { month: 'Jan', sales: 45000, orders: 120 },
    { month: 'Feb', sales: 52000, orders: 145 },
    { month: 'Mar', sales: 48000, orders: 130 },
    { month: 'Apr', sales: 61000, orders: 170 },
    { month: 'May', sales: 55000, orders: 155 },
    { month: 'Jun', sales: 67000, orders: 190 },
  ];

  const categoryData = [
    { name: 'Women\'s Fashion', value: 35, color: '#8B5CF6' },
    { name: 'Men\'s Fashion', value: 28, color: '#06B6D4' },
    { name: 'Accessories', value: 20, color: '#10B981' },
    { name: 'Home & Living', value: 17, color: '#F59E0B' },
  ];

  const [orders, setOrders] = useState<Order[]>([
    {
      id: 'LUX-2024-001',
      customer: 'Sophie Anderson',
      email: 'sophie@email.com',
      total: 890,
      status: 'delivered',
      date: '2024-01-20',
      items: 1,
      products: [{ id: 1, name: 'Cashmere Silk Scarf', price: 890, quantity: 1, image: 'https://images.pexels.com/photos/7594732/pexels-photo-7594732.jpeg' }],
      shippingAddress: '123 Luxury Ave, Beverly Hills, CA 90210',
      paymentMethod: 'Credit Card (**** 4567)',
      trackingNumber: 'LX1234567890',
      notes: 'Gift wrapped'
    },
    {
      id: 'LUX-2024-002',
      customer: 'James Wilson',
      email: 'james@email.com',
      total: 4200,
      status: 'shipped',
      date: '2024-01-19',
      items: 2,
      products: [
        { id: 2, name: 'Leather Handbag', price: 4200, quantity: 1, image: 'https://images.pexels.com/photos/8365688/pexels-photo-8365688.jpeg' }
      ],
      shippingAddress: '456 Fashion St, New York, NY 10001',
      paymentMethod: 'Credit Card (**** 8901)',
      trackingNumber: 'LX2345678901',
    },
    {
      id: 'LUX-2024-003',
      customer: 'Emma Thompson',
      email: 'emma@email.com',
      total: 1650,
      status: 'processing',
      date: '2024-01-18',
      items: 1,
      products: [{ id: 3, name: 'Pearl Necklace', price: 1650, quantity: 1, image: 'https://images.pexels.com/photos/33342835/pexels-photo-33342835.jpeg' }],
      shippingAddress: '789 Elite Blvd, Miami, FL 33101',
      paymentMethod: 'PayPal',
    },
    {
      id: 'LUX-2024-004',
      customer: 'Michael Brown',
      email: 'michael@email.com',
      total: 3200,
      status: 'confirmed',
      date: '2024-01-17',
      items: 3,
      products: [{ id: 4, name: 'Silk Evening Dress', price: 3200, quantity: 1, image: 'https://images.pexels.com/photos/9767824/pexels-photo-9767824.jpeg' }],
      shippingAddress: '321 Prestige Dr, San Francisco, CA 94102',
      paymentMethod: 'Credit Card (**** 2345)',
    },
  ]);

  // Use products from global state
  const products = appState.products as AdminProduct[];

  const [newProduct, setNewProduct] = useState<Partial<AdminProduct>>({
    name: '',
    brand: '',
    price: 0,
    stock: 0,
    rating: 5.0,
    status: 'active',
    image: '',
    category: '',
    description: '',
    sku: '',
    color: '',
    size: '',
  });

  const [customers, setCustomers] = useState<Customer[]>([
    {
      id: 1,
      name: 'Sophie Anderson',
      email: 'sophie@email.com',
      orders: 12,
      totalSpent: 8400,
      joinDate: '2023-06-15',
      status: 'premium',
      phone: '+1 (555) 123-4567',
      address: '123 Luxury Ave, Beverly Hills, CA 90210',
      lastOrderDate: '2024-01-20',
    },
    {
      id: 2,
      name: 'James Wilson',
      email: 'james@email.com',
      orders: 8,
      totalSpent: 5200,
      joinDate: '2023-08-22',
      status: 'active',
      phone: '+1 (555) 234-5678',
      address: '456 Fashion St, New York, NY 10001',
      lastOrderDate: '2024-01-19',
    },
    {
      id: 3,
      name: 'Emma Thompson',
      email: 'emma@email.com',
      orders: 15,
      totalSpent: 12800,
      joinDate: '2023-04-10',
      status: 'premium',
      phone: '+1 (555) 345-6789',
      address: '789 Elite Blvd, Miami, FL 33101',
      lastOrderDate: '2024-01-18',
    },
    {
      id: 4,
      name: 'Michael Brown',
      email: 'michael@email.com',
      orders: 6,
      totalSpent: 3600,
      joinDate: '2023-11-05',
      status: 'active',
      phone: '+1 (555) 456-7890',
      address: '321 Prestige Dr, San Francisco, CA 94102',
      lastOrderDate: '2024-01-17',
    },
  ]);

  const tabs = [
    { id: 'dashboard', label: 'Dashboard', icon: BarChart },
    { id: 'orders', label: 'Orders', icon: ShoppingBag },
    { id: 'products', label: 'Products', icon: Package },
    { id: 'customers', label: 'Customers', icon: Users },
    { id: 'analytics', label: 'Analytics', icon: TrendingUp },
    { id: 'settings', label: 'Settings', icon: Settings },
  ];

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'delivered': return 'bg-green-100 text-green-800';
      case 'shipped': return 'bg-blue-100 text-blue-800';
      case 'processing': return 'bg-yellow-100 text-yellow-800';
      case 'confirmed': return 'bg-purple-100 text-purple-800';
      case 'premium': return 'bg-luxury-champagne/20 text-luxury-champagne-dark';
      case 'active': return 'bg-green-100 text-green-800';
      case 'low_stock': return 'bg-red-100 text-red-800';
      case 'out_of_stock': return 'bg-red-100 text-red-800';
      case 'inactive': return 'bg-gray-100 text-gray-800';
      default: return 'bg-gray-100 text-gray-800';
    }
  };

  const handleAddProduct = () => {
    if (!newProduct.name || !newProduct.brand || !newProduct.price || !newProduct.category) {
      toast({
        title: 'Error',
        description: 'Please fill in all required fields.',
        variant: 'destructive',
      });
      return;
    }

    setIsAddingProduct(true);

    const productToAdd = {
      name: newProduct.name!,
      brand: newProduct.brand!,
      price: newProduct.price!,
      originalPrice: newProduct.originalPrice || undefined,
      stock: newProduct.stock || 0,
      rating: newProduct.rating || 5.0,
      image: newProduct.image || 'https://images.pexels.com/photos/298863/pexels-photo-298863.jpeg',
      category: newProduct.category!,
      description: newProduct.description || '',
      sku: newProduct.sku || `${newProduct.brand!.substr(0,3).toUpperCase()}-${Date.now()}`,
      isNew: true,
      color: newProduct.color || 'Various',
      size: newProduct.size || 'Various',
    };

    addProduct(productToAdd);
    setNewProduct({
      name: '',
      brand: '',
      price: 0,
      stock: 0,
      rating: 5.0,
      status: 'active',
      image: '',
      category: '',
      description: '',
      sku: '',
      color: '',
      size: '',
    });

    // Reset all related states
    setIsAddProductOpen(false);
    setIsAddingProduct(false);
    setIsUploading(false);

    // Additional success feedback
    setTimeout(() => {
      toast({
        title: 'Product Added Successfully! ✅',
        description: `${productToAdd.name} is now live on your website and visible to customers.`,
        duration: 5000,
      });
    }, 500);
  };

  const handleEditProduct = () => {
    if (!selectedProduct || !selectedProduct.name || !selectedProduct.brand || !selectedProduct.price || !selectedProduct.category) {
      toast({
        title: 'Error',
        description: 'Please fill in all required fields.',
        variant: 'destructive',
      });
      return;
    }

    const updatedProduct = {
      ...selectedProduct,
      color: selectedProduct.color || 'Various',
      size: selectedProduct.size || 'Various',
    };

    updateProduct(updatedProduct);
    setIsEditProductOpen(false);
    setSelectedProduct(null);
  };

  const handleDeleteProduct = () => {
    if (!productToDelete) return;

    deleteProduct(productToDelete.id);
    setIsDeleteDialogOpen(false);
    setProductToDelete(null);
  };

  const openEditDialog = (product: AdminProduct) => {
    setSelectedProduct({ ...product });
    setIsEditProductOpen(true);
  };

  const openDeleteDialog = (product: AdminProduct) => {
    setProductToDelete(product);
    setIsDeleteDialogOpen(true);
  };

  const handleFileUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      setIsUploading(true);
      // Simulate file upload
      setTimeout(() => {
        const imageUrl = URL.createObjectURL(file);

        // Check if we're in edit mode (edit dialog open) or add mode (add dialog open)
        if (isEditProductOpen && selectedProduct) {
          setSelectedProduct({ ...selectedProduct, image: imageUrl });
        } else if (isAddProductOpen) {
          setNewProduct(prev => ({ ...prev, image: imageUrl }));
        }

        setIsUploading(false);
        toast({
          title: 'Image Uploaded',
          description: 'Product image has been uploaded successfully.',
        });
      }, 1500);
    }
  };

  const handleOrderStatusUpdate = (orderId: string, newStatus: Order['status']) => {
    setOrders(orders.map(order =>
      order.id === orderId ? { ...order, status: newStatus } : order
    ));
    toast({
      title: 'Order Updated',
      description: `Order ${orderId} status changed to ${newStatus}.`,
    });
  };

  const handleSettingsUpdate = (key: keyof AdminSettings, value: any) => {
    setSettings({ ...settings, [key]: value });
    toast({
      title: 'Settings Updated',
      description: 'Settings have been saved successfully.',
    });
  };

  const openOrderDetail = (order: Order) => {
    setSelectedOrder(order);
    setIsOrderDetailOpen(true);
  };

  const filteredProducts = products.filter(product =>
    product.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
    product.brand.toLowerCase().includes(searchTerm.toLowerCase()) ||
    product.category.toLowerCase().includes(searchTerm.toLowerCase())
  );

  const filteredOrders = orders.filter(order =>
    order.id.toLowerCase().includes(orderSearchTerm.toLowerCase()) ||
    order.customer.toLowerCase().includes(orderSearchTerm.toLowerCase()) ||
    order.email.toLowerCase().includes(orderSearchTerm.toLowerCase())
  );

  const filteredCustomers = customers.filter(customer =>
    customer.name.toLowerCase().includes(customerSearchTerm.toLowerCase()) ||
    customer.email.toLowerCase().includes(customerSearchTerm.toLowerCase())
  );

  // Mobile-optimized Dashboard with collapsible cards
  const renderMobileDashboard = () => (
    <div className="space-y-6">
      {/* Key Metrics Grid - Mobile Optimized */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        <Card className="p-4">
          <div className="text-center">
            <DollarSign className="h-6 w-6 text-luxury-sage mx-auto mb-2" />
            <p className="text-xs text-muted-foreground">Revenue</p>
            <p className="text-lg font-bold">$328K</p>
            <p className="text-xs text-green-600">+12.5%</p>
          </div>
        </Card>

        <Card className="p-4">
          <div className="text-center">
            <ShoppingBag className="h-6 w-6 text-luxury-sage mx-auto mb-2" />
            <p className="text-xs text-muted-foreground">Orders</p>
            <p className="text-lg font-bold">1,210</p>
            <p className="text-xs text-green-600">+8.2%</p>
          </div>
        </Card>

        <Card className="p-4">
          <div className="text-center">
            <Users className="h-6 w-6 text-luxury-sage mx-auto mb-2" />
            <p className="text-xs text-muted-foreground">Customers</p>
            <p className="text-lg font-bold">842</p>
            <p className="text-xs text-green-600">+15.3%</p>
          </div>
        </Card>

        <Card className="p-4">
          <div className="text-center">
            <TrendingUp className="h-6 w-6 text-luxury-sage mx-auto mb-2" />
            <p className="text-xs text-muted-foreground">Avg Order</p>
            <p className="text-lg font-bold">$271</p>
            <p className="text-xs text-green-600">+5.1%</p>
          </div>
        </Card>
      </div>

      {/* Charts - Mobile Responsive */}
      <div className="space-y-6">
        <Card>
          <CardHeader className="pb-4">
            <CardTitle className="text-lg">Sales Overview</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="h-64 w-full">
              <ResponsiveContainer width="100%" height="100%">
                <LineChart data={salesData}>
                  <CartesianGrid strokeDasharray="3 3" />
                  <XAxis dataKey="month" />
                  <YAxis />
                  <Tooltip />
                  <Line
                    type="monotone"
                    dataKey="sales"
                    stroke="#2d5a35"
                    strokeWidth={2}
                    dot={{ r: 4 }}
                  />
                </LineChart>
              </ResponsiveContainer>
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="pb-4">
            <CardTitle className="text-lg">Category Distribution</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-3">
              {categoryData.map((item, index) => (
                <div key={index} className="flex items-center justify-between">
                  <div className="flex items-center gap-3">
                    <div
                      className="w-4 h-4 rounded"
                      style={{ backgroundColor: item.color }}
                    ></div>
                    <span className="text-sm font-medium">{item.name}</span>
                  </div>
                  <span className="text-sm text-muted-foreground">{item.value}%</span>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Recent Activity - Mobile */}
      <div className="space-y-6">
        <Card>
          <CardHeader className="flex flex-row items-center justify-between pb-4">
            <CardTitle className="text-lg">Recent Orders</CardTitle>
            <Button variant="outline" size="sm" onClick={() => setActiveTab('orders')}>
              View All
            </Button>
          </CardHeader>
          <CardContent className="space-y-4">
            {orders.slice(0, 3).map((order) => (
              <div key={order.id} className="flex items-center justify-between p-3 bg-muted/30 rounded-lg">
                <div className="flex-1">
                  <p className="font-medium text-sm">{order.id}</p>
                  <p className="text-xs text-muted-foreground">{order.customer}</p>
                </div>
                <div className="text-right">
                  <p className="font-medium text-sm">${order.total.toLocaleString()}</p>
                  <Badge className={`${getStatusColor(order.status)} text-xs`}>
                    {order.status}
                  </Badge>
                </div>
              </div>
            ))}
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="pb-4">
            <CardTitle className="text-lg flex items-center gap-2">
              <AlertCircle className="h-5 w-5 text-red-500" />
              Low Stock Alerts
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            {products.filter(p => p.status === 'low_stock').slice(0, 3).map((product) => (
              <div key={product.id} className="flex items-center gap-3 p-3 bg-red-50 rounded-lg">
                <img
                  src={product.image}
                  alt={product.name}
                  className="w-10 h-10 object-cover rounded"
                />
                <div className="flex-1 min-w-0">
                  <p className="font-medium text-sm truncate">{product.name}</p>
                  <p className="text-xs text-muted-foreground">{product.brand}</p>
                </div>
                <div className="text-right">
                  <p className="font-medium text-sm text-red-600">{product.stock} left</p>
                  <Button variant="outline" size="sm" className="mt-1">
                    Restock
                  </Button>
                </div>
              </div>
            ))}
          </CardContent>
        </Card>
      </div>
    </div>
  );

  // Mobile-optimized Products with grid/list toggle
  const renderMobileProducts = () => (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row gap-4 justify-between items-start sm:items-center">
        <div>
          <h2 className="text-xl font-bold">Products</h2>
          <p className="text-sm text-muted-foreground">{products.length} total products</p>
        </div>
        <div className="flex gap-2 w-full sm:w-auto">
          <Button
            className="flex-1 sm:flex-none bg-luxury-deep-forest hover:bg-luxury-sage"
            onClick={() => setIsAddProductOpen(true)}
            size="sm"
          >
            <Plus className="h-4 w-4 mr-2" />
            Add Product
          </Button>
          <div className="flex bg-muted rounded-lg p-1">
            <Button
              variant={viewMode === 'list' ? 'default' : 'ghost'}
              size="sm"
              onClick={() => setViewMode('list')}
              className="px-3"
            >
              <List className="h-4 w-4" />
            </Button>
            <Button
              variant={viewMode === 'grid' ? 'default' : 'ghost'}
              size="sm"
              onClick={() => setViewMode('grid')}
              className="px-3"
            >
              <Grid className="h-4 w-4" />
            </Button>
          </div>
        </div>
      </div>

      {/* Search */}
      <div className="relative">
        <Search className="absolute left-3 top-3 h-4 w-4 text-muted-foreground" />
        <Input
          placeholder="Search products..."
          value={searchTerm}
          onChange={(e) => setSearchTerm(e.target.value)}
          className="pl-10"
        />
      </div>

      {/* Products Display */}
      {viewMode === 'grid' ? (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4">
          {filteredProducts.map((product) => (
            <Card key={product.id} className="overflow-hidden">
              <div className="aspect-square relative">
                <img
                  src={product.image}
                  alt={product.name}
                  className="w-full h-full object-cover"
                />
                {product.isNew && (
                  <span className="absolute top-2 left-2 bg-green-500 text-white text-xs px-2 py-1 rounded-full">
                    NEW
                  </span>
                )}
              </div>
              <CardContent className="p-4">
                <div className="mb-2">
                  <h3 className="font-medium text-sm truncate">{product.name}</h3>
                  <p className="text-xs text-muted-foreground">{product.brand}</p>
                </div>
                <div className="flex justify-between items-center mb-3">
                  <span className="font-bold text-sm">${product.price}</span>
                  <Badge className={getStatusColor(product.status)} >
                    {product.status.replace('_', ' ')}
                  </Badge>
                </div>
                <div className="flex gap-1">
                  <Button
                    variant="outline"
                    size="sm"
                    onClick={() => openEditDialog(product)}
                    className="flex-1"
                  >
                    <Edit className="h-3 w-3" />
                  </Button>
                  <Button
                    variant="outline"
                    size="sm"
                    onClick={() => openDeleteDialog(product)}
                    className="flex-1 hover:bg-red-500 hover:text-white"
                  >
                    <Trash2 className="h-3 w-3" />
                  </Button>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      ) : (
        <div className="space-y-3">
          {filteredProducts.map((product) => (
            <Card key={product.id} className="p-4">
              <div className="flex items-center gap-4">
                <img
                  src={product.image}
                  alt={product.name}
                  className="w-16 h-16 object-cover rounded-lg"
                />
                <div className="flex-1 min-w-0">
                  <div className="flex items-center gap-2 mb-1">
                    <h3 className="font-medium text-sm truncate">{product.name}</h3>
                    {product.isNew && (
                      <span className="bg-green-100 text-green-800 text-xs px-2 py-1 rounded-full">
                        NEW
                      </span>
                    )}
                  </div>
                  <p className="text-xs text-muted-foreground mb-1">{product.brand}</p>
                  <div className="flex items-center gap-4 text-xs">
                    <span className="font-bold">${product.price}</span>
                    <span className={product.stock < 10 ? 'text-red-600' : ''}>
                      Stock: {product.stock}
                    </span>
                    <Badge className={getStatusColor(product.status)}>
                      {product.status.replace('_', ' ')}
                    </Badge>
                  </div>
                </div>
                <div className="flex flex-col gap-2">
                  <Button
                    variant="outline"
                    size="sm"
                    onClick={() => openEditDialog(product)}
                  >
                    <Edit className="h-3 w-3" />
                  </Button>
                  <Button
                    variant="outline"
                    size="sm"
                    onClick={() => openDeleteDialog(product)}
                    className="hover:bg-red-500 hover:text-white"
                  >
                    <Trash2 className="h-3 w-3" />
                  </Button>
                </div>
              </div>
            </Card>
          ))}
        </div>
      )}
    </div>
  );

  // Mobile-optimized Orders
  const renderMobileOrders = () => (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row gap-4 justify-between items-start sm:items-center">
        <h2 className="text-xl font-bold">Orders</h2>
        <div className="flex gap-2 w-full sm:w-auto">
          <Button variant="outline" size="sm" className="flex-1 sm:flex-none">
            <Download className="h-4 w-4 mr-2" />
            Export
          </Button>
          <Button variant="outline" size="sm" className="flex-1 sm:flex-none">
            <Filter className="h-4 w-4 mr-2" />
            Filter
          </Button>
        </div>
      </div>

      {/* Search */}
      <div className="relative">
        <Search className="absolute left-3 top-3 h-4 w-4 text-muted-foreground" />
        <Input
          placeholder="Search orders..."
          value={orderSearchTerm}
          onChange={(e) => setOrderSearchTerm(e.target.value)}
          className="pl-10"
        />
      </div>

      {/* Orders List - Mobile Cards */}
      <div className="space-y-4">
        {filteredOrders.map((order) => (
          <Card key={order.id} className="p-4">
            <div className="space-y-3">
              <div className="flex justify-between items-start">
                <div>
                  <p className="font-mono text-sm font-medium">{order.id}</p>
                  <p className="text-sm text-muted-foreground">{order.customer}</p>
                  <p className="text-xs text-muted-foreground">{order.email}</p>
                </div>
                <Badge className={getStatusColor(order.status)}>
                  {order.status}
                </Badge>
              </div>
              
              <div className="flex justify-between items-center pt-2 border-t">
                <div>
                  <p className="text-sm font-medium">${order.total.toLocaleString()}</p>
                  <p className="text-xs text-muted-foreground">
                    {new Date(order.date).toLocaleDateString()}
                  </p>
                </div>
                <div className="flex gap-2">
                  <Button variant="outline" size="sm">
                    <Eye className="h-3 w-3" />
                  </Button>
                  <Button variant="outline" size="sm">
                    <Edit className="h-3 w-3" />
                  </Button>
                </div>
              </div>
            </div>
          </Card>
        ))}
      </div>
    </div>
  );

  // Mobile-optimized Customers
  const renderMobileCustomers = () => (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row gap-4 justify-between items-start sm:items-center">
        <div>
          <h2 className="text-xl font-bold">Customers</h2>
          <p className="text-sm text-muted-foreground">{customers.length} total customers</p>
        </div>
        <Button className="w-full sm:w-auto bg-luxury-deep-forest hover:bg-luxury-sage" size="sm">
          <Plus className="h-4 w-4 mr-2" />
          Add Customer
        </Button>
      </div>

      {/* Customer Stats */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        <Card className="p-4 text-center">
          <p className="text-xs text-muted-foreground">Total</p>
          <p className="text-lg font-bold">{customers.length}</p>
        </Card>
        <Card className="p-4 text-center">
          <p className="text-xs text-muted-foreground">Premium</p>
          <p className="text-lg font-bold text-luxury-champagne-dark">
            {customers.filter(c => c.status === 'premium').length}
          </p>
        </Card>
        <Card className="p-4 text-center">
          <p className="text-xs text-muted-foreground">Avg Order</p>
          <p className="text-lg font-bold">
            ${(customers.reduce((sum, c) => sum + c.totalSpent, 0) / customers.reduce((sum, c) => sum + c.orders, 1)).toFixed(0)}
          </p>
        </Card>
        <Card className="p-4 text-center">
          <p className="text-xs text-muted-foreground">Revenue</p>
          <p className="text-lg font-bold text-green-600">
            ${customers.reduce((sum, c) => sum + c.totalSpent, 0).toLocaleString()}
          </p>
        </Card>
      </div>

      {/* Search */}
      <div className="relative">
        <Search className="absolute left-3 top-3 h-4 w-4 text-muted-foreground" />
        <Input
          placeholder="Search customers..."
          value={customerSearchTerm}
          onChange={(e) => setCustomerSearchTerm(e.target.value)}
          className="pl-10"
        />
      </div>

      {/* Customers List */}
      <div className="space-y-4">
        {filteredCustomers.map((customer) => (
          <Card key={customer.id} className="p-4">
            <div className="space-y-3">
              <div className="flex justify-between items-start">
                <div>
                  <p className="font-medium text-sm">{customer.name}</p>
                  <p className="text-xs text-muted-foreground">{customer.email}</p>
                  {customer.phone && (
                    <p className="text-xs text-muted-foreground">{customer.phone}</p>
                  )}
                </div>
                <Badge className={getStatusColor(customer.status)}>
                  {customer.status}
                </Badge>
              </div>
              
              <div className="grid grid-cols-3 gap-4 pt-2 border-t text-center">
                <div>
                  <p className="text-xs text-muted-foreground">Orders</p>
                  <p className="font-medium text-sm">{customer.orders}</p>
                </div>
                <div>
                  <p className="text-xs text-muted-foreground">Spent</p>
                  <p className="font-medium text-sm">${customer.totalSpent.toLocaleString()}</p>
                </div>
                <div>
                  <p className="text-xs text-muted-foreground">Joined</p>
                  <p className="font-medium text-sm">
                    {new Date(customer.joinDate).toLocaleDateString()}
                  </p>
                </div>
              </div>
              
              <div className="flex gap-2 pt-2">
                <Button variant="outline" size="sm" className="flex-1">
                  <Eye className="h-3 w-3 mr-2" />
                  View
                </Button>
                <Button variant="outline" size="sm" className="flex-1">
                  <Mail className="h-3 w-3 mr-2" />
                  Email
                </Button>
              </div>
            </div>
          </Card>
        ))}
      </div>
    </div>
  );

  // Mobile-optimized Analytics
  const renderMobileAnalytics = () => (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row gap-4 justify-between items-start sm:items-center">
        <h2 className="text-xl font-bold">Analytics</h2>
        <Button variant="outline" size="sm">
          <Download className="h-4 w-4 mr-2" />
          Export Report
        </Button>
      </div>

      {/* Real-time Metrics */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        <Card className="p-4 text-center">
          <div className="text-lg font-bold text-green-600">
            ${orders.reduce((sum, o) => sum + o.total, 0).toLocaleString()}
          </div>
          <p className="text-xs text-muted-foreground">Real-time Sales</p>
          <p className="text-xs text-green-600">+12.5% vs last period</p>
        </Card>
        <Card className="p-4 text-center">
          <div className="text-lg font-bold">3.2%</div>
          <p className="text-xs text-muted-foreground">Conversion Rate</p>
          <p className="text-xs text-green-600">+0.5% improvement</p>
        </Card>
        <Card className="p-4 text-center">
          <div className="text-lg font-bold text-blue-600">
            {customers.filter(c => c.status === 'active' || c.status === 'premium').length}
          </div>
          <p className="text-xs text-muted-foreground">Active Users</p>
          <p className="text-xs text-green-600">+8% growth</p>
        </Card>
        <Card className="p-4 text-center">
          <div className="text-lg font-bold">42.3%</div>
          <p className="text-xs text-muted-foreground">Bounce Rate</p>
          <p className="text-xs text-red-600">-2.1% improvement</p>
        </Card>
      </div>

      {/* Charts */}
      <div className="space-y-6">
        <Card>
          <CardHeader>
            <CardTitle className="text-lg">Sales Performance</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="h-64">
              <ResponsiveContainer width="100%" height="100%">
                <BarChart data={salesData}>
                  <CartesianGrid strokeDasharray="3 3" />
                  <XAxis dataKey="month" />
                  <YAxis />
                  <Tooltip />
                  <Bar dataKey="sales" fill="#2d5a35" radius={[4, 4, 0, 0]} />
                </BarChart>
              </ResponsiveContainer>
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle className="text-lg">Top Products</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              {products.sort((a, b) => b.sales - a.sales).slice(0, 5).map((product, index) => (
                <div key={product.id} className="flex items-center gap-3">
                  <div className="w-6 h-6 rounded-full bg-luxury-sage text-white text-xs font-bold flex items-center justify-center">
                    {index + 1}
                  </div>
                  <img src={product.image} alt={product.name} className="w-10 h-10 object-cover rounded" />
                  <div className="flex-1 min-w-0">
                    <p className="font-medium text-sm truncate">{product.name}</p>
                    <p className="text-xs text-muted-foreground">{product.brand}</p>
                  </div>
                  <div className="text-right">
                    <p className="font-medium text-sm">{product.sales} sales</p>
                    <p className="text-xs text-muted-foreground">${product.price}</p>
                  </div>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );

  // Mobile-optimized Settings
  const renderMobileSettings = () => (
    <div className="space-y-6">
      <h2 className="text-xl font-bold">Settings</h2>

      <div className="space-y-6">
        {/* General Settings */}
        <Card>
          <CardHeader>
            <CardTitle className="text-lg">General Settings</CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="space-y-2">
              <Label htmlFor="siteName">Site Name</Label>
              <Input
                id="siteName"
                value={settings.siteName}
                onChange={(e) => handleSettingsUpdate('siteName', e.target.value)}
              />
            </div>
            <div className="space-y-2">
              <Label htmlFor="siteDescription">Site Description</Label>
              <Textarea
                id="siteDescription"
                value={settings.siteDescription}
                onChange={(e) => handleSettingsUpdate('siteDescription', e.target.value)}
                rows={3}
              />
            </div>
            <div className="space-y-2">
              <Label htmlFor="currency">Currency</Label>
              <Select value={settings.currency} onValueChange={(value) => handleSettingsUpdate('currency', value)}>
                <SelectTrigger>
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="USD">USD - US Dollar</SelectItem>
                  <SelectItem value="EUR">EUR - Euro</SelectItem>
                  <SelectItem value="GBP">GBP - British Pound</SelectItem>
                  <SelectItem value="JPY">JPY - Japanese Yen</SelectItem>
                </SelectContent>
              </Select>
            </div>
          </CardContent>
        </Card>

        {/* Financial Settings */}
        <Card>
          <CardHeader>
            <CardTitle className="text-lg">Financial Settings</CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div className="space-y-2">
                <Label htmlFor="taxRate">Tax Rate (%)</Label>
                <Input
                  id="taxRate"
                  type="number"
                  step="0.1"
                  value={settings.taxRate}
                  onChange={(e) => handleSettingsUpdate('taxRate', parseFloat(e.target.value))}
                />
              </div>
              <div className="space-y-2">
                <Label htmlFor="shippingRate">Shipping Rate ($)</Label>
                <Input
                  id="shippingRate"
                  type="number"
                  value={settings.shippingRate}
                  onChange={(e) => handleSettingsUpdate('shippingRate', parseFloat(e.target.value))}
                />
              </div>
            </div>
            <div className="space-y-2">
              <Label htmlFor="lowStockThreshold">Low Stock Threshold</Label>
              <Input
                id="lowStockThreshold"
                type="number"
                value={settings.lowStockThreshold}
                onChange={(e) => handleSettingsUpdate('lowStockThreshold', parseInt(e.target.value))}
              />
            </div>
          </CardContent>
        </Card>

        {/* Notifications */}
        <Card>
          <CardHeader>
            <CardTitle className="text-lg">Notifications</CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="flex items-center justify-between">
              <div>
                <Label>Email Notifications</Label>
                <p className="text-sm text-muted-foreground">Receive order and system notifications</p>
              </div>
              <Button
                variant={settings.emailNotifications ? "default" : "outline"}
                size="sm"
                onClick={() => handleSettingsUpdate('emailNotifications', !settings.emailNotifications)}
              >
                {settings.emailNotifications ? 'On' : 'Off'}
              </Button>
            </div>
            <div className="flex items-center justify-between">
              <div>
                <Label>Auto-confirm Orders</Label>
                <p className="text-sm text-muted-foreground">Automatically confirm new orders</p>
              </div>
              <Button
                variant={settings.orderAutoConfirm ? "default" : "outline"}
                size="sm"
                onClick={() => handleSettingsUpdate('orderAutoConfirm', !settings.orderAutoConfirm)}
              >
                {settings.orderAutoConfirm ? 'On' : 'Off'}
              </Button>
            </div>
          </CardContent>
        </Card>

        {/* System Settings */}
        <Card>
          <CardHeader>
            <CardTitle className="text-lg">System</CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="flex items-center justify-between">
              <div>
                <Label>Maintenance Mode</Label>
                <p className="text-sm text-muted-foreground">Put site in maintenance mode</p>
              </div>
              <Button
                variant={settings.maintenanceMode ? "destructive" : "outline"}
                size="sm"
                onClick={() => handleSettingsUpdate('maintenanceMode', !settings.maintenanceMode)}
              >
                {settings.maintenanceMode ? 'Active' : 'Inactive'}
              </Button>
            </div>
            <Separator />
            <div className="space-y-2">
              <Label>Backup & Export</Label>
              <div className="flex flex-col sm:flex-row gap-2">
                <Button variant="outline" size="sm" className="flex-1">
                  <Download className="h-4 w-4 mr-2" />
                  Export Data
                </Button>
                <Button variant="outline" size="sm" className="flex-1">
                  Backup Database
                </Button>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );

  const renderTabContent = () => {
    switch (activeTab) {
      case 'dashboard':
        return renderMobileDashboard();
      case 'orders':
        return renderMobileOrders();
      case 'products':
        return renderMobileProducts();
      case 'customers':
        return renderMobileCustomers();
      case 'analytics':
        return renderMobileAnalytics();
      case 'settings':
        return renderMobileSettings();
      default:
        return <div className="text-center py-12 text-muted-foreground">Coming soon...</div>;
    }
  };

  // Mobile Sidebar Component
  const MobileSidebar = () => (
    <Sheet open={isMobileSidebarOpen} onOpenChange={setIsMobileSidebarOpen}>
      <SheetContent side="left" className="w-64 p-0">
        <SheetHeader className="p-6 pb-4">
          <SheetTitle className="text-left">Admin Menu</SheetTitle>
          <SheetDescription className="text-left">
            Navigate through your dashboard
          </SheetDescription>
        </SheetHeader>
        <div className="px-4 pb-6">
          <div className="space-y-2">
            {tabs.map((tab) => {
              const Icon = tab.icon;
              return (
                <button
                  key={tab.id}
                  onClick={() => {
                    setActiveTab(tab.id);
                    setIsMobileSidebarOpen(false);
                  }}
                  className={`w-full flex items-center gap-3 px-4 py-3 rounded-lg text-left transition-colors ${
                    activeTab === tab.id
                      ? 'bg-luxury-sage text-white'
                      : 'text-muted-foreground hover:bg-muted hover:text-foreground'
                  }`}
                >
                  <Icon className="h-5 w-5" />
                  {tab.label}
                </button>
              );
            })}
          </div>
        </div>
      </SheetContent>
    </Sheet>
  );

  return (
    <div className="min-h-screen bg-muted/30">
      {/* Mobile Header */}
      <div className="lg:hidden sticky top-0 z-40 bg-white border-b border-border px-4 py-3">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-3">
            <Button
              variant="ghost"
              size="sm"
              onClick={() => setIsMobileSidebarOpen(true)}
            >
              <Menu className="h-5 w-5" />
            </Button>
            <div>
              <h1 className="text-lg font-semibold">Admin Dashboard</h1>
              <p className="text-xs text-muted-foreground">
                {tabs.find(tab => tab.id === activeTab)?.label}
              </p>
            </div>
          </div>
          <div className="flex items-center gap-2">
            <Button variant="ghost" size="sm">
              <Bell className="h-4 w-4" />
            </Button>
            <Link to="/">
              <Button variant="ghost" size="sm">
                <X className="h-4 w-4" />
              </Button>
            </Link>
          </div>
        </div>
      </div>

      <div className="container mx-auto px-4 py-6 lg:py-8">
        {/* Desktop Header */}
        <div className="hidden lg:block mb-8">
          <h1 className="text-3xl font-light text-foreground mb-2">Admin Dashboard</h1>
          <p className="text-muted-foreground">
            Welcome back, {state.user.firstName}. Manage your luxury marketplace.
          </p>
        </div>

        <div className="flex gap-8">
          {/* Desktop Sidebar */}
          <div className="hidden lg:block w-64 space-y-2">
            {tabs.map((tab) => {
              const Icon = tab.icon;
              return (
                <button
                  key={tab.id}
                  onClick={() => setActiveTab(tab.id)}
                  className={`w-full flex items-center gap-3 px-4 py-3 rounded-lg text-left transition-colors ${
                    activeTab === tab.id
                      ? 'bg-luxury-sage text-white'
                      : 'text-muted-foreground hover:bg-muted hover:text-foreground'
                  }`}
                >
                  <Icon className="h-5 w-5" />
                  {tab.label}
                </button>
              );
            })}
          </div>

          {/* Main Content */}
          <div className="flex-1 min-w-0">
            {renderTabContent()}
          </div>
        </div>
      </div>

      {/* Mobile Sidebar */}
      <MobileSidebar />

      {/* Add Product Dialog - Mobile Optimized */}
      <Dialog
        open={isAddProductOpen}
        onOpenChange={(open) => {
          if (!isUploading && !isAddingProduct) {
            setIsAddProductOpen(open);
          }
        }}
      >
        <DialogContent className="max-w-2xl max-h-[90vh] overflow-y-auto">
          <DialogHeader>
            <DialogTitle>Add New Product</DialogTitle>
          </DialogHeader>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 py-4">
            <div className="space-y-2">
              <Label htmlFor="name">Product Name *</Label>
              <Input
                id="name"
                value={newProduct.name || ''}
                onChange={(e) => setNewProduct({ ...newProduct, name: e.target.value })}
                placeholder="Enter product name"
              />
            </div>
            <div className="space-y-2">
              <Label htmlFor="brand">Brand *</Label>
              <Input
                id="brand"
                value={newProduct.brand || ''}
                onChange={(e) => setNewProduct({ ...newProduct, brand: e.target.value })}
                placeholder="Enter brand name"
              />
            </div>
            <div className="space-y-2">
              <Label htmlFor="category">Category *</Label>
              <Select value={newProduct.category} onValueChange={(value) => setNewProduct({ ...newProduct, category: value })}>
                <SelectTrigger>
                  <SelectValue placeholder="Select category" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="Accessories">Accessories</SelectItem>
                  <SelectItem value="Handbags">Handbags</SelectItem>
                  <SelectItem value="Jewelry">Jewelry</SelectItem>
                  <SelectItem value="Dresses">Dresses</SelectItem>
                  <SelectItem value="Shoes">Shoes</SelectItem>
                  <SelectItem value="Watches">Watches</SelectItem>
                  <SelectItem value="Home Decor">Home Decor</SelectItem>
                  <SelectItem value="Beauty">Beauty</SelectItem>
                </SelectContent>
              </Select>
            </div>
            <div className="space-y-2">
              <Label htmlFor="price">Price *</Label>
              <Input
                id="price"
                type="number"
                value={newProduct.price || ''}
                onChange={(e) => setNewProduct({ ...newProduct, price: parseFloat(e.target.value) || 0 })}
                placeholder="0.00"
              />
            </div>
            <div className="space-y-2">
              <Label htmlFor="stock">Stock Quantity</Label>
              <Input
                id="stock"
                type="number"
                value={newProduct.stock || ''}
                onChange={(e) => setNewProduct({ ...newProduct, stock: parseInt(e.target.value) || 0 })}
                placeholder="0"
              />
            </div>
            <div className="space-y-2">
              <Label htmlFor="sku">SKU</Label>
              <Input
                id="sku"
                value={newProduct.sku || ''}
                onChange={(e) => setNewProduct({ ...newProduct, sku: e.target.value })}
                placeholder="Auto-generated if empty"
              />
            </div>
            <div className="space-y-2">
              <Label htmlFor="color">Color</Label>
              <Input
                id="color"
                value={newProduct.color || ''}
                onChange={(e) => setNewProduct({ ...newProduct, color: e.target.value })}
                placeholder="Enter product color"
              />
            </div>
            <div className="space-y-2">
              <Label htmlFor="size">Size</Label>
              <Input
                id="size"
                value={newProduct.size || ''}
                onChange={(e) => setNewProduct({ ...newProduct, size: e.target.value })}
                placeholder="Enter product size"
              />
            </div>
            <div className="col-span-1 sm:col-span-2 space-y-2">
              <Label htmlFor="image">Product Image</Label>
              <div className="flex flex-col sm:flex-row gap-2">
                <Input
                  id="image"
                  value={newProduct.image || ''}
                  onChange={(e) => setNewProduct({ ...newProduct, image: e.target.value })}
                  placeholder="https://example.com/image.jpg"
                  className="flex-1"
                />
                <input
                  type="file"
                  ref={(ref) => setFileInputRef(ref)}
                  onChange={handleFileUpload}
                  accept="image/*"
                  style={{ display: 'none' }}
                />
                <Button
                  type="button"
                  variant="outline"
                  onClick={() => fileInputRef?.click()}
                  disabled={isUploading}
                  className="w-full sm:w-auto"
                >
                  {isUploading ? 'Uploading...' : 'Upload Image'}
                </Button>
              </div>
            </div>
            <div className="col-span-1 sm:col-span-2 space-y-2">
              <Label htmlFor="description">Description</Label>
              <Textarea
                id="description"
                value={newProduct.description || ''}
                onChange={(e) => setNewProduct({ ...newProduct, description: e.target.value })}
                placeholder="Enter product description"
                rows={3}
              />
            </div>
          </div>
          <DialogFooter className="flex flex-col sm:flex-row gap-2">
            <Button
              variant="outline"
              onClick={() => setIsAddProductOpen(false)}
              disabled={isUploading || isAddingProduct}
              className="order-2 sm:order-1"
            >
              Cancel
            </Button>
            <Button
              onClick={handleAddProduct}
              disabled={isUploading || isAddingProduct}
              className="order-1 sm:order-2 bg-luxury-deep-forest hover:bg-luxury-sage"
            >
              {isAddingProduct ? 'Adding Product...' : 'Add Product'}
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>

      {/* Edit Product Dialog - Mobile Optimized */}
      <Dialog open={isEditProductOpen} onOpenChange={setIsEditProductOpen}>
        <DialogContent className="max-w-2xl max-h-[90vh] overflow-y-auto">
          <DialogHeader>
            <DialogTitle>Edit Product</DialogTitle>
          </DialogHeader>
          {selectedProduct && (
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 py-4">
              <div className="space-y-2">
                <Label htmlFor="edit-name">Product Name *</Label>
                <Input
                  id="edit-name"
                  value={selectedProduct.name || ''}
                  onChange={(e) => setSelectedProduct({ ...selectedProduct, name: e.target.value })}
                  placeholder="Enter product name"
                />
              </div>
              <div className="space-y-2">
                <Label htmlFor="edit-brand">Brand *</Label>
                <Input
                  id="edit-brand"
                  value={selectedProduct.brand || ''}
                  onChange={(e) => setSelectedProduct({ ...selectedProduct, brand: e.target.value })}
                  placeholder="Enter brand name"
                />
              </div>
              <div className="space-y-2">
                <Label htmlFor="edit-category">Category *</Label>
                <Select 
                  value={selectedProduct.category} 
                  onValueChange={(value) => setSelectedProduct({ ...selectedProduct, category: value })}
                >
                  <SelectTrigger>
                    <SelectValue placeholder="Select category" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="Accessories">Accessories</SelectItem>
                    <SelectItem value="Handbags">Handbags</SelectItem>
                    <SelectItem value="Jewelry">Jewelry</SelectItem>
                    <SelectItem value="Dresses">Dresses</SelectItem>
                    <SelectItem value="Shoes">Shoes</SelectItem>
                    <SelectItem value="Watches">Watches</SelectItem>
                    <SelectItem value="Home Decor">Home Decor</SelectItem>
                    <SelectItem value="Beauty">Beauty</SelectItem>
                  </SelectContent>
                </Select>
              </div>
              <div className="space-y-2">
                <Label htmlFor="edit-price">Price *</Label>
                <Input
                  id="edit-price"
                  type="number"
                  value={selectedProduct.price || ''}
                  onChange={(e) => setSelectedProduct({ ...selectedProduct, price: parseFloat(e.target.value) || 0 })}
                  placeholder="0.00"
                />
              </div>
              <div className="space-y-2">
                <Label htmlFor="edit-stock">Stock Quantity</Label>
                <Input
                  id="edit-stock"
                  type="number"
                  value={selectedProduct.stock || ''}
                  onChange={(e) => setSelectedProduct({ ...selectedProduct, stock: parseInt(e.target.value) || 0 })}
                  placeholder="0"
                />
              </div>
              <div className="space-y-2">
                <Label htmlFor="edit-status">Status</Label>
                <Select 
                  value={selectedProduct.status} 
                  onValueChange={(value: AdminProduct['status']) => setSelectedProduct({ ...selectedProduct, status: value })}
                >
                  <SelectTrigger>
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="active">Active</SelectItem>
                    <SelectItem value="low_stock">Low Stock</SelectItem>
                    <SelectItem value="out_of_stock">Out of Stock</SelectItem>
                    <SelectItem value="inactive">Inactive</SelectItem>
                  </SelectContent>
                </Select>
              </div>
              <div className="col-span-1 sm:col-span-2 space-y-2">
                <Label htmlFor="edit-image">Product Image</Label>
                <div className="flex flex-col sm:flex-row gap-2">
                  <Input
                    id="edit-image"
                    value={selectedProduct.image || ''}
                    onChange={(e) => setSelectedProduct({ ...selectedProduct, image: e.target.value })}
                    placeholder="https://example.com/image.jpg"
                    className="flex-1"
                  />
                  <input
                    type="file"
                    ref={(ref) => setFileInputRef(ref)}
                    onChange={handleFileUpload}
                    accept="image/*"
                    style={{ display: 'none' }}
                  />
                  <Button
                    type="button"
                    variant="outline"
                    onClick={() => fileInputRef?.click()}
                    disabled={isUploading}
                    className="w-full sm:w-auto"
                  >
                    {isUploading ? 'Uploading...' : 'Upload Image'}
                  </Button>
                </div>
              </div>
              <div className="col-span-1 sm:col-span-2 space-y-2">
                <Label htmlFor="edit-description">Description</Label>
                <Textarea
                  id="edit-description"
                  value={selectedProduct.description || ''}
                  onChange={(e) => setSelectedProduct({ ...selectedProduct, description: e.target.value })}
                  placeholder="Enter product description"
                  rows={3}
                />
              </div>
            </div>
          )}
          <DialogFooter className="flex flex-col sm:flex-row gap-2">
            <Button
              variant="outline"
              onClick={() => setIsEditProductOpen(false)}
              className="order-2 sm:order-1"
            >
              Cancel
            </Button>
            <Button
              onClick={handleEditProduct}
              className="order-1 sm:order-2 bg-luxury-deep-forest hover:bg-luxury-sage"
            >
              Update Product
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>

      {/* Delete Confirmation Dialog */}
      <AlertDialog open={isDeleteDialogOpen} onOpenChange={setIsDeleteDialogOpen}>
        <AlertDialogContent>
          <AlertDialogHeader>
            <AlertDialogTitle>Are you sure?</AlertDialogTitle>
            <AlertDialogDescription>
              This action cannot be undone. This will permanently delete the product
              "{productToDelete?.name}" from your store.
            </AlertDialogDescription>
          </AlertDialogHeader>
          <AlertDialogFooter className="flex flex-col sm:flex-row gap-2">
            <AlertDialogCancel className="order-2 sm:order-1">Cancel</AlertDialogCancel>
            <AlertDialogAction
              onClick={handleDeleteProduct}
              className="order-1 sm:order-2 bg-red-600 hover:bg-red-700"
            >
              Delete Product
            </AlertDialogAction>
          </AlertDialogFooter>
        </AlertDialogContent>
      </AlertDialog>
    </div>
  );
}
