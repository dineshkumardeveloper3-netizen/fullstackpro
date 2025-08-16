import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Separator } from '@/components/ui/separator';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Checkbox } from '@/components/ui/checkbox';
import { useApp } from '@/contexts/AppContext';
import { useAuth } from '@/contexts/AuthContext';
import { ArrowLeft, CreditCard, Truck, Shield, Lock, Gift } from 'lucide-react';
import { toast } from '@/hooks/use-toast';

interface ShippingInfo {
  firstName: string;
  lastName: string;
  email: string;
  phone: string;
  address: string;
  city: string;
  state: string;
  zipCode: string;
  country: string;
}

interface PaymentInfo {
  cardNumber: string;
  expiryDate: string;
  cvv: string;
  cardName: string;
  saveCard: boolean;
}

export default function Checkout() {
  const { state, dispatch, getCartTotal } = useApp();
  const { state: authState } = useAuth();
  const navigate = useNavigate();
  const [currentStep, setCurrentStep] = useState(1);
  const [isProcessing, setIsProcessing] = useState(false);
  
  const [shippingInfo, setShippingInfo] = useState<ShippingInfo>({
    firstName: authState.user?.firstName || '',
    lastName: authState.user?.lastName || '',
    email: authState.user?.email || '',
    phone: '',
    address: '',
    city: '',
    state: '',
    zipCode: '',
    country: 'United States',
  });

  const [paymentInfo, setPaymentInfo] = useState<PaymentInfo>({
    cardNumber: '',
    expiryDate: '',
    cvv: '',
    cardName: '',
    saveCard: false,
  });

  const [shippingMethod, setShippingMethod] = useState('standard');
  const [promoCode, setPromoCode] = useState('');
  const [isPromoApplied, setIsPromoApplied] = useState(false);
  const [billingAddressSame, setBillingAddressSame] = useState(true);

  // Redirect to cart if empty
  if (state.cart.length === 0) {
    return (
      <div className="container mx-auto px-4 py-16">
        <div className="max-w-md mx-auto text-center space-y-6">
          <h1 className="text-3xl font-light text-foreground mb-2">No Items to Checkout</h1>
          <p className="text-muted-foreground">Add items to your cart before proceeding to checkout.</p>
          <Link to="/products">
            <Button size="lg" className="bg-luxury-deep-forest hover:bg-luxury-forest">
              Explore Collection
            </Button>
          </Link>
        </div>
      </div>
    );
  }

  const subtotal = getCartTotal();
  const discount = isPromoApplied ? subtotal * 0.1 : 0;
  const shippingCost = shippingMethod === 'express' ? 15 : shippingMethod === 'overnight' ? 35 : subtotal > 500 ? 0 : 25;
  const tax = (subtotal - discount) * 0.08;
  const total = subtotal - discount + shippingCost + tax;

  const applyPromoCode = () => {
    if (promoCode.toLowerCase() === 'luxury10' || promoCode.toLowerCase() === 'vip15') {
      setIsPromoApplied(true);
      toast({
        title: 'Promo Code Applied',
        description: `Discount of ${promoCode.toLowerCase() === 'vip15' ? '15%' : '10%'} has been applied to your order.`,
      });
    } else {
      toast({
        title: 'Invalid Promo Code',
        description: 'Please check the code and try again.',
        variant: 'destructive',
      });
    }
  };

  const handleShippingSubmit = () => {
    // Validate shipping information
    const requiredFields = ['firstName', 'lastName', 'email', 'address', 'city', 'state', 'zipCode'];
    const missingFields = requiredFields.filter(field => !shippingInfo[field as keyof ShippingInfo]);
    
    if (missingFields.length > 0) {
      toast({
        title: 'Missing Information',
        description: 'Please fill in all required fields.',
        variant: 'destructive',
      });
      return;
    }

    setCurrentStep(2);
  };

  const handlePaymentSubmit = async () => {
    // Validate payment information
    if (!paymentInfo.cardNumber || !paymentInfo.expiryDate || !paymentInfo.cvv || !paymentInfo.cardName) {
      toast({
        title: 'Missing Payment Information',
        description: 'Please fill in all payment details.',
        variant: 'destructive',
      });
      return;
    }

    setIsProcessing(true);

    // Simulate payment processing
    setTimeout(() => {
      const orderId = `LUX-${Date.now()}`;
      
      // Clear cart
      dispatch({ type: 'CLEAR_CART' });
      
      setIsProcessing(false);
      
      toast({
        title: 'Order Placed Successfully! 🎉',
        description: `Your order ${orderId} has been confirmed.`,
      });

      // Navigate to order confirmation
      navigate(`/order-confirmation/${orderId}`);
    }, 3000);
  };

  const renderShippingStep = () => (
    <div className="space-y-6">
      <div>
        <h2 className="text-xl font-semibold mb-4">Shipping Information</h2>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div className="space-y-2">
            <Label htmlFor="firstName">First Name *</Label>
            <Input
              id="firstName"
              value={shippingInfo.firstName}
              onChange={(e) => setShippingInfo({ ...shippingInfo, firstName: e.target.value })}
              placeholder="John"
            />
          </div>
          <div className="space-y-2">
            <Label htmlFor="lastName">Last Name *</Label>
            <Input
              id="lastName"
              value={shippingInfo.lastName}
              onChange={(e) => setShippingInfo({ ...shippingInfo, lastName: e.target.value })}
              placeholder="Doe"
            />
          </div>
          <div className="space-y-2">
            <Label htmlFor="email">Email *</Label>
            <Input
              id="email"
              type="email"
              value={shippingInfo.email}
              onChange={(e) => setShippingInfo({ ...shippingInfo, email: e.target.value })}
              placeholder="john@example.com"
            />
          </div>
          <div className="space-y-2">
            <Label htmlFor="phone">Phone</Label>
            <Input
              id="phone"
              value={shippingInfo.phone}
              onChange={(e) => setShippingInfo({ ...shippingInfo, phone: e.target.value })}
              placeholder="+1 (555) 123-4567"
            />
          </div>
          <div className="md:col-span-2 space-y-2">
            <Label htmlFor="address">Address *</Label>
            <Input
              id="address"
              value={shippingInfo.address}
              onChange={(e) => setShippingInfo({ ...shippingInfo, address: e.target.value })}
              placeholder="123 Main Street"
            />
          </div>
          <div className="space-y-2">
            <Label htmlFor="city">City *</Label>
            <Input
              id="city"
              value={shippingInfo.city}
              onChange={(e) => setShippingInfo({ ...shippingInfo, city: e.target.value })}
              placeholder="New York"
            />
          </div>
          <div className="space-y-2">
            <Label htmlFor="state">State *</Label>
            <Select value={shippingInfo.state} onValueChange={(value) => setShippingInfo({ ...shippingInfo, state: value })}>
              <SelectTrigger>
                <SelectValue placeholder="Select state" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="CA">California</SelectItem>
                <SelectItem value="NY">New York</SelectItem>
                <SelectItem value="TX">Texas</SelectItem>
                <SelectItem value="FL">Florida</SelectItem>
                <SelectItem value="IL">Illinois</SelectItem>
              </SelectContent>
            </Select>
          </div>
          <div className="space-y-2">
            <Label htmlFor="zipCode">ZIP Code *</Label>
            <Input
              id="zipCode"
              value={shippingInfo.zipCode}
              onChange={(e) => setShippingInfo({ ...shippingInfo, zipCode: e.target.value })}
              placeholder="10001"
            />
          </div>
          <div className="space-y-2">
            <Label htmlFor="country">Country *</Label>
            <Select value={shippingInfo.country} onValueChange={(value) => setShippingInfo({ ...shippingInfo, country: value })}>
              <SelectTrigger>
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="United States">United States</SelectItem>
                <SelectItem value="Canada">Canada</SelectItem>
                <SelectItem value="United Kingdom">United Kingdom</SelectItem>
              </SelectContent>
            </Select>
          </div>
        </div>
      </div>

      <div>
        <h3 className="text-lg font-semibold mb-4">Shipping Method</h3>
        <div className="space-y-3">
          <div className="flex items-center space-x-2 p-3 border rounded-lg">
            <input
              type="radio"
              id="standard"
              name="shipping"
              value="standard"
              checked={shippingMethod === 'standard'}
              onChange={(e) => setShippingMethod(e.target.value)}
              className="text-luxury-deep-forest"
            />
            <label htmlFor="standard" className="flex-1 flex justify-between items-center cursor-pointer">
              <div>
                <p className="font-medium">Standard Shipping</p>
                <p className="text-sm text-muted-foreground">5-7 business days</p>
              </div>
              <span className="font-medium">{subtotal > 500 ? 'FREE' : '$25'}</span>
            </label>
          </div>
          <div className="flex items-center space-x-2 p-3 border rounded-lg">
            <input
              type="radio"
              id="express"
              name="shipping"
              value="express"
              checked={shippingMethod === 'express'}
              onChange={(e) => setShippingMethod(e.target.value)}
              className="text-luxury-deep-forest"
            />
            <label htmlFor="express" className="flex-1 flex justify-between items-center cursor-pointer">
              <div>
                <p className="font-medium">Express Shipping</p>
                <p className="text-sm text-muted-foreground">2-3 business days</p>
              </div>
              <span className="font-medium">$15</span>
            </label>
          </div>
          <div className="flex items-center space-x-2 p-3 border rounded-lg">
            <input
              type="radio"
              id="overnight"
              name="shipping"
              value="overnight"
              checked={shippingMethod === 'overnight'}
              onChange={(e) => setShippingMethod(e.target.value)}
              className="text-luxury-deep-forest"
            />
            <label htmlFor="overnight" className="flex-1 flex justify-between items-center cursor-pointer">
              <div>
                <p className="font-medium">Overnight Shipping</p>
                <p className="text-sm text-muted-foreground">Next business day</p>
              </div>
              <span className="font-medium">$35</span>
            </label>
          </div>
        </div>
      </div>

      <Button onClick={handleShippingSubmit} className="w-full bg-luxury-deep-forest hover:bg-luxury-forest">
        Continue to Payment
      </Button>
    </div>
  );

  const renderPaymentStep = () => (
    <div className="space-y-6">
      <div>
        <h2 className="text-xl font-semibold mb-4">Payment Information</h2>
        <div className="space-y-4">
          <div className="space-y-2">
            <Label htmlFor="cardName">Cardholder Name *</Label>
            <Input
              id="cardName"
              value={paymentInfo.cardName}
              onChange={(e) => setPaymentInfo({ ...paymentInfo, cardName: e.target.value })}
              placeholder="John Doe"
            />
          </div>
          <div className="space-y-2">
            <Label htmlFor="cardNumber">Card Number *</Label>
            <Input
              id="cardNumber"
              value={paymentInfo.cardNumber}
              onChange={(e) => setPaymentInfo({ ...paymentInfo, cardNumber: e.target.value })}
              placeholder="1234 5678 9012 3456"
              maxLength={19}
            />
          </div>
          <div className="grid grid-cols-2 gap-4">
            <div className="space-y-2">
              <Label htmlFor="expiryDate">Expiry Date *</Label>
              <Input
                id="expiryDate"
                value={paymentInfo.expiryDate}
                onChange={(e) => setPaymentInfo({ ...paymentInfo, expiryDate: e.target.value })}
                placeholder="MM/YY"
                maxLength={5}
              />
            </div>
            <div className="space-y-2">
              <Label htmlFor="cvv">CVV *</Label>
              <Input
                id="cvv"
                value={paymentInfo.cvv}
                onChange={(e) => setPaymentInfo({ ...paymentInfo, cvv: e.target.value })}
                placeholder="123"
                maxLength={4}
              />
            </div>
          </div>
          <div className="flex items-center space-x-2">
            <Checkbox
              id="saveCard"
              checked={paymentInfo.saveCard}
              onCheckedChange={(checked) => setPaymentInfo({ ...paymentInfo, saveCard: checked as boolean })}
            />
            <Label htmlFor="saveCard" className="text-sm">Save card for future purchases</Label>
          </div>
        </div>
      </div>

      <div className="flex items-center space-x-2">
        <Checkbox
          id="billingAddress"
          checked={billingAddressSame}
          onCheckedChange={(checked) => setBillingAddressSame(checked as boolean)}
        />
        <Label htmlFor="billingAddress" className="text-sm">Billing address same as shipping address</Label>
      </div>

      <div className="flex gap-4">
        <Button
          variant="outline"
          onClick={() => setCurrentStep(1)}
          className="flex-1"
        >
          Back to Shipping
        </Button>
        <Button
          onClick={handlePaymentSubmit}
          disabled={isProcessing}
          className="flex-1 bg-luxury-deep-forest hover:bg-luxury-forest"
        >
          {isProcessing ? (
            <>
              <div className="animate-spin rounded-full h-4 w-4 border-b-2 border-white mr-2"></div>
              Processing...
            </>
          ) : (
            'Place Order'
          )}
        </Button>
      </div>
    </div>
  );

  return (
    <div className="min-h-screen bg-muted/30">
      <div className="container mx-auto px-4 py-8">
        {/* Header */}
        <div className="flex items-center gap-4 mb-8">
          <Link to="/cart">
            <Button variant="outline" size="sm">
              <ArrowLeft className="h-4 w-4 mr-2" />
              Back to Cart
            </Button>
          </Link>
          <h1 className="text-3xl font-light text-foreground">Secure Checkout</h1>
        </div>

        {/* Progress Steps */}
        <div className="flex items-center justify-center mb-8">
          <div className="flex items-center space-x-4">
            <div className={`flex items-center justify-center w-8 h-8 rounded-full ${currentStep >= 1 ? 'bg-luxury-deep-forest text-white' : 'bg-muted text-muted-foreground'}`}>
              1
            </div>
            <div className={`h-px w-16 ${currentStep >= 2 ? 'bg-luxury-deep-forest' : 'bg-muted'}`}></div>
            <div className={`flex items-center justify-center w-8 h-8 rounded-full ${currentStep >= 2 ? 'bg-luxury-deep-forest text-white' : 'bg-muted text-muted-foreground'}`}>
              2
            </div>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Main Content */}
          <div className="lg:col-span-2">
            <Card>
              <CardContent className="p-6">
                {currentStep === 1 ? renderShippingStep() : renderPaymentStep()}
              </CardContent>
            </Card>
          </div>

          {/* Order Summary */}
          <div>
            <Card>
              <CardHeader>
                <CardTitle>Order Summary</CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                {/* Cart Items */}
                <div className="space-y-3">
                  {state.cart.map((item) => (
                    <div key={item.id} className="flex items-center gap-3">
                      <img
                        src={item.image}
                        alt={item.name}
                        className="w-12 h-12 object-cover rounded"
                      />
                      <div className="flex-1">
                        <p className="font-medium text-sm">{item.name}</p>
                        <p className="text-xs text-muted-foreground">Qty: {item.quantity}</p>
                      </div>
                      <span className="text-sm font-medium">${(item.price * item.quantity).toLocaleString()}</span>
                    </div>
                  ))}
                </div>

                <Separator />

                {/* Promo Code */}
                <div className="space-y-2">
                  <div className="flex gap-2">
                    <Input
                      placeholder="Promo code"
                      value={promoCode}
                      onChange={(e) => setPromoCode(e.target.value)}
                      className="flex-1"
                    />
                    <Button onClick={applyPromoCode} variant="outline" size="sm">
                      Apply
                    </Button>
                  </div>
                  {isPromoApplied && (
                    <div className="flex items-center gap-2 text-green-600 text-sm">
                      <Gift className="h-4 w-4" />
                      <span>Promo code applied</span>
                    </div>
                  )}
                </div>

                <Separator />

                {/* Order Totals */}
                <div className="space-y-2">
                  <div className="flex justify-between">
                    <span>Subtotal</span>
                    <span>${subtotal.toLocaleString()}</span>
                  </div>
                  {discount > 0 && (
                    <div className="flex justify-between text-green-600">
                      <span>Discount</span>
                      <span>-${discount.toFixed(2)}</span>
                    </div>
                  )}
                  <div className="flex justify-between">
                    <span>Shipping</span>
                    <span>{shippingCost === 0 ? 'FREE' : `$${shippingCost}`}</span>
                  </div>
                  <div className="flex justify-between">
                    <span>Tax</span>
                    <span>${tax.toFixed(2)}</span>
                  </div>
                  <Separator />
                  <div className="flex justify-between font-semibold text-lg">
                    <span>Total</span>
                    <span>${total.toFixed(2)}</span>
                  </div>
                </div>

                {/* Security Features */}
                <div className="mt-6 pt-4 border-t space-y-2">
                  <div className="flex items-center gap-2 text-sm text-muted-foreground">
                    <Shield className="h-4 w-4" />
                    <span>Secure checkout with encryption</span>
                  </div>
                  <div className="flex items-center gap-2 text-sm text-muted-foreground">
                    <Lock className="h-4 w-4" />
                    <span>SSL protected transaction</span>
                  </div>
                  <div className="flex items-center gap-2 text-sm text-muted-foreground">
                    <Truck className="h-4 w-4" />
                    <span>Insured shipping worldwide</span>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    </div>
  );
}
