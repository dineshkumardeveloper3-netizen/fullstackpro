import { useEffect, useState } from 'react';
import { useParams, Link } from 'react-router-dom';
import { Button } from '@/components/ui/button';
import { Separator } from '@/components/ui/separator';
import { Badge } from '@/components/ui/badge';
import { useAuth } from '@/contexts/AuthContext';
import { 
  CheckCircle, 
  Package, 
  Truck, 
  MapPin, 
  CreditCard, 
  Calendar,
  Download,
  Share,
  Mail,
  ArrowRight,
  Home
} from 'lucide-react';

export default function OrderConfirmation() {
  const { orderId } = useParams();
  const { state } = useAuth();
  const [order, setOrder] = useState(null);

  useEffect(() => {
    // In real app, would fetch order by ID
    const foundOrder = state.orders.find(o => o.id === orderId);
    setOrder(foundOrder);
  }, [orderId, state.orders]);

  if (!order) {
    return (
      <div className="container mx-auto px-4 py-16 text-center">
        <Package className="h-16 w-16 text-muted-foreground mx-auto mb-4" />
        <h1 className="text-2xl font-light mb-4">Order Not Found</h1>
        <p className="text-muted-foreground mb-6">We couldn't find the order you're looking for.</p>
        <Link to="/profile?tab=orders">
          <Button>View All Orders</Button>
        </Link>
      </div>
    );
  }

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'confirmed': return 'bg-green-100 text-green-800';
      case 'processing': return 'bg-blue-100 text-blue-800';
      case 'shipped': return 'bg-purple-100 text-purple-800';
      case 'delivered': return 'bg-green-100 text-green-800';
      default: return 'bg-gray-100 text-gray-800';
    }
  };

  const getEstimatedDelivery = () => {
    const orderDate = new Date(order.date);
    const deliveryDate = new Date(orderDate.getTime() + (3 * 24 * 60 * 60 * 1000)); // 3 days later
    return deliveryDate.toLocaleDateString('en-US', { 
      weekday: 'long', 
      year: 'numeric', 
      month: 'long', 
      day: 'numeric' 
    });
  };

  return (
    <div className="container mx-auto px-4 py-8">
      {/* Success Header */}
      <div className="text-center mb-12">
        <div className="w-20 h-20 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-6">
          <CheckCircle className="h-12 w-12 text-green-600" />
        </div>
        <h1 className="text-3xl font-light text-foreground mb-2">Order Confirmed!</h1>
        <p className="text-lg text-muted-foreground mb-4">
          Thank you for your purchase. Your order has been confirmed and is being processed.
        </p>
        <p className="text-sm text-muted-foreground">
          Order Number: <span className="font-mono font-medium">{order.orderNumber}</span>
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Order Details */}
        <div className="lg:col-span-2 space-y-6">
          {/* Order Status */}
          <div className="bg-card border border-border rounded-lg p-6">
            <div className="flex items-center justify-between mb-4">
              <h2 className="text-xl font-semibold">Order Status</h2>
              <Badge className={getStatusColor(order.status)}>
                {order.status.charAt(0).toUpperCase() + order.status.slice(1)}
              </Badge>
            </div>
            
            <div className="space-y-4">
              <div className="flex items-center gap-3">
                <div className="w-8 h-8 bg-green-100 rounded-full flex items-center justify-center">
                  <CheckCircle className="h-4 w-4 text-green-600" />
                </div>
                <div>
                  <p className="font-medium">Order Confirmed</p>
                  <p className="text-sm text-muted-foreground">
                    {new Date(order.date).toLocaleDateString()}
                  </p>
                </div>
              </div>
              
              <div className="flex items-center gap-3">
                <div className={`w-8 h-8 rounded-full flex items-center justify-center ${
                  ['processing', 'shipped', 'delivered'].includes(order.status)
                    ? 'bg-blue-100' : 'bg-gray-100'
                }`}>
                  <Package className={`h-4 w-4 ${
                    ['processing', 'shipped', 'delivered'].includes(order.status)
                      ? 'text-blue-600' : 'text-gray-400'
                  }`} />
                </div>
                <div>
                  <p className={`font-medium ${
                    ['processing', 'shipped', 'delivered'].includes(order.status)
                      ? 'text-foreground' : 'text-muted-foreground'
                  }`}>
                    Processing
                  </p>
                  <p className="text-sm text-muted-foreground">Preparing your order</p>
                </div>
              </div>
              
              <div className="flex items-center gap-3">
                <div className={`w-8 h-8 rounded-full flex items-center justify-center ${
                  ['shipped', 'delivered'].includes(order.status)
                    ? 'bg-purple-100' : 'bg-gray-100'
                }`}>
                  <Truck className={`h-4 w-4 ${
                    ['shipped', 'delivered'].includes(order.status)
                      ? 'text-purple-600' : 'text-gray-400'
                  }`} />
                </div>
                <div>
                  <p className={`font-medium ${
                    ['shipped', 'delivered'].includes(order.status)
                      ? 'text-foreground' : 'text-muted-foreground'
                  }`}>
                    Shipped
                  </p>
                  <p className="text-sm text-muted-foreground">
                    {order.trackingNumber ? `Tracking: ${order.trackingNumber}` : 'Tracking will be available soon'}
                  </p>
                </div>
              </div>
              
              <div className="flex items-center gap-3">
                <div className={`w-8 h-8 rounded-full flex items-center justify-center ${
                  order.status === 'delivered' ? 'bg-green-100' : 'bg-gray-100'
                }`}>
                  <CheckCircle className={`h-4 w-4 ${
                    order.status === 'delivered' ? 'text-green-600' : 'text-gray-400'
                  }`} />
                </div>
                <div>
                  <p className={`font-medium ${
                    order.status === 'delivered' ? 'text-foreground' : 'text-muted-foreground'
                  }`}>
                    Delivered
                  </p>
                  <p className="text-sm text-muted-foreground">
                    Estimated: {getEstimatedDelivery()}
                  </p>
                </div>
              </div>
            </div>
          </div>

          {/* Order Items */}
          <div className="bg-card border border-border rounded-lg p-6">
            <h2 className="text-xl font-semibold mb-4">Order Items</h2>
            <div className="space-y-4">
              {order.items.map((item) => (
                <div key={item.id} className="flex gap-4">
                  <img
                    src={item.image}
                    alt={item.name}
                    className="w-16 h-20 object-cover rounded"
                  />
                  <div className="flex-1">
                    <p className="text-xs text-muted-foreground uppercase tracking-wide">
                      {item.brand}
                    </p>
                    <h3 className="font-medium">{item.name}</h3>
                    <p className="text-sm text-muted-foreground">
                      {item.color} • {item.size} • Qty: {item.quantity}
                    </p>
                    <p className="font-semibold">${item.price.toLocaleString()}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Shipping & Billing */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="bg-card border border-border rounded-lg p-6">
              <h3 className="font-semibold mb-3 flex items-center gap-2">
                <MapPin className="h-4 w-4" />
                Shipping Address
              </h3>
              <div className="text-sm space-y-1">
                <p className="font-medium">
                  {order.shippingAddress.firstName} {order.shippingAddress.lastName}
                </p>
                <p>{order.shippingAddress.address1}</p>
                {order.shippingAddress.address2 && <p>{order.shippingAddress.address2}</p>}
                <p>
                  {order.shippingAddress.city}, {order.shippingAddress.state} {order.shippingAddress.postalCode}
                </p>
                <p>{order.shippingAddress.country}</p>
              </div>
            </div>

            <div className="bg-card border border-border rounded-lg p-6">
              <h3 className="font-semibold mb-3 flex items-center gap-2">
                <CreditCard className="h-4 w-4" />
                Payment Method
              </h3>
              <div className="text-sm">
                <p>Credit Card ending in {order.paymentMethod}</p>
                <p className="text-muted-foreground">Payment confirmed</p>
              </div>
            </div>
          </div>
        </div>

        {/* Order Summary & Actions */}
        <div className="space-y-6">
          {/* Order Summary */}
          <div className="bg-card border border-border rounded-lg p-6">
            <h2 className="text-xl font-semibold mb-4">Order Summary</h2>
            
            <div className="space-y-3 mb-4">
              <div className="flex justify-between text-sm">
                <span>Subtotal</span>
                <span>${(order.total * 0.92).toFixed(2)}</span>
              </div>
              <div className="flex justify-between text-sm">
                <span>Shipping</span>
                <span>Free</span>
              </div>
              <div className="flex justify-between text-sm">
                <span>Tax</span>
                <span>${(order.total * 0.08).toFixed(2)}</span>
              </div>
            </div>

            <Separator className="mb-4" />

            <div className="flex justify-between font-semibold text-lg">
              <span>Total</span>
              <span>${order.total.toLocaleString()}</span>
            </div>
          </div>

          {/* Quick Actions */}
          <div className="bg-card border border-border rounded-lg p-6">
            <h3 className="font-semibold mb-4">Quick Actions</h3>
            <div className="space-y-3">
              <Button variant="outline" className="w-full justify-start">
                <Download className="h-4 w-4 mr-2" />
                Download Receipt
              </Button>
              <Button variant="outline" className="w-full justify-start">
                <Mail className="h-4 w-4 mr-2" />
                Email Receipt
              </Button>
              <Button variant="outline" className="w-full justify-start">
                <Share className="h-4 w-4 mr-2" />
                Share Order
              </Button>
            </div>
          </div>

          {/* Next Steps */}
          <div className="bg-luxury-sage/5 border border-luxury-sage/20 rounded-lg p-6">
            <h3 className="font-semibold mb-3 text-luxury-deep-forest">What's Next?</h3>
            <div className="space-y-3 text-sm">
              <div className="flex items-start gap-2">
                <Calendar className="h-4 w-4 mt-0.5 text-luxury-sage" />
                <div>
                  <p className="font-medium">Processing</p>
                  <p className="text-muted-foreground">Your order will be processed within 1-2 business days</p>
                </div>
              </div>
              <div className="flex items-start gap-2">
                <Mail className="h-4 w-4 mt-0.5 text-luxury-sage" />
                <div>
                  <p className="font-medium">Updates</p>
                  <p className="text-muted-foreground">We'll send you shipping updates via email</p>
                </div>
              </div>
            </div>
          </div>

          {/* Continue Shopping */}
          <div className="space-y-3">
            <Link to="/products">
              <Button className="w-full bg-luxury-deep-forest hover:bg-luxury-sage">
                Continue Shopping
                <ArrowRight className="h-4 w-4 ml-2" />
              </Button>
            </Link>
            <Link to="/">
              <Button variant="outline" className="w-full">
                <Home className="h-4 w-4 mr-2" />
                Back to Home
              </Button>
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}
