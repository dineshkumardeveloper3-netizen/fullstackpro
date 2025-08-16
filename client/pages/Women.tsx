import { useState } from 'react';
import { Link } from 'react-router-dom';
import { Button } from '@/components/ui/button';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Checkbox } from '@/components/ui/checkbox';
import { Slider } from '@/components/ui/slider';
import { useApp } from '@/contexts/AppContext';
import { Filter, Grid, List, Heart, ShoppingBag, Star, ArrowRight } from 'lucide-react';

export default function Women() {
  const [viewMode, setViewMode] = useState<'grid' | 'list'>('grid');
  const [showFilters, setShowFilters] = useState(false);
  const [priceRange, setPriceRange] = useState([0, 8000]);
  const { addToCart, toggleWishlist, isInWishlist, getProductsByCategory } = useApp();

  const featuredCategories = [
    {
      name: 'Evening Dresses',
      description: 'Exquisite gowns for special occasions',
      image: 'https://images.pexels.com/photos/33376550/pexels-photo-33376550.jpeg',
      href: '/women/dresses',
      count: 45,
    },
    {
      name: 'Designer Shoes',
      description: 'Luxury footwear from renowned designers',
      image: 'https://images.pexels.com/photos/10642717/pexels-photo-10642717.jpeg',
      href: '/women/shoes',
      count: 72,
    },
    {
      name: 'Fine Jewelry',
      description: 'Precious metals and gemstones',
      image: 'https://images.pexels.com/photos/33342835/pexels-photo-33342835.jpeg',
      href: '/women/jewelry',
      count: 38,
    },
    {
      name: 'Luxury Handbags',
      description: 'Iconic bags from prestigious houses',
      image: 'https://images.pexels.com/photos/8365688/pexels-photo-8365688.jpeg',
      href: '/women/bags',
      count: 56,
    },
  ];

  // Get all products for women's categories
  const allProducts = getProductsByCategory('Dresses')
    .concat(getProductsByCategory('Handbags'))
    .concat(getProductsByCategory('Jewelry'))
    .concat(getProductsByCategory('Shoes'))
    .concat(getProductsByCategory('Accessories'));

  const products = allProducts.length > 0 ? allProducts : [
    {
      id: 101,
      name: 'Silk Evening Gown',
      brand: 'VALENTINO',
      price: 3200,
      originalPrice: null,
      image: 'https://images.pexels.com/photos/33376550/pexels-photo-33376550.jpeg',
      rating: 5,
      isNew: true,
      category: 'Dresses',
      color: 'Coral Red',
      size: 'S',
    },
    {
      id: 102,
      name: 'Designer High Heels',
      brand: 'LOUBOUTIN',
      price: 1200,
      originalPrice: 1500,
      image: 'https://images.pexels.com/photos/10642717/pexels-photo-10642717.jpeg',
      rating: 5,
      isNew: false,
      category: 'Shoes',
      color: 'Nude',
      size: '38',
    },
    {
      id: 103,
      name: 'Pearl Statement Necklace',
      brand: 'MIKIMOTO',
      price: 2400,
      originalPrice: null,
      image: 'https://images.pexels.com/photos/33342835/pexels-photo-33342835.jpeg',
      rating: 5,
      isNew: true,
      category: 'Jewelry',
      color: 'Pearl White',
      size: 'One Size',
    },
    {
      id: 104,
      name: 'Luxury Leather Handbag',
      brand: 'CHANEL',
      price: 4200,
      originalPrice: null,
      image: 'https://images.pexels.com/photos/8365688/pexels-photo-8365688.jpeg',
      rating: 5,
      isNew: false,
      category: 'Bags',
      color: 'Taupe',
      size: 'Medium',
    },
    {
      id: 105,
      name: 'Cashmere Silk Scarf',
      brand: 'HERMÈS',
      price: 890,
      originalPrice: null,
      image: 'https://images.pexels.com/photos/7594732/pexels-photo-7594732.jpeg',
      rating: 5,
      isNew: false,
      category: 'Accessories',
      color: 'Rose',
      size: 'One Size',
    },
    {
      id: 106,
      name: 'Diamond Tennis Bracelet',
      brand: 'TIFFANY & CO.',
      price: 5800,
      originalPrice: null,
      image: 'https://images.pexels.com/photos/33345662/pexels-photo-33345662.jpeg',
      rating: 5,
      isNew: true,
      category: 'Jewelry',
      color: 'Platinum',
      size: 'Medium',
    },
  ];

  const brands = ['VALENTINO', 'LOUBOUTIN', 'MIKIMOTO', 'CHANEL', 'HERMÈS', 'TIFFANY & CO.'];
  const categories = ['Dresses', 'Shoes', 'Jewelry', 'Bags', 'Accessories'];
  const colors = ['Coral Red', 'Nude', 'Pearl White', 'Taupe', 'Rose', 'Platinum'];

  return (
    <div>
      {/* Hero Section */}
      <section className="relative h-[60vh] flex items-center justify-center overflow-hidden bg-gradient-to-r from-luxury-pearl to-luxury-stone">
        <div className="absolute inset-0 bg-gradient-to-r from-black/30 to-transparent z-10"></div>
        <div 
          className="absolute inset-0 bg-cover bg-center bg-no-repeat opacity-20"
          style={{ 
            backgroundImage: 'url(https://images.pexels.com/photos/33376550/pexels-photo-33376550.jpeg)',
          }}
        ></div>
        
        <div className="relative z-20 text-center max-w-3xl mx-auto px-4">
          <h1 className="text-4xl md:text-6xl font-light text-luxury-deep-forest mb-6 tracking-tight">
            Women's
            <span className="block font-bold text-luxury-champagne-dark">Collection</span>
          </h1>
          <p className="text-xl text-luxury-charcoal mb-8 max-w-2xl mx-auto leading-relaxed">
            Discover elegant dresses, sophisticated accessories, and timeless pieces 
            crafted by the world's most prestigious designers.
          </p>
          <Button size="lg" className="bg-luxury-deep-forest hover:bg-luxury-sage text-white px-8 py-3 text-lg">
            Explore Collection
            <ArrowRight className="ml-2 h-5 w-5" />
          </Button>
        </div>
      </section>

      {/* Featured Categories */}
      <section className="py-16 bg-luxury-pearl">
        <div className="container mx-auto px-4">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-light text-foreground mb-4">Shop by Category</h2>
            <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
              Curated collections representing the pinnacle of women's luxury fashion.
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
                    max={8000}
                    step={100}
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
