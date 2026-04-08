import { Link } from 'react-router-dom';
import { ArrowRight, ChevronRight, Mail } from 'lucide-react';
import BlogCard from '../components/BlogCard';
import BusinessCard from '../components/BusinessCard';
import blogs from '../data/blogs.json';
import businesses from '../data/business.json';

const featuredBlogs = blogs.filter((b) => b.featured);
const featuredBusinesses = businesses.filter((b) => b.featured);
const topPerformers = businesses.filter((b) => !b.featured);

export default function Home() {
  return (
    <div className="pt-16">

      {/* Hero */}
      <section className="bg-gradient-to-br from-blue-900 via-blue-700 to-blue-500 text-white py-24">
        <div className="container-main">
          <p className="text-blue-200 text-sm font-medium uppercase tracking-widest mb-4">
            — Sponsored Insights
          </p>
          <h1 className="text-4xl md:text-5xl font-bold leading-tight mb-4 max-w-xl">
            Discover Industry Leaders & Market Trends
          </h1>
          <p className="text-blue-100 text-sm leading-relaxed max-w-md mb-8">
            Explore in-depth analysis of Fortune 500 companies, emerging startups, and the strategies driving global business success.
          </p>
          <div className="flex flex-wrap gap-3">
            <Link
              to="/blog"
              className="px-5 py-2.5 bg-white text-primary font-semibold text-sm rounded-full hover:bg-blue-50 transition-colors"
            >
              Read Articles
            </Link>
            <Link
              to="/contact"
              className="px-5 py-2.5 border border-white/40 text-white font-semibold text-sm rounded-full hover:bg-white/10 transition-colors"
            >
              Get in Touch
            </Link>
          </div>
        </div>
      </section>

      {/* Featured Stories */}
      <section className="py-16 bg-bg">
        <div className="container-main">
          <div className="flex items-center gap-2 mb-6">
            <span className="w-1 h-5 bg-primary rounded-full" />
            <h2 className="text-lg font-bold text-text-main">Featured Stories</h2>
          </div>
          <div className="flex flex-col gap-2 divide-y divide-border">
            {featuredBlogs.map((blog) => (
              <BlogCard key={blog.id} blog={blog} variant="featured" />
            ))}
          </div>
        </div>
      </section>

      {/* Featured Businesses */}
      <section className="py-16 bg-bg-soft">
        <div className="container-main">
          <div className="text-center mb-10">
            <h2 className="text-2xl font-bold text-text-main mb-2">Featured Businesses</h2>
            <p className="text-sm text-text-muted">Leading companies shaping industries and driving innovation across sectors.</p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {featuredBusinesses.map((biz) => (
              <BusinessCard key={biz.id} business={biz} />
            ))}
          </div>
          <div className="text-center mt-8">
            <Link
              to="/blog"
              className="inline-flex items-center gap-2 text-sm text-primary font-semibold hover:gap-3 transition-all"
            >
              View All Businesses <ChevronRight size={16} />
            </Link>
          </div>
        </div>
      </section>

      {/* More Top Performers */}
      <section className="py-16 bg-bg">
        <div className="container-main">
          <h2 className="text-2xl font-bold text-text-main mb-8">More Top Performers</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {topPerformers.map((biz) => (
              <BusinessCard key={biz.id} business={biz} />
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-20 bg-gradient-to-r from-blue-600 to-violet-600 text-white text-center">
        <div className="container-main">
          <h2 className="text-3xl font-bold mb-3">Stay Ahead of the Curve</h2>
          <p className="text-blue-100 text-sm mb-8 max-w-md mx-auto">
            Get weekly insights on market trends, business strategies, and industry analysis delivered to your inbox.
          </p>
          <button className="inline-flex items-center gap-2 px-6 py-3 bg-white text-primary font-semibold text-sm rounded-full hover:bg-blue-50 transition-colors">
            <Mail size={15} />
            Subscribe Now
          </button>
        </div>
      </section>

    </div>
  );
}