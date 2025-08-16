import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { Button } from '@/components/ui/button';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Checkbox } from '@/components/ui/checkbox';
import { Slider } from '@/components/ui/slider';
import { Filter, Grid, List, Heart, ShoppingBag, Star } from 'lucide-react';
import { useApp } from '@/contexts/AppContext';
import { BuyingButton } from '@/components/BuyingButton';

export default function Products() {
  const [viewMode, setViewMode] = useState<'grid' | 'list'>('grid');
  const [showFilters, setShowFilters] = useState(false);
  const [priceRange, setPriceRange] = useState([0, 5000]);
  const { addToCart, toggleWishlist, isInWishlist, getProducts } = useApp();
  const navigate = useNavigate();

  const handleBuyNow = (product: any) => {
    navigate(`/product/${product.id}`);
  };

  const products = getProducts();

  const brands = ['HERMÈS', 'CHANEL', 'MIKIMOTO', 'VALENTINO', 'JOHN LOBB', 'MAX MARA'];
  const categories = ['Accessories', 'Bags', 'Jewelry', 'Dresses', 'Shoes', 'Outerwear'];
  const colors = ['Black', 'White', 'Beige', 'Navy', 'Brown', 'Camel'];

  return (
    <div className="container mx-auto px-4 py-8">
      {/* Header */}
      <div className="mb-8">
        <h1 className="text-4xl font-light text-foreground mb-4">All Products</h1>
        <p className="text-muted-foreground">
          Discover our complete collection of luxury items, carefully curated from the world's finest brands.
        </p>
      </div>

      {/* Controls */}
      <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4 mb-8">
        <div className="flex items-center gap-4">
          <Button
            variant="outline"
            size="sm"
            onClick={() => setShowFilters(!showFilters)}
            className="md:hidden"
          >
            <Filter className="h-4 w-4 mr-2" />
            Filters
          </Button>
          <span className="text-sm text-muted-foreground">
            {products.length} products
          </span>
        </div>

        <div className="flex items-center gap-4">
          <div className="flex items-center gap-2">
            <span className="text-sm text-muted-foreground">Sort by:</span>
            <Select defaultValue="featured">
              <SelectTrigger className="w-40">
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="featured">Featured</SelectItem>
                <SelectItem value="price-low">Price: Low to High</SelectItem>
                <SelectItem value="price-high">Price: High to Low</SelectItem>
                <SelectItem value="newest">Newest First</SelectItem>
                <SelectItem value="rating">Highest Rated</SelectItem>
              </SelectContent>
            </Select>
          </div>

          <div className="flex items-center border border-border rounded">
            <Button
              variant={viewMode === 'grid' ? 'default' : 'ghost'}
              size="sm"
              onClick={() => setViewMode('grid')}
              className="rounded-r-none"
            >
              <Grid className="h-4 w-4" />
            </Button>
            <Button
              variant={viewMode === 'list' ? 'default' : 'ghost'}
              size="sm"
              onClick={() => setViewMode('list')}
              className="rounded-l-none"
            >
              <List className="h-4 w-4" />
            </Button>
          </div>
        </div>
      </div>

      <div className="flex gap-8">
        {/* Filters Sidebar */}
        <div className={`${showFilters ? 'block' : 'hidden'} md:block w-full md:w-72 space-y-6`}>
          {/* Price Range */}
          <div className="space-y-4">
            <h3 className="font-semibold text-foreground">Price Range</h3>
            <div className="px-2">
              <Slider
                value={priceRange}
                onValueChange={setPriceRange}
                max={5000}
                step={50}
                className="w-full"
              />
              <div className="flex justify-between text-sm text-muted-foreground mt-2">
                <span>${priceRange[0]}</span>
                <span>${priceRange[1]}</span>
              </div>
            </div>
          </div>

          {/* Categories */}
          <div className="space-y-4">
            <h3 className="font-semibold text-foreground">Categories</h3>
            <div className="space-y-3">
              {categories.map((category) => (
                <div key={category} className="flex items-center space-x-2">
                  <Checkbox id={category} />
                  <label htmlFor={category} className="text-sm text-muted-foreground cursor-pointer">
                    {category}
                  </label>
                </div>
              ))}
            </div>
          </div>

          {/* Brands */}
          <div className="space-y-4">
            <h3 className="font-semibold text-foreground">Brands</h3>
            <div className="space-y-3">
              {brands.map((brand) => (
                <div key={brand} className="flex items-center space-x-2">
                  <Checkbox id={brand} />
                  <label htmlFor={brand} className="text-sm text-muted-foreground cursor-pointer">
                    {brand}
                  </label>
                </div>
              ))}
            </div>
          </div>

          {/* Colors */}
          <div className="space-y-4">
            <h3 className="font-semibold text-foreground">Colors</h3>
            <div className="space-y-3">
              {colors.map((color) => (
                <div key={color} className="flex items-center space-x-2">
                  <Checkbox id={color} />
                  <label htmlFor={color} className="text-sm text-muted-foreground cursor-pointer">
                    {color}
                  </label>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Products Grid/List */}
        <div className="flex-1">
          {viewMode === 'grid' ? (
            <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 gap-3 sm:gap-4">
              {products.map((product) => (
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
                    <div className="absolute inset-0 bg-black/0 group-hover:bg-black/20 transition-colors duration-300 flex items-center justify-center opacity-0 group-hover:opacity-100 p-2 sm:p-4 hidden lg:flex">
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
                    <p className="text-xs text-muted-foreground truncate hidden sm:block">{product.category} • {product.color}</p>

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
          ) : (
            <div className="space-y-6">
              {products.map((product) => (
                <div key={product.id} className="flex gap-4 p-4 border border-border rounded-lg hover:shadow-md transition-shadow">
                  <div className="relative w-24 h-30 sm:w-32 sm:h-40 flex-shrink-0">
                    {product.isNew && (
                      <span className="absolute top-2 left-2 bg-luxury-deep-forest text-white text-xs px-2 py-1 rounded z-10">
                        NEW
                      </span>
                    )}
                    {product.originalPrice && (
                      <span className="absolute top-2 right-2 bg-accent text-accent-foreground text-xs px-2 py-1 rounded z-10">
                        SALE
                      </span>
                    )}
                    <img
                      src={product.image}
                      alt={product.name}
                      className="w-full h-full object-cover rounded"
                    />
                  </div>
                  
                  <div className="flex-1 space-y-3">
                    <div>
                      <div className="flex items-center gap-1 mb-1">
                        {[...Array(Math.floor(product.rating))].map((_, i) => (
                          <Star key={i} className="h-3 w-3 fill-accent text-accent" />
                        ))}
                      </div>
                      <p className="text-xs text-muted-foreground uppercase tracking-wide">{product.brand}</p>
                      <h3 className="text-xl font-medium text-foreground">{product.name}</h3>
                      <p className="text-sm text-muted-foreground">{product.category} • {product.color} • {product.size}</p>
                    </div>
                    
                    <div className="flex items-center justify-between">
                      <div className="flex items-center gap-2">
                        <span className="text-xl font-semibold text-foreground">${product.price.toLocaleString()}</span>
                        {product.originalPrice && (
                          <span className="text-sm text-muted-foreground line-through">
                            ${product.originalPrice.toLocaleString()}
                          </span>
                        )}
                      </div>
                      
                      <div className="flex gap-2">
                        <Button
                          size="sm"
                          variant="outline"
                          className={`transition-colors ${
                            isInWishlist(product.id) ? 'text-red-500 border-red-500' : ''
                          }`}
                          onClick={(e) => {
                            e.preventDefault();
                            toggleWishlist(product);
                          }}
                        >
                          <Heart className={`h-4 w-4 ${isInWishlist(product.id) ? 'fill-current' : ''}`} />
                        </Button>
                        <Button
                          size="sm"
                          variant="outline"
                          onClick={(e) => {
                            e.preventDefault();
                            addToCart(product);
                          }}
                        >
                          <ShoppingBag className="h-4 w-4 mr-2" />
                          Add to Cart
                        </Button>
                        <Link to={`/product/${product.id}`}>
                          <Button
                            size="sm"
                            className="bg-luxury-deep-forest hover:bg-luxury-forest text-white"
                          >
                            Buy Now
                          </Button>
                        </Link>
                      </div>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
