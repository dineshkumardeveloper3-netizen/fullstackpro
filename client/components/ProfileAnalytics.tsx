import { motion } from 'framer-motion';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { useAuth } from '@/contexts/AuthContext';
import { useApp } from '@/contexts/AppContext';
import {
  TrendingUp,
  ShoppingBag,
  Users,
  DollarSign,
  Calendar,
  Activity,
  Star,
  Package,
  Heart,
  Award,
  Target,
  BarChart3
} from 'lucide-react';

export function ProfileAnalytics() {
  const { state } = useAuth();
  const { state: appState } = useApp();

  if (!state.user || state.user.role !== 'admin') {
    return null;
  }

  const analyticsData = [
    {
      title: 'Total Revenue',
      value: '$328,450',
      change: '+12.5%',
      trend: 'up',
      icon: DollarSign,
      color: 'text-green-600',
      bgColor: 'bg-green-50',
    },
    {
      title: 'Orders Today',
      value: '24',
      change: '+8.2%',
      trend: 'up',
      icon: ShoppingBag,
      color: 'text-blue-600',
      bgColor: 'bg-blue-50',
    },
    {
      title: 'Active Users',
      value: '1,284',
      change: '+15.3%',
      trend: 'up',
      icon: Users,
      color: 'text-purple-600',
      bgColor: 'bg-purple-50',
    },
    {
      title: 'Conversion Rate',
      value: '3.2%',
      change: '+0.5%',
      trend: 'up',
      icon: Target,
      color: 'text-orange-600',
      bgColor: 'bg-orange-50',
    },
  ];

  const recentActivity = [
    {
      id: 1,
      type: 'order',
      message: 'New order placed by Sophie Anderson',
      time: '2 minutes ago',
      icon: ShoppingBag,
      color: 'text-green-600',
    },
    {
      id: 2,
      type: 'product',
      message: 'Low stock alert: Cashmere Silk Scarf',
      time: '15 minutes ago',
      icon: Package,
      color: 'text-yellow-600',
    },
    {
      id: 3,
      type: 'user',
      message: 'New customer registration',
      time: '32 minutes ago',
      icon: Users,
      color: 'text-blue-600',
    },
    {
      id: 4,
      type: 'review',
      message: 'New 5-star review received',
      time: '1 hour ago',
      icon: Star,
      color: 'text-purple-600',
    },
  ];

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      className="space-y-6"
    >
      {/* Quick Stats */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        {analyticsData.map((item, index) => (
          <motion.div
            key={item.title}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: index * 0.1 }}
          >
            <Card className="hover:shadow-md transition-shadow">
              <CardContent className="p-4">
                <div className="flex items-center justify-between">
                  <div className="space-y-2">
                    <p className="text-sm text-muted-foreground">{item.title}</p>
                    <div className="flex items-center gap-2">
                      <p className="text-xl font-bold">{item.value}</p>
                      <Badge 
                        variant="secondary" 
                        className="text-xs bg-green-100 text-green-800"
                      >
                        {item.change}
                      </Badge>
                    </div>
                  </div>
                  <div className={`p-3 rounded-full ${item.bgColor}`}>
                    <item.icon className={`h-6 w-6 ${item.color}`} />
                  </div>
                </div>
              </CardContent>
            </Card>
          </motion.div>
        ))}
      </div>

      {/* Admin Quick Actions */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Activity className="h-5 w-5" />
            Quick Actions
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
            {[
              { label: 'Add Product', icon: Package, color: 'bg-blue-500' },
              { label: 'View Orders', icon: ShoppingBag, color: 'bg-green-500' },
              { label: 'Manage Users', icon: Users, color: 'bg-purple-500' },
              { label: 'Analytics', icon: BarChart3, color: 'bg-orange-500' },
            ].map((action, index) => (
              <motion.button
                key={action.label}
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.1 }}
                className="p-4 rounded-lg border border-border hover:bg-muted/50 transition-colors text-center"
              >
                <div className={`w-8 h-8 rounded-full ${action.color} flex items-center justify-center mx-auto mb-2`}>
                  <action.icon className="h-4 w-4 text-white" />
                </div>
                <p className="text-sm font-medium">{action.label}</p>
              </motion.button>
            ))}
          </div>
        </CardContent>
      </Card>

      {/* Recent Activity */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Activity className="h-5 w-5" />
            Recent Activity
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="space-y-4">
            {recentActivity.map((activity, index) => (
              <motion.div
                key={activity.id}
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: index * 0.1 }}
                className="flex items-center gap-3 p-3 rounded-lg hover:bg-muted/30 transition-colors"
              >
                <div className={`p-2 rounded-full bg-muted`}>
                  <activity.icon className={`h-4 w-4 ${activity.color}`} />
                </div>
                <div className="flex-1">
                  <p className="text-sm font-medium">{activity.message}</p>
                  <p className="text-xs text-muted-foreground">{activity.time}</p>
                </div>
              </motion.div>
            ))}
          </div>
        </CardContent>
      </Card>

      {/* Performance Overview */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <TrendingUp className="h-5 w-5" />
              Performance
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              {[
                { label: 'Sales Growth', value: '12.5%', color: 'text-green-600' },
                { label: 'Customer Satisfaction', value: '4.8/5', color: 'text-blue-600' },
                { label: 'Order Fulfillment', value: '98.2%', color: 'text-purple-600' },
                { label: 'Return Rate', value: '2.1%', color: 'text-orange-600' },
              ].map((metric, index) => (
                <motion.div
                  key={metric.label}
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: index * 0.1 }}
                  className="flex items-center justify-between"
                >
                  <span className="text-sm text-muted-foreground">{metric.label}</span>
                  <span className={`font-semibold ${metric.color}`}>{metric.value}</span>
                </motion.div>
              ))}
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Award className="h-5 w-5" />
              Achievements
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-3">
              {[
                { title: 'Top Seller', description: 'Highest sales this month', earned: true },
                { title: 'Customer Champion', description: '5-star customer service', earned: true },
                { title: 'Growth Master', description: '50% revenue increase', earned: false },
                { title: 'Innovation Leader', description: 'New feature launch', earned: false },
              ].map((achievement, index) => (
                <motion.div
                  key={achievement.title}
                  initial={{ opacity: 0, x: -10 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: index * 0.1 }}
                  className={`flex items-center gap-3 p-2 rounded-lg ${
                    achievement.earned ? 'bg-green-50' : 'bg-gray-50'
                  }`}
                >
                  <div className={`w-8 h-8 rounded-full flex items-center justify-center ${
                    achievement.earned ? 'bg-green-500' : 'bg-gray-300'
                  }`}>
                    <Award className="h-4 w-4 text-white" />
                  </div>
                  <div>
                    <p className={`text-sm font-medium ${
                      achievement.earned ? 'text-green-800' : 'text-gray-600'
                    }`}>
                      {achievement.title}
                    </p>
                    <p className="text-xs text-muted-foreground">{achievement.description}</p>
                  </div>
                </motion.div>
              ))}
            </div>
          </CardContent>
        </Card>
      </div>
    </motion.div>
  );
}
