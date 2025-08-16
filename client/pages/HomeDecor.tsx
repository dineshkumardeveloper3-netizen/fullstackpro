import { useState } from 'react';
import { Link } from 'react-router-dom';
import { Button } from '@/components/ui/button';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Checkbox } from '@/components/ui/checkbox';
import { Slider } from '@/components/ui/slider';
import { useApp } from '@/contexts/AppContext';
import { Filter, Grid, List, Heart, ShoppingBag, Star, ArrowRight, Home } from 'lucide-react';

export default function HomeDecor() {
  const [viewMode, setViewMode] = useState<'grid' | 'list'>('grid');
  const [showFilters, setShowFilters] = useState(false);
  const [priceRange, setPriceRange] = useState([0, 5000]);
  const { addToCart, toggleWishlist, isInWishlist } = useApp();

  const featuredCategories = [
    {
      name: 'Luxury Furniture',
      description: 'Designer chairs, tables, and statement pieces',
      image: 'https://images.pexels.com/photos/33362210/pexels-photo-33362210.jpeg',
      href: '/home-decor/furniture',
      count: 42,
    },
    {
      name: 'Fine Art',
      description: 'Original paintings and limited editions',
      image: 'https://images.pexels.com/photos/1040173/pexels-photo-1040173.jpeg',
      href: '/home-decor/art',
      count: 28,
    },
    {
      name: 'Luxury Lighting',
      description: 'Designer chandeliers and lamps',
      image: 'https://images.pexels.com/photos/7594732/pexels-photo-7594732.jpeg',
      href: '/home-decor/lighting',
      count: 35,
    },
    {
      name: 'Textiles',
      description: 'Premium rugs, throws, and cushions',
      image: 'https://images.pexels.com/photos/8365688/pexels-photo-8365688.jpeg',
      href: '/home-decor/textiles',
      count: 56,
    },
  ];

  const products = [
    {
      id: 301,
      name: 'Vintage Floral Armchair',
      brand: 'RESTORATION HARDWARE',
      price: 2400,
      originalPrice: null,
      image: 'https://images.pexels.com/photos/33362210/pexels-photo-33362210.jpeg',
      rating: 5,
      isNew: true,
      category: 'Furniture',
      color: 'Floral Pattern',
      size: 'Standard',
    },
    {
      id: 302,
      name: 'Crystal Table Lamp',
      brand: 'BACCARAT',
      price: 1200,
      originalPrice: 1500,
      image: 'https://images.pexels.com/photos/7594732/pexels-photo-7594732.jpeg',
      rating: 5,
      isNew: false,
      category: 'Lighting',
      color: 'Crystal Clear',
      size: 'Medium',
    },
    {
      id: 303,
      name: 'Handwoven Persian Rug',
      brand: 'NAIN TRADING',
      price: 3200,
      originalPrice: null,
      image: 'https://images.pexels.com/photos/8365688/pexels-photo-8365688.jpeg',
      rating: 5,
      isNew: true,
      category: 'Textiles',
      color: 'Traditional',
      size: '8x10 ft',
    },
    {
      id: 304,
      name: 'Marble Sculpture',
      brand: 'CONTEMPORARY ARTS',
      price: 4800,
      originalPrice: null,
      image: 'https://images.pexels.com/photos/33342835/pexels-photo-33342835.jpeg',
      rating: 5,
      isNew: false,
      category: 'Art',
      color: 'White Marble',
      size: 'Large',
    },
    {
      id: 305,
      name: 'Velvet Throw Pillow Set',
      brand: 'WEST ELM',
      price: 180,
      originalPrice: 240,
      image: 'https://images.pexels.com/photos/1040173/pexels-photo-1040173.jpeg',
      rating: 4,
      isNew: false,
      category: 'Textiles',
      color: 'Forest Green',
      size: 'Set of 4',
    },
    {
      id: 306,
      name: 'Designer Wall Mirror',
      brand: 'CB2',
      price: 680,
      originalPrice: null,
      image: 'https://images.pexels.com/photos/33345662/pexels-photo-33345662.jpeg',
      rating: 5,
      isNew: true,
      category: 'Decor',
      color: 'Brass Frame',
      size: '36 inch',
    },
  ];

  const brands = ['RESTORATION HARDWARE', 'BACCARAT', 'NAIN TRADING', 'CONTEMPORARY ARTS', 'WEST ELM', 'CB2'];
  const categories = ['Furniture', 'Lighting', 'Textiles', 'Art', 'Decor'];
  const colors = ['Floral Pattern', 'Crystal Clear', 'Traditional', 'White Marble', 'Forest Green', 'Brass Frame'];

  return (
    <div>
      {/* Hero Section */}
      <section className="relative h-[60vh] flex items-center justify-center overflow-hidden bg-gradient-to-r from-luxury-cream to-luxury-champagne/20">
        <div className="absolute inset-0 bg-gradient-to-r from-black/20 to-transparent z-10"></div>
        <div 
          className="absolute inset-0 bg-cover bg-center bg-no-repeat opacity-40"
          style={{ 
            backgroundImage: 'url(https://images.pexels.com/photos/33362210/pexels-photo-33362210.jpeg)',
          }}
        ></div>
        
        <div className="relative z-20 text-center max-w-3xl mx-auto px-4">
          <h1 className="text-4xl md:text-6xl font-light text-luxury-deep-forest mb-6 tracking-tight">
            Home & Living
            <span className="block font-bold text-luxury-champagne-dark">Collection</span>
          </h1>
          <p className="text-xl text-luxury-charcoal mb-8 max-w-2xl mx-auto leading-relaxed">
            Transform your living spaces with carefully curated furniture, art, and decor 
            from renowned designers and artisans around the world.
          </p>
          <Button size="lg" className="bg-luxury-deep-forest hover:bg-luxury-sage text-white px-8 py-3 text-lg">
            <Home className="h-5 w-5 mr-2" />
            Explore Collection
          </Button>
        </div>
      </section>

      {/* Featured Categories */}
      <section className="py-16 bg-luxury-pearl">
        <div className="container mx-auto px-4">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-light text-foreground mb-4">Shop by Category</h2>
            <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
              Discover luxury home furnishings and decor that reflect your sophisticated taste.
            </p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {featuredCategories.map((category) => (
              <Link
                key={category.name}
                to={category.href}
                className="group relative overflow-hidden rounded-lg bg-white shadow-sm hover:shadow-xl transition-all duration-300"
              >
                <div className="aspect-[4/5] bg-muted">
                  <img
                    src={category.image}
                    alt={category.name}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                  />
                </div>
                <div className="p-6">
                  <h3 className="text-lg font-semibold text-foreground mb-2">{category.name}</h3>
                  <p className="text-muted-foreground text-sm mb-3">{category.description}</p>
                  <p className="text-xs text-luxury-sage font-medium">{category.count} items</p>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* Products Section */}
      <section className="py-16">
        <div className="container mx-auto px-4">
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

              {/* Colors/Styles */}
              <div className="space-y-4">
                <h3 className="font-semibold text-foreground">Styles</h3>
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

            {/* Products Grid */}
            <div className="flex-1">
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
                {products.map((product) => (
                  <div key={product.id} className="group relative">
                    <div className="relative overflow-hidden rounded-lg bg-muted mb-4">
                      {product.isNew && (
                        <span className="absolute top-3 left-3 bg-luxury-deep-forest text-white text-xs px-2 py-1 rounded z-10">
                          NEW
                        </span>
                      )}
                      {product.originalPrice && (
                        <span className="absolute top-3 right-3 bg-accent text-accent-foreground text-xs px-2 py-1 rounded z-10">
                          SALE
                        </span>
                      )}
                      <div className="aspect-[3/4] bg-muted">
                        <img
                          src={product.image}
                          alt={product.name}
                          className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                        />
                      </div>
                      <div className="absolute inset-0 bg-black/0 group-hover:bg-black/20 transition-colors duration-300 flex items-center justify-center opacity-0 group-hover:opacity-100">
                        <div className="flex flex-col gap-2">
                          <div className="flex gap-2">
                            <Button 
                              size="sm" 
                              variant="secondary" 
                              className={`bg-white/90 hover:bg-white transition-colors ${
                                isInWishlist(product.id) ? 'text-red-500' : ''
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
                              variant="secondary" 
                              className="bg-white/90 hover:bg-white"
                              onClick={(e) => {
                                e.preventDefault();
                                addToCart(product);
                              }}
                            >
                              <ShoppingBag className="h-4 w-4" />
                            </Button>
                          </div>
                          <Link to={`/product/${product.id}`}>
                            <Button 
                              size="sm" 
                              className="bg-luxury-deep-forest hover:bg-luxury-forest text-white w-full"
                            >
                              Buy Now
                            </Button>
                          </Link>
                        </div>
                      </div>
                    </div>
                    
                    <div className="space-y-2">
                      <div className="flex items-center gap-1">
                        {[...Array(Math.floor(product.rating))].map((_, i) => (
                          <Star key={i} className="h-3 w-3 fill-accent text-accent" />
                        ))}
                      </div>
                      <p className="text-xs text-muted-foreground uppercase tracking-wide">{product.brand}</p>
                      <h3 className="font-medium text-foreground">{product.name}</h3>
                      <p className="text-xs text-muted-foreground">{product.category} • {product.color} • {product.size}</p>
                      <div className="flex items-center gap-2">
                        <span className="text-lg font-semibold text-foreground">${product.price.toLocaleString()}</span>
                        {product.originalPrice && (
                          <span className="text-sm text-muted-foreground line-through">
                            ${product.originalPrice.toLocaleString()}
                          </span>
                        )}
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
