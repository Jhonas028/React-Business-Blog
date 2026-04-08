import { Mail, Phone, MapPin, Send } from 'lucide-react';
import { useState } from 'react';

const contactInfo = [
  {
    icon: Mail,
    label: 'Email',
    lines: ['hello@businessblog.com', 'support@businessblog.com'],
    color: 'bg-blue-50 text-blue-500',
  },
  {
    icon: Phone,
    label: 'Phone',
    lines: ['+1 (555) 123-4567', 'Mon-Fri 9am-5pm EST'],
    color: 'bg-green-50 text-green-500',
  },
  {
    icon: MapPin,
    label: 'Office',
    lines: ['123 Business Ave', 'New York, NY 10001'],
    color: 'bg-purple-50 text-purple-500',
  },
];

const subjects = [
  'General Inquiry',
  'Business Partnership',
  'Advertising',
  'Press & Media',
  'Other',
];

export default function Contact() {
  const [form, setForm] = useState({
    name: '',
    email: '',
    subject: '',
    message: '',
  });

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    alert('Message sent!');
  };

  return (
    <div className="pt-16">

      {/* Hero */}
      <section className="bg-gradient-to-br from-blue-900 via-blue-700 to-blue-500 text-white py-16 text-center">
        <div className="container-main">
          <div className="w-12 h-12 rounded-full border-2 border-white/30 flex items-center justify-center mx-auto mb-4">
            <Mail size={22} />
          </div>
          <h1 className="text-3xl font-bold mb-2">Get in Touch</h1>
          <p className="text-blue-100 text-sm">
            Have a question or want to collaborate? We'd love to hear from you.
          </p>
        </div>
      </section>

      {/* Main Content */}
      <section className="py-16 bg-bg-soft">
        <div className="container-main">
          <div className="grid grid-cols-1 md:grid-cols-[1fr_2fr] gap-6 items-start">

            {/* Contact Info Card */}
            <div className="bg-white rounded-2xl border border-border p-6 shadow-sm">
              <h2 className="font-bold text-text-main text-base mb-5">Contact Information</h2>
              <div className="flex flex-col gap-5">
                {contactInfo.map(({ icon: Icon, label, lines, color }) => (
                  <div key={label} className="flex items-start gap-3">
                    <div className={`w-8 h-8 rounded-full flex items-center justify-center shrink-0 ${color}`}>
                      <Icon size={15} />
                    </div>
                    <div>
                      <p className="text-xs font-semibold text-text-main mb-0.5">{label}</p>
                      {lines.map((line) => (
                        <p key={line} className="text-xs text-text-muted">{line}</p>
                      ))}
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Message Form */}
            <div className="bg-white rounded-2xl border border-border p-8 shadow-sm">
              <h2 className="font-bold text-text-main text-lg mb-6">Send us a Message</h2>
              <form onSubmit={handleSubmit} className="flex flex-col gap-4">

                {/* Name + Email */}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="text-xs font-medium text-text-main mb-1 block">
                      Your Name <span className="text-red-400">*</span>
                    </label>
                    <input
                      type="text"
                      name="name"
                      value={form.name}
                      onChange={handleChange}
                      placeholder="John Doe"
                      required
                      className="w-full px-3 py-2.5 text-sm border border-border rounded-lg focus:outline-none focus:border-primary transition-colors"
                    />
                  </div>
                  <div>
                    <label className="text-xs font-medium text-text-main mb-1 block">
                      Email Address <span className="text-red-400">*</span>
                    </label>
                    <input
                      type="email"
                      name="email"
                      value={form.email}
                      onChange={handleChange}
                      placeholder="john@example.com"
                      required
                      className="w-full px-3 py-2.5 text-sm border border-border rounded-lg focus:outline-none focus:border-primary transition-colors"
                    />
                  </div>
                </div>

                {/* Subject */}
                <div>
                  <label className="text-xs font-medium text-text-main mb-1 block">
                    Subject <span className="text-red-400">*</span>
                  </label>
                  <select
                    name="subject"
                    value={form.subject}
                    onChange={handleChange}
                    required
                    className="w-full px-3 py-2.5 text-sm border border-border rounded-lg focus:outline-none focus:border-primary transition-colors text-text-muted"
                  >
                    <option value="">Select a topic...</option>
                    {subjects.map((s) => (
                      <option key={s} value={s}>{s}</option>
                    ))}
                  </select>
                </div>

                {/* Message */}
                <div>
                  <label className="text-xs font-medium text-text-main mb-1 block">
                    Message <span className="text-red-400">*</span>
                  </label>
                  <textarea
                    name="message"
                    value={form.message}
                    onChange={handleChange}
                    placeholder="Tell us how we can help you..."
                    required
                    rows={5}
                    className="w-full px-3 py-2.5 text-sm border border-border rounded-lg focus:outline-none focus:border-primary transition-colors resize-none"
                  />
                </div>

                <button
                  type="submit"
                  className="self-start inline-flex items-center gap-2 px-6 py-2.5 bg-primary text-white text-sm font-semibold rounded-lg hover:bg-primary-dark transition-colors"
                >
                  Send Message <Send size={14} />
                </button>
              </form>
            </div>
          </div>
        </div>
      </section>

      {/* Map Placeholder */}
      <section className="bg-bg-soft pb-16">
        <div className="container-main">
          <div className="bg-blue-50 border border-blue-100 rounded-2xl h-52 flex flex-col items-center justify-center text-center gap-2">
            <MapPin size={28} className="text-primary" />
            <p className="text-sm font-semibold text-text-main">123 Business Ave, New York, NY</p>
            <p className="text-xs text-text-muted">Interactive map would be here</p>
          </div>
        </div>
      </section>

    </div>
  );
}