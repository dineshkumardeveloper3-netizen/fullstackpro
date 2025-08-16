import { useState, useEffect, useRef } from 'react';
import { Link, useSearchParams } from 'react-router-dom';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Separator } from '@/components/ui/separator';
import { Badge } from '@/components/ui/badge';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { Switch } from '@/components/ui/switch';
import { Textarea } from '@/components/ui/textarea';
import { Sheet, SheetContent, SheetDescription, SheetHeader, SheetTitle, SheetTrigger } from '@/components/ui/sheet';
import { useAuth } from '@/contexts/AuthContext';
import { toast } from '@/hooks/use-toast';
import { motion, AnimatePresence } from 'framer-motion';
import { ProfileAnalytics } from '@/components/ProfileAnalytics';
import { 
  User, 
  Settings, 
  Package, 
  Heart, 
  CreditCard, 
  MapPin, 
  Bell,
  Edit3,
  Camera,
  Shield,
  Globe,
  Eye,
  Star,
  Check,
  X,
  Upload,
  Calendar,
  Phone,
  Mail,
  Lock,
  Save,
  RefreshCw,
  Activity,
  TrendingUp,
  ShoppingBag,
  Award,
  Loader2,
  Camera as CameraIcon,
  FileText,
  Smartphone,
  Monitor,
  Moon,
  Sun,
  Palette,
  Languages,
  CreditCard as CreditCardIcon,
  AlertCircle,
  Menu
} from 'lucide-react';

// Enhanced Profile with Real-time Updates
export default function Profile() {
  const { state, logout, updateProfile } = useAuth();
  const [searchParams] = useSearchParams();
  const [activeTab, setActiveTab] = useState(searchParams.get('tab') || 'profile');
  const [isEditing, setIsEditing] = useState(false);
  const [isUploadingAvatar, setIsUploadingAvatar] = useState(false);
  const [isDarkMode, setIsDarkMode] = useState(false);
  const [saveStatus, setSaveStatus] = useState<'idle' | 'saving' | 'saved' | 'error'>('idle');
  const [isMobileSidebarOpen, setIsMobileSidebarOpen] = useState(false);
  const fileInputRef = useRef<HTMLInputElement>(null);
  
  const [formData, setFormData] = useState({
    firstName: state.user?.firstName || '',
    lastName: state.user?.lastName || '',
    email: state.user?.email || '',
    phone: state.user?.phone || '',
    bio: state.user?.bio || '',
    location: state.user?.location || '',
    website: state.user?.website || '',
    avatar: state.user?.avatar || '',
    preferences: {
      notifications: state.user?.preferences?.notifications ?? true,
      newsletter: state.user?.preferences?.newsletter ?? true,
      darkMode: state.user?.preferences?.darkMode ?? false,
      language: state.user?.preferences?.language || 'English',
      currency: state.user?.preferences?.currency || 'USD',
      emailMarketing: state.user?.preferences?.emailMarketing ?? false,
      smsNotifications: state.user?.preferences?.smsNotifications ?? false,
      pushNotifications: state.user?.preferences?.pushNotifications ?? true,
    }
  });

  // Auto-save debounced function
  useEffect(() => {
    if (!isEditing) return;
    
    const timeoutId = setTimeout(() => {
      if (saveStatus === 'idle') {
        handleAutoSave();
      }
    }, 2000);

    return () => clearTimeout(timeoutId);
  }, [formData, isEditing]);

  const handleAutoSave = async () => {
    if (saveStatus === 'saving') return;
    
    setSaveStatus('saving');
    try {
      updateProfile(formData);
      setSaveStatus('saved');
      setTimeout(() => setSaveStatus('idle'), 2000);
    } catch (error) {
      setSaveStatus('error');
      setTimeout(() => setSaveStatus('idle'), 3000);
    }
  };

  const handleSaveProfile = async () => {
    setSaveStatus('saving');
    try {
      await new Promise(resolve => setTimeout(resolve, 1000)); // Simulate API call
      updateProfile(formData);
      setIsEditing(false);
      setSaveStatus('saved');
      toast({
        title: "Profile Updated! ✅",
        description: "Your profile has been updated successfully.",
      });
      setTimeout(() => setSaveStatus('idle'), 2000);
    } catch (error) {
      setSaveStatus('error');
      toast({
        title: "Update Failed",
        description: "Failed to update profile. Please try again.",
        variant: "destructive",
      });
    }
  };

  const handleAvatarUpload = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    setIsUploadingAvatar(true);
    
    try {
      // Simulate upload process
      await new Promise(resolve => setTimeout(resolve, 1500));
      
      // Create object URL for immediate preview
      const avatarUrl = URL.createObjectURL(file);
      
      setFormData(prev => ({ ...prev, avatar: avatarUrl }));
      updateProfile({ ...formData, avatar: avatarUrl });
      
      toast({
        title: "Avatar Updated! 📸",
        description: "Your profile picture has been updated successfully.",
      });
    } catch (error) {
      toast({
        title: "Upload Failed",
        description: "Failed to upload avatar. Please try again.",
        variant: "destructive",
      });
    } finally {
      setIsUploadingAvatar(false);
    }
  };

  const tabs = [
    { id: 'profile', label: 'Profile', icon: User, count: null },
    ...(state.user?.role === 'admin' ? [{ id: 'analytics', label: 'Analytics', icon: TrendingUp, count: null }] : []),
    { id: 'orders', label: 'Orders', icon: Package, count: state.orders?.length || 0 },
    { id: 'wishlist', label: 'Wishlist', icon: Heart, count: 0 },
    { id: 'addresses', label: 'Addresses', icon: MapPin, count: state.user?.addresses?.length || 0 },
    { id: 'payment', label: 'Payment', icon: CreditCard, count: null },
    { id: 'security', label: 'Security', icon: Shield, count: null },
    { id: 'preferences', label: 'Preferences', icon: Settings, count: null },
  ];

  if (!state.user) {
    return (
      <div className="container mx-auto px-4 py-16 text-center">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="max-w-md mx-auto"
        >
          <User className="h-16 w-16 text-muted-foreground mx-auto mb-4" />
          <h1 className="text-2xl font-light mb-4">Please sign in to view your profile</h1>
          <Link to="/login">
            <Button className="bg-luxury-deep-forest hover:bg-luxury-sage">
              Sign In
            </Button>
          </Link>
        </motion.div>
      </div>
    );
  }

  // Enhanced Profile Tab with Real-time Updates
  const renderProfileTab = () => (
    <motion.div 
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      className="space-y-8"
    >
      {/* Enhanced Profile Header */}
      <Card className="border-0 shadow-lg bg-gradient-to-r from-luxury-sage/5 to-luxury-champagne/5">
        <CardContent className="p-8">
          <div className="flex flex-col sm:flex-row items-start sm:items-center gap-6">
            <div className="relative group">
              <motion.div
                whileHover={{ scale: 1.05 }}
                transition={{ type: "spring", stiffness: 300 }}
              >
                <Avatar className="w-24 h-24 border-4 border-white shadow-lg">
                  <AvatarImage src={formData.avatar} alt={formData.firstName} />
                  <AvatarFallback className="text-2xl bg-luxury-sage text-white">
                    {formData.firstName.charAt(0)}{formData.lastName.charAt(0)}
                  </AvatarFallback>
                </Avatar>
              </motion.div>
              
              <motion.button
                whileHover={{ scale: 1.1 }}
                whileTap={{ scale: 0.95 }}
                onClick={() => fileInputRef.current?.click()}
                disabled={isUploadingAvatar}
                className="absolute -bottom-2 -right-2 w-10 h-10 bg-luxury-deep-forest text-white rounded-full flex items-center justify-center hover:bg-luxury-sage transition-colors shadow-lg"
              >
                {isUploadingAvatar ? (
                  <Loader2 className="h-4 w-4 animate-spin" />
                ) : (
                  <CameraIcon className="h-4 w-4" />
                )}
              </motion.button>
              
              <input
                ref={fileInputRef}
                type="file"
                accept="image/*"
                onChange={handleAvatarUpload}
                className="hidden"
              />
            </div>
            
            <div className="flex-1 space-y-2">
              <div className="flex flex-col sm:flex-row sm:items-center gap-3">
                <h1 className="text-2xl sm:text-3xl font-light text-foreground">
                  {formData.firstName} {formData.lastName}
                </h1>
                <div className="flex gap-2">
                  <Badge 
                    className={`${state.user.role === 'admin' 
                      ? 'bg-luxury-champagne text-luxury-deep-forest' 
                      : 'bg-luxury-sage text-white'
                    } shadow-sm`}
                  >
                    {state.user.role === 'admin' ? 'Admin' : 'Customer'}
                  </Badge>
                  <AnimatePresence>
                    {saveStatus === 'saved' && (
                      <motion.div
                        initial={{ opacity: 0, scale: 0.8 }}
                        animate={{ opacity: 1, scale: 1 }}
                        exit={{ opacity: 0, scale: 0.8 }}
                      >
                        <Badge className="bg-green-100 text-green-800">
                          <Check className="h-3 w-3 mr-1" />
                          Saved
                        </Badge>
                      </motion.div>
                    )}
                    {saveStatus === 'saving' && (
                      <motion.div
                        initial={{ opacity: 0, scale: 0.8 }}
                        animate={{ opacity: 1, scale: 1 }}
                        exit={{ opacity: 0, scale: 0.8 }}
                      >
                        <Badge className="bg-blue-100 text-blue-800">
                          <Loader2 className="h-3 w-3 mr-1 animate-spin" />
                          Saving
                        </Badge>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
              </div>
              
              <div className="space-y-1">
                <div className="flex items-center gap-2 text-muted-foreground">
                  <Mail className="h-4 w-4" />
                  <span>{formData.email}</span>
                </div>
                {formData.phone && (
                  <div className="flex items-center gap-2 text-muted-foreground">
                    <Phone className="h-4 w-4" />
                    <span>{formData.phone}</span>
                  </div>
                )}
                <div className="flex items-center gap-2 text-muted-foreground">
                  <Calendar className="h-4 w-4" />
                  <span>Member since {new Date(state.user.dateJoined).toLocaleDateString()}</span>
                </div>
              </div>
            </div>

            <motion.div
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
            >
              <Button
                variant={isEditing ? 'default' : 'outline'}
                onClick={() => setIsEditing(!isEditing)}
                className="self-start min-w-[120px]"
                disabled={saveStatus === 'saving'}
              >
                <Edit3 className="h-4 w-4 mr-2" />
                {isEditing ? 'Cancel' : 'Edit Profile'}
              </Button>
            </motion.div>
          </div>
        </CardContent>
      </Card>

      {/* Quick Stats */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        {[
          { label: 'Total Orders', value: state.orders?.length || 0, icon: ShoppingBag, color: 'text-blue-600' },
          { label: 'Total Spent', value: '$' + (state.orders?.reduce((sum, order) => sum + order.total, 0) || 0).toLocaleString(), icon: TrendingUp, color: 'text-green-600' },
          { label: 'Wishlist Items', value: 0, icon: Heart, color: 'text-pink-600' },
          { label: 'Member Status', value: state.user.role === 'admin' ? 'Admin' : 'Premium', icon: Award, color: 'text-yellow-600' },
        ].map((stat, index) => (
          <motion.div
            key={stat.label}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: index * 0.1 }}
          >
            <Card className="hover:shadow-md transition-shadow">
              <CardContent className="p-4">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-sm text-muted-foreground">{stat.label}</p>
                    <p className="text-lg font-semibold">{stat.value}</p>
                  </div>
                  <stat.icon className={`h-6 w-6 ${stat.color}`} />
                </div>
              </CardContent>
            </Card>
          </motion.div>
        ))}
      </div>

      {/* Enhanced Profile Form */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <User className="h-5 w-5" />
            Personal Information
          </CardTitle>
        </CardHeader>
        <CardContent className="space-y-6">
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
            <motion.div
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.1 }}
            >
              <Label htmlFor="firstName">First Name</Label>
              <Input
                id="firstName"
                value={formData.firstName}
                onChange={(e) => setFormData({ ...formData, firstName: e.target.value })}
                disabled={!isEditing}
                className="mt-1 transition-all"
              />
            </motion.div>
            
            <motion.div
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.2 }}
            >
              <Label htmlFor="lastName">Last Name</Label>
              <Input
                id="lastName"
                value={formData.lastName}
                onChange={(e) => setFormData({ ...formData, lastName: e.target.value })}
                disabled={!isEditing}
                className="mt-1 transition-all"
              />
            </motion.div>
            
            <motion.div
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.3 }}
            >
              <Label htmlFor="email">Email Address</Label>
              <Input
                id="email"
                type="email"
                value={formData.email}
                onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                disabled={!isEditing}
                className="mt-1 transition-all"
              />
            </motion.div>
            
            <motion.div
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.4 }}
            >
              <Label htmlFor="phone">Phone Number</Label>
              <Input
                id="phone"
                value={formData.phone}
                onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                disabled={!isEditing}
                placeholder="+1 (555) 123-4567"
                className="mt-1 transition-all"
              />
            </motion.div>

            <motion.div
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.5 }}
            >
              <Label htmlFor="location">Location</Label>
              <Input
                id="location"
                value={formData.location}
                onChange={(e) => setFormData({ ...formData, location: e.target.value })}
                disabled={!isEditing}
                placeholder="New York, NY"
                className="mt-1 transition-all"
              />
            </motion.div>

            <motion.div
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.6 }}
            >
              <Label htmlFor="website">Website</Label>
              <Input
                id="website"
                value={formData.website}
                onChange={(e) => setFormData({ ...formData, website: e.target.value })}
                disabled={!isEditing}
                placeholder="https://yourwebsite.com"
                className="mt-1 transition-all"
              />
            </motion.div>
          </div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.7 }}
          >
            <Label htmlFor="bio">Bio</Label>
            <Textarea
              id="bio"
              value={formData.bio}
              onChange={(e) => setFormData({ ...formData, bio: e.target.value })}
              disabled={!isEditing}
              placeholder="Tell us about yourself..."
              rows={4}
              className="mt-1 transition-all resize-none"
            />
          </motion.div>

          <AnimatePresence>
            {isEditing && (
              <motion.div
                initial={{ opacity: 0, height: 0 }}
                animate={{ opacity: 1, height: 'auto' }}
                exit={{ opacity: 0, height: 0 }}
                className="flex gap-3 pt-4 border-t"
              >
                <Button 
                  onClick={handleSaveProfile} 
                  disabled={saveStatus === 'saving'}
                  className="bg-luxury-deep-forest hover:bg-luxury-sage min-w-[120px]"
                >
                  {saveStatus === 'saving' ? (
                    <>
                      <Loader2 className="h-4 w-4 mr-2 animate-spin" />
                      Saving...
                    </>
                  ) : (
                    <>
                      <Save className="h-4 w-4 mr-2" />
                      Save Changes
                    </>
                  )}
                </Button>
                <Button 
                  variant="outline" 
                  onClick={() => setIsEditing(false)}
                  disabled={saveStatus === 'saving'}
                >
                  <X className="h-4 w-4 mr-2" />
                  Cancel
                </Button>
              </motion.div>
            )}
          </AnimatePresence>
        </CardContent>
      </Card>
    </motion.div>
  );

  // Enhanced Orders Tab
  const renderOrdersTab = () => (
    <motion.div 
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      className="space-y-6"
    >
      <div className="flex items-center justify-between">
        <h2 className="text-2xl font-light">Order History</h2>
        <Badge variant="outline" className="text-sm">
          {state.orders?.length || 0} orders
        </Badge>
      </div>
      
      {!state.orders || state.orders.length === 0 ? (
        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          className="text-center py-12"
        >
          <Package className="h-16 w-16 text-muted-foreground mx-auto mb-4" />
          <h3 className="text-lg font-medium mb-2">No orders yet</h3>
          <p className="text-muted-foreground mb-4">Start shopping to see your orders here</p>
          <Link to="/products">
            <Button className="bg-luxury-deep-forest hover:bg-luxury-sage">
              Browse Products
            </Button>
          </Link>
        </motion.div>
      ) : (
        <div className="space-y-4">
          {state.orders.map((order, index) => (
            <motion.div
              key={order.id}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.1 }}
            >
              <Card className="hover:shadow-md transition-all duration-300">
                <CardContent className="p-6">
                  <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between mb-4">
                    <div>
                      <h3 className="font-semibold">{order.orderNumber}</h3>
                      <p className="text-sm text-muted-foreground">
                        Placed on {new Date(order.date).toLocaleDateString()}
                      </p>
                    </div>
                    <Badge className={`mt-2 sm:mt-0 w-fit ${
                      order.status === 'delivered' ? 'bg-green-100 text-green-800' :
                      order.status === 'shipped' ? 'bg-blue-100 text-blue-800' :
                      order.status === 'processing' ? 'bg-yellow-100 text-yellow-800' :
                      'bg-gray-100 text-gray-800'
                    }`}>
                      {order.status.charAt(0).toUpperCase() + order.status.slice(1)}
                    </Badge>
                  </div>
                  
                  <div className="flex items-center gap-4">
                    <motion.img
                      whileHover={{ scale: 1.05 }}
                      src={order.items[0].image}
                      alt={order.items[0].name}
                      className="w-16 h-16 object-cover rounded cursor-pointer"
                    />
                    <div className="flex-1">
                      <p className="font-medium">{order.items[0].name}</p>
                      <p className="text-sm text-muted-foreground">
                        {order.items.length > 1 
                          ? `and ${order.items.length - 1} more item${order.items.length > 2 ? 's' : ''}`
                          : order.items[0].brand
                        }
                      </p>
                    </div>
                    <div className="text-right">
                      <p className="font-semibold">${order.total.toLocaleString()}</p>
                      {order.trackingNumber && (
                        <p className="text-xs text-muted-foreground">
                          Track: {order.trackingNumber}
                        </p>
                      )}
                    </div>
                  </div>
                  
                  <div className="flex gap-2 mt-4 pt-4 border-t">
                    <Button variant="outline" size="sm">
                      <Eye className="h-4 w-4 mr-2" />
                      View Details
                    </Button>
                    {order.status === 'delivered' && (
                      <Button variant="outline" size="sm">
                        <RefreshCw className="h-4 w-4 mr-2" />
                        Reorder
                      </Button>
                    )}
                  </div>
                </CardContent>
              </Card>
            </motion.div>
          ))}
        </div>
      )}
    </motion.div>
  );

  // Enhanced Preferences Tab
  const renderPreferencesTab = () => (
    <motion.div 
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      className="space-y-8"
    >
      <h2 className="text-2xl font-light">Preferences</h2>
      
      {/* Notification Preferences */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Bell className="h-5 w-5" />
            Notifications
          </CardTitle>
        </CardHeader>
        <CardContent className="space-y-6">
          {[
            { 
              key: 'notifications', 
              label: 'Email Notifications', 
              description: 'Receive updates about your orders and account',
              icon: Mail 
            },
            { 
              key: 'newsletter', 
              label: 'Newsletter', 
              description: 'Get updates on new collections and promotions',
              icon: FileText 
            },
            { 
              key: 'smsNotifications', 
              label: 'SMS Notifications', 
              description: 'Receive order updates via text message',
              icon: Smartphone 
            },
            { 
              key: 'pushNotifications', 
              label: 'Push Notifications', 
              description: 'Get instant notifications in your browser',
              icon: Monitor 
            },
          ].map((item, index) => (
            <motion.div
              key={item.key}
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: index * 0.1 }}
              className="flex items-center justify-between p-4 rounded-lg hover:bg-muted/30 transition-colors"
            >
              <div className="flex items-center gap-3">
                <item.icon className="h-5 w-5 text-luxury-sage" />
                <div>
                  <p className="font-medium">{item.label}</p>
                  <p className="text-sm text-muted-foreground">{item.description}</p>
                </div>
              </div>
              <Switch
                checked={formData.preferences[item.key as keyof typeof formData.preferences] as boolean}
                onCheckedChange={(checked) => {
                  const newPreferences = { ...formData.preferences, [item.key]: checked };
                  setFormData({ ...formData, preferences: newPreferences });
                  updateProfile({ ...formData, preferences: newPreferences });
                  
                  toast({
                    title: checked ? "Enabled" : "Disabled",
                    description: `${item.label} ${checked ? 'enabled' : 'disabled'} successfully.`,
                  });
                }}
              />
            </motion.div>
          ))}
        </CardContent>
      </Card>

      {/* Display Preferences */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Palette className="h-5 w-5" />
            Display & Language
          </CardTitle>
        </CardHeader>
        <CardContent className="space-y-6">
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
            <div>
              <Label htmlFor="language">Language</Label>
              <select
                id="language"
                value={formData.preferences.language}
                onChange={(e) => {
                  const newPreferences = { ...formData.preferences, language: e.target.value };
                  setFormData({ ...formData, preferences: newPreferences });
                  updateProfile({ ...formData, preferences: newPreferences });
                }}
                className="w-full mt-1 px-3 py-2 border border-border rounded-md bg-background"
              >
                <option value="English">English</option>
                <option value="Spanish">Español</option>
                <option value="French">Français</option>
                <option value="German">Deutsch</option>
                <option value="Italian">Italiano</option>
              </select>
            </div>

            <div>
              <Label htmlFor="currency">Currency</Label>
              <select
                id="currency"
                value={formData.preferences.currency}
                onChange={(e) => {
                  const newPreferences = { ...formData.preferences, currency: e.target.value };
                  setFormData({ ...formData, preferences: newPreferences });
                  updateProfile({ ...formData, preferences: newPreferences });
                }}
                className="w-full mt-1 px-3 py-2 border border-border rounded-md bg-background"
              >
                <option value="USD">USD - US Dollar</option>
                <option value="EUR">EUR - Euro</option>
                <option value="GBP">GBP - British Pound</option>
                <option value="JPY">JPY - Japanese Yen</option>
                <option value="CAD">CAD - Canadian Dollar</option>
              </select>
            </div>
          </div>

          <div className="flex items-center justify-between p-4 rounded-lg hover:bg-muted/30 transition-colors">
            <div className="flex items-center gap-3">
              {isDarkMode ? <Moon className="h-5 w-5" /> : <Sun className="h-5 w-5" />}
              <div>
                <p className="font-medium">Dark Mode</p>
                <p className="text-sm text-muted-foreground">Toggle dark/light theme</p>
              </div>
            </div>
            <Switch
              checked={formData.preferences.darkMode}
              onCheckedChange={(checked) => {
                const newPreferences = { ...formData.preferences, darkMode: checked };
                setFormData({ ...formData, preferences: newPreferences });
                setIsDarkMode(checked);
                updateProfile({ ...formData, preferences: newPreferences });
              }}
            />
          </div>
        </CardContent>
      </Card>
    </motion.div>
  );

  // Security Tab
  const renderSecurityTab = () => (
    <motion.div 
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      className="space-y-8"
    >
      <h2 className="text-2xl font-light">Security & Privacy</h2>
      
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Shield className="h-5 w-5" />
            Account Security
          </CardTitle>
        </CardHeader>
        <CardContent className="space-y-6">
          {[
            {
              icon: Lock,
              title: 'Change Password',
              description: 'Update your account password',
              action: 'Change',
              onClick: () => toast({ title: "Password Change", description: "Password change functionality would be implemented here." })
            },
            {
              icon: Shield,
              title: 'Two-Factor Authentication',
              description: 'Add an extra layer of security to your account',
              action: 'Enable',
              onClick: () => toast({ title: "2FA Setup", description: "Two-factor authentication setup would be implemented here." })
            },
            {
              icon: Activity,
              title: 'Login Activity',
              description: 'See recent login activity and active sessions',
              action: 'View',
              onClick: () => toast({ title: "Login Activity", description: "Login activity view would be implemented here." })
            },
            {
              icon: Eye,
              title: 'Privacy Settings',
              description: 'Control your data and privacy preferences',
              action: 'Manage',
              onClick: () => toast({ title: "Privacy Settings", description: "Privacy settings management would be implemented here." })
            },
          ].map((item, index) => (
            <motion.div
              key={item.title}
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: index * 0.1 }}
              className="flex items-center justify-between p-4 rounded-lg hover:bg-muted/30 transition-colors"
            >
              <div className="flex items-center gap-3">
                <item.icon className="h-5 w-5 text-luxury-sage" />
                <div>
                  <p className="font-medium">{item.title}</p>
                  <p className="text-sm text-muted-foreground">{item.description}</p>
                </div>
              </div>
              <Button variant="outline" size="sm" onClick={item.onClick}>
                {item.action}
              </Button>
            </motion.div>
          ))}
        </CardContent>
      </Card>

      {/* Account Actions */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <AlertCircle className="h-5 w-5" />
            Account Actions
          </CardTitle>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="space-y-3">
            <Button variant="outline" className="w-full justify-start text-red-600 border-red-200 hover:bg-red-50">
              <AlertCircle className="h-4 w-4 mr-2" />
              Deactivate Account
            </Button>
            <Button 
              variant="outline" 
              onClick={logout}
              className="w-full justify-start"
            >
              <X className="h-4 w-4 mr-2" />
              Sign Out
            </Button>
          </div>
        </CardContent>
      </Card>
    </motion.div>
  );

  const renderTabContent = () => {
    switch (activeTab) {
      case 'profile':
        return renderProfileTab();
      case 'analytics':
        return state.user?.role === 'admin' ? <ProfileAnalytics /> : null;
      case 'orders':
        return renderOrdersTab();
      case 'preferences':
        return renderPreferencesTab();
      case 'security':
        return renderSecurityTab();
      default:
        return (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="text-center py-12"
          >
            <Package className="h-16 w-16 text-muted-foreground mx-auto mb-4" />
            <h3 className="text-lg font-medium mb-2">Coming Soon</h3>
            <p className="text-muted-foreground">This section is under development.</p>
          </motion.div>
        );
    }
  };

  return (
    <div className="container mx-auto px-4 py-8">
      {/* Mobile Header */}
      <div className="lg:hidden mb-6">
        <Card>
          <CardContent className="p-4">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-3">
                <Avatar className="w-10 h-10">
                  <AvatarImage src={formData.avatar} alt={formData.firstName} />
                  <AvatarFallback className="bg-luxury-sage text-white">
                    {formData.firstName.charAt(0)}{formData.lastName.charAt(0)}
                  </AvatarFallback>
                </Avatar>
                <div>
                  <p className="font-medium">{formData.firstName} {formData.lastName}</p>
                  <p className="text-sm text-muted-foreground">{tabs.find(tab => tab.id === activeTab)?.label}</p>
                </div>
              </div>

              <Sheet open={isMobileSidebarOpen} onOpenChange={setIsMobileSidebarOpen}>
                <SheetTrigger asChild>
                  <Button variant="outline" size="sm">
                    <Menu className="h-4 w-4" />
                  </Button>
                </SheetTrigger>
                <SheetContent side="left" className="w-72">
                  <SheetHeader>
                    <SheetTitle>Profile Menu</SheetTitle>
                    <SheetDescription>
                      Navigate through your profile sections
                    </SheetDescription>
                  </SheetHeader>
                  <div className="mt-6 space-y-2">
                    {tabs.map((tab, index) => {
                      const Icon = tab.icon;
                      return (
                        <motion.button
                          key={tab.id}
                          onClick={() => {
                            setActiveTab(tab.id);
                            setIsMobileSidebarOpen(false);
                          }}
                          whileHover={{ scale: 1.02 }}
                          whileTap={{ scale: 0.98 }}
                          initial={{ opacity: 0, x: -20 }}
                          animate={{ opacity: 1, x: 0 }}
                          transition={{ delay: index * 0.05 }}
                          className={`w-full flex items-center justify-between gap-3 px-4 py-3 rounded-lg text-left transition-all duration-200 ${
                            activeTab === tab.id
                              ? 'bg-luxury-sage text-white shadow-sm'
                              : 'text-muted-foreground hover:bg-muted hover:text-foreground'
                          }`}
                        >
                          <div className="flex items-center gap-3">
                            <Icon className="h-5 w-5" />
                            <span className="font-medium">{tab.label}</span>
                          </div>
                          {tab.count !== null && tab.count > 0 && (
                            <Badge
                              variant="secondary"
                              className={`text-xs ${activeTab === tab.id ? 'bg-white/20 text-white' : ''}`}
                            >
                              {tab.count}
                            </Badge>
                          )}
                        </motion.button>
                      );
                    })}
                  </div>
                </SheetContent>
              </Sheet>
            </div>
          </CardContent>
        </Card>
      </div>

      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="flex flex-col lg:flex-row gap-8"
      >
        {/* Desktop Sidebar */}
        <div className="hidden lg:block lg:w-64">
          <Card className="sticky top-8">
            <CardContent className="p-4">
              <div className="space-y-2">
                {tabs.map((tab, index) => {
                  const Icon = tab.icon;
                  return (
                    <motion.button
                      key={tab.id}
                      onClick={() => setActiveTab(tab.id)}
                      whileHover={{ scale: 1.02 }}
                      whileTap={{ scale: 0.98 }}
                      initial={{ opacity: 0, x: -20 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{ delay: index * 0.05 }}
                      className={`w-full flex items-center justify-between gap-3 px-4 py-3 rounded-lg text-left transition-all duration-200 ${
                        activeTab === tab.id
                          ? 'bg-luxury-sage text-white shadow-sm'
                          : 'text-muted-foreground hover:bg-muted hover:text-foreground'
                      }`}
                    >
                      <div className="flex items-center gap-3">
                        <Icon className="h-5 w-5" />
                        <span className="font-medium">{tab.label}</span>
                      </div>
                      {tab.count !== null && tab.count > 0 && (
                        <Badge
                          variant="secondary"
                          className={`text-xs ${activeTab === tab.id ? 'bg-white/20 text-white' : ''}`}
                        >
                          {tab.count}
                        </Badge>
                      )}
                    </motion.button>
                  );
                })}
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Main Content */}
        <div className="flex-1 min-w-0">
          <AnimatePresence mode="wait">
            <motion.div
              key={activeTab}
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -20 }}
              transition={{ duration: 0.2 }}
            >
              {renderTabContent()}
            </motion.div>
          </AnimatePresence>
        </div>
      </motion.div>
    </div>
  );
}
