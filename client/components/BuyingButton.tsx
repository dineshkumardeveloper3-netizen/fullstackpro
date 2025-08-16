import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { toast } from '@/hooks/use-toast';
import {
  ShoppingBag,
  Heart,
  Truck,
  Shield,
  Check,
  Plus,
  Minus,
  Star,
  Loader2,
  CreditCard,
  Lock,
  Zap,
  Gift,
  Clock
} from 'lucide-react';

interface Product {
  id: number;
  name: string;
  price: number;
  originalPrice?: number;
  inStock?: boolean;
  rating?: number;
  image: string;
  sizes?: string[];
  colors?: string[];
}

interface BuyingButtonProps {
  product: Product;
  variant?: 'card' | 'detail' | 'cart';
  onAddToCart?: (product: Product) => void;
  onBuyNow?: (product: Product) => void;
  onWishlist?: (product: Product) => void;
  isInWishlist?: boolean;
  quantity?: number;
  onQuantityChange?: (quantity: number) => void;
  selectedSize?: string;
  selectedColor?: string;
  className?: string;
}

export function BuyingButton({
  product,
  variant = 'card',
  onAddToCart,
  onBuyNow,
  onWishlist,
  isInWishlist = false,
  quantity = 1,
  onQuantityChange,
  selectedSize,
  selectedColor,
  className = ''
}: BuyingButtonProps) {
  const [isAddingToCart, setIsAddingToCart] = useState(false);
  const [isBuying, setIsBuying] = useState(false);
  const [addedToCart, setAddedToCart] = useState(false);
  const [showQuantity, setShowQuantity] = useState(false);

  const handleAddToCart = async () => {
    if (!product.inStock) return;
    
    setIsAddingToCart(true);
    
    try {
      // Simulate API call
      await new Promise(resolve => setTimeout(resolve, 800));
      
      onAddToCart?.(product);
      setAddedToCart(true);
      
      toast({
        title: "Added to Cart! 🛍️",
        description: `${product.name} has been added to your cart.`,
        duration: 3000,
      });
      
      setTimeout(() => {
        setAddedToCart(false);
      }, 2000);
      
    } catch (error) {
      toast({
        title: "Error",
        description: "Failed to add item to cart. Please try again.",
        variant: "destructive",
      });
    } finally {
      setIsAddingToCart(false);
    }
  };

  const handleBuyNow = async () => {
    if (!product.inStock) return;
    
    setIsBuying(true);
    
    try {
      // Simulate processing
      await new Promise(resolve => setTimeout(resolve, 1000));
      onBuyNow?.(product);
    } catch (error) {
      toast({
        title: "Error",
        description: "Failed to process purchase. Please try again.",
        variant: "destructive",
      });
    } finally {
      setIsBuying(false);
    }
  };

  const handleWishlist = () => {
    onWishlist?.(product);
    toast({
      title: isInWishlist ? "Removed from Wishlist" : "Added to Wishlist! ❤️",
      description: isInWishlist 
        ? `${product.name} removed from your wishlist.`
        : `${product.name} added to your wishlist.`,
    });
  };

  const isOutOfStock = !product.inStock;
  const hasDiscount = product.originalPrice && product.originalPrice > product.price;
  const discountPercent = hasDiscount ? Math.round(((product.originalPrice! - product.price) / product.originalPrice!) * 100) : 0;

  // Card variant (for product listings)
  if (variant === 'card') {
    return (
      <div className={`space-y-1.5 sm:space-y-2 ${className}`}>
        {/* Action Buttons - Compact Layout */}
        <div className="flex gap-1 sm:gap-2">
          <motion.div className="flex-1">
            <Button
              onClick={handleAddToCart}
              disabled={isOutOfStock || isAddingToCart}
              variant="outline"
              size="sm"
              className="w-full h-7 sm:h-8 border-luxury-sage text-luxury-sage hover:bg-luxury-sage hover:text-white transition-all duration-200 text-xs px-1 sm:px-2"
            >
              <AnimatePresence mode="wait">
                {isAddingToCart ? (
                  <motion.div
                    key="loading"
                    initial={{ opacity: 0, scale: 0.8 }}
                    animate={{ opacity: 1, scale: 1 }}
                    exit={{ opacity: 0, scale: 0.8 }}
                    className="flex items-center gap-1"
                  >
                    <Loader2 className="h-2.5 w-2.5 sm:h-3 sm:w-3 animate-spin" />
                    <span className="text-xs hidden sm:inline">Adding...</span>
                    <span className="text-xs sm:hidden">+</span>
                  </motion.div>
                ) : addedToCart ? (
                  <motion.div
                    key="success"
                    initial={{ opacity: 0, scale: 0.8 }}
                    animate={{ opacity: 1, scale: 1 }}
                    exit={{ opacity: 0, scale: 0.8 }}
                    className="flex items-center gap-1"
                  >
                    <Check className="h-2.5 w-2.5 sm:h-3 sm:w-3" />
                    <span className="text-xs hidden sm:inline">Added!</span>
                  </motion.div>
                ) : (
                  <motion.div
                    key="default"
                    initial={{ opacity: 0, scale: 0.8 }}
                    animate={{ opacity: 1, scale: 1 }}
                    exit={{ opacity: 0, scale: 0.8 }}
                    className="flex items-center gap-1"
                  >
                    <ShoppingBag className="h-2.5 w-2.5 sm:h-3 sm:w-3" />
                    <span className="text-xs hidden sm:inline">Add to Cart</span>
                    <span className="text-xs sm:hidden">Add</span>
                  </motion.div>
                )}
              </AnimatePresence>
            </Button>
          </motion.div>

          <Button
            onClick={handleWishlist}
            variant="outline"
            size="sm"
            className={`h-7 sm:h-8 w-7 sm:w-8 p-0 transition-all duration-200 ${
              isInWishlist
                ? 'text-red-500 border-red-500 bg-red-50'
                : 'hover:text-red-500 hover:border-red-500'
            }`}
          >
            <Heart className={`h-2.5 w-2.5 sm:h-3 sm:w-3 ${isInWishlist ? 'fill-current' : ''}`} />
          </Button>
        </div>

        {/* Buy Now Button */}
        <Button
          onClick={handleBuyNow}
          disabled={isOutOfStock || isBuying}
          className="w-full h-7 sm:h-8 bg-luxury-deep-forest hover:bg-luxury-sage text-white transition-all duration-200 text-xs"
          size="sm"
        >
          <AnimatePresence mode="wait">
            {isBuying ? (
              <motion.div
                key="buying"
                initial={{ opacity: 0, scale: 0.8 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.8 }}
                className="flex items-center gap-1"
              >
                <Loader2 className="h-2.5 w-2.5 sm:h-3 sm:w-3 animate-spin" />
                <span className="text-xs hidden sm:inline">Processing...</span>
                <span className="text-xs sm:hidden">...</span>
              </motion.div>
            ) : isOutOfStock ? (
              <motion.div
                key="out-of-stock"
                initial={{ opacity: 0, scale: 0.8 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.8 }}
                className="flex items-center gap-1"
              >
                <Clock className="h-2.5 w-2.5 sm:h-3 sm:w-3" />
                <span className="text-xs hidden sm:inline">Out of Stock</span>
                <span className="text-xs sm:hidden">N/A</span>
              </motion.div>
            ) : (
              <motion.div
                key="buy-now"
                initial={{ opacity: 0, scale: 0.8 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.8 }}
                className="flex items-center gap-1"
              >
                <Zap className="h-2.5 w-2.5 sm:h-3 sm:w-3" />
                <span className="text-xs font-medium">Buy Now</span>
              </motion.div>
            )}
          </AnimatePresence>
        </Button>

        {/* Stock Status */}
        {isOutOfStock && (
          <motion.div
            initial={{ opacity: 0, y: 5 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-center"
          >
            <Badge variant="destructive" className="text-xs">
              Out of Stock
            </Badge>
          </motion.div>
        )}
      </div>
    );
  }

  // Detail variant (for product detail page)
  if (variant === 'detail') {
    return (
      <div className={`space-y-4 ${className}`}>
        {/* Price Display */}
        <div className="space-y-2">
          <div className="flex items-center gap-3">
            <span className="text-3xl font-bold text-foreground">
              ${(product.price * quantity).toLocaleString()}
            </span>
            {hasDiscount && (
              <>
                <span className="text-xl text-muted-foreground line-through">
                  ${(product.originalPrice! * quantity).toLocaleString()}
                </span>
                <Badge className="bg-red-500 text-white">
                  Save {discountPercent}%
                </Badge>
              </>
            )}
          </div>
          {quantity > 1 && (
            <p className="text-sm text-muted-foreground">
              ${product.price.toLocaleString()} each
            </p>
          )}
        </div>

        {/* Quantity Selector */}
        {onQuantityChange && (
          <div className="flex items-center gap-3">
            <span className="text-sm font-medium">Quantity:</span>
            <div className="flex items-center border border-border rounded-lg">
              <Button
                variant="ghost"
                size="sm"
                onClick={() => onQuantityChange(Math.max(1, quantity - 1))}
                disabled={quantity <= 1}
                className="h-8 w-8 p-0"
              >
                <Minus className="h-3 w-3" />
              </Button>
              <span className="px-3 py-1 text-sm font-medium min-w-[3rem] text-center">
                {quantity}
              </span>
              <Button
                variant="ghost"
                size="sm"
                onClick={() => onQuantityChange(quantity + 1)}
                className="h-8 w-8 p-0"
              >
                <Plus className="h-3 w-3" />
              </Button>
            </div>
          </div>
        )}

        {/* Action Buttons */}
        <div className="space-y-3">
          <div className="flex gap-3">
            <Button
              onClick={handleAddToCart}
              disabled={isOutOfStock || isAddingToCart}
              variant="outline"
              className="flex-1 border-luxury-deep-forest text-luxury-deep-forest hover:bg-luxury-deep-forest hover:text-white h-12"
            >
              <AnimatePresence mode="wait">
                {isAddingToCart ? (
                  <motion.div
                    key="loading"
                    initial={{ opacity: 0, scale: 0.8 }}
                    animate={{ opacity: 1, scale: 1 }}
                    exit={{ opacity: 0, scale: 0.8 }}
                    className="flex items-center gap-2"
                  >
                    <Loader2 className="h-4 w-4 animate-spin" />
                    <span>Adding to Cart...</span>
                  </motion.div>
                ) : addedToCart ? (
                  <motion.div
                    key="success"
                    initial={{ opacity: 0, scale: 0.8 }}
                    animate={{ opacity: 1, scale: 1 }}
                    exit={{ opacity: 0, scale: 0.8 }}
                    className="flex items-center gap-2"
                  >
                    <Check className="h-4 w-4" />
                    <span>Added to Cart!</span>
                  </motion.div>
                ) : (
                  <motion.div
                    key="default"
                    initial={{ opacity: 0, scale: 0.8 }}
                    animate={{ opacity: 1, scale: 1 }}
                    exit={{ opacity: 0, scale: 0.8 }}
                    className="flex items-center gap-2"
                  >
                    <ShoppingBag className="h-4 w-4" />
                    <span>Add to Cart</span>
                  </motion.div>
                )}
              </AnimatePresence>
            </Button>

            <Button
              onClick={handleWishlist}
              variant="outline"
              className={`transition-all duration-200 h-12 ${
                isInWishlist 
                  ? 'text-red-500 border-red-500 bg-red-50' 
                  : 'hover:text-red-500 hover:border-red-500'
              }`}
            >
              <Heart className={`h-4 w-4 ${isInWishlist ? 'fill-current' : ''}`} />
            </Button>
          </div>

          <Button
            onClick={handleBuyNow}
            disabled={isOutOfStock || isBuying}
            className="w-full bg-luxury-deep-forest hover:bg-luxury-sage text-white h-14 text-lg font-medium"
          >
            <AnimatePresence mode="wait">
              {isBuying ? (
                <motion.div
                  key="buying"
                  initial={{ opacity: 0, scale: 0.8 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.8 }}
                  className="flex items-center gap-3"
                >
                  <Loader2 className="h-5 w-5 animate-spin" />
                  <span>Processing Purchase...</span>
                </motion.div>
              ) : isOutOfStock ? (
                <motion.div
                  key="out-of-stock"
                  initial={{ opacity: 0, scale: 0.8 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.8 }}
                  className="flex items-center gap-3"
                >
                  <Clock className="h-5 w-5" />
                  <span>Out of Stock - Notify When Available</span>
                </motion.div>
              ) : (
                <motion.div
                  key="buy-now"
                  initial={{ opacity: 0, scale: 0.8 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.8 }}
                  className="flex items-center gap-3"
                >
                  <Lock className="h-5 w-5" />
                  <span>Buy Now - ${(product.price * quantity).toLocaleString()}</span>
                </motion.div>
              )}
            </AnimatePresence>
          </Button>
        </div>

        {/* Trust Badges */}
        <div className="grid grid-cols-3 gap-4 pt-4 border-t border-border">
          <div className="text-center">
            <Truck className="h-5 w-5 text-luxury-sage mx-auto mb-1" />
            <p className="text-xs text-muted-foreground">Free Shipping</p>
          </div>
          <div className="text-center">
            <Shield className="h-5 w-5 text-luxury-sage mx-auto mb-1" />
            <p className="text-xs text-muted-foreground">Secure Payment</p>
          </div>
          <div className="text-center">
            <Gift className="h-5 w-5 text-luxury-sage mx-auto mb-1" />
            <p className="text-xs text-muted-foreground">Gift Wrapping</p>
          </div>
        </div>
      </div>
    );
  }

  // Cart variant (for cart page)
  if (variant === 'cart') {
    return (
      <div className={`flex gap-2 ${className}`}>
        <Button
          onClick={handleBuyNow}
          disabled={isBuying}
          className="bg-luxury-deep-forest hover:bg-luxury-sage text-white"
          size="sm"
        >
          <AnimatePresence mode="wait">
            {isBuying ? (
              <motion.div
                key="buying"
                initial={{ opacity: 0, scale: 0.8 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.8 }}
                className="flex items-center gap-2"
              >
                <Loader2 className="h-3 w-3 animate-spin" />
                <span>Processing...</span>
              </motion.div>
            ) : (
              <motion.div
                key="buy-now"
                initial={{ opacity: 0, scale: 0.8 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.8 }}
                className="flex items-center gap-2"
              >
                <CreditCard className="h-3 w-3" />
                <span>Buy Now</span>
              </motion.div>
            )}
          </AnimatePresence>
        </Button>
      </div>
    );
  }

  return null;
}
