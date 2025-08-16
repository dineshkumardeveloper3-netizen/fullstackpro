import { useState } from 'react';
import { Link, useNavigate, useLocation } from 'react-router-dom';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Separator } from '@/components/ui/separator';
import { useAuth } from '@/contexts/AuthContext';
import { Eye, EyeOff, ArrowLeft, Mail, Lock } from 'lucide-react';

export default function Login() {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  
  const { login, state } = useAuth();
  const navigate = useNavigate();
  const location = useLocation();
  
  const from = location.state?.from?.pathname || '/';

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsLoading(true);
    
    const success = await login(email, password);
    
    if (success) {
      navigate(from, { replace: true });
    }
    
    setIsLoading(false);
  };

  const handleDemoLogin = async (userType: 'customer' | 'admin') => {
    setIsLoading(true);
    const demoEmail = userType === 'customer' ? 'customer@luxura.com' : 'admin@luxura.com';
    const success = await login(demoEmail, 'password');
    
    if (success) {
      navigate(userType === 'admin' ? '/admin' : '/', { replace: true });
    }
    
    setIsLoading(false);
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-luxury-pearl via-luxury-cream to-luxury-stone flex items-center justify-center p-4 sm:p-6">
      <div className="w-full max-w-md sm:max-w-lg">
        {/* Header */}
        <div className="text-center mb-6 sm:mb-8">
          <Link to="/" className="inline-flex items-center text-luxury-deep-forest hover:text-luxury-sage transition-colors mb-4 sm:mb-6">
            <ArrowLeft className="h-4 w-4 mr-2" />
            Back to Luxura
          </Link>
          <h1 className="text-2xl sm:text-3xl font-light text-luxury-deep-forest mb-2">Welcome Back</h1>
          <p className="text-luxury-charcoal text-sm sm:text-base">Sign in to your luxury account</p>
        </div>

        {/* Login Form */}
        <div className="bg-white rounded-lg shadow-xl border border-luxury-stone/20 p-6 sm:p-8">
          <form onSubmit={handleSubmit} className="space-y-6">
            <div className="space-y-2">
              <Label htmlFor="email" className="text-luxury-deep-forest font-medium">
                Email Address
              </Label>
              <div className="relative">
                <Mail className="absolute left-3 top-3 h-4 w-4 text-luxury-sage" />
                <Input
                  id="email"
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="your@email.com"
                  className="pl-10 border-luxury-stone/30 focus:border-luxury-sage"
                  required
                />
              </div>
            </div>

            <div className="space-y-2">
              <Label htmlFor="password" className="text-luxury-deep-forest font-medium">
                Password
              </Label>
              <div className="relative">
                <Lock className="absolute left-3 top-3 h-4 w-4 text-luxury-sage" />
                <Input
                  id="password"
                  type={showPassword ? 'text' : 'password'}
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  placeholder="Enter your password"
                  className="pl-10 pr-10 border-luxury-stone/30 focus:border-luxury-sage"
                  required
                />
                <button
                  type="button"
                  onClick={() => setShowPassword(!showPassword)}
                  className="absolute right-3 top-3 text-luxury-sage hover:text-luxury-deep-forest"
                >
                  {showPassword ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />}
                </button>
              </div>
            </div>

            <div className="flex items-center justify-between text-sm">
              <label className="flex items-center space-x-2 text-luxury-charcoal">
                <input type="checkbox" className="rounded border-luxury-stone/30" />
                <span>Remember me</span>
              </label>
              <Link to="/forgot-password" className="text-luxury-sage hover:text-luxury-deep-forest">
                Forgot password?
              </Link>
            </div>

            <Button
              type="submit"
              disabled={isLoading}
              className="w-full bg-luxury-deep-forest hover:bg-luxury-sage text-white py-4 sm:py-6 text-base sm:text-lg font-medium"
            >
              {isLoading ? 'Signing in...' : 'Sign In'}
            </Button>
          </form>

          <div className="mt-6">
            <div className="relative">
              <div className="absolute inset-0 flex items-center">
                <Separator className="w-full" />
              </div>
              <div className="relative flex justify-center text-sm">
                <span className="bg-white px-2 text-luxury-charcoal">Or try demo accounts</span>
              </div>
            </div>

            <div className="mt-6 grid grid-cols-1 sm:grid-cols-2 gap-3">
              <Button
                variant="outline"
                onClick={() => handleDemoLogin('customer')}
                disabled={isLoading}
                className="border-luxury-sage text-luxury-sage hover:bg-luxury-sage hover:text-white py-3"
                size="sm"
              >
                Customer Demo
              </Button>
              <Button
                variant="outline"
                onClick={() => handleDemoLogin('admin')}
                disabled={isLoading}
                className="border-luxury-deep-forest text-luxury-deep-forest hover:bg-luxury-deep-forest hover:text-white py-3"
                size="sm"
              >
                Admin Demo
              </Button>
            </div>
          </div>

          <div className="mt-8 text-center">
            <p className="text-luxury-charcoal">
              Don't have an account?{' '}
              <Link to="/signup" className="text-luxury-sage hover:text-luxury-deep-forest font-medium">
                Create one
              </Link>
            </p>
          </div>
        </div>

        {/* Demo Instructions */}
        <div className="mt-6 bg-luxury-sage/10 rounded-lg p-4 sm:p-6">
          <div className="text-center">
            <p className="text-sm font-medium text-luxury-deep-forest mb-3">Demo Credentials</p>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-sm text-luxury-deep-forest">
              <div className="bg-white/50 rounded-lg p-3">
                <div className="font-medium">Customer Demo</div>
                <div className="text-xs mt-1">customer@luxura.com</div>
                <div className="text-xs">password</div>
              </div>
              <div className="bg-white/50 rounded-lg p-3">
                <div className="font-medium">Admin Demo</div>
                <div className="text-xs mt-1">admin@luxura.com</div>
                <div className="text-xs">password</div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
