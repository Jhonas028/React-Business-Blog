import { MapPin, Users, TrendingUp, ArrowRight } from 'lucide-react';

export default function BusinessCard({ business, variant = 'grid' }) {
  return (
    <div className="bg-white rounded-xl overflow-hidden border border-border hover:shadow-lg transition-shadow duration-300 group">
      <div className="overflow-hidden h-40">
        <img
          src={business.image}
          alt={business.name}
          className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
        />
      </div>
      <div className="p-4">
        <span className="text-xs font-semibold text-primary bg-primary-light px-2 py-0.5 rounded-full">
          {business.category}
        </span>
        <h3 className="font-bold text-text-main text-sm mt-2 mb-1 group-hover:text-primary transition-colors">
          {business.name}
        </h3>
        <p className="text-xs text-text-muted leading-relaxed line-clamp-2 mb-3">
          {business.description}
        </p>
        <div className="flex flex-col gap-1 text-xs text-text-muted border-t border-border pt-3">
          <div className="flex items-center gap-1.5">
            <TrendingUp size={11} className="text-primary" />
            {business.revenue}
          </div>
          <div className="flex items-center gap-1.5">
            <Users size={11} className="text-primary" />
            {business.employees} employees
          </div>
          <div className="flex items-center gap-1.5">
            <MapPin size={11} className="text-primary" />
            {business.location}
          </div>
        </div>
      </div>
    </div>
  );
}