import { useState } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { sendMessage, resetContact } from '../store/slices/contactSlice';
import { FiMail, FiMapPin, FiSend, FiCheckCircle } from 'react-icons/fi';
import { FaGithub, FaLinkedin } from 'react-icons/fa';

const contactInfo = [
  { icon: FiMail,    label: 'Email',    value: 'hello@tushardev.com', href: 'mailto:hello@tushardev.com' },
  { icon: FiMapPin,  label: 'Location', value: 'India',               href: null },
];

export default function Contact() {
  const dispatch = useDispatch();
  const { loading, success, error } = useSelector((state) => state.contact);
  const [form, setForm] = useState({ name: '', email: '', subject: '', message: '' });

  const handleChange = (e) => setForm({ ...form, [e.target.name]: e.target.value });

  const handleSubmit = (e) => {
    e.preventDefault();
    dispatch(sendMessage(form));
  };

  // Success state
  if (success) {
    return (
      <section id="contact" className="py-24 bg-paper">
        <div className="max-w-2xl mx-auto px-6 text-center">
          <div className="card p-14">
            <FiCheckCircle className="text-emerald-500 mx-auto mb-5" size={48} />
            <h3 className="font-serif text-2xl text-charcoal mb-3">Message Received</h3>
            <p className="text-slate mb-8">Thank you for reaching out. I&apos;ll respond within 24 hours.</p>
            <button
              onClick={() => dispatch(resetContact())}
              className="px-7 py-3 bg-navy text-white rounded text-sm font-medium hover:bg-ink transition-colors"
            >
              Send Another Message
            </button>
          </div>
        </div>
      </section>
    );
  }

  return (
    <section id="contact" className="py-24 bg-paper">
      <div className="max-w-6xl mx-auto px-6">

        {/* Section header */}
        <div className="mb-14">
          <p className="text-gold text-xs font-semibold tracking-widest uppercase mb-3">Contact</p>
          <h2 className="font-serif text-4xl md:text-5xl text-charcoal leading-tight">
            Let&apos;s Work Together
          </h2>
          <div className="gold-divider mt-5" />
        </div>

        <div className="grid lg:grid-cols-5 gap-12">

          {/* Left: Info */}
          <div className="lg:col-span-2 space-y-8">
            <p className="text-slate leading-relaxed">
              Whether you have a project to discuss, an opportunity to explore, or simply want to
              connect — my inbox is always open.
            </p>

            <div className="space-y-3">
              {contactInfo.map(({ icon: Icon, label, value, href }) => (
                <div key={label} className="flex items-center gap-4">
                  <div className="w-9 h-9 rounded bg-gold/10 flex items-center justify-center shrink-0">
                    <Icon className="text-gold" size={16} />
                  </div>
                  <div>
                    <p className="text-xs text-slate uppercase tracking-wider">{label}</p>
                    {href ? (
                      <a href={href} className="text-charcoal font-medium text-sm hover:text-navy transition-colors">
                        {value}
                      </a>
                    ) : (
                      <p className="text-charcoal font-medium text-sm">{value}</p>
                    )}
                  </div>
                </div>
              ))}
            </div>

            <div className="flex gap-3 pt-2">
              {[
                { icon: FaGithub,  href: 'https://github.com/TushCodes', label: 'GitHub'   },
                { icon: FaLinkedin, href: 'https://linkedin.com',         label: 'LinkedIn' },
              ].map(({ icon: Icon, href, label }) => (
                <a
                  key={label}
                  href={href}
                  target="_blank"
                  rel="noreferrer"
                  aria-label={label}
                  className="w-10 h-10 border border-paper-border hover:border-navy text-slate hover:text-navy rounded flex items-center justify-center transition-all duration-200"
                >
                  <Icon size={17} />
                </a>
              ))}
            </div>
          </div>

          {/* Right: Form */}
          <form onSubmit={handleSubmit} className="lg:col-span-3 space-y-5">
            <div className="grid sm:grid-cols-2 gap-5">
              <div>
                <label className="block text-xs text-slate font-medium mb-2 uppercase tracking-wide">Name</label>
                <input
                  type="text"
                  name="name"
                  value={form.name}
                  onChange={handleChange}
                  required
                  placeholder="John Smith"
                  className="w-full border border-paper-border rounded px-4 py-3 text-charcoal text-sm placeholder-slate/40 focus:outline-none focus:border-navy transition-colors bg-paper-card"
                />
              </div>
              <div>
                <label className="block text-xs text-slate font-medium mb-2 uppercase tracking-wide">Email</label>
                <input
                  type="email"
                  name="email"
                  value={form.email}
                  onChange={handleChange}
                  required
                  placeholder="john@company.com"
                  className="w-full border border-paper-border rounded px-4 py-3 text-charcoal text-sm placeholder-slate/40 focus:outline-none focus:border-navy transition-colors bg-paper-card"
                />
              </div>
            </div>

            <div>
              <label className="block text-xs text-slate font-medium mb-2 uppercase tracking-wide">Subject</label>
              <input
                type="text"
                name="subject"
                value={form.subject}
                onChange={handleChange}
                required
                placeholder="Project Inquiry"
                className="w-full border border-paper-border rounded px-4 py-3 text-charcoal text-sm placeholder-slate/40 focus:outline-none focus:border-navy transition-colors bg-paper-card"
              />
            </div>

            <div>
              <label className="block text-xs text-slate font-medium mb-2 uppercase tracking-wide">Message</label>
              <textarea
                name="message"
                value={form.message}
                onChange={handleChange}
                required
                rows={5}
                placeholder="Tell me about your project or inquiry..."
                className="w-full border border-paper-border rounded px-4 py-3 text-charcoal text-sm placeholder-slate/40 focus:outline-none focus:border-navy transition-colors bg-paper-card resize-none"
              />
            </div>

            {error && (
              <p className="text-red-600 text-sm">{error}</p>
            )}

            <button
              type="submit"
              disabled={loading}
              className="flex items-center gap-2 px-8 py-3.5 bg-navy hover:bg-ink text-white rounded text-sm font-medium tracking-wide transition-colors disabled:opacity-60 disabled:cursor-not-allowed"
            >
              {loading ? (
                <span className="flex items-center gap-2">
                  <svg className="animate-spin h-4 w-4" viewBox="0 0 24 24" fill="none">
                    <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" />
                    <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4z" />
                  </svg>
                  Sending...
                </span>
              ) : (
                <>
                  <FiSend size={15} />
                  Send Message
                </>
              )}
            </button>
          </form>

        </div>
      </div>
    </section>
  );
}
