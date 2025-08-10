import { useContext } from 'react';
import { Link } from 'react-router-dom';
import { JobContext } from '../context/JobContext';

const Dashboard = () => {
  const { jobs } = useContext(JobContext);

  const getStatusColor = (status) => {
    switch (status) {
      case 'Applied':
        return 'bg-blue-100 text-blue-800';
      case 'Interviewing':
        return 'bg-yellow-100 text-yellow-800';
      case 'Offer':
        return 'bg-green-100 text-green-800';
      case 'Rejected':
        return 'bg-red-100 text-red-800';
      default:
        return 'bg-gray-100 text-gray-800';
    }
  };

  const exportJobs = () => {
    const dataStr = JSON.stringify(jobs, null, 2);
    const dataBlob = new Blob([dataStr], { type: 'application/json' });
    const url = URL.createObjectURL(dataBlob);
    const link = document.createElement('a');
    link.href = url;
    link.download = 'job-applications.json';
    link.click();
  };

  const importJobs = (event) => {
    const file = event.target.files[0];
    if (file) {
      const reader = new FileReader();
      reader.onload = (e) => {
        try {
          const importedJobs = JSON.parse(e.target.result);
          if (Array.isArray(importedJobs)) {
            localStorage.setItem('jobs', JSON.stringify(importedJobs));
            window.location.reload();
          } else {
            alert('Invalid file format. Please select a valid JSON file.');
          }
        } catch (error) {
          alert('Error reading file. Please select a valid JSON file.');
        }
      };
      reader.readAsText(file);
    }
  };

  return (
    <div className="max-w-6xl mx-auto">
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center mb-8 gap-4">
        <div>
          <h1 className="text-4xl font-bold bg-gradient-to-r from-blue-600 to-indigo-600 bg-clip-text text-transparent">
            📋 Job Applications Dashboard
          </h1>
          <p className="text-gray-600 mt-2">Track and manage your career opportunities</p>
        </div>
        <div className="flex flex-col sm:flex-row gap-3">
          <button
            onClick={exportJobs}
            disabled={jobs.length === 0}
            className="px-5 py-2.5 bg-gradient-to-r from-green-500 to-emerald-600 text-white rounded-lg hover:from-green-600 hover:to-emerald-700 disabled:from-gray-400 disabled:to-gray-500 disabled:cursor-not-allowed transition-all duration-200 shadow-lg hover:shadow-xl transform hover:-translate-y-0.5 flex items-center justify-center gap-2"
          >
            📤 Export Jobs
          </button>
          <label className="px-5 py-2.5 bg-gradient-to-r from-purple-500 to-purple-600 text-white rounded-lg hover:from-purple-600 hover:to-purple-700 cursor-pointer transition-all duration-200 shadow-lg hover:shadow-xl transform hover:-translate-y-0.5 flex items-center justify-center gap-2">
            📥 Import Jobs
            <input
              type="file"
              accept=".json"
              onChange={importJobs}
              className="hidden"
            />
          </label>
          <Link
            to="/job-tracker/add-job"
            className="px-5 py-2.5 bg-gradient-to-r from-blue-500 to-blue-600 text-white rounded-lg hover:from-blue-600 hover:to-blue-700 transition-all duration-200 shadow-lg hover:shadow-xl transform hover:-translate-y-0.5 text-center flex items-center justify-center gap-2"
          >
            ✨ Add New Job
          </Link>
        </div>
      </div>

      {jobs.length === 0 ? (
        <div className="text-center py-16">
          <div className="text-8xl mb-6">💼</div>
          <div className="text-gray-500 text-xl mb-6">No job applications yet</div>
          <p className="text-gray-400 mb-8">Start tracking your career journey today!</p>
          <Link
            to="/job-tracker/add-job"
            className="inline-flex items-center gap-3 px-8 py-4 bg-gradient-to-r from-blue-500 to-blue-600 text-white rounded-xl hover:from-blue-600 hover:to-blue-700 transition-all duration-200 shadow-lg hover:shadow-xl transform hover:-translate-y-1 text-lg font-medium"
          >
            🚀 Add Your First Job Application
          </Link>
        </div>
      ) : (
        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {jobs.map((job) => (
            <Link
              key={job.id}
              to={`/job-tracker/job/${job.id}`}
              className="group block bg-white/80 backdrop-blur-sm rounded-xl shadow-lg hover:shadow-2xl transition-all duration-300 p-6 border border-white/50 hover:border-blue-200 transform hover:-translate-y-2"
            >
              <div className="flex justify-between items-start mb-4">
                <h3 className="text-lg font-bold text-gray-900 truncate group-hover:text-blue-600 transition-colors">
                  {job.jobTitle}
                </h3>
                <span
                  className={`px-3 py-1 text-xs font-semibold rounded-full shadow-sm ${getStatusColor(
                    job.status
                  )}`}
                >
                  {job.status}
                </span>
              </div>
              <div className="space-y-3">
                <p className="text-gray-700 font-semibold text-base flex items-center gap-2">
                  🏢 {job.companyName}
                </p>
                <p className="text-gray-500 text-sm flex items-center gap-2">
                  📅 Applied: {new Date(job.applicationDate).toLocaleDateString()}
                </p>
                {job.notes && (
                  <p className="text-gray-600 text-sm mt-3 line-clamp-2 bg-gray-50 p-3 rounded-lg">
                    💭 {job.notes}
                  </p>
                )}
              </div>
            </Link>
          ))}
        </div>
      )}
    </div>
  );
};

export default Dashboard;
