import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, PieChart, Pie, Cell } from 'recharts';
import { DollarSign, FolderOpen, Clock, TrendingUp, Calendar, CheckCircle } from 'lucide-react';

const Overview = () => {
  // Mock data for charts
  const monthlyEarnings = [
    { month: 'Jan', earnings: 4500 },
    { month: 'Feb', earnings: 3200 },
    { month: 'Mar', earnings: 5800 },
    { month: 'Apr', earnings: 4200 },
    { month: 'May', earnings: 6100 },
    { month: 'Jun', earnings: 5500 },
  ];

  const taskTypes = [
    { name: 'Web Development', value: 45, color: '#8B5CF6' },
    { name: 'UI/UX Design', value: 30, color: '#EC4899' },
    { name: 'Consulting', value: 15, color: '#06B6D4' },
    { name: 'Maintenance', value: 10, color: '#10B981' },
  ];

  const recentActivities = [
    { id: 1, action: 'Completed project "E-commerce Dashboard"', time: '2 hours ago', type: 'completed' },
    { id: 2, action: 'Received payment from TechCorp ($2,500)', time: '5 hours ago', type: 'payment' },
    { id: 3, action: 'Started new project "Mobile App Design"', time: '1 day ago', type: 'started' },
    { id: 4, action: 'Client meeting scheduled for tomorrow', time: '1 day ago', type: 'meeting' },
    { id: 5, action: 'Submitted proposal for "Blog Platform"', time: '2 days ago', type: 'proposal' },
  ];

  const stats = [
    {
      title: 'Total Earnings',
      value: '$28,450',
      change: '+12.5%',
      changeType: 'positive',
      icon: DollarSign,
      color: 'bg-green-500'
    },
    {
      title: 'Active Projects',
      value: '8',
      change: '+2',
      changeType: 'positive',
      icon: FolderOpen,
      color: 'bg-blue-500'
    },
    {
      title: 'Tasks Due',
      value: '12',
      change: '-3',
      changeType: 'negative',
      icon: Clock,
      color: 'bg-yellow-500'
    },
    {
      title: 'This Month',
      value: '$5,500',
      change: '+8.2%',
      changeType: 'positive',
      icon: TrendingUp,
      color: 'bg-purple-500'
    }
  ];

  return (
    <div className="space-y-6">
      {/* Page Header */}
      <div>
        <h1 className="text-3xl font-bold text-gray-900">Dashboard Overview</h1>
        <p className="text-gray-600 mt-2">Welcome back! Here's what's happening with your freelance business.</p>
      </div>

      {/* Stats Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {stats.map((stat, index) => {
          const Icon = stat.icon;
          return (
            <div key={index} className="bg-white rounded-xl shadow-sm border border-gray-200 p-6 hover:shadow-md transition-shadow">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm font-medium text-gray-600">{stat.title}</p>
                  <p className="text-2xl font-bold text-gray-900 mt-2">{stat.value}</p>
                  <p className={`text-sm mt-2 flex items-center gap-1 ${
                    stat.changeType === 'positive' ? 'text-green-600' : 'text-red-600'
                  }`}>
                    <TrendingUp className={`w-4 h-4 ${stat.changeType === 'negative' ? 'rotate-180' : ''}`} />
                    {stat.change} from last month
                  </p>
                </div>
                <div className={`${stat.color} p-3 rounded-lg`}>
                  <Icon className="w-6 h-6 text-white" />
                </div>
              </div>
            </div>
          );
        })}
      </div>

      {/* Charts Section */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Monthly Earnings Chart */}
        <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
          <h3 className="text-lg font-semibold text-gray-900 mb-6">Monthly Earnings</h3>
          <ResponsiveContainer width="100%" height={300}>
            <BarChart data={monthlyEarnings}>
              <CartesianGrid strokeDasharray="3 3" stroke="#f0f0f0" />
              <XAxis dataKey="month" stroke="#6b7280" />
              <YAxis stroke="#6b7280" />
              <Tooltip 
                formatter={(value) => [`$${value}`, 'Earnings']}
                labelStyle={{ color: '#374151' }}
                contentStyle={{ backgroundColor: '#f9fafb', border: '1px solid #e5e7eb' }}
              />
              <Bar dataKey="earnings" fill="#8B5CF6" radius={[4, 4, 0, 0]} />
            </BarChart>
          </ResponsiveContainer>
        </div>

        {/* Task Types Pie Chart */}
        <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
          <h3 className="text-lg font-semibold text-gray-900 mb-6">Project Types Distribution</h3>
          <ResponsiveContainer width="100%" height={300}>
            <PieChart>
              <Pie
                data={taskTypes}
                cx="50%"
                cy="50%"
                innerRadius={60}
                outerRadius={100}
                dataKey="value"
                label={({ name, percent }) => `${name}: ${(percent * 100).toFixed(0)}%`}
              >
                {taskTypes.map((entry, index) => (
                  <Cell key={`cell-${index}`} fill={entry.color} />
                ))}
              </Pie>
              <Tooltip formatter={(value) => [`${value}%`, 'Percentage']} />
            </PieChart>
          </ResponsiveContainer>
        </div>
      </div>

      {/* Recent Activities */}
      <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
        <div className="flex items-center justify-between mb-6">
          <h3 className="text-lg font-semibold text-gray-900">Recent Activities</h3>
          <button className="text-purple-600 hover:text-purple-700 font-medium text-sm">
            View all
          </button>
        </div>
        <div className="space-y-4">
          {recentActivities.map((activity) => (
            <div key={activity.id} className="flex items-start gap-4 p-4 hover:bg-gray-50 rounded-lg transition-colors">
              <div className={`w-2 h-2 rounded-full mt-2 ${
                activity.type === 'completed' ? 'bg-green-500' :
                activity.type === 'payment' ? 'bg-blue-500' :
                activity.type === 'started' ? 'bg-purple-500' :
                activity.type === 'meeting' ? 'bg-yellow-500' :
                'bg-gray-500'
              }`}></div>
              <div className="flex-1">
                <p className="text-gray-900">{activity.action}</p>
                <p className="text-sm text-gray-500 mt-1">{activity.time}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default Overview;
