import { ReactNode, useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { Search, ShoppingBag, User, Menu, X, Heart, LogOut } from 'lucide-react';
import { Button } from './ui/button';
import { useApp } from '@/contexts/AppContext';
import { useAuth } from '@/contexts/AuthContext';
import { SearchModal } from './SearchModal';

interface LayoutProps {
  children: ReactNode;
}

export function Layout({ children }: LayoutProps) {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [isUserMenuOpen, setIsUserMenuOpen] = useState(false);
  const location = useLocation();
  const { state, dispatch, getCartItemCount } = useApp();
  const { state: authState, logout } = useAuth();

  const navigation = [
    { name: 'Women', href: '/women' },
    { name: 'Men', href: '/men' },
    { name: 'Accessories', href: '/accessories' },
    { name: 'Home', href: '/home-decor' },
    { name: 'Sale', href: '/sale' },
  ];

  const isActive = (href: string) => location.pathname === href;

  return (
    <div className="min-h-screen bg-background">
      {/* Header */}
      <header className="sticky top-0 z-50 bg-white/95 backdrop-blur-md border-b border-border">
        <div className="container mx-auto px-4">
          <div className="flex items-center justify-between h-16">
            {/* Logo */}
            <Link to="/" className="text-2xl font-bold tracking-tight text-foreground">
              LUXURA
            </Link>

            {/* Desktop Navigation */}
            <nav className="hidden lg:flex items-center space-x-8">
              {navigation.map((item) => (
                <Link
                  key={item.name}
                  to={item.href}
                  className={`text-sm font-medium transition-colors hover:text-accent ${
                    isActive(item.href) ? 'text-accent' : 'text-muted-foreground'
                  }`}
                >
                  {item.name}
                </Link>
              ))}
            </nav>

            {/* Right Actions */}
            <div className="flex items-center space-x-4">
              <Button
                variant="ghost"
                size="sm"
                className="hidden sm:flex hover:bg-luxury-sage/10 hover:text-luxury-sage transition-colors"
                onClick={() => dispatch({ type: 'TOGGLE_SEARCH', payload: true })}
              >
                <Search className="h-4 w-4" />
              </Button>
              <Button
                variant="ghost"
                size="sm"
                className="relative hover:bg-luxury-sage/10 hover:text-luxury-sage transition-colors"
                onClick={() => {/* Navigate to wishlist */}}
              >
                <Heart className="h-4 w-4" />
                {state.wishlist.length > 0 && (
                  <span className="absolute -top-1 -right-1 h-4 w-4 bg-luxury-champagne text-luxury-deep-forest text-xs rounded-full flex items-center justify-center">
                    {state.wishlist.length}
                  </span>
                )}
              </Button>
              <div className="relative">
                <Button
                  variant="ghost"
                  size="sm"
                  className="hover:bg-luxury-sage/10 hover:text-luxury-sage transition-colors"
                  onClick={() => setIsUserMenuOpen(!isUserMenuOpen)}
                >
                  {authState.user?.avatar ? (
                    <img
                      src={authState.user.avatar}
                      alt={authState.user.firstName}
                      className="h-6 w-6 rounded-full object-cover"
                    />
                  ) : (
                    <User className="h-4 w-4" />
                  )}
                </Button>

                {isUserMenuOpen && (
                  <div className="absolute right-0 top-full mt-2 w-64 sm:w-72 bg-white border border-border rounded-lg shadow-lg z-50">
                    {authState.isAuthenticated ? (
                      <div className="p-4">
                        <div className="flex items-center gap-3 mb-4 pb-3 border-b border-border">
                          {authState.user?.avatar ? (
                            <img
                              src={authState.user.avatar}
                              alt={authState.user.firstName}
                              className="h-10 w-10 rounded-full object-cover"
                            />
                          ) : (
                            <div className="h-10 w-10 bg-luxury-sage/20 rounded-full flex items-center justify-center">
                              <User className="h-5 w-5 text-luxury-sage" />
                            </div>
                          )}
                          <div>
                            <p className="font-medium text-foreground">
                              {authState.user?.firstName} {authState.user?.lastName}
                            </p>
                            <p className="text-sm text-muted-foreground">{authState.user?.email}</p>
                          </div>
                        </div>
                        <div className="space-y-2">
                          <Link
                            to="/profile"
                            className="flex items-center gap-2 w-full p-2 text-left hover:bg-muted rounded text-sm"
                            onClick={() => setIsUserMenuOpen(false)}
                          >
                            <User className="h-4 w-4" />
                            My Profile
                          </Link>
                          <Link
                            to="/profile?tab=orders"
                            className="flex items-center gap-2 w-full p-2 text-left hover:bg-muted rounded text-sm"
                            onClick={() => setIsUserMenuOpen(false)}
                          >
                            <ShoppingBag className="h-4 w-4" />
                            My Orders
                          </Link>
                          {authState.user?.role === 'admin' && (
                            <Link
                              to="/admin"
                              className="flex items-center gap-2 w-full p-2 text-left hover:bg-muted rounded text-sm text-luxury-champagne-dark"
                              onClick={() => setIsUserMenuOpen(false)}
                            >
                              <User className="h-4 w-4" />
                              Admin Dashboard
                            </Link>
                          )}
                          <button
                            onClick={() => {
                              logout();
                              setIsUserMenuOpen(false);
                            }}
                            className="flex items-center gap-2 w-full p-2 text-left hover:bg-muted rounded text-sm text-red-600"
                          >
                            <LogOut className="h-4 w-4" />
                            Sign Out
                          </button>
                        </div>
                      </div>
                    ) : (
                      <div className="p-4 space-y-3">
                        <p className="text-sm text-muted-foreground mb-3">Access your account</p>
                        <Link to="/login" onClick={() => setIsUserMenuOpen(false)}>
                          <Button className="w-full bg-luxury-deep-forest hover:bg-luxury-sage">
                            Sign In
                          </Button>
                        </Link>
                        <Link to="/signup" onClick={() => setIsUserMenuOpen(false)}>
                          <Button variant="outline" className="w-full">
                            Create Account
                          </Button>
                        </Link>
                      </div>
                    )}
                  </div>
                )}
              </div>
              <Link to="/cart">
                <Button
                  variant="ghost"
                  size="sm"
                  className="relative hover:bg-luxury-sage/10 hover:text-luxury-sage transition-colors"
                >
                  <ShoppingBag className="h-4 w-4" />
                  {getCartItemCount() > 0 && (
                    <span className="absolute -top-1 -right-1 h-4 w-4 bg-luxury-champagne text-luxury-deep-forest text-xs rounded-full flex items-center justify-center">
                      {getCartItemCount()}
                    </span>
                  )}
                </Button>
              </Link>

              {/* Mobile Menu Button */}
              <Button
                variant="ghost"
                size="sm"
                className="lg:hidden"
                onClick={() => setIsMenuOpen(!isMenuOpen)}
              >
                {isMenuOpen ? <X className="h-4 w-4" /> : <Menu className="h-4 w-4" />}
              </Button>
            </div>
          </div>
        </div>

        {/* Mobile Menu */}
        {isMenuOpen && (
          <div className="lg:hidden bg-white border-t border-border shadow-lg">
            <div className="container mx-auto px-4 py-6">
              <div className="flex flex-col space-y-6">
                <div
                  className="flex items-center space-x-3 p-3 border border-border rounded-lg cursor-pointer hover:border-luxury-sage hover:bg-luxury-sage/5 transition-all"
                  onClick={() => {
                    dispatch({ type: 'TOGGLE_SEARCH', payload: true });
                    setIsMenuOpen(false);
                  }}
                >
                  <Search className="h-4 w-4 text-muted-foreground" />
                  <span className="flex-1 text-sm text-muted-foreground">Search products...</span>
                </div>

                <div className="grid grid-cols-2 gap-4">
                  {navigation.map((item) => (
                    <Link
                      key={item.name}
                      to={item.href}
                      className={`p-4 text-center rounded-lg border transition-all ${
                        isActive(item.href)
                          ? 'bg-luxury-sage text-white border-luxury-sage'
                          : 'text-muted-foreground border-border hover:border-luxury-sage hover:bg-luxury-sage/5'
                      }`}
                      onClick={() => setIsMenuOpen(false)}
                    >
                      <span className="text-sm font-medium">{item.name}</span>
                    </Link>
                  ))}
                </div>

                {/* Mobile-only quick actions */}
                <div className="pt-4 border-t border-border">
                  <div className="grid grid-cols-2 gap-3">
                    <Link to="/profile" onClick={() => setIsMenuOpen(false)}>
                      <Button variant="outline" className="w-full">
                        <User className="h-4 w-4 mr-2" />
                        Profile
                      </Button>
                    </Link>
                    {authState.user?.role === 'admin' && (
                      <Link to="/admin" onClick={() => setIsMenuOpen(false)}>
                        <Button variant="outline" className="w-full">
                          <Settings className="h-4 w-4 mr-2" />
                          Admin
                        </Button>
                      </Link>
                    )}
                  </div>
                </div>
              </div>
            </div>
          </div>
        )}
      </header>

      {/* Search Modal */}
      <SearchModal />

      {/* Main Content */}
      <main>{children}</main>

      {/* Footer */}
      <footer className="bg-luxury-deep-forest text-white py-16">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
            <div className="sm:col-span-2 lg:col-span-1">
              <h3 className="text-xl font-bold mb-4">LUXURA</h3>
              <p className="text-gray-300 text-sm leading-relaxed">
                Curating the finest luxury fashion and lifestyle products from around the world.
              </p>
            </div>
            
            <div>
              <h4 className="font-semibold mb-4">Customer Service</h4>
              <ul className="space-y-2 text-sm text-gray-300">
                <li><Link to="/contact" className="hover:text-white transition-colors">Contact Us</Link></li>
                <li><Link to="/shipping" className="hover:text-white transition-colors">Shipping Info</Link></li>
                <li><Link to="/returns" className="hover:text-white transition-colors">Returns & Exchanges</Link></li>
                <li><Link to="/size-guide" className="hover:text-white transition-colors">Size Guide</Link></li>
              </ul>
            </div>
            
            <div>
              <h4 className="font-semibold mb-4">About</h4>
              <ul className="space-y-2 text-sm text-gray-300">
                <li><Link to="/about" className="hover:text-white transition-colors">Our Story</Link></li>
                <li><Link to="/careers" className="hover:text-white transition-colors">Careers</Link></li>
                <li><Link to="/press" className="hover:text-white transition-colors">Press</Link></li>
                <li><Link to="/sustainability" className="hover:text-white transition-colors">Sustainability</Link></li>
              </ul>
            </div>
            
            <div>
              <h4 className="font-semibold mb-4">Connect</h4>
              <ul className="space-y-2 text-sm text-gray-300">
                <li><a href="#" className="hover:text-white transition-colors">Instagram</a></li>
                <li><a href="#" className="hover:text-white transition-colors">Facebook</a></li>
                <li><a href="#" className="hover:text-white transition-colors">Twitter</a></li>
                <li><a href="#" className="hover:text-white transition-colors">Newsletter</a></li>
              </ul>
            </div>
          </div>
          
          <div className="border-t border-gray-600 mt-12 pt-8 text-center text-sm text-gray-400">
            <div className="flex flex-col sm:flex-row justify-center items-center space-y-2 sm:space-y-0 sm:space-x-4">
              <p>&copy; 2024 Luxura. All rights reserved.</p>
              <div className="flex space-x-4">
                <Link to="/privacy" className="hover:text-white transition-colors">Privacy Policy</Link>
                <span className="hidden sm:inline">|</span>
                <Link to="/terms" className="hover:text-white transition-colors">Terms of Service</Link>
              </div>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}
