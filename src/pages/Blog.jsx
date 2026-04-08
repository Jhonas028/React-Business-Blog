import { useState, useMemo } from 'react';
import { Search, X, FileX } from 'lucide-react';
import BlogCard from '../components/BlogCard';
import blogs from '../data/blogs.json';

const categories = ['All', 'Technology', 'Sustainability', 'Workplace', 'Finance', 'Operations', 'Marketing', 'Healthcare', 'Governance'];

export default function Blog() {
  const [search, setSearch] = useState('');
  const [activeCategory, setActiveCategory] = useState('All');

  const filtered = useMemo(() => {
    return blogs.filter((blog) => {
      const matchesCategory = activeCategory === 'All' || blog.category === activeCategory;
      const matchesSearch =
        search === '' ||
        blog.title.toLowerCase().includes(search.toLowerCase()) ||
        blog.author.toLowerCase().includes(search.toLowerCase()) ||
        blog.excerpt.toLowerCase().includes(search.toLowerCase());
      return matchesCategory && matchesSearch;
    });
  }, [search, activeCategory]);

  const clearFilters = () => {
    setSearch('');
    setActiveCategory('All');
  };

  return (
    <div className="pt-16">

      {/* Header */}
      <section className="bg-bg py-12">
        <div className="container-main">
          <div className="flex items-center gap-2 text-primary text-xs font-semibold uppercase tracking-widest mb-3">
            <span>📖</span> Business Insights
          </div>
          <h1 className="text-4xl font-bold text-text-main mb-3">Latest Articles & Analysis</h1>
          <p className="text-text-muted text-sm max-w-lg">
            Explore our collection of in-depth business articles, market analysis, and industry trends from leading experts.
          </p>
        </div>
      </section>

      {/* Search & Filter */}
      <section className="bg-bg-soft py-6">
        <div className="container-main">
          <div className="bg-white rounded-2xl border border-border p-6 shadow-sm">

            {/* Search Input */}
            <div className="relative mb-4">
              <Search size={16} className="absolute left-3 top-1/2 -translate-y-1/2 text-text-light" />
              <input
                type="text"
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                placeholder="Search by title, author, or keywords..."
                className="w-full pl-9 pr-9 py-2.5 text-sm border border-border rounded-lg focus:outline-none focus:border-primary transition-colors"
              />
              {search && (
                <button
                  onClick={() => setSearch('')}
                  className="absolute right-3 top-1/2 -translate-y-1/2 text-text-light hover:text-text-main"
                >
                  <X size={15} />
                </button>
              )}
            </div>

            {/* Category Pills */}
            <div className="flex flex-wrap gap-2 mb-4">
              {categories.map((cat) => (
                <button
                  key={cat}
                  onClick={() => setActiveCategory(cat)}
                  className={`px-3 py-1 rounded-full text-xs font-medium transition-colors duration-200 ${
                    activeCategory === cat
                      ? 'bg-primary text-white'
                      : 'bg-bg-section text-text-muted hover:bg-primary/10 hover:text-primary'
                  }`}
                >
                  {cat}
                </button>
              ))}
            </div>

            {/* Count */}
            <p className="text-xs text-text-muted text-center">
              Showing {filtered.length} of {blogs.length} articles
            </p>
          </div>
        </div>
      </section>

      {/* Articles Grid / Empty State */}
      <section className="bg-bg-soft pb-16">
        <div className="container-main">
          {filtered.length > 0 ? (
            <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-6">
              {filtered.map((blog) => (
                <BlogCard key={blog.id} blog={blog} />
              ))}
            </div>
          ) : (
            <div className="bg-white rounded-2xl border border-border p-16 text-center shadow-sm">
              <FileX size={40} className="text-text-light mx-auto mb-4" />
              <h3 className="font-bold text-text-main text-lg mb-2">No blogs found</h3>
              <p className="text-sm text-text-muted mb-6">
                We couldn't find any articles matching "{search}"
              </p>
              <button
                onClick={clearFilters}
                className="px-5 py-2 bg-primary text-white text-sm font-semibold rounded-full hover:bg-primary-dark transition-colors"
              >
                Clear Filters
              </button>
            </div>
          )}
        </div>
      </section>

    </div>
  );
}