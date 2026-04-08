// src/components/Footer.jsx
import { ArrowUp, MapPin, Phone, Mail, PenLine } from 'lucide-react';
import { Link } from 'react-router-dom';

const quickLinks = [
  { label: 'Home', to: '/' },
  { label: 'Blog', to: '/blog' },
  { label: 'Contact', to: '/contact' },
  { label: 'Privacy Policy', to: '/privacy' },
  { label: 'Terms of Service', to: '/terms' },
];

const contactInfo = [
  { icon: MapPin, text: '123 Business Ave\nNew York, NY 10001' },
  { icon: Phone, text: '+1 (555) 123-4567' },
  { icon: Mail, text: 'hello@businessblog.com' },
];

export default function Footer() {
  const scrollToTop = () => window.scrollTo({ top: 0, behavior: 'smooth' });

  return (
    <footer className="bg-footer-bg text-footer-text">
      {/* Main Footer */}
      <div className="container-main py-14 grid grid-cols-1 md:grid-cols-[2fr_1fr_1fr] gap-10 md:gap-16">

        {/* Brand */}
        <div>
          <div className="flex items-center gap-2 text-white font-bold text-lg mb-4">
            <PenLine size={20} className="text-primary" />
            BusinessBlog
          </div>
          <p className="text-sm leading-relaxed">
            Your premier source for business insights, industry trends, and corporate innovation stories. Stay ahead with expert analysis and in-depth reporting.
          </p>
        </div>

        {/* Quick Links */}
        <div>
          <h4 className="text-primary font-semibold mb-4">Quick Links</h4>
          <ul className="space-y-2">
            {quickLinks.map((link) => (
              <li key={link.label}>
                <Link
                  to={link.to}
                  className="text-sm hover:text-white transition-colors duration-200"
                >
                  {link.label}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        {/* Contact */}
        <div>
          <h4 className="text-primary font-semibold mb-4">Contact</h4>
          <ul className="space-y-3">
            {contactInfo.map(({ icon: Icon, text }) => (
              <li key={text} className="flex items-start gap-3 text-sm">
                <Icon size={16} className="text-primary mt-0.5 shrink-0" />
                <span className="whitespace-pre-line">{text}</span>
              </li>
            ))}
          </ul>
        </div>
      </div>

      {/* Bottom Bar */}
      <div className="border-t border-white/10">
        <div className="container-main py-4 flex items-center justify-between text-xs">
          <span>© 2026 BusinessBlog. All rights reserved.</span>
          <button
            onClick={scrollToTop}
            className="flex items-center gap-2 hover:text-white transition-colors duration-200"
          >
            Back to top
            <span className="bg-white/10 hover:bg-white/20 rounded-full p-1.5 transition-colors">
              <ArrowUp size={14} />
            </span>
          </button>
        </div>
      </div>
    </footer>
  );
}