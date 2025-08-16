import { useState, useEffect } from 'react';
import { useParams, Link, useNavigate } from 'react-router-dom';
import { Button } from '@/components/ui/button';
import { Separator } from '@/components/ui/separator';
import { Badge } from '@/components/ui/badge';
import { Card, CardContent } from '@/components/ui/card';
import { useApp } from '@/contexts/AppContext';
import { BuyingButton } from '@/components/BuyingButton';
import { motion, AnimatePresence } from 'framer-motion';
import {
  Heart,
  ShoppingBag,
  Star,
  ArrowLeft,
  Truck,
  RotateCcw,
  Shield,
  Plus,
  Minus,
  Check,
  ChevronDown,
  ChevronUp,
  ChevronLeft,
  ChevronRight,
  MapPin,
  Clock,
  Award,
  Zap,
  Share2,
  ImageIcon
} from 'lucide-react';

export default function ProductDetail() {
  const { id } = useParams();
  const navigate = useNavigate();
  const { addToCart, toggleWishlist, isInWishlist } = useApp();
  const [selectedImage, setSelectedImage] = useState(0);
  const [quantity, setQuantity] = useState(1);
  const [selectedSize, setSelectedSize] = useState('');
  const [selectedColor, setSelectedColor] = useState('');
  const [showMoreDetails, setShowMoreDetails] = useState(false);
  const [isSticky, setIsSticky] = useState(false);
  const [touchStart, setTouchStart] = useState(null);
  const [touchEnd, setTouchEnd] = useState(null);

  // Scroll listener for sticky buy button
  useEffect(() => {
    const handleScroll = () => {
      setIsSticky(window.scrollY > 400);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // Mock product database - in real app would fetch by ID from API
  const productDatabase = {
    1: {
      id: 1,
      name: 'Cashmere Silk Scarf',
      brand: 'HERMÈS',
      price: 890,
      originalPrice: 1200,
      rating: 4.8,
      reviewCount: 142,
      category: 'Accessories',
      inStock: true,
      stockCount: 12,
      sizes: ['One Size'],
      colors: ['Rose', 'Navy', 'Cream'],
      images: [
        'https://images.pexels.com/photos/7594732/pexels-photo-7594732.jpeg',
        'https://images.pexels.com/photos/7594733/pexels-photo-7594733.jpeg',
        'https://images.pexels.com/photos/7594734/pexels-photo-7594734.jpeg',
      ],
      description: 'An exquisite silk scarf crafted from the finest cashmere blend. Features intricate patterns inspired by classic European designs.',
      features: [
        '100% Pure Cashmere Silk',
        'Hand-finished edges',
        'Hypoallergenic materials',
        'Gift box included'
      ],
      isNew: true,
      fastDelivery: true,
      freeShipping: true
    },
    2: {
      id: 2,
      name: 'Leather Handbag',
      brand: 'CHANEL',
      price: 4200,
      originalPrice: 4800,
      rating: 4.9,
      reviewCount: 89,
      category: 'Bags',
      inStock: true,
      stockCount: 5,
      sizes: ['Small', 'Medium', 'Large'],
      colors: ['Taupe', 'Black', 'Navy'],
      images: [
        'https://images.pexels.com/photos/8365688/pexels-photo-8365688.jpeg',
        'https://images.pexels.com/photos/8365689/pexels-photo-8365689.jpeg',
        'https://images.pexels.com/photos/8365690/pexels-photo-8365690.jpeg',
      ],
      description: 'Timeless elegance meets modern functionality in this luxurious leather handbag.',
      features: [
        'Premium Italian Leather',
        'Gold-plated hardware',
        'Multiple compartments',
        'Dust bag included'
      ],
      isNew: false,
      fastDelivery: true,
      freeShipping: true
    }
  };

  const product = productDatabase[parseInt(id!) as keyof typeof productDatabase];

  if (!product) {
    return (
      <div className="container mx-auto px-4 py-8 text-center">
        <h1 className="text-2xl font-light mb-4">Product not found</h1>
        <Link to="/products">
          <Button>Back to Products</Button>
        </Link>
      </div>
    );
  }

  // Set default selections
  useEffect(() => {
    if (!selectedSize && product.sizes.length > 0) {
      setSelectedSize(product.sizes[0]);
    }
    if (!selectedColor && product.colors.length > 0) {
      setSelectedColor(product.colors[0]);
    }
  }, [product]);

  const handleAddToCart = (productData: any) => {
    const productToAdd = {
      ...product,
      image: product.images[0],
      color: selectedColor,
      size: selectedSize,
    };
    
    for (let i = 0; i < quantity; i++) {
      addToCart(productToAdd);
    }
  };

  const handleBuyNow = (productData: any) => {
    navigate(`/purchase/${product.id}`);
  };

  // Touch handlers for mobile swipe
  const handleTouchStart = (e: any) => {
    setTouchEnd(null);
    setTouchStart(e.targetTouches[0].clientX);
  };

  const handleTouchMove = (e: any) => {
    setTouchEnd(e.targetTouches[0].clientX);
  };

  const handleTouchEnd = () => {
    if (!touchStart || !touchEnd) return;

    const distance = touchStart - touchEnd;
    const isLeftSwipe = distance > 50;
    const isRightSwipe = distance < -50;

    if (isLeftSwipe && selectedImage < product.images.length - 1) {
      setSelectedImage(selectedImage + 1);
    }
    if (isRightSwipe && selectedImage > 0) {
      setSelectedImage(selectedImage - 1);
    }
  };

  const discountPercent = product.originalPrice ? 
    Math.round(((product.originalPrice - product.price) / product.originalPrice) * 100) : 0;

  return (
    <div className="min-h-screen bg-background">
      {/* Mobile Header */}
      <div className="lg:hidden sticky top-0 z-40 bg-white border-b border-border px-4 py-3">
        <div className="flex items-center justify-between">
          <Button variant="ghost" size="sm" onClick={() => navigate(-1)}>
            <ArrowLeft className="h-4 w-4" />
          </Button>
          <div className="flex items-center gap-2">
            <Button variant="ghost" size="sm">
              <Share2 className="h-4 w-4" />
            </Button>
            <Button 
              variant="ghost" 
              size="sm"
              onClick={() => toggleWishlist({...product, image: product.images[0], color: selectedColor, size: selectedSize})}
              className={isInWishlist(product.id) ? 'text-red-500' : ''}
            >
              <Heart className={`h-4 w-4 ${isInWishlist(product.id) ? 'fill-current' : ''}`} />
            </Button>
          </div>
        </div>
      </div>

      <div className="container mx-auto px-4 py-4 lg:py-8">
        {/* Desktop Breadcrumb */}
        <div className="hidden lg:flex items-center gap-2 text-sm text-muted-foreground mb-6">
          <Link to="/" className="hover:text-foreground">Home</Link>
          <span>/</span>
          <Link to="/products" className="hover:text-foreground">Products</Link>
          <span>/</span>
          <span className="text-foreground">{product.name}</span>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-4 lg:gap-6">
          {/* Product Images - Flipkart Style */}
          <div className="lg:col-span-5">
            <div className="sticky top-20">
              {/* Main Image - Flipkart sizing */}
              <div
                className="aspect-[4/5] lg:aspect-[3/4] bg-white border border-border rounded-lg overflow-hidden mb-3 relative group cursor-pointer"
                onTouchStart={handleTouchStart}
                onTouchMove={handleTouchMove}
                onTouchEnd={handleTouchEnd}
              >
                <motion.img
                  key={selectedImage}
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  transition={{ duration: 0.3 }}
                  src={product.images[selectedImage]}
                  alt={product.name}
                  className="w-full h-full object-contain p-4 group-hover:scale-105 transition-transform duration-300"
                />

                {/* Image Badges */}
                <div className="absolute top-3 left-3 flex flex-col gap-1">
                  {product.isNew && (
                    <Badge className="bg-green-500 text-white text-xs px-2 py-1">NEW</Badge>
                  )}
                  {discountPercent > 0 && (
                    <Badge className="bg-red-500 text-white text-xs px-2 py-1">-{discountPercent}%</Badge>
                  )}
                </div>

                {/* Image Counter */}
                <div className="absolute top-3 right-3 bg-black/70 text-white text-xs px-2 py-1 rounded">
                  {selectedImage + 1} / {product.images.length}
                </div>

                {/* Navigation Arrows for Desktop */}
                {product.images.length > 1 && (
                  <>
                    <button
                      onClick={() => setSelectedImage(selectedImage > 0 ? selectedImage - 1 : product.images.length - 1)}
                      className="absolute left-2 top-1/2 transform -translate-y-1/2 bg-white/80 hover:bg-white rounded-full p-2 shadow-md opacity-0 group-hover:opacity-100 transition-opacity hidden lg:block"
                    >
                      <ChevronLeft className="h-4 w-4" />
                    </button>
                    <button
                      onClick={() => setSelectedImage(selectedImage < product.images.length - 1 ? selectedImage + 1 : 0)}
                      className="absolute right-2 top-1/2 transform -translate-y-1/2 bg-white/80 hover:bg-white rounded-full p-2 shadow-md opacity-0 group-hover:opacity-100 transition-opacity hidden lg:block"
                    >
                      <ChevronRight className="h-4 w-4" />
                    </button>
                  </>
                )}
              </div>

              {/* Thumbnail Images - Flipkart Style */}
              <div className="flex gap-2 overflow-x-auto pb-2 scrollbar-hide">
                {product.images.map((image, index) => (
                  <button
                    key={index}
                    onClick={() => setSelectedImage(index)}
                    className={`flex-shrink-0 w-14 h-14 lg:w-16 lg:h-16 rounded border-2 overflow-hidden transition-all ${
                      selectedImage === index
                        ? 'border-blue-500 ring-1 ring-blue-500'
                        : 'border-gray-200 hover:border-gray-300'
                    }`}
                  >
                    <img
                      src={image}
                      alt={`${product.name} ${index + 1}`}
                      className="w-full h-full object-contain p-1"
                    />
                  </button>
                ))}
              </div>

              {/* Mobile Image Swipe Indicator */}
              <div className="lg:hidden flex justify-center mt-2">
                <div className="flex gap-1">
                  {product.images.map((_, index) => (
                    <div
                      key={index}
                      className={`w-2 h-2 rounded-full transition-colors ${
                        selectedImage === index ? 'bg-blue-500' : 'bg-gray-300'
                      }`}
                    />
                  ))}
                </div>
              </div>
            </div>
          </div>

          {/* Product Info - Compact Layout */}
          <div className="lg:col-span-7">
            <div className="space-y-4 lg:space-y-6">
              {/* Brand & Title */}
              <div>
                <p className="text-sm text-muted-foreground uppercase tracking-wide mb-1">
                  {product.brand}
                </p>
                <h1 className="text-xl lg:text-2xl font-medium text-foreground leading-tight">
                  {product.name}
                </h1>
              </div>

              {/* Rating & Reviews */}
              <div className="flex items-center gap-4 flex-wrap">
                <div className="flex items-center gap-1">
                  <div className="flex">
                    {[...Array(5)].map((_, i) => (
                      <Star 
                        key={i} 
                        className={`h-4 w-4 ${
                          i < Math.floor(product.rating) 
                            ? 'fill-yellow-400 text-yellow-400' 
                            : 'text-gray-300'
                        }`} 
                      />
                    ))}
                  </div>
                  <span className="text-sm font-medium">{product.rating}</span>
                  <span className="text-sm text-muted-foreground">({product.reviewCount} reviews)</span>
                </div>
                
                {/* Stock Status */}
                <div className="flex items-center gap-2">
                  <div className="w-2 h-2 bg-green-500 rounded-full"></div>
                  <span className="text-sm text-green-600 font-medium">
                    {product.stockCount} items left
                  </span>
                </div>
              </div>

              {/* Price */}
              <div className="flex items-center gap-3 flex-wrap">
                <span className="text-2xl lg:text-3xl font-bold text-foreground">
                  ${product.price.toLocaleString()}
                </span>
                {product.originalPrice && (
                  <>
                    <span className="text-lg text-muted-foreground line-through">
                      ${product.originalPrice.toLocaleString()}
                    </span>
                    <Badge className="bg-green-100 text-green-800">
                      Save {discountPercent}%
                    </Badge>
                  </>
                )}
              </div>

              {/* Delivery Info */}
              <Card className="bg-green-50 border-green-200">
                <CardContent className="p-4">
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-sm">
                    {product.fastDelivery && (
                      <div className="flex items-center gap-2">
                        <Zap className="h-4 w-4 text-green-600" />
                        <span className="text-green-700 font-medium">Fast Delivery by Tomorrow</span>
                      </div>
                    )}
                    {product.freeShipping && (
                      <div className="flex items-center gap-2">
                        <Truck className="h-4 w-4 text-green-600" />
                        <span className="text-green-700 font-medium">Free Shipping</span>
                      </div>
                    )}
                  </div>
                </CardContent>
              </Card>

              {/* Size Selection */}
              {product.sizes.length > 1 && (
                <div>
                  <h3 className="text-sm font-medium text-foreground mb-3">
                    Size: <span className="text-luxury-sage">{selectedSize}</span>
                  </h3>
                  <div className="flex gap-2 flex-wrap">
                    {product.sizes.map((size) => (
                      <button
                        key={size}
                        onClick={() => setSelectedSize(size)}
                        className={`px-4 py-2 border rounded-lg text-sm font-medium transition-all ${
                          selectedSize === size
                            ? 'border-luxury-deep-forest bg-luxury-deep-forest text-white shadow-sm'
                            : 'border-border hover:border-luxury-sage hover:bg-luxury-sage/5'
                        }`}
                      >
                        {size}
                      </button>
                    ))}
                  </div>
                </div>
              )}

              {/* Color Selection */}
              {product.colors.length > 1 && (
                <div>
                  <h3 className="text-sm font-medium text-foreground mb-3">
                    Color: <span className="text-luxury-sage">{selectedColor}</span>
                  </h3>
                  <div className="flex gap-2 flex-wrap">
                    {product.colors.map((color) => (
                      <button
                        key={color}
                        onClick={() => setSelectedColor(color)}
                        className={`px-4 py-2 border rounded-lg text-sm font-medium transition-all ${
                          selectedColor === color
                            ? 'border-luxury-deep-forest bg-luxury-deep-forest text-white shadow-sm'
                            : 'border-border hover:border-luxury-sage hover:bg-luxury-sage/5'
                        }`}
                      >
                        {color}
                      </button>
                    ))}
                  </div>
                </div>
              )}

              {/* Quantity */}
              <div className="flex items-center gap-4">
                <span className="text-sm font-medium">Qty:</span>
                <div className="flex items-center border border-border rounded-lg">
                  <Button
                    variant="ghost"
                    size="sm"
                    onClick={() => setQuantity(Math.max(1, quantity - 1))}
                    disabled={quantity <= 1}
                    className="h-10 w-10 p-0"
                  >
                    <Minus className="h-3 w-3" />
                  </Button>
                  <span className="px-4 py-2 font-medium min-w-[3rem] text-center">{quantity}</span>
                  <Button
                    variant="ghost"
                    size="sm"
                    onClick={() => setQuantity(quantity + 1)}
                    className="h-10 w-10 p-0"
                  >
                    <Plus className="h-3 w-3" />
                  </Button>
                </div>
              </div>

              {/* Action Buttons - Compact */}
              <div className="space-y-3">
                <div className="flex gap-3">
                  <Button
                    onClick={handleAddToCart}
                    disabled={!product.inStock}
                    variant="outline"
                    className="flex-1 border-luxury-deep-forest text-luxury-deep-forest hover:bg-luxury-deep-forest hover:text-white h-12"
                  >
                    <ShoppingBag className="h-4 w-4 mr-2" />
                    Add to Cart
                  </Button>
                  <Button
                    onClick={() => toggleWishlist({...product, image: product.images[0], color: selectedColor, size: selectedSize})}
                    variant="outline"
                    className={`h-12 px-4 transition-colors ${
                      isInWishlist(product.id) ? 'text-red-500 border-red-500' : 'hover:text-red-500 hover:border-red-500'
                    }`}
                  >
                    <Heart className={`h-4 w-4 ${isInWishlist(product.id) ? 'fill-current' : ''}`} />
                  </Button>
                </div>

                <Button
                  onClick={handleBuyNow}
                  disabled={!product.inStock}
                  className="w-full bg-luxury-deep-forest hover:bg-luxury-sage text-white h-12 text-base font-medium"
                >
                  Buy Now - ${(product.price * quantity).toLocaleString()}
                </Button>
              </div>

              {/* Trust Badges */}
              <div className="grid grid-cols-3 gap-4 py-4 border-t border-border">
                <div className="text-center">
                  <Shield className="h-5 w-5 text-luxury-sage mx-auto mb-1" />
                  <p className="text-xs text-muted-foreground">Secure Payment</p>
                </div>
                <div className="text-center">
                  <RotateCcw className="h-5 w-5 text-luxury-sage mx-auto mb-1" />
                  <p className="text-xs text-muted-foreground">Easy Returns</p>
                </div>
                <div className="text-center">
                  <Award className="h-5 w-5 text-luxury-sage mx-auto mb-1" />
                  <p className="text-xs text-muted-foreground">Authentic</p>
                </div>
              </div>

              {/* Product Details - Collapsible */}
              <div className="border-t border-border pt-4">
                <button
                  onClick={() => setShowMoreDetails(!showMoreDetails)}
                  className="flex items-center justify-between w-full text-left"
                >
                  <h3 className="text-base font-medium">Product Details</h3>
                  {showMoreDetails ? (
                    <ChevronUp className="h-4 w-4" />
                  ) : (
                    <ChevronDown className="h-4 w-4" />
                  )}
                </button>
                
                <AnimatePresence>
                  {showMoreDetails && (
                    <motion.div
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: 'auto', opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      transition={{ duration: 0.3 }}
                      className="overflow-hidden"
                    >
                      <div className="pt-4 space-y-4">
                        <p className="text-sm text-muted-foreground leading-relaxed">
                          {product.description}
                        </p>
                        
                        <div>
                          <h4 className="text-sm font-medium mb-2">Features:</h4>
                          <ul className="space-y-1">
                            {product.features.map((feature, index) => (
                              <li key={index} className="text-sm text-muted-foreground flex items-center gap-2">
                                <Check className="h-3 w-3 text-green-600 flex-shrink-0" />
                                {feature}
                              </li>
                            ))}
                          </ul>
                        </div>
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Sticky Mobile Buy Button */}
      <AnimatePresence>
        {isSticky && (
          <motion.div
            initial={{ y: 100, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            exit={{ y: 100, opacity: 0 }}
            className="lg:hidden fixed bottom-0 left-0 right-0 z-50 bg-white border-t border-border shadow-lg"
          >
            <div className="px-4 py-3">
              <div className="flex items-center gap-3">
                <div className="flex-1">
                  <p className="text-xs text-muted-foreground">{product.brand}</p>
                  <p className="font-medium text-sm truncate">{product.name}</p>
                  <p className="text-sm font-bold">${(product.price * quantity).toLocaleString()}</p>
                </div>
                <div className="flex gap-2">
                  <Button
                    onClick={handleAddToCart}
                    variant="outline"
                    size="sm"
                    className="border-luxury-deep-forest text-luxury-deep-forest"
                  >
                    <ShoppingBag className="h-4 w-4" />
                  </Button>
                  <Button
                    onClick={handleBuyNow}
                    className="bg-luxury-deep-forest hover:bg-luxury-sage text-white px-6"
                  >
                    Buy Now
                  </Button>
                </div>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
