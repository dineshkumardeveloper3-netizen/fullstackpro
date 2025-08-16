import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { useAuth } from '@/contexts/AuthContext';
import { ArrowLeft, Mail, Lock, User, Eye, EyeOff } from 'lucide-react';

export default function Signup() {
  const [formData, setFormData] = useState({
    firstName: '',
    lastName: '',
    email: '',
    password: '',
    confirmPassword: '',
  });
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const [errors, setErrors] = useState<Record<string, string>>({});
  
  const { signup } = useAuth();
  const navigate = useNavigate();

  const validateForm = () => {
    const newErrors: Record<string, string> = {};

    if (!formData.firstName.trim()) {
      newErrors.firstName = 'First name is required';
    }

    if (!formData.lastName.trim()) {
      newErrors.lastName = 'Last name is required';
    }

    if (!formData.email.trim()) {
      newErrors.email = 'Email is required';
    } else if (!/\S+@\S+\.\S+/.test(formData.email)) {
      newErrors.email = 'Email is invalid';
    }

    if (!formData.password) {
      newErrors.password = 'Password is required';
    } else if (formData.password.length < 6) {
      newErrors.password = 'Password must be at least 6 characters';
    }

    if (formData.password !== formData.confirmPassword) {
      newErrors.confirmPassword = 'Passwords do not match';
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    
    if (!validateForm()) {
      return;
    }

    setIsLoading(true);
    
    const success = await signup({
      email: formData.email,
      password: formData.password,
      firstName: formData.firstName,
      lastName: formData.lastName,
    });
    
    if (success) {
      navigate('/', { replace: true });
    }
    
    setIsLoading(false);
  };

  const handleInputChange = (field: keyof typeof formData) => (e: React.ChangeEvent<HTMLInputElement>) => {
    setFormData({ ...formData, [field]: e.target.value });
    // Clear error when user starts typing
    if (errors[field]) {
      setErrors({ ...errors, [field]: '' });
    }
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
          <h1 className="text-2xl sm:text-3xl font-light text-luxury-deep-forest mb-2">Create Account</h1>
          <p className="text-luxury-charcoal text-sm sm:text-base">Join the luxury shopping experience</p>
        </div>

        {/* Signup Form */}
        <div className="bg-white rounded-lg shadow-xl border border-luxury-stone/20 p-6 sm:p-8">
          <form onSubmit={handleSubmit} className="space-y-6">
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div className="space-y-2">
                <Label htmlFor="firstName" className="text-luxury-deep-forest font-medium">
                  First Name
                </Label>
                <div className="relative">
                  <User className="absolute left-3 top-3 h-4 w-4 text-luxury-sage" />
                  <Input
                    id="firstName"
                    value={formData.firstName}
                    onChange={handleInputChange('firstName')}
                    placeholder="John"
                    className={`pl-10 border-luxury-stone/30 focus:border-luxury-sage ${
                      errors.firstName ? 'border-red-500' : ''
                    }`}
                    required
                  />
                </div>
                {errors.firstName && (
                  <p className="text-red-500 text-xs">{errors.firstName}</p>
                )}
              </div>

              <div className="space-y-2">
                <Label htmlFor="lastName" className="text-luxury-deep-forest font-medium">
                  Last Name
                </Label>
                <div className="relative">
                  <User className="absolute left-3 top-3 h-4 w-4 text-luxury-sage" />
                  <Input
                    id="lastName"
                    value={formData.lastName}
                    onChange={handleInputChange('lastName')}
                    placeholder="Smith"
                    className={`pl-10 border-luxury-stone/30 focus:border-luxury-sage ${
                      errors.lastName ? 'border-red-500' : ''
                    }`}
                    required
                  />
                </div>
                {errors.lastName && (
                  <p className="text-red-500 text-xs">{errors.lastName}</p>
                )}
              </div>
            </div>

            <div className="space-y-2">
              <Label htmlFor="email" className="text-luxury-deep-forest font-medium">
                Email Address
              </Label>
              <div className="relative">
                <Mail className="absolute left-3 top-3 h-4 w-4 text-luxury-sage" />
                <Input
                  id="email"
                  type="email"
                  value={formData.email}
                  onChange={handleInputChange('email')}
                  placeholder="john@example.com"
                  className={`pl-10 border-luxury-stone/30 focus:border-luxury-sage ${
                    errors.email ? 'border-red-500' : ''
                  }`}
                  required
                />
              </div>
              {errors.email && (
                <p className="text-red-500 text-xs">{errors.email}</p>
              )}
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
                  value={formData.password}
                  onChange={handleInputChange('password')}
                  placeholder="Create a strong password"
                  className={`pl-10 pr-10 border-luxury-stone/30 focus:border-luxury-sage ${
                    errors.password ? 'border-red-500' : ''
                  }`}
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
              {errors.password && (
                <p className="text-red-500 text-xs">{errors.password}</p>
              )}
            </div>

            <div className="space-y-2">
              <Label htmlFor="confirmPassword" className="text-luxury-deep-forest font-medium">
                Confirm Password
              </Label>
              <div className="relative">
                <Lock className="absolute left-3 top-3 h-4 w-4 text-luxury-sage" />
                <Input
                  id="confirmPassword"
                  type={showConfirmPassword ? 'text' : 'password'}
                  value={formData.confirmPassword}
                  onChange={handleInputChange('confirmPassword')}
                  placeholder="Confirm your password"
                  className={`pl-10 pr-10 border-luxury-stone/30 focus:border-luxury-sage ${
                    errors.confirmPassword ? 'border-red-500' : ''
                  }`}
                  required
                />
                <button
                  type="button"
                  onClick={() => setShowConfirmPassword(!showConfirmPassword)}
                  className="absolute right-3 top-3 text-luxury-sage hover:text-luxury-deep-forest"
                >
                  {showConfirmPassword ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />}
                </button>
              </div>
              {errors.confirmPassword && (
                <p className="text-red-500 text-xs">{errors.confirmPassword}</p>
              )}
            </div>

            <div className="flex items-start space-x-3">
              <input
                type="checkbox"
                id="terms"
                className="mt-1 rounded border-luxury-stone/30 flex-shrink-0"
                required
              />
              <Label htmlFor="terms" className="text-sm text-luxury-charcoal leading-5">
                I agree to the{' '}
                <Link to="/terms" className="text-luxury-sage hover:text-luxury-deep-forest underline">
                  Terms of Service
                </Link>{' '}
                and{' '}
                <Link to="/privacy" className="text-luxury-sage hover:text-luxury-deep-forest underline">
                  Privacy Policy
                </Link>
              </Label>
            </div>

            <Button
              type="submit"
              disabled={isLoading}
              className="w-full bg-luxury-deep-forest hover:bg-luxury-sage text-white py-4 sm:py-6 text-base sm:text-lg font-medium"
            >
              {isLoading ? 'Creating Account...' : 'Create Account'}
            </Button>
          </form>

          <div className="mt-8 text-center">
            <p className="text-luxury-charcoal">
              Already have an account?{' '}
              <Link to="/login" className="text-luxury-sage hover:text-luxury-deep-forest font-medium">
                Sign in
              </Link>
            </p>
          </div>
        </div>

        {/* Benefits */}
        <div className="mt-6 bg-luxury-sage/10 rounded-lg p-4 sm:p-6">
          <h3 className="font-medium text-luxury-deep-forest mb-3 text-center sm:text-left">Member Benefits</h3>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
            <div className="text-sm text-luxury-charcoal">• Exclusive early access to collections</div>
            <div className="text-sm text-luxury-charcoal">• Complimentary shipping on all orders</div>
            <div className="text-sm text-luxury-charcoal">• Personal styling consultation</div>
            <div className="text-sm text-luxury-charcoal">• Priority customer support</div>
          </div>
        </div>
      </div>
    </div>
  );
}
