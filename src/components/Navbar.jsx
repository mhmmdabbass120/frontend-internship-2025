import { Link, useLocation } from 'react-router-dom';

const Navbar = () => {
  const location = useLocation();

  const isActive = (path) => {
    return location.pathname === path;
  };

  return (
    <nav className="bg-gradient-to-r from-blue-600 via-blue-700 to-indigo-700 shadow-xl border-b border-blue-500/20">
      <div className="container mx-auto px-4">
        <div className="flex justify-between items-center py-4">
          <Link to="/job-tracker" className="flex items-center space-x-3 text-white text-xl font-bold hover:text-blue-100 transition-colors">
            <div className="w-8 h-8 bg-white/20 rounded-lg flex items-center justify-center backdrop-blur-sm">
              <svg className="w-5 h-5 text-white" fill="currentColor" viewBox="0 0 20 20">
                <path fillRule="evenodd" d="M6 6V5a3 3 0 013-3h2a3 3 0 013 3v1h2a2 2 0 012 2v6a2 2 0 01-2 2H4a2 2 0 01-2-2V8a2 2 0 012-2h2zm4-3a1 1 0 00-1 1v1h2V4a1 1 0 00-1-1zM4 9v6h12V9H4z" clipRule="evenodd" />
              </svg>
            </div>
            <span className="bg-gradient-to-r from-white to-blue-100 bg-clip-text text-transparent">
              Job Application Tracker
            </span>
          </Link>
                            <div className="flex space-x-2">
                    <Link
                      to="/"
                      className="px-4 py-2 rounded-lg text-sm font-medium transition-all duration-200 text-blue-100 hover:bg-white/10 hover:text-white hover:backdrop-blur-sm"
                    >
                      ← Back to Projects
                    </Link>
            <Link
              to="/job-tracker"
              className={`px-4 py-2 rounded-lg text-sm font-medium transition-all duration-200 ${
                isActive('/job-tracker') 
                  ? 'bg-white/20 text-white shadow-lg backdrop-blur-sm border border-white/30' 
                  : 'text-blue-100 hover:bg-white/10 hover:text-white hover:backdrop-blur-sm'
              }`}
            >
              📊 Dashboard
            </Link>
            <Link
              to="/job-tracker/add-job"
              className={`px-4 py-2 rounded-lg text-sm font-medium transition-all duration-200 ${
                isActive('/job-tracker/add-job') 
                  ? 'bg-white/20 text-white shadow-lg backdrop-blur-sm border border-white/30' 
                  : 'text-blue-100 hover:bg-white/10 hover:text-white hover:backdrop-blur-sm'
              }`}
            >
              ➕ Add Job
            </Link>
          </div>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
