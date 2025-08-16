import { useState } from 'react';
import { Link } from 'react-router-dom';
import { Button } from '@/components/ui/button';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Checkbox } from '@/components/ui/checkbox';
import { Slider } from '@/components/ui/slider';
import { useApp } from '@/contexts/AppContext';
import { Filter, Grid, List, Heart, ShoppingBag, Star, ArrowRight } from 'lucide-react';

export default function Accessories() {
  const [viewMode, setViewMode] = useState<'grid' | 'list'>('grid');
  const [showFilters, setShowFilters] = useState(false);
  const [priceRange, setPriceRange] = useState([0, 5000]);
  const { addToCart, toggleWishlist, isInWishlist, getProductsByCategory } = useApp();

  // Get accessories products from global state
  const allProducts = getProductsByCategory('Accessories')
    .concat(getProductsByCategory('Handbags'))
    .concat(getProductsByCategory('Jewelry'));

  const products = allProducts.length > 0 ? allProducts : [
    {
      id: 101,
      name: 'Designer Handbag',
      brand: 'CHANEL',
      price: 4200,
      originalPrice: null,
      image: 'https://images.pexels.com/photos/8365688/pexels-photo-8365688.jpeg',
      rating: 5,
      isNew: false,
      category: 'Handbags',
      color: 'Black',
      size: 'Medium',
    },
    {
      id: 102,
      name: 'Pearl Necklace',
      brand: 'MIKIMOTO',
      price: 1650,
      originalPrice: 2100,
      image: 'https://images.pexels.com/photos/33342835/pexels-photo-33342835.jpeg',
      rating: 5,
      isNew: true,
      category: 'Jewelry',
      color: 'Pearl White',
      size: 'One Size',
    },
    {
      id: 103,
      name: 'Silk Scarf',
      brand: 'HERMÈS',
      price: 890,
      originalPrice: null,
      image: 'https://images.pexels.com/photos/7594732/pexels-photo-7594732.jpeg',
      rating: 5,
      isNew: false,
      category: 'Accessories',
      color: 'Multi',
      size: 'One Size',
    },
  ];

  const brands = ['HERMÈS', 'CHANEL', 'MIKIMOTO', 'TIFFANY & CO.', 'CARTIER'];
  const categories = ['Handbags', 'Jewelry', 'Scarves', 'Watches', 'Sunglasses'];
  const colors = ['Black', 'White', 'Pearl White', 'Gold', 'Silver', 'Multi'];

  return (
    <div>
      {/* Hero Section */}
      <section className="relative h-[60vh] flex items-center justify-center overflow-hidden bg-gradient-to-r from-luxury-pearl to-luxury-stone">
        <div className="absolute inset-0 bg-gradient-to-r from-black/30 to-transparent z-10"></div>
        <div
          className="absolute inset-0 bg-cover bg-center bg-no-repeat opacity-20"
          style={{
            backgroundImage: 'url(https://images.pexels.com/photos/8365688/pexels-photo-8365688.jpeg)',
          }}
        ></div>

        <div className="relative z-20 text-center max-w-4xl mx-auto px-4">
          <h1 className="text-5xl md:text-6xl font-light text-foreground mb-6 tracking-tight">
            Luxury
            <span className="block font-bold text-luxury-deep-forest">Accessories</span>
          </h1>
          <p className="text-xl md:text-2xl text-muted-foreground mb-8 max-w-2xl mx-auto leading-relaxed">
            Exquisite jewelry, premium handbags, and refined accessories to complete your look.
          </p>
          <Button size="lg" className="bg-luxury-deep-forest hover:bg-luxury-forest text-white px-8 py-3 text-lg">
            Shop Collection
            <ArrowRight className="ml-2 h-5 w-5" />
          </Button>
        </div>
      </section>

      {/* Main Content */}
      <section className="py-12">
        <div className="container mx-auto px-4">
          {/* Header */}
          <div className="flex justify-between items-center mb-8">
            <div>
              <h2 className="text-3xl font-light text-foreground mb-2">Accessories Collection</h2>
              <p className="text-muted-foreground">{products.length} items</p>
            </div>
            <div className="flex items-center gap-4">
              <Button
                variant="outline"
                onClick={() => setShowFilters(!showFilters)}
                className="flex items-center gap-2"
              >
                <Filter className="h-4 w-4" />
                Filters
              </Button>
              <div className="flex border rounded-lg">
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
            {showFilters && (
              <div className="w-64 space-y-6">
                <div>
                  <h3 className="font-semibold mb-4">Price Range</h3>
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

                <div>
                  <h3 className="font-semibold mb-4">Brand</h3>
                  <div className="space-y-2">
                    {brands.map((brand) => (
                      <div key={brand} className="flex items-center space-x-2">
                        <Checkbox id={brand} />
                        <label htmlFor={brand} className="text-sm">{brand}</label>
                      </div>
                    ))}
                  </div>
                </div>

                <div>
                  <h3 className="font-semibold mb-4">Category</h3>
                  <div className="space-y-2">
                    {categories.map((category) => (
                      <div key={category} className="flex items-center space-x-2">
                        <Checkbox id={category} />
                        <label htmlFor={category} className="text-sm">{category}</label>
                      </div>
                    ))}
                  </div>
                </div>

                <div>
                  <h3 className="font-semibold mb-4">Color</h3>
                  <div className="space-y-2">
                    {colors.map((color) => (
                      <div key={color} className="flex items-center space-x-2">
                        <Checkbox id={color} />
                        <label htmlFor={color} className="text-sm">{color}</label>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            )}

            {/* Products Grid */}
            <div className="flex-1">
              <div className={viewMode === 'grid' ? 'grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8' : 'space-y-4'}>
                {products.map((product) => (
                  <div key={product.id} className={`group relative ${viewMode === 'list' ? 'flex gap-4 bg-card border border-border rounded-lg p-4' : ''}`}>
                    <div className={`relative overflow-hidden rounded-lg bg-muted ${viewMode === 'list' ? 'w-32 h-32' : 'mb-4'}`}>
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
                      <div className={viewMode === 'list' ? 'w-full h-full' : 'aspect-[3/4]'}>
                        <img
                          src={product.image}
                          alt={product.name}
                          className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                        />
                      </div>
                      <div className="absolute inset-0 bg-black/0 group-hover:bg-black/20 transition-colors duration-300 flex items-center justify-center opacity-0 group-hover:opacity-100">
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
                      </div>
                    </div>

                    <div className={`${viewMode === 'list' ? 'flex-1' : 'space-y-2'}`}>
                      <div className="flex items-center gap-1">
                        {[...Array(Math.floor(product.rating))].map((_, i) => (
                          <Star key={i} className="h-3 w-3 fill-accent text-accent" />
                        ))}
                      </div>
                      <p className="text-xs text-muted-foreground uppercase tracking-wide">{product.brand}</p>
                      <h3 className="font-medium text-foreground">{product.name}</h3>
                      <div className="flex items-center gap-2">
                        <span className="text-lg font-semibold text-foreground">${product.price.toLocaleString()}</span>
                        {product.originalPrice && (
                          <span className="text-sm text-muted-foreground line-through">
                            ${product.originalPrice.toLocaleString()}
                          </span>
                        )}
                      </div>
                      {viewMode === 'list' && (
                        <div className="flex gap-2 mt-2">
                          <Link to={`/product/${product.id}`}>
                            <Button size="sm" className="bg-luxury-deep-forest hover:bg-luxury-forest text-white">
                              View Details
                            </Button>
                          </Link>
                        </div>
                      )}
                    </div>
                  </div>
                ))}
              </div>

              {products.length === 0 && (
                <div className="text-center py-12">
                  <p className="text-muted-foreground">No accessories found. Check back soon for new arrivals!</p>
                </div>
              )}
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
