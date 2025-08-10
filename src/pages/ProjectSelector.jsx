import { Link } from 'react-router-dom';

const ProjectSelector = () => {
  const projects = [
    {
      id: 'job-tracker',
      title: '💼 Job Application Tracker',
      description: 'Track and manage your career opportunities with a beautiful, modern interface',
      path: '/job-tracker',
      gradient: 'from-blue-500 to-indigo-600',
      features: ['Add & Edit Applications', 'Status Tracking', 'Export/Import Data', 'Responsive Design']
    },
    {
      id: 'weather-dashboard',
      title: '🌤️ Weather Dashboard',
      description: 'Real-time weather data with forecasts for multiple cities worldwide',
      path: '/weather',
      gradient: 'from-sky-400 to-blue-600',
      features: ['Real-time Weather', '3-Day Forecasts', 'City Search', 'Current Location']
    },
    {
      id: 'freelance-dashboard',
      title: '👨‍💼 Freelance Dashboard',
      description: 'Complete admin dashboard for freelancers to manage projects, earnings, and profile',
      path: '/dashboard',
      gradient: 'from-purple-500 to-pink-600',
      features: ['Project Management', 'Earnings Charts', 'Activity Tracking', 'Profile Settings']
    },
    {
      id: 'blog-homepage',
      title: '📝 Personal Blog Homepage',
      description: 'Beautiful blog interface with post cards, category filtering, and search functionality',
      path: '/blog',
      gradient: 'from-indigo-500 to-purple-600',
      features: ['Post Cards Layout', 'Category Filtering', 'Search Posts', 'Pagination System']
    },
    {
      id: 'taskflow-landing',
      title: '✅ TaskFlow Landing Page',
      description: 'One-page website for TaskFlow app with hero, features, testimonials, and pricing',
      path: '/taskflow',
      gradient: 'from-green-500 to-blue-600',
      features: ['Hero Section', 'Feature Showcase', 'Customer Testimonials', 'Pricing Plans']
    },
    {
      id: 'codesync-landing',
      title: '💻 CodeSync Tech Landing',
      description: 'Modern SaaS landing page with dark/light mode toggle, responsive design, and scroll animations',
      path: '/codesync',
      gradient: 'from-cyan-500 to-blue-600',
      features: ['Dark/Light Mode', 'Scroll Animations', 'Modern Design', 'Tech Product Focus']
    }
  ];

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 via-blue-50 to-indigo-100 py-12 px-4">
      <div className="max-w-6xl mx-auto">
        <div className="text-center mb-12">
          <h1 className="text-5xl font-bold bg-gradient-to-r from-blue-600 to-indigo-600 bg-clip-text text-transparent mb-4">
            🚀 Project Showcase
          </h1>
          <p className="text-xl text-gray-600 max-w-2xl mx-auto">
            Choose from our collection of modern web applications built with cutting-edge technologies
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8 max-w-6xl mx-auto">
          {projects.map((project) => (
            <Link
              key={project.id}
              to={project.path}
              className="group block bg-white/80 backdrop-blur-sm rounded-2xl shadow-xl hover:shadow-2xl transition-all duration-300 p-8 border border-white/50 hover:border-blue-200 transform hover:-translate-y-4"
            >
              <div className={`w-16 h-16 bg-gradient-to-r ${project.gradient} rounded-xl flex items-center justify-center mb-6 group-hover:scale-110 transition-transform duration-300`}>
                <span className="text-2xl text-white font-bold">
                  {project.title.split(' ')[0]}
                </span>
              </div>
              
              <h3 className="text-2xl font-bold text-gray-900 mb-3 group-hover:text-blue-600 transition-colors">
                {project.title}
              </h3>
              
              <p className="text-gray-600 mb-6 leading-relaxed">
                {project.description}
              </p>
              
              <div className="space-y-2 mb-6">
                {project.features.map((feature, index) => (
                  <div key={index} className="flex items-center gap-2 text-sm text-gray-500">
                    <div className="w-1.5 h-1.5 bg-blue-500 rounded-full"></div>
                    {feature}
                  </div>
                ))}
              </div>
              
              <div className={`inline-flex items-center gap-2 px-6 py-3 bg-gradient-to-r ${project.gradient} text-white rounded-lg font-medium group-hover:shadow-lg transition-all duration-200`}>
                Launch Project
                <svg className="w-4 h-4 group-hover:translate-x-1 transition-transform" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                </svg>
              </div>
            </Link>
          ))}
        </div>

        <div className="text-center mt-12">
          <div className="inline-flex items-center gap-2 px-6 py-3 bg-white/60 backdrop-blur-sm rounded-full border border-white/80 text-gray-600">
            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 10V3L4 14h7v7l9-11h-7z" />
            </svg>
            Built with React, Tailwind CSS & Modern APIs
          </div>
        </div>
      </div>
    </div>
  );
};

export default ProjectSelector;
