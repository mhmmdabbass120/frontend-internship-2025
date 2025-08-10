import { Routes, Route, useLocation } from 'react-router-dom'
import Navbar from './components/Navbar'
import Dashboard from './pages/Dashboard'
import AddJob from './pages/AddJob'
import JobDetails from './pages/JobDetails'
import ProjectSelector from './pages/ProjectSelector'
import WeatherDashboard from './pages/weather/WeatherDashboard'
import DashboardLayout from './components/dashboard/DashboardLayout'
import Overview from './pages/dashboard/Overview'
import Projects from './pages/dashboard/Projects'
import Profile from './pages/dashboard/Profile'
import BlogHomepage from './pages/blog/BlogHomepage'
import TaskFlowLanding from './pages/taskflow/TaskFlowLanding'
import CodeSyncLanding from './pages/codesync/CodeSyncLanding'

function App() {
  const location = useLocation();
  const isJobTracker = location.pathname.startsWith('/job-tracker');
  const isWeather = location.pathname.startsWith('/weather');
  const isDashboard = location.pathname.startsWith('/dashboard');
  const showNavbar = isJobTracker;

  if (isDashboard) {
    return (
      <Routes>
        <Route path="/dashboard" element={<DashboardLayout><Overview /></DashboardLayout>} />
        <Route path="/dashboard/projects" element={<DashboardLayout><Projects /></DashboardLayout>} />
        <Route path="/dashboard/profile" element={<DashboardLayout><Profile /></DashboardLayout>} />
      </Routes>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 via-blue-50 to-indigo-100">
      {showNavbar && <Navbar />}
      <main className={showNavbar ? "container mx-auto px-4 py-8" : ""}>
                        <Routes>
                  <Route path="/" element={<ProjectSelector />} />
                  <Route path="/job-tracker" element={<Dashboard />} />
                  <Route path="/job-tracker/add-job" element={<AddJob />} />
                  <Route path="/job-tracker/job/:id" element={<JobDetails />} />
                  <Route path="/weather" element={<WeatherDashboard />} />
                  <Route path="/blog" element={<BlogHomepage />} />
                  <Route path="/taskflow" element={<TaskFlowLanding />} />
                  <Route path="/codesync" element={<CodeSyncLanding />} />
                </Routes>
      </main>
    </div>
  )
}

export default App
