import { Link, useNavigate } from 'react-router-dom';
import { Button } from '@/components/ui/button';
import { ArrowRight, Star, Heart, ShoppingBag } from 'lucide-react';
import { useApp } from '@/contexts/AppContext';
import { BuyingButton } from '@/components/BuyingButton';

export default function Index() {
  const { addToCart, toggleWishlist, isInWishlist, getFeaturedProducts } = useApp();
  const navigate = useNavigate();

  const featuredProducts = getFeaturedProducts();

  const handleBuyNow = (product: any) => {
    navigate(`/product/${product.id}`);
  };

  const categories = [
    {
      name: 'Women\'s Fashion',
      description: 'Elegant dresses, sophisticated separates',
      image: '/placeholder.svg',
      href: '/women',
    },
    {
      name: 'Men\'s Collection',
      description: 'Refined tailoring, contemporary classics',
      image: '/placeholder.svg',
      href: '/men',
    },
    {
      name: 'Accessories',
      description: 'Exquisite jewelry, luxury bags',
      image: '/placeholder.svg',
      href: '/accessories',
    },
    {
      name: 'Home & Living',
      description: 'Artisanal decor, premium furnishings',
      image: '/placeholder.svg',
      href: '/home-decor',
    },
  ];

  return (
    <div>
      {/* Hero Section */}
      <section className="relative min-h-screen h-screen flex items-center justify-center overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-r from-luxury-black/20 to-transparent z-10"></div>
        <div
          className="absolute inset-0 bg-cover bg-center bg-no-repeat"
          style={{
            backgroundImage: 'linear-gradient(135deg, #faf9f6 0%, #e8e6e3 25%, #f4d03f 100%)',
          }}
        ></div>

        <div className="relative z-20 text-center max-w-4xl mx-auto px-4 sm:px-6">
          <h1 className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-light text-foreground mb-4 sm:mb-6 tracking-tight">
            Curated
            <span className="block font-bold text-accent">Luxury</span>
          </h1>
          <p className="text-lg sm:text-xl md:text-2xl text-muted-foreground mb-6 sm:mb-8 max-w-2xl mx-auto leading-relaxed px-4 sm:px-0">
            Discover exceptional pieces from the world's most prestigious brands,
            carefully selected for the discerning individual.
          </p>
          <div className="flex flex-col sm:flex-row gap-3 sm:gap-4 justify-center px-4 sm:px-0">
            <Button size="lg" className="bg-luxury-deep-forest hover:bg-luxury-forest text-white px-6 sm:px-8 py-3 text-base sm:text-lg">
              Explore Collection
              <ArrowRight className="ml-2 h-4 w-4 sm:h-5 sm:w-5" />
            </Button>
            <Button variant="outline" size="lg" className="px-6 sm:px-8 py-3 text-base sm:text-lg border-luxury-deep-forest text-luxury-deep-forest hover:bg-luxury-deep-forest hover:text-white">
              New Arrivals
            </Button>
          </div>
        </div>
      </section>

      {/* Featured Categories */}
      <section className="py-12 sm:py-16 lg:py-20 bg-luxury-pearl">
        <div className="container mx-auto px-4 sm:px-6">
          <div className="text-center mb-8 sm:mb-12 lg:mb-16">
            <h2 className="text-2xl sm:text-3xl lg:text-4xl font-light text-foreground mb-3 sm:mb-4">Shop by Category</h2>
            <p className="text-base sm:text-lg text-muted-foreground max-w-2xl mx-auto px-4 sm:px-0">
              Explore our curated collections, each representing the pinnacle of craftsmanship and design.
            </p>
          </div>

          <div className="grid grid-cols-2 sm:grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-4">
            {categories.map((category) => (
              <Link
                key={category.name}
                to={category.href}
                className="group relative overflow-hidden rounded-lg bg-white shadow-sm hover:shadow-md transition-all duration-300"
              >
                <div className="aspect-square sm:aspect-[4/5] bg-muted">
                  <img
                    src={category.image}
                    alt={category.name}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                  />
                </div>
                <div className="p-2 sm:p-4">
                  <h3 className="text-sm sm:text-lg font-semibold text-foreground mb-1 sm:mb-2">{category.name}</h3>
                  <p className="text-muted-foreground text-xs sm:text-sm line-clamp-2">{category.description}</p>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* Featured Products */}
      <section className="py-12 sm:py-16 lg:py-20">
        <div className="container mx-auto px-4 sm:px-6">
          <div className="flex flex-col lg:flex-row lg:justify-between lg:items-end mb-8 sm:mb-12 lg:mb-16">
            <div className="text-center lg:text-left mb-6 lg:mb-0">
              <h2 className="text-2xl sm:text-3xl lg:text-4xl font-light text-foreground mb-3 sm:mb-4">Featured Products</h2>
              <p className="text-base sm:text-lg text-muted-foreground px-4 sm:px-0">
                Handpicked pieces that embody timeless elegance and exceptional quality.
              </p>
            </div>
            <Link to="/products" className="hidden lg:block">
              <Button variant="outline" className="border-luxury-deep-forest text-luxury-deep-forest hover:bg-luxury-deep-forest hover:text-white">
                View All Products
                <ArrowRight className="ml-2 h-4 w-4" />
              </Button>
            </Link>
          </div>

          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 gap-3 sm:gap-4">
            {featuredProducts.map((product) => (
              <div key={product.id} className="group relative bg-white rounded-lg shadow-sm hover:shadow-md transition-all duration-300 border border-gray-100">
                <div className="relative overflow-hidden rounded-t-lg bg-muted">
                  {product.isNew && (
                    <span className="absolute top-2 left-2 bg-luxury-deep-forest text-white text-xs px-1.5 py-0.5 rounded z-10">
                      NEW
                    </span>
                  )}
                  {product.originalPrice && (
                    <span className="absolute top-2 right-2 bg-accent text-accent-foreground text-xs px-1.5 py-0.5 rounded z-10">
                      SALE
                    </span>
                  )}
                  <div className="aspect-square sm:aspect-[4/5] bg-muted">
                    <img
                      src={product.image}
                      alt={product.name}
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                    />
                  </div>
                  <div className="absolute inset-0 bg-black/0 hover:bg-black/20 transition-colors duration-300 flex items-center justify-center opacity-0 hover:opacity-100 group-hover:opacity-100 p-2 sm:p-4 hidden lg:flex">
                    <div className="w-full">
                      <BuyingButton
                        product={{
                          id: product.id,
                          name: product.name,
                          price: product.price,
                          originalPrice: product.originalPrice,
                          inStock: true,
                          rating: product.rating,
                          image: product.image
                        }}
                        variant="card"
                        onAddToCart={(prod) => {
                          addToCart(product);
                        }}
                        onBuyNow={handleBuyNow}
                        onWishlist={() => toggleWishlist(product)}
                        isInWishlist={isInWishlist(product.id)}
                      />
                    </div>
                  </div>
                </div>

                <div className="p-2 sm:p-3 space-y-1 sm:space-y-2">
                  <p className="text-xs text-muted-foreground uppercase tracking-wide truncate">{product.brand}</p>
                  <h3 className="font-medium text-foreground text-xs sm:text-sm line-clamp-2 leading-tight">{product.name}</h3>

                  {/* Rating */}
                  <div className="flex items-center gap-1 mb-1">
                    {[...Array(Math.floor(product.rating))].map((_, i) => (
                      <Star key={i} className="h-2.5 w-2.5 sm:h-3 sm:w-3 fill-accent text-accent" />
                    ))}
                    <span className="text-xs text-muted-foreground ml-1">{product.rating}</span>
                  </div>

                  {/* Price */}
                  <div className="flex items-center gap-1 sm:gap-2 flex-wrap">
                    <span className="text-sm sm:text-base font-semibold text-foreground">${product.price.toLocaleString()}</span>
                    {product.originalPrice && (
                      <span className="text-xs sm:text-sm text-muted-foreground line-through">
                        ${product.originalPrice.toLocaleString()}
                      </span>
                    )}
                  </div>

                  {/* Mobile Buying Button */}
                  <div className="block lg:hidden mt-2">
                    <BuyingButton
                      product={{
                        id: product.id,
                        name: product.name,
                        price: product.price,
                        originalPrice: product.originalPrice,
                        inStock: true,
                        rating: product.rating,
                        image: product.image
                      }}
                      variant="card"
                      onAddToCart={(prod) => {
                        addToCart(product);
                      }}
                      onBuyNow={handleBuyNow}
                      onWishlist={() => toggleWishlist(product)}
                      isInWishlist={isInWishlist(product.id)}
                    />
                  </div>
                </div>
              </div>
            ))}
          </div>

          <div className="text-center mt-8 sm:mt-12 lg:hidden">
            <Link to="/products">
              <Button variant="outline" className="border-luxury-deep-forest text-luxury-deep-forest hover:bg-luxury-deep-forest hover:text-white">
                View All Products
                <ArrowRight className="ml-2 h-4 w-4" />
              </Button>
            </Link>
          </div>
        </div>
      </section>

      {/* Newsletter Section */}
      <section className="py-12 sm:py-16 lg:py-20 bg-luxury-deep-forest text-white">
        <div className="container mx-auto px-4 sm:px-6 text-center">
          <h2 className="text-2xl sm:text-3xl font-light mb-3 sm:mb-4">Stay Connected</h2>
          <p className="text-gray-300 mb-6 sm:mb-8 max-w-2xl mx-auto text-sm sm:text-base">
            Be the first to discover new arrivals, exclusive collections, and special events.
          </p>
          <div className="flex flex-col sm:flex-row gap-3 sm:gap-4 max-w-md mx-auto">
            <input
              type="email"
              placeholder="Your email address"
              className="flex-1 px-4 py-3 rounded bg-white/10 border border-white/20 text-white placeholder-gray-400 focus:outline-none focus:border-luxury-gold text-sm sm:text-base"
            />
            <Button className="bg-luxury-champagne hover:bg-luxury-champagne-dark text-luxury-deep-forest px-6 sm:px-8 py-3">
              Subscribe
            </Button>
          </div>
        </div>
      </section>
    </div>
  );
}
