import { useState, useEffect } from 'react';
import { Search, X, TrendingUp } from 'lucide-react';
import { Button } from './ui/button';
import { useApp } from '@/contexts/AppContext';
import { Link } from 'react-router-dom';

const popularSearches = [
  'Handbags',
  'Jewelry',
  'Dresses',
  'Watches',
  'Shoes',
  'Accessories',
];

const trendingProducts = [
  { name: 'Cashmere Scarf', brand: 'HERMÈS', price: 890 },
  { name: 'Leather Handbag', brand: 'CHANEL', price: 4200 },
  { name: 'Pearl Necklace', brand: 'MIKIMOTO', price: 1650 },
];

export function SearchModal() {
  const { state, dispatch } = useApp();
  const [localQuery, setLocalQuery] = useState('');

  useEffect(() => {
    if (state.isSearchOpen) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = 'unset';
    }

    return () => {
      document.body.style.overflow = 'unset';
    };
  }, [state.isSearchOpen]);

  const handleClose = () => {
    dispatch({ type: 'TOGGLE_SEARCH', payload: false });
    setLocalQuery('');
  };

  const handleSearch = (query: string) => {
    dispatch({ type: 'SET_SEARCH_QUERY', payload: query });
    setLocalQuery(query);
    // In a real app, this would trigger search results
  };

  if (!state.isSearchOpen) return null;

  return (
    <div className="fixed inset-0 z-50 bg-black/50 backdrop-blur-sm">
      <div className="min-h-screen flex items-start justify-center p-4 pt-20">
        <div className="w-full max-w-2xl bg-white rounded-lg shadow-2xl overflow-hidden">
          {/* Search Header */}
          <div className="flex items-center p-6 border-b border-border">
            <Search className="h-5 w-5 text-muted-foreground mr-3" />
            <input
              type="text"
              placeholder="Search luxury products..."
              value={localQuery}
              onChange={(e) => setLocalQuery(e.target.value)}
              onKeyDown={(e) => e.key === 'Enter' && handleSearch(localQuery)}
              className="flex-1 bg-transparent outline-none text-lg placeholder-muted-foreground"
              autoFocus
            />
            <Button
              variant="ghost"
              size="sm"
              onClick={handleClose}
              className="ml-2"
            >
              <X className="h-5 w-5" />
            </Button>
          </div>

          {/* Search Content */}
          <div className="p-6">
            {localQuery ? (
              <div>
                <p className="text-sm text-muted-foreground mb-4">
                  Search results for "{localQuery}"
                </p>
                <div className="text-center py-8">
                  <p className="text-muted-foreground">
                    Search functionality would be implemented here
                  </p>
                  <Link to="/products" onClick={handleClose}>
                    <Button className="mt-4">View All Products</Button>
                  </Link>
                </div>
              </div>
            ) : (
              <div className="space-y-6">
                {/* Popular Searches */}
                <div>
                  <h3 className="text-sm font-semibold text-foreground mb-3">Popular Searches</h3>
                  <div className="flex flex-wrap gap-2">
                    {popularSearches.map((search) => (
                      <button
                        key={search}
                        onClick={() => handleSearch(search)}
                        className="px-3 py-1 bg-muted hover:bg-muted/80 rounded-full text-sm text-muted-foreground hover:text-foreground transition-colors"
                      >
                        {search}
                      </button>
                    ))}
                  </div>
                </div>

                {/* Trending Products */}
                <div>
                  <h3 className="text-sm font-semibold text-foreground mb-3 flex items-center">
                    <TrendingUp className="h-4 w-4 mr-2" />
                    Trending Now
                  </h3>
                  <div className="space-y-3">
                    {trendingProducts.map((product, index) => (
                      <div
                        key={index}
                        className="flex items-center justify-between p-3 hover:bg-muted/50 rounded-lg cursor-pointer transition-colors"
                        onClick={() => handleSearch(product.name)}
                      >
                        <div>
                          <p className="font-medium text-foreground">{product.name}</p>
                          <p className="text-xs text-muted-foreground">{product.brand}</p>
                        </div>
                        <span className="text-sm font-semibold text-foreground">
                          ${product.price.toLocaleString()}
                        </span>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
