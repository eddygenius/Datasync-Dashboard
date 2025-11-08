import React, { useState } from 'react';
import { BarChart3, Users, DollarSign, TrendingUp, Activity, ShoppingCart, ArrowUp, ArrowDown, Plus, Search, Filter, MoreVertical, Calendar, Mail, Phone, MapPin, Edit, Trash2, Eye, Package, Tag, Archive, Settings } from 'lucide-react';

export default function AnalyticsDashboard() {
  const [activeTab, setActiveTab] = useState('overview');

  // Render different content based on active tab
  const renderContent = () => {
    switch (activeTab) {
      case 'analytics':
        return <AnalyticsPage />;
      case 'users':
        return <UsersPage />;
      case 'products':
        return <ProductsPage />;
      default:
        return <OverviewPage />;
    }
  };

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Sidebar */}
      <aside className="fixed left-0 top-0 h-full w-64 bg-white border-r border-gray-200 p-6">
        <div className="flex items-center gap-3 mb-8">
          <div className="w-10 h-10 bg-gradient-to-br from-blue-500 to-purple-600 rounded-lg flex items-center justify-center">
            <BarChart3 className="text-white" size={24} />
          </div>
          <h1 className="text-xl font-bold text-gray-800">DataSync</h1>
        </div>

        <nav className="space-y-2">
          {[
            { id: 'overview', label: 'Overview', icon: BarChart3 },
            { id: 'analytics', label: 'Analytics', icon: Activity },
            { id: 'users', label: 'Users', icon: Users },
            { id: 'products', label: 'Products', icon: ShoppingCart },
          ].map(item => (
            <button
              key={item.id}
              onClick={() => setActiveTab(item.id)}
              className={`w-full flex items-center gap-3 px-4 py-3 rounded-lg transition-all ${
                activeTab === item.id
                  ? 'bg-blue-50 text-blue-600 font-medium'
                  : 'text-gray-600 hover:bg-gray-50'
              }`}
            >
              <item.icon size={20} />
              <span>{item.label}</span>
            </button>
          ))}
        </nav>

        <div className="absolute bottom-6 left-6 right-6">
          <div className="bg-gradient-to-br from-blue-500 to-purple-600 rounded-lg p-4 text-white">
            <h3 className="font-semibold mb-1">Upgrade to Pro</h3>
            <p className="text-sm text-blue-100 mb-3">Get advanced analytics</p>
            <button className="w-full bg-white text-blue-600 py-2 rounded-lg font-medium text-sm hover:bg-blue-50 transition-colors">
              Upgrade Now
            </button>
          </div>
        </div>
      </aside>

      {/* Main Content */}
      <main className="ml-64 p-8">
        {renderContent()}
      </main>
    </div>
  );
}

