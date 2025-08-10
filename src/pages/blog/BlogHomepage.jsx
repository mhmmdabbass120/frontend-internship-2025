import { useState, useMemo } from 'react';
import { Link } from 'react-router-dom';

const BlogHomepage = () => {
  const [selectedCategory, setSelectedCategory] = useState('All');
  const [searchTerm, setSearchTerm] = useState('');
  const [currentPage, setCurrentPage] = useState(1);
  const postsPerPage = 6;

  // Mock blog data
  const blogPosts = [
    {
      id: 1,
      title: "Getting Started with React Hooks",
      description: "Learn how to use React Hooks to build powerful and efficient components with state management and side effects.",
      category: "Tech",
      date: "2024-01-15",
      image: "https://picsum.photos/400/250?random=1",
      readTime: "5 min read"
    },
    {
      id: 2,
      title: "My Trip to Tokyo: A Tech Lover's Paradise",
      description: "Exploring the vibrant tech scene in Tokyo, from robot cafes to cutting-edge electronics districts.",
      category: "Travel",
      date: "2024-01-12",
      image: "https://picsum.photos/400/250?random=2",
      readTime: "8 min read"
    },
    {
      id: 3,
      title: "Building Responsive UIs with Tailwind CSS",
      description: "A comprehensive guide to creating beautiful, responsive user interfaces using Tailwind CSS utility classes.",
      category: "Tech",
      date: "2024-01-10",
      image: "https://picsum.photos/400/250?random=3",
      readTime: "6 min read"
    },
    {
      id: 4,
      title: "The Best Ramen Spots in San Francisco",
      description: "A foodie's guide to the most authentic and delicious ramen restaurants in the Bay Area.",
      category: "Food",
      date: "2024-01-08",
      image: "https://picsum.photos/400/250?random=4",
      readTime: "4 min read"
    },
    {
      id: 5,
      title: "JavaScript ES6+ Features You Should Know",
      description: "Explore modern JavaScript features that will make your code more efficient and readable.",
      category: "Tech",
      date: "2024-01-05",
      image: "https://picsum.photos/400/250?random=5",
      readTime: "7 min read"
    },
    {
      id: 6,
      title: "Backpacking Through Southeast Asia",
      description: "Tips and experiences from a month-long backpacking adventure through Thailand, Vietnam, and Cambodia.",
      category: "Travel",
      date: "2024-01-03",
      image: "https://picsum.photos/400/250?random=6",
      readTime: "10 min read"
    },
    {
      id: 7,
      title: "Mastering the Art of Sourdough Bread",
      description: "From starter to perfect loaf - everything you need to know about baking delicious sourdough bread at home.",
      category: "Food",
      date: "2024-01-01",
      image: "https://picsum.photos/400/250?random=7",
      readTime: "12 min read"
    },
    {
      id: 8,
      title: "Building Full-Stack Apps with Node.js",
      description: "Learn how to create complete web applications using Node.js, Express, and modern databases.",
      category: "Tech",
      date: "2023-12-28",
      image: "https://picsum.photos/400/250?random=8",
      readTime: "9 min read"
    },
    {
      id: 9,
      title: "Hidden Gems of European Capitals",
      description: "Discover lesser-known attractions and local favorites in Paris, Berlin, and Amsterdam.",
      category: "Travel",
      date: "2023-12-25",
      image: "https://picsum.photos/400/250?random=9",
      readTime: "6 min read"
    },
    {
      id: 10,
      title: "Plant-Based Cooking for Beginners",
      description: "Simple, delicious plant-based recipes that will transform your kitchen and health.",
      category: "Food",
      date: "2023-12-22",
      image: "https://picsum.photos/400/250?random=10",
      readTime: "5 min read"
    }
  ];

  const categories = ['All', 'Tech', 'Travel', 'Food'];

  // Filter and search logic
  const filteredPosts = useMemo(() => {
    let filtered = blogPosts;

    // Filter by category
    if (selectedCategory !== 'All') {
      filtered = filtered.filter(post => post.category === selectedCategory);
    }

    // Filter by search term
    if (searchTerm) {
      filtered = filtered.filter(post =>
        post.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
        post.description.toLowerCase().includes(searchTerm.toLowerCase())
      );
    }

    return filtered;
  }, [selectedCategory, searchTerm]);

  // Pagination logic
  const totalPages = Math.ceil(filteredPosts.length / postsPerPage);
  const startIndex = (currentPage - 1) * postsPerPage;
  const currentPosts = filteredPosts.slice(startIndex, startIndex + postsPerPage);

  // Reset to page 1 when filters change
  useMemo(() => {
    setCurrentPage(1);
  }, [selectedCategory, searchTerm]);

  const formatDate = (dateString) => {
    return new Date(dateString).toLocaleDateString('en-US', {
      year: 'numeric',
      month: 'long',
      day: 'numeric'
    });
  };

  const getCategoryColor = (category) => {
    const colors = {
      Tech: 'bg-blue-100 text-blue-800',
      Travel: 'bg-green-100 text-green-800',
      Food: 'bg-orange-100 text-orange-800'
    };
    return colors[category] || 'bg-gray-100 text-gray-800';
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-50 via-white to-gray-100">
      {/* Header */}
      <header className="bg-white shadow-sm border-b border-gray-200 sticky top-0 z-10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center py-6">
            <div className="flex items-center gap-4">
              <Link
                to="/"
                className="flex items-center gap-2 text-gray-600 hover:text-indigo-600 hover:bg-gray-50 px-3 py-2 rounded-lg transition-all duration-200"
              >
                <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 19l-7-7m0 0l7-7m-7 7h18" />
                </svg>
                <span className="font-medium">Back to Projects</span>
              </Link>
              <div className="h-6 w-px bg-gray-300"></div>
              <h1 className="text-2xl font-bold bg-gradient-to-r from-indigo-600 to-purple-600 bg-clip-text text-transparent">
                📝 My Personal Blog
              </h1>
            </div>
            <p className="text-gray-600 hidden sm:block">Sharing thoughts on tech, travel & food</p>
          </div>
        </div>
      </header>

      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Search and Filter Section */}
        <div className="mb-8">
          <div className="flex flex-col sm:flex-row gap-4 items-center justify-between">
            {/* Search Bar */}
            <div className="relative w-full sm:w-96">
              <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                <svg className="h-5 w-5 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
                </svg>
              </div>
              <input
                type="text"
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                placeholder="Search posts..."
                className="block w-full pl-10 pr-3 py-3 border border-gray-200 rounded-lg leading-5 bg-white placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 shadow-sm"
              />
            </div>

            {/* Category Filter */}
            <div className="flex gap-2">
              {categories.map((category) => (
                <button
                  key={category}
                  onClick={() => setSelectedCategory(category)}
                  className={`px-4 py-2 rounded-lg font-medium transition-all duration-200 ${
                    selectedCategory === category
                      ? 'bg-indigo-600 text-white shadow-lg'
                      : 'bg-white text-gray-700 hover:bg-indigo-50 hover:text-indigo-600 border border-gray-200'
                  }`}
                >
                  {category}
                </button>
              ))}
            </div>
          </div>

          {/* Results Info */}
          <div className="mt-4 flex items-center justify-between text-sm text-gray-600">
            <p>
              Showing {currentPosts.length} of {filteredPosts.length} posts
              {selectedCategory !== 'All' && ` in ${selectedCategory}`}
              {searchTerm && ` matching "${searchTerm}"`}
            </p>
            {totalPages > 1 && (
              <p>Page {currentPage} of {totalPages}</p>
            )}
          </div>
        </div>

        {/* Blog Posts Grid */}
        {currentPosts.length > 0 ? (
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6 mb-8">
            {currentPosts.map((post) => (
              <article
                key={post.id}
                className="bg-white rounded-xl shadow-lg hover:shadow-xl transition-all duration-300 overflow-hidden group cursor-pointer transform hover:-translate-y-1"
              >
                {/* Post Image */}
                <div className="aspect-w-16 aspect-h-9 bg-gray-200 overflow-hidden">
                  <img
                    src={post.image}
                    alt={post.title}
                    className="w-full h-48 object-cover group-hover:scale-105 transition-transform duration-300"
                  />
                </div>

                {/* Post Content */}
                <div className="p-6">
                  {/* Category and Date */}
                  <div className="flex items-center justify-between mb-3">
                    <span className={`px-3 py-1 rounded-full text-xs font-medium ${getCategoryColor(post.category)}`}>
                      {post.category}
                    </span>
                    <span className="text-xs text-gray-500">{post.readTime}</span>
                  </div>

                  {/* Title */}
                  <h2 className="text-xl font-bold text-gray-900 mb-2 group-hover:text-indigo-600 transition-colors line-clamp-2">
                    {post.title}
                  </h2>

                  {/* Description */}
                  <p className="text-gray-600 text-sm mb-4 line-clamp-3">
                    {post.description}
                  </p>

                  {/* Date */}
                  <div className="flex items-center text-xs text-gray-500">
                    <svg className="w-4 h-4 mr-1" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z" />
                    </svg>
                    {formatDate(post.date)}
                  </div>
                </div>
              </article>
            ))}
          </div>
        ) : (
          <div className="text-center py-12">
            <div className="text-6xl mb-4">📄</div>
            <h3 className="text-xl font-semibold text-gray-900 mb-2">No posts found</h3>
            <p className="text-gray-600 mb-6">
              {searchTerm 
                ? `No posts match "${searchTerm}"`
                : `No posts in ${selectedCategory} category`
              }
            </p>
            <button
              onClick={() => {
                setSearchTerm('');
                setSelectedCategory('All');
              }}
              className="px-6 py-3 bg-indigo-600 text-white rounded-lg hover:bg-indigo-700 transition-colors"
            >
              Clear Filters
            </button>
          </div>
        )}

        {/* Pagination */}
        {totalPages > 1 && (
          <div className="flex justify-center items-center gap-2">
            <button
              onClick={() => setCurrentPage(prev => Math.max(prev - 1, 1))}
              disabled={currentPage === 1}
              className="px-4 py-2 text-sm font-medium text-gray-700 bg-white border border-gray-300 rounded-lg hover:bg-gray-50 disabled:opacity-50 disabled:cursor-not-allowed"
            >
              Previous
            </button>
            
            {[...Array(totalPages)].map((_, index) => {
              const pageNum = index + 1;
              return (
                <button
                  key={pageNum}
                  onClick={() => setCurrentPage(pageNum)}
                  className={`px-4 py-2 text-sm font-medium rounded-lg transition-colors ${
                    currentPage === pageNum
                      ? 'bg-indigo-600 text-white'
                      : 'text-gray-700 bg-white border border-gray-300 hover:bg-gray-50'
                  }`}
                >
                  {pageNum}
                </button>
              );
            })}
            
            <button
              onClick={() => setCurrentPage(prev => Math.min(prev + 1, totalPages))}
              disabled={currentPage === totalPages}
              className="px-4 py-2 text-sm font-medium text-gray-700 bg-white border border-gray-300 rounded-lg hover:bg-gray-50 disabled:opacity-50 disabled:cursor-not-allowed"
            >
              Next
            </button>
          </div>
        )}
      </main>
    </div>
  );
};

export default BlogHomepage;
