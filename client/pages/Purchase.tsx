import { useState } from 'react';
import { useParams, Link } from 'react-router-dom';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Separator } from '@/components/ui/separator';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Badge } from '@/components/ui/badge';
import { 
  ArrowLeft, 
  Lock, 
  Shield, 
  Truck, 
  CreditCard,
  Check,
  Star
} from 'lucide-react';

export default function Purchase() {
  const { id } = useParams();
  const [paymentMethod, setPaymentMethod] = useState('card');
  const [quantity, setQuantity] = useState(1);
  const [selectedSize, setSelectedSize] = useState('');
  const [selectedColor, setSelectedColor] = useState('');
  
  // Mock product database - same as ProductDetail
  const productDatabase = {
    1: {
      id: 1,
      name: 'Cashmere Silk Scarf',
      brand: 'HERMÈS',
      price: 890,
      originalPrice: null,
      image: 'https://images.pexels.com/photos/7594732/pexels-photo-7594732.jpeg',
      rating: 5,
      reviewCount: 127,
      isNew: true,
      category: 'Accessories',
      colors: ['Rose', 'Navy', 'Cream'],
      sizes: ['One Size'],
      inStock: true,
    },
    2: {
      id: 2,
      name: 'Leather Handbag',
      brand: 'CHANEL',
      price: 4200,
      originalPrice: null,
      image: 'https://images.pexels.com/photos/8365688/pexels-photo-8365688.jpeg',
      rating: 5,
      reviewCount: 89,
      isNew: false,
      category: 'Bags',
      colors: ['Taupe', 'Black', 'Navy'],
      sizes: ['Small', 'Medium', 'Large'],
      inStock: true,
    }
  };

  const product = productDatabase[parseInt(id || '1')] || productDatabase[1];
  
  // Set default selections
  if (!selectedColor && product.colors.length > 0) {
    setSelectedColor(product.colors[0]);
  }
  if (!selectedSize && product.sizes.length > 0) {
    setSelectedSize(product.sizes[0]);
  }

  const subtotal = product.price * quantity;
  const shipping = subtotal > 500 ? 0 : 25;
  const tax = subtotal * 0.08;
  const total = subtotal + shipping + tax;

  return (
    <div className="container mx-auto px-4 py-8">
      {/* Header */}
      <div className="flex items-center gap-4 mb-8">
        <Link to={`/product/${product.id}`}>
          <Button variant="outline" size="sm">
            <ArrowLeft className="h-4 w-4 mr-2" />
            Back to Product
          </Button>
        </Link>
        <div>
          <h1 className="text-3xl font-light text-foreground">Complete Your Purchase</h1>
          <p className="text-muted-foreground">Secure checkout with luxury service</p>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
        {/* Product Details */}
        <div className="space-y-8">
          {/* Product Summary */}
          <div className="bg-card border border-border rounded-lg p-6">
            <h2 className="text-xl font-semibold text-foreground mb-6">Your Selection</h2>
            
            <div className="flex gap-6">
              <div className="w-24 h-32 flex-shrink-0">
                <img
                  src={product.image}
                  alt={product.name}
                  className="w-full h-full object-cover rounded"
                />
              </div>
              
              <div className="flex-1 space-y-3">
                <div>
                  <div className="flex items-center gap-2 mb-1">
                    <p className="text-sm text-muted-foreground uppercase tracking-wide">
                      {product.brand}
                    </p>
                    {product.isNew && (
                      <Badge className="bg-luxury-deep-forest text-white">NEW</Badge>
                    )}
                  </div>
                  <h3 className="text-lg font-medium text-foreground">{product.name}</h3>
                  
                  <div className="flex items-center gap-2 mt-1">
                    <div className="flex items-center gap-1">
                      {[...Array(Math.floor(product.rating))].map((_, i) => (
                        <Star key={i} className="h-3 w-3 fill-accent text-accent" />
                      ))}
                    </div>
                    <span className="text-xs text-muted-foreground">
                      ({product.reviewCount} reviews)
                    </span>
                  </div>
                </div>

                {/* Product Options */}
                <div className="space-y-3">
                  {/* Color Selection */}
                  <div>
                    <Label className="text-sm font-medium">Color</Label>
                    <Select value={selectedColor} onValueChange={setSelectedColor}>
                      <SelectTrigger className="w-full mt-1">
                        <SelectValue />
                      </SelectTrigger>
                      <SelectContent>
                        {product.colors.map((color) => (
                          <SelectItem key={color} value={color}>
                            {color}
                          </SelectItem>
                        ))}
                      </SelectContent>
                    </Select>
                  </div>

                  {/* Size Selection */}
                  {product.sizes.length > 1 && (
                    <div>
                      <Label className="text-sm font-medium">Size</Label>
                      <Select value={selectedSize} onValueChange={setSelectedSize}>
                        <SelectTrigger className="w-full mt-1">
                          <SelectValue />
                        </SelectTrigger>
                        <SelectContent>
                          {product.sizes.map((size) => (
                            <SelectItem key={size} value={size}>
                              {size}
                            </SelectItem>
                          ))}
                        </SelectContent>
                      </Select>
                    </div>
                  )}

                  {/* Quantity */}
                  <div>
                    <Label className="text-sm font-medium">Quantity</Label>
                    <Select value={quantity.toString()} onValueChange={(value) => setQuantity(parseInt(value))}>
                      <SelectTrigger className="w-full mt-1">
                        <SelectValue />
                      </SelectTrigger>
                      <SelectContent>
                        {[1, 2, 3, 4, 5].map((num) => (
                          <SelectItem key={num} value={num.toString()}>
                            {num}
                          </SelectItem>
                        ))}
                      </SelectContent>
                    </Select>
                  </div>
                </div>

                <div className="pt-2">
                  <p className="text-xl font-semibold text-foreground">
                    ${product.price.toLocaleString()}
                  </p>
                  <p className="text-sm text-muted-foreground">
                    {selectedColor} • {selectedSize}
                  </p>
                </div>
              </div>
            </div>
          </div>

          {/* Shipping & Delivery */}
          <div className="bg-card border border-border rounded-lg p-6">
            <h3 className="font-semibold text-foreground mb-4">Shipping & Delivery</h3>
            <div className="space-y-3">
              <div className="flex items-center gap-3 p-3 border border-border rounded selected">
                <div className="w-4 h-4 border-2 border-luxury-deep-forest rounded-full flex items-center justify-center">
                  <div className="w-2 h-2 bg-luxury-deep-forest rounded-full"></div>
                </div>
                <div className="flex-1">
                  <p className="font-medium text-sm">Express Delivery</p>
                  <p className="text-xs text-muted-foreground">2-3 business days</p>
                </div>
                <p className="font-medium">{shipping === 0 ? 'Free' : `$${shipping}`}</p>
              </div>
              
              <div className="space-y-2 text-sm text-muted-foreground">
                <div className="flex items-center gap-2">
                  <Truck className="h-4 w-4" />
                  <span>White glove delivery service</span>
                </div>
                <div className="flex items-center gap-2">
                  <Shield className="h-4 w-4" />
                  <span>Fully insured shipping</span>
                </div>
                <div className="flex items-center gap-2">
                  <Check className="h-4 w-4" />
                  <span>Signature required delivery</span>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Payment & Order Summary */}
        <div className="space-y-8">
          {/* Payment Method */}
          <div className="bg-card border border-border rounded-lg p-6">
            <h2 className="text-xl font-semibold text-foreground mb-6">Payment Information</h2>
            
            {/* Payment Method Selection */}
            <div className="space-y-3 mb-6">
              <div 
                className={`flex items-center gap-3 p-3 border rounded cursor-pointer ${
                  paymentMethod === 'card' ? 'border-luxury-deep-forest bg-luxury-sage/5' : 'border-border'
                }`}
                onClick={() => setPaymentMethod('card')}
              >
                <div className={`w-4 h-4 border-2 rounded-full flex items-center justify-center ${
                  paymentMethod === 'card' ? 'border-luxury-deep-forest' : 'border-border'
                }`}>
                  {paymentMethod === 'card' && (
                    <div className="w-2 h-2 bg-luxury-deep-forest rounded-full"></div>
                  )}
                </div>
                <CreditCard className="h-4 w-4" />
                <span className="font-medium">Credit / Debit Card</span>
              </div>
            </div>

            {/* Payment Form */}
            {paymentMethod === 'card' && (
              <div className="space-y-4">
                <div>
                  <Label htmlFor="cardNumber">Card Number</Label>
                  <Input 
                    id="cardNumber" 
                    placeholder="1234 5678 9012 3456" 
                    className="mt-1"
                  />
                </div>
                
                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <Label htmlFor="expiry">Expiry Date</Label>
                    <Input 
                      id="expiry" 
                      placeholder="MM/YY" 
                      className="mt-1"
                    />
                  </div>
                  <div>
                    <Label htmlFor="cvv">CVV</Label>
                    <Input 
                      id="cvv" 
                      placeholder="123" 
                      className="mt-1"
                    />
                  </div>
                </div>
                
                <div>
                  <Label htmlFor="cardName">Name on Card</Label>
                  <Input 
                    id="cardName" 
                    placeholder="John Smith" 
                    className="mt-1"
                  />
                </div>
              </div>
            )}
          </div>

          {/* Order Summary */}
          <div className="bg-card border border-border rounded-lg p-6 sticky top-8">
            <h2 className="text-xl font-semibold text-foreground mb-6">Order Summary</h2>
            
            <div className="space-y-3 mb-6">
              <div className="flex justify-between text-sm">
                <span className="text-muted-foreground">
                  {product.name} × {quantity}
                </span>
                <span className="font-medium">${subtotal.toLocaleString()}</span>
              </div>
              
              <div className="flex justify-between text-sm">
                <span className="text-muted-foreground">Shipping</span>
                <span className="font-medium">
                  {shipping === 0 ? 'Free' : `$${shipping}`}
                </span>
              </div>
              
              <div className="flex justify-between text-sm">
                <span className="text-muted-foreground">Tax</span>
                <span className="font-medium">${tax.toFixed(2)}</span>
              </div>
            </div>

            <Separator className="mb-4" />

            <div className="flex justify-between text-lg font-semibold mb-6">
              <span>Total</span>
              <span>${total.toFixed(2)}</span>
            </div>

            <Button className="w-full bg-luxury-deep-forest hover:bg-luxury-forest text-white text-lg py-6">
              <Lock className="h-4 w-4 mr-2" />
              Complete Purchase
            </Button>

            <div className="mt-4 text-center text-xs text-muted-foreground">
              <div className="flex items-center justify-center gap-1">
                <Shield className="h-3 w-3" />
                <span>Your payment information is secure and encrypted</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