// Overview Page Component
function OverviewPage() {
  const [selectedPeriod, setSelectedPeriod] = useState('week');

  const stats = [
    { 
      title: 'Total Revenue', 
      value: '$45,231', 
      change: '+20.1%', 
      trend: 'up',
      icon: DollarSign,
      color: 'bg-gradient-to-br from-blue-500 to-blue-600'
    },
    { 
      title: 'Active Users', 
      value: '2,345', 
      change: '+15.3%', 
      trend: 'up',
      icon: Users,
      color: 'bg-gradient-to-br from-purple-500 to-purple-600'
    },
    { 
      title: 'Total Orders', 
      value: '856', 
      change: '-5.2%', 
      trend: 'down',
      icon: ShoppingCart,
      color: 'bg-gradient-to-br from-green-500 to-green-600'
    },
    { 
      title: 'Growth Rate', 
      value: '23.5%', 
      change: '+8.1%', 
      trend: 'up',
      icon: TrendingUp,
      color: 'bg-gradient-to-br from-orange-500 to-orange-600'
    },
  ];

  const recentActivity = [
    { id: 1, user: 'Sarah Johnson', action: 'Made a purchase', amount: '$129.99', time: '2 mins ago', avatar: '👩' },
    { id: 2, user: 'Michael Chen', action: 'Signed up', amount: null, time: '15 mins ago', avatar: '👨' },
    { id: 3, user: 'Emma Wilson', action: 'Updated profile', amount: null, time: '1 hour ago', avatar: '👩' },
    { id: 4, user: 'David Brown', action: 'Made a purchase', amount: '$89.50', time: '2 hours ago', avatar: '👨' },
    { id: 5, user: 'Lisa Anderson', action: 'Left a review', amount: null, time: '3 hours ago', avatar: '👩' },
  ];

  const topProducts = [
    { id: 1, name: 'Premium Headphones', sales: 245, revenue: '$12,250', trend: 'up' },
    { id: 2, name: 'Wireless Mouse', sales: 189, revenue: '$5,670', trend: 'up' },
    { id: 3, name: 'Laptop Stand', sales: 156, revenue: '$7,800', trend: 'down' },
    { id: 4, name: 'USB-C Hub', sales: 143, revenue: '$4,290', trend: 'up' },
  ];

  const chartData = [
    { day: 'Mon', value: 35 },
    { day: 'Tue', value: 48 },
    { day: 'Wed', value: 42 },
    { day: 'Thu', value: 65 },
    { day: 'Fri', value: 58 },
    { day: 'Sat', value: 72 },
    { day: 'Sun', value: 45 },
  ];

  const maxValue = Math.max(...chartData.map(d => d.value));

  return (
    <>
      <div className="flex justify-between items-center mb-8">
        <div>
          <h2 className="text-3xl font-bold text-gray-800 mb-2">Dashboard Overview</h2>
          <p className="text-gray-600">Welcome back! Here's what's happening today.</p>
        </div>
        <div className="flex items-center gap-3">
          <div className="flex items-center gap-2 bg-white px-4 py-2 rounded-lg border border-gray-200">
            <Calendar size={18} className="text-gray-500" />
            <select 
              value={selectedPeriod}
              onChange={(e) => setSelectedPeriod(e.target.value)}
              className="bg-transparent text-sm font-medium text-gray-700 outline-none"
            >
              <option value="today">Today</option>
              <option value="week">This Week</option>
              <option value="month">This Month</option>
              <option value="year">This Year</option>
            </select>
          </div>
          <button className="bg-blue-600 text-white px-4 py-2 rounded-lg font-medium hover:bg-blue-700 transition-colors flex items-center gap-2">
            <Plus size={18} />
            New Report
          </button>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
        {stats.map((stat, index) => (
          <div key={index} className="bg-white rounded-xl p-6 border border-gray-200 hover:shadow-lg transition-shadow">
            <div className="flex items-start justify-between mb-4">
              <div className={`${stat.color} w-12 h-12 rounded-lg flex items-center justify-center`}>
                <stat.icon className="text-white" size={24} />
              </div>
              <span className={`flex items-center gap-1 text-sm font-medium ${
                stat.trend === 'up' ? 'text-green-600' : 'text-red-600'
              }`}>
                {stat.trend === 'up' ? <ArrowUp size={16} /> : <ArrowDown size={16} />}
                {stat.change}
              </span>
            </div>
            <p className="text-gray-600 text-sm mb-1">{stat.title}</p>
            <p className="text-3xl font-bold text-gray-800">{stat.value}</p>
          </div>
        ))}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 mb-8">
        <div className="lg:col-span-2 bg-white rounded-xl p-6 border border-gray-200">
          <div className="flex justify-between items-center mb-6">
            <div>
              <h3 className="text-lg font-bold text-gray-800">Weekly Performance</h3>
              <p className="text-sm text-gray-600">Revenue trends over the last 7 days</p>
            </div>
            <button className="text-gray-400 hover:text-gray-600">
              <MoreVertical size={20} />
            </button>
          </div>
          
          <div className="flex items-end justify-between h-64 gap-4">
            {chartData.map((item, index) => (
              <div key={index} className="flex-1 flex flex-col items-center gap-2">
                <div className="w-full bg-gray-100 rounded-t-lg relative group cursor-pointer">
                  <div 
                    className="bg-gradient-to-t from-blue-500 to-blue-400 rounded-t-lg transition-all duration-300 hover:from-blue-600 hover:to-blue-500"
                    style={{ height: `${(item.value / maxValue) * 200}px` }}
                  >
                    <div className="absolute -top-8 left-1/2 transform -translate-x-1/2 bg-gray-800 text-white text-xs px-2 py-1 rounded opacity-0 group-hover:opacity-100 transition-opacity">
                      ${item.value}k
                    </div>
                  </div>
                </div>
                <span className="text-sm text-gray-600 font-medium">{item.day}</span>
              </div>
            ))}
          </div>
        </div>

        <div className="bg-white rounded-xl p-6 border border-gray-200">
          <h3 className="text-lg font-bold text-gray-800 mb-4">Recent Activity</h3>
          <div className="space-y-4">
            {recentActivity.map((activity) => (
              <div key={activity.id} className="flex items-start gap-3 pb-4 border-b border-gray-100 last:border-0">
                <div className="w-10 h-10 bg-gray-100 rounded-full flex items-center justify-center text-xl">
                  {activity.avatar}
                </div>
                <div className="flex-1 min-w-0">
                  <p className="text-sm font-medium text-gray-800 truncate">{activity.user}</p>
                  <p className="text-xs text-gray-600">{activity.action}</p>
                  <p className="text-xs text-gray-400 mt-1">{activity.time}</p>
                </div>
                {activity.amount && (
                  <span className="text-sm font-semibold text-green-600">{activity.amount}</span>
                )}
              </div>
            ))}
          </div>
        </div>
      </div>

      <div className="bg-white rounded-xl p-6 border border-gray-200">
        <div className="flex justify-between items-center mb-6">
          <h3 className="text-lg font-bold text-gray-800">Top Products</h3>
          <div className="flex gap-2">
            <button className="p-2 hover:bg-gray-100 rounded-lg transition-colors">
              <Search size={18} className="text-gray-600" />
            </button>
            <button className="p-2 hover:bg-gray-100 rounded-lg transition-colors">
              <Filter size={18} className="text-gray-600" />
            </button>
          </div>
        </div>
        
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead>
              <tr className="border-b border-gray-200">
                <th className="text-left py-3 px-4 text-sm font-semibold text-gray-600">Product</th>
                <th className="text-left py-3 px-4 text-sm font-semibold text-gray-600">Sales</th>
                <th className="text-left py-3 px-4 text-sm font-semibold text-gray-600">Revenue</th>
                <th className="text-left py-3 px-4 text-sm font-semibold text-gray-600">Trend</th>
              </tr>
            </thead>
            <tbody>
              {topProducts.map((product) => (
                <tr key={product.id} className="border-b border-gray-100 hover:bg-gray-50 transition-colors">
                  <td className="py-4 px-4">
                    <div className="flex items-center gap-3">
                      <div className="w-10 h-10 bg-gradient-to-br from-blue-100 to-purple-100 rounded-lg flex items-center justify-center">
                        <ShoppingCart size={18} className="text-blue-600" />
                      </div>
                      <span className="font-medium text-gray-800">{product.name}</span>
                    </div>
                  </td>
                  <td className="py-4 px-4 text-gray-700">{product.sales}</td>
                  <td className="py-4 px-4 font-semibold text-gray-800">{product.revenue}</td>
                  <td className="py-4 px-4">
                    <span className={`inline-flex items-center gap-1 px-3 py-1 rounded-full text-xs font-medium ${
                      product.trend === 'up' 
                        ? 'bg-green-100 text-green-700' 
                        : 'bg-red-100 text-red-700'
                    }`}>
                      {product.trend === 'up' ? <ArrowUp size={12} /> : <ArrowDown size={12} />}
                      {product.trend === 'up' ? 'Rising' : 'Falling'}
                    </span>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </>
  );
}

// Analytics Page Component
function AnalyticsPage() {
  const [selectedPeriod, setSelectedPeriod] = useState('week');

  const analyticsStats = [
    { 
      title: 'Page Views', 
      value: '89.2K', 
      change: '+12.4%', 
      trend: 'up',
      icon: Eye,
      color: 'bg-gradient-to-br from-blue-500 to-blue-600'
    },
    { 
      title: 'Avg. Session', 
      value: '4m 32s', 
      change: '+3.2%', 
      trend: 'up',
      icon: Activity,
      color: 'bg-gradient-to-br from-purple-500 to-purple-600'
    },
    { 
      title: 'Bounce Rate', 
      value: '42.1%', 
      change: '-5.7%', 
      trend: 'down',
      icon: TrendingUp,
      color: 'bg-gradient-to-br from-green-500 to-green-600'
    },
    { 
      title: 'Conversion', 
      value: '3.24%', 
      change: '+1.8%', 
      trend: 'up',
      icon: DollarSign,
      color: 'bg-gradient-to-br from-orange-500 to-orange-600'
    },
  ];

  const trafficSources = [
    { source: 'Organic Search', percentage: 45, visits: '32.4K', color: 'bg-blue-500' },
    { source: 'Direct', percentage: 25, visits: '18.2K', color: 'bg-green-500' },
    { source: 'Social Media', percentage: 15, visits: '10.8K', color: 'bg-purple-500' },
    { source: 'Referral', percentage: 10, visits: '7.1K', color: 'bg-orange-500' },
    { source: 'Email', percentage: 5, visits: '3.6K', color: 'bg-red-500' },
  ];

  return (
    <>
      <div className="flex justify-between items-center mb-8">
        <div>
          <h2 className="text-3xl font-bold text-gray-800 mb-2">Advanced Analytics</h2>
          <p className="text-gray-600">Deep insights into your business performance</p>
        </div>
        <div className="flex items-center gap-3">
          <div className="flex items-center gap-2 bg-white px-4 py-2 rounded-lg border border-gray-200">
            <Calendar size={18} className="text-gray-500" />
            <select 
              value={selectedPeriod}
              onChange={(e) => setSelectedPeriod(e.target.value)}
              className="bg-transparent text-sm font-medium text-gray-700 outline-none"
            >
              <option value="week">This Week</option>
              <option value="month">This Month</option>
              <option value="quarter">This Quarter</option>
              <option value="year">This Year</option>
            </select>
          </div>
          <button className="bg-blue-600 text-white px-4 py-2 rounded-lg font-medium hover:bg-blue-700 transition-colors flex items-center gap-2">
            <Settings size={18} />
            Settings
          </button>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
        {analyticsStats.map((stat, index) => (
          <div key={index} className="bg-white rounded-xl p-6 border border-gray-200 hover:shadow-lg transition-shadow">
            <div className="flex items-start justify-between mb-4">
              <div className={`${stat.color} w-12 h-12 rounded-lg flex items-center justify-center`}>
                <stat.icon className="text-white" size={24} />
              </div>
              <span className={`flex items-center gap-1 text-sm font-medium ${
                stat.trend === 'up' ? 'text-green-600' : 'text-red-600'
              }`}>
                {stat.trend === 'up' ? <ArrowUp size={16} /> : <ArrowDown size={16} />}
                {stat.change}
              </span>
            </div>
            <p className="text-gray-600 text-sm mb-1">{stat.title}</p>
            <p className="text-3xl font-bold text-gray-800">{stat.value}</p>
          </div>
        ))}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <div className="bg-white rounded-xl p-6 border border-gray-200">
          <h3 className="text-lg font-bold text-gray-800 mb-6">Traffic Sources</h3>
          <div className="space-y-4">
            {trafficSources.map((source, index) => (
              <div key={index} className="flex items-center justify-between">
                <div className="flex items-center gap-3">
                  <div className={`w-3 h-3 rounded-full ${source.color}`}></div>
                  <span className="text-sm font-medium text-gray-700">{source.source}</span>
                </div>
                <div className="flex items-center gap-4">
                  <div className="w-32 bg-gray-200 rounded-full h-2">
                    <div 
                      className={`h-2 rounded-full ${source.color}`}
                      style={{ width: `${source.percentage}%` }}
                    ></div>
                  </div>
                  <span className="text-sm text-gray-600 w-16">{source.percentage}%</span>
                  <span className="text-sm text-gray-500 w-20">{source.visits}</span>
                </div>
              </div>
            ))}
          </div>
        </div>

        <div className="bg-white rounded-xl p-6 border border-gray-200">
          <h3 className="text-lg font-bold text-gray-800 mb-6">User Demographics</h3>
          <div className="space-y-6">
            <div>
              <div className="flex justify-between text-sm text-gray-600 mb-2">
                <span>18-24 years</span>
                <span>32%</span>
              </div>
              <div className="w-full bg-gray-200 rounded-full h-2">
                <div className="bg-blue-500 h-2 rounded-full" style={{ width: '32%' }}></div>
              </div>
            </div>
            <div>
              <div className="flex justify-between text-sm text-gray-600 mb-2">
                <span>25-34 years</span>
                <span>45%</span>
              </div>
              <div className="w-full bg-gray-200 rounded-full h-2">
                <div className="bg-green-500 h-2 rounded-full" style={{ width: '45%' }}></div>
              </div>
            </div>
            <div>
              <div className="flex justify-between text-sm text-gray-600 mb-2">
                <span>35-44 years</span>
                <span>15%</span>
              </div>
              <div className="w-full bg-gray-200 rounded-full h-2">
                <div className="bg-purple-500 h-2 rounded-full" style={{ width: '15%' }}></div>
              </div>
            </div>
            <div>
              <div className="flex justify-between text-sm text-gray-600 mb-2">
                <span>45+ years</span>
                <span>8%</span>
              </div>
              <div className="w-full bg-gray-200 rounded-full h-2">
                <div className="bg-orange-500 h-2 rounded-full" style={{ width: '8%' }}></div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </>
  );
}

// Users Page Component
function UsersPage() {
  const users = [
    {
      id: 1,
      name: 'Sarah Johnson',
      email: 'sarah@example.com',
      role: 'Premium',
      status: 'active',
      joinDate: '2023-01-15',
      lastActive: '2 hours ago',
      avatar: '👩',
      location: 'New York, USA'
    },
    {
      id: 2,
      name: 'Michael Chen',
      email: 'michael@example.com',
      role: 'Basic',
      status: 'active',
      joinDate: '2023-02-20',
      lastActive: '1 day ago',
      avatar: '👨',
      location: 'San Francisco, USA'
    },
    {
      id: 3,
      name: 'Emma Wilson',
      email: 'emma@example.com',
      role: 'Premium',
      status: 'inactive',
      joinDate: '2023-01-08',
      lastActive: '1 week ago',
      avatar: '👩',
      location: 'London, UK'
    },
    {
      id: 4,
      name: 'David Brown',
      email: 'david@example.com',
      role: 'Basic',
      status: 'active',
      joinDate: '2023-03-10',
      lastActive: '30 minutes ago',
      avatar: '👨',
      location: 'Toronto, Canada'
    },
    {
      id: 5,
      name: 'Lisa Anderson',
      email: 'lisa@example.com',
      role: 'Admin',
      status: 'active',
      joinDate: '2022-12-01',
      lastActive: '5 minutes ago',
      avatar: '👩',
      location: 'Sydney, Australia'
    }
  ];

  return (
    <>
      <div className="flex justify-between items-center mb-8">
        <div>
          <h2 className="text-3xl font-bold text-gray-800 mb-2">User Management</h2>
          <p className="text-gray-600">Manage and monitor your user base</p>
        </div>
        <div className="flex items-center gap-3">
          <div className="flex items-center gap-2 bg-white px-4 py-2 rounded-lg border border-gray-200">
            <Search size={18} className="text-gray-500" />
            <input 
              type="text" 
              placeholder="Search users..." 
              className="bg-transparent text-sm font-medium text-gray-700 outline-none w-48"
            />
          </div>
          <button className="bg-blue-600 text-white px-4 py-2 rounded-lg font-medium hover:bg-blue-700 transition-colors flex items-center gap-2">
            <Plus size={18} />
            Add User
          </button>
        </div>
      </div>

      <div className="bg-white rounded-xl border border-gray-200 overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead>
              <tr className="border-b border-gray-200 bg-gray-50">
                <th className="text-left py-4 px-6 text-sm font-semibold text-gray-600">User</th>
                <th className="text-left py-4 px-6 text-sm font-semibold text-gray-600">Role</th>
                <th className="text-left py-4 px-6 text-sm font-semibold text-gray-600">Status</th>
                <th className="text-left py-4 px-6 text-sm font-semibold text-gray-600">Join Date</th>
                <th className="text-left py-4 px-6 text-sm font-semibold text-gray-600">Last Active</th>
                <th className="text-left py-4 px-6 text-sm font-semibold text-gray-600">Actions</th>
              </tr>
            </thead>
            <tbody>
              {users.map((user) => (
                <tr key={user.id} className="border-b border-gray-100 hover:bg-gray-50 transition-colors">
                  <td className="py-4 px-6">
                    <div className="flex items-center gap-3">
                      <div className="w-10 h-10 bg-gray-100 rounded-full flex items-center justify-center text-xl">
                        {user.avatar}
                      </div>
                      <div>
                        <p className="font-medium text-gray-800">{user.name}</p>
                        <p className="text-sm text-gray-500 flex items-center gap-1">
                          <Mail size={14} />
                          {user.email}
                        </p>
                        <p className="text-xs text-gray-400 flex items-center gap-1">
                          <MapPin size={12} />
                          {user.location}
                        </p>
                      </div>
                    </div>
                  </td>
                  <td className="py-4 px-6">
                    <span className={`inline-flex items-center px-3 py-1 rounded-full text-xs font-medium ${
                      user.role === 'Premium' 
                        ? 'bg-purple-100 text-purple-700'
                        : user.role === 'Admin'
                        ? 'bg-red-100 text-red-700'
                        : 'bg-blue-100 text-blue-700'
                    }`}>
                      {user.role}
                    </span>
                  </td>
                  <td className="py-4 px-6">
                    <span className={`inline-flex items-center px-3 py-1 rounded-full text-xs font-medium ${
                      user.status === 'active' 
                        ? 'bg-green-100 text-green-700'
                        : 'bg-gray-100 text-gray-700'
                    }`}>
                      {user.status}
                    </span>
                  </td>
                  <td className="py-4 px-6 text-gray-700">{user.joinDate}</td>
                  <td className="py-4 px-6 text-gray-700">{user.lastActive}</td>
                  <td className="py-4 px-6">
                    <div className="flex items-center gap-2">
                      <button className="p-2 hover:bg-blue-50 rounded-lg transition-colors text-blue-600">
                        <Eye size={16} />
                      </button>
                      <button className="p-2 hover:bg-green-50 rounded-lg transition-colors text-green-600">
                        <Edit size={16} />
                      </button>
                      <button className="p-2 hover:bg-red-50 rounded-lg transition-colors text-red-600">
                        <Trash2 size={16} />
                      </button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </>
  );
}

// Products Page Component
function ProductsPage() {
  const products = [
    {
      id: 1,
      name: 'Premium Headphones',
      category: 'Electronics',
      price: '$299.99',
      stock: 45,
      status: 'In Stock',
      sales: 245,
      revenue: '$12,250',
      image: '🎧'
    },
    {
      id: 2,
      name: 'Wireless Mouse',
      category: 'Electronics',
      price: '$49.99',
      stock: 89,
      status: 'In Stock',
      sales: 189,
      revenue: '$5,670',
      image: '🖱️'
    },
    {
      id: 3,
      name: 'Laptop Stand',
      category: 'Accessories',
      price: '$79.99',
      stock: 0,
      status: 'Out of Stock',
      sales: 156,
      revenue: '$7,800',
      image: '💻'
    },
    {
      id: 4,
      name: 'USB-C Hub',
      category: 'Electronics',
      price: '$89.99',
      stock: 23,
      status: 'Low Stock',
      sales: 143,
      revenue: '$4,290',
      image: '🔌'
    },
    {
      id: 5,
      name: 'Mechanical Keyboard',
      category: 'Electronics',
      price: '$129.99',
      stock: 67,
      status: 'In Stock',
      sales: 98,
      revenue: '$3,240',
      image: '⌨️'
    }
  ];

  return (
    <>
      <div className="flex justify-between items-center mb-8">
        <div>
          <h2 className="text-3xl font-bold text-gray-800 mb-2">Product Catalog</h2>
          <p className="text-gray-600">Manage your product inventory and listings</p>
        </div>
        <div className="flex items-center gap-3">
          <div className="flex items-center gap-2 bg-white px-4 py-2 rounded-lg border border-gray-200">
            <Search size={18} className="text-gray-500" />
            <input 
              type="text" 
              placeholder="Search products..." 
              className="bg-transparent text-sm font-medium text-gray-700 outline-none w-48"
            />
          </div>
          <button className="bg-blue-600 text-white px-4 py-2 rounded-lg font-medium hover:bg-blue-700 transition-colors flex items-center gap-2">
            <Plus size={18} />
            Add Product
          </button>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-4 gap-6 mb-8">
        <div className="bg-white rounded-xl p-6 border border-gray-200">
          <div className="flex items-center gap-3">
            <div className="w-12 h-12 bg-blue-100 rounded-lg flex items-center justify-center">
              <Package className="text-blue-600" size={24} />
            </div>
            <div>
              <p className="text-gray-600 text-sm">Total Products</p>
              <p className="text-2xl font-bold text-gray-800">128</p>
            </div>
          </div>
        </div>
        <div className="bg-white rounded-xl p-6 border border-gray-200">
          <div className="flex items-center gap-3">
            <div className="w-12 h-12 bg-green-100 rounded-lg flex items-center justify-center">
              <Tag className="text-green-600" size={24} />
            </div>
            <div>
              <p className="text-gray-600 text-sm">In Stock</p>
              <p className="text-2xl font-bold text-gray-800">89</p>
            </div>
          </div>
        </div>
        <div className="bg-white rounded-xl p-6 border border-gray-200">
          <div className="flex items-center gap-3">
            <div className="w-12 h-12 bg-orange-100 rounded-lg flex items-center justify-center">
              <Archive className="text-orange-600" size={24} />
            </div>
            <div>
              <p className="text-gray-600 text-sm">Low Stock</p>
              <p className="text-2xl font-bold text-gray-800">12</p>
            </div>
          </div>
        </div>
        <div className="bg-white rounded-xl p-6 border border-gray-200">
          <div className="flex items-center gap-3">
            <div className="w-12 h-12 bg-red-100 rounded-lg flex items-center justify-center">
              <ShoppingCart className="text-red-600" size={24} />
            </div>
            <div>
              <p className="text-gray-600 text-sm">Out of Stock</p>
              <p className="text-2xl font-bold text-gray-800">27</p>
            </div>
          </div>
        </div>
      </div>

      <div className="bg-white rounded-xl border border-gray-200 overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead>
              <tr className="border-b border-gray-200 bg-gray-50">
                <th className="text-left py-4 px-6 text-sm font-semibold text-gray-600">Product</th>
                <th className="text-left py-4 px-6 text-sm font-semibold text-gray-600">Category</th>
                <th className="text-left py-4 px-6 text-sm font-semibold text-gray-600">Price</th>
                <th className="text-left py-4 px-6 text-sm font-semibold text-gray-600">Stock</th>
                <th className="text-left py-4 px-6 text-sm font-semibold text-gray-600">Status</th>
                <th className="text-left py-4 px-6 text-sm font-semibold text-gray-600">Sales</th>
                <th className="text-left py-4 px-6 text-sm font-semibold text-gray-600">Revenue</th>
                <th className="text-left py-4 px-6 text-sm font-semibold text-gray-600">Actions</th>
              </tr>
            </thead>
            <tbody>
              {products.map((product) => (
                <tr key={product.id} className="border-b border-gray-100 hover:bg-gray-50 transition-colors">
                  <td className="py-4 px-6">
                    <div className="flex items-center gap-3">
                      <div className="w-12 h-12 bg-gray-100 rounded-lg flex items-center justify-center text-xl">
                        {product.image}
                      </div>
                      <div>
                        <p className="font-medium text-gray-800">{product.name}</p>
                        <p className="text-sm text-gray-500">SKU: PRD{product.id.toString().padStart(3, '0')}</p>
                      </div>
                    </div>
                  </td>
                  <td className="py-4 px-6 text-gray-700">{product.category}</td>
                  <td className="py-4 px-6 font-semibold text-gray-800">{product.price}</td>
                  <td className="py-4 px-6 text-gray-700">{product.stock}</td>
                  <td className="py-4 px-6">
                    <span className={`inline-flex items-center px-3 py-1 rounded-full text-xs font-medium ${
                      product.status === 'In Stock' 
                        ? 'bg-green-100 text-green-700'
                        : product.status === 'Low Stock'
                        ? 'bg-orange-100 text-orange-700'
                        : 'bg-red-100 text-red-700'
                    }`}>
                      {product.status}
                    </span>
                  </td>
                  <td className="py-4 px-6 text-gray-700">{product.sales}</td>
                  <td className="py-4 px-6 font-semibold text-gray-800">{product.revenue}</td>
                  <td className="py-4 px-6">
                    <div className="flex items-center gap-2">
                      <button className="p-2 hover:bg-blue-50 rounded-lg transition-colors text-blue-600">
                        <Eye size={16} />
                      </button>
                      <button className="p-2 hover:bg-green-50 rounded-lg transition-colors text-green-600">
                        <Edit size={16} />
                      </button>
                      <button className="p-2 hover:bg-red-50 rounded-lg transition-colors text-red-600">
                        <Trash2 size={16} />
                      </button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </>
  );
}