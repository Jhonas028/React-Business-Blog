import { Link } from 'react-router-dom';
import { Clock, User, ArrowRight } from 'lucide-react';

export default function BlogCard({ blog, variant = 'grid' }) {
  if (variant === 'featured') {
    return (
      <div className="flex gap-5 items-start p-4 rounded-xl hover:bg-bg-soft transition-colors duration-200 group">
        <img
          src={blog.image}
          alt={blog.title}
          className="w-48 h-32 object-cover rounded-lg shrink-0"
        />
        <div className="flex-1 min-w-0">
          <div className="flex items-center gap-2 mb-2">
            <span className="text-xs font-semibold text-primary bg-primary-light px-2 py-0.5 rounded-full">
              {blog.category}
            </span>
            <span className="text-xs text-text-light flex items-center gap-1">
              <Clock size={11} /> {blog.readTime}
            </span>
          </div>
          <h3 className="font-bold text-text-main text-base leading-snug mb-2 group-hover:text-primary transition-colors">
            {blog.title}
          </h3>
          <p className="text-sm text-text-muted leading-relaxed line-clamp-2 mb-3">
            {blog.excerpt}
          </p>
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-2">
              <div className="w-6 h-6 rounded-full bg-primary/10 flex items-center justify-center">
                <User size={12} className="text-primary" />
              </div>
              <span className="text-xs text-text-muted">{blog.author}</span>
              <span className="text-xs text-text-light">· {new Date(blog.date).toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' })}</span>
            </div>
            <Link to={`/blog/${blog.id}`} className="text-xs text-primary flex items-center gap-1 font-medium hover:gap-2 transition-all">
              Read More <ArrowRight size={12} />
            </Link>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="bg-white rounded-xl overflow-hidden border border-border hover:shadow-lg transition-shadow duration-300 group">
      <div className="overflow-hidden h-44">
        <img
          src={blog.image}
          alt={blog.title}
          className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
        />
      </div>
      <div className="p-4">
        <div className="flex items-center gap-2 mb-2">
          <span className="text-xs font-semibold text-primary bg-primary-light px-2 py-0.5 rounded-full">
            {blog.category}
          </span>
          <span className="text-xs text-text-light flex items-center gap-1">
            <Clock size={11} /> {blog.readTime}
          </span>
        </div>
        <h3 className="font-bold text-text-main text-sm leading-snug mb-2 group-hover:text-primary transition-colors line-clamp-2">
          {blog.title}
        </h3>
        <p className="text-xs text-text-muted leading-relaxed line-clamp-2 mb-3">
          {blog.excerpt}
        </p>
        <div className="flex items-center gap-2">
          <div className="w-5 h-5 rounded-full bg-primary/10 flex items-center justify-center">
            <User size={10} className="text-primary" />
          </div>
          <span className="text-xs text-text-muted">{blog.author}</span>
          <span className="text-xs text-text-light">· {new Date(blog.date).toLocaleDateString('en-US', { month: 'short', day: 'numeric' })}</span>
        </div>
      </div>
    </div>
  );
}