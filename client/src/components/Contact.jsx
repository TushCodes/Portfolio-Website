import { useState } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { sendMessage, resetContact } from '../store/slices/contactSlice';
import { FiMail, FiMapPin, FiSend } from 'react-icons/fi';
import { FaGithub, FaLinkedin } from 'react-icons/fa';

const contactInfo = [
  { icon: FiMail, label: 'Email', value: 'hello@tushardev.com', href: 'mailto:hello@tushardev.com' },
  { icon: FiMapPin, label: 'Location', value: 'India', href: null },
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

  if (success) {
    return (
      <section id="contact" className="py-24">
        <div className="max-w-2xl mx-auto px-6 text-center">
          <div className="glass rounded-2xl p-12">
            <div className="w-20 h-20 rounded-full bg-green-500/10 flex items-center justify-center mx-auto mb-6">
              <FiSend className="text-green-400 text-3xl" />
            </div>
            <h3 className="text-2xl font-bold text-text-primary mb-3">Message Sent!</h3>
            <p className="text-text-secondary mb-6">Thanks for reaching out. I&apos;ll get back to you soon.</p>
            <button
              onClick={() => dispatch(resetContact())}
              className="px-6 py-3 bg-accent text-white rounded-xl hover:bg-accent-light transition-colors"
            >
              Send Another
            </button>
          </div>
        </div>
      </section>
    );
  }

  return (
    <section id="contact" className="py-24">
      <div className="max-w-6xl mx-auto px-6">
        <div className="text-center mb-16">
          <p className="text-accent font-mono text-sm mb-2">// let&apos;s work together</p>
          <h2 className="text-4xl md:text-5xl font-bold">
            Get In <span className="gradient-text">Touch</span>
          </h2>
        </div>

        <div className="grid lg:grid-cols-2 gap-12">
          <div className="space-y-8">
            <div>
              <h3 className="text-2xl font-bold text-text-primary mb-4">Let&apos;s build something amazing together</h3>
              <p className="text-text-secondary leading-relaxed">
                Whether you have a project in mind, a question, or just want to say hi—my inbox
                is always open. I&apos;ll get back to you as quickly as possible!
              </p>
            </div>

            <div className="space-y-4">
              {contactInfo.map(({ icon: Icon, label, value, href }) => (
                <div key={label} className="flex items-center gap-4 glass rounded-xl p-4">
                  <div className="w-10 h-10 rounded-lg bg-accent/10 flex items-center justify-center">
                    <Icon className="text-accent" size={18} />
                  </div>
                  <div>
                    <p className="text-text-secondary text-xs">{label}</p>
                    {href ? (
                      <a href={href} className="text-text-primary font-medium hover:text-accent transition-colors">
                        {value}
                      </a>
                    ) : (
                      <p className="text-text-primary font-medium">{value}</p>
                    )}
                  </div>
                </div>
              ))}
            </div>

            <div className="flex gap-4">
              {[
                { icon: FaGithub, href: 'https://github.com', label: 'GitHub' },
                { icon: FaLinkedin, href: 'https://linkedin.com', label: 'LinkedIn' },
              ].map(({ icon: Icon, href, label }) => (
                <a
                  key={label}
                  href={href}
                  target="_blank"
                  rel="noreferrer"
                  aria-label={label}
                  className="w-12 h-12 glass rounded-xl flex items-center justify-center text-text-secondary hover:text-accent hover:border-accent border border-transparent transition-all duration-200 hover:scale-110"
                >
                  <Icon size={20} />
                </a>
              ))}
            </div>
          </div>

          <form onSubmit={handleSubmit} className="space-y-5">
            <div className="grid sm:grid-cols-2 gap-5">
              <div>
                <label className="block text-sm text-text-secondary mb-2">Name</label>
                <input
                  type="text"
                  name="name"
                  value={form.name}
                  onChange={handleChange}
                  required
                  placeholder="John Doe"
                  className="w-full glass rounded-xl px-4 py-3 text-text-primary placeholder-text-secondary/50 focus:outline-none focus:border-accent border border-transparent transition-colors"
                />
              </div>
              <div>
                <label className="block text-sm text-text-secondary mb-2">Email</label>
                <input
                  type="email"
                  name="email"
                  value={form.email}
                  onChange={handleChange}
                  required
                  placeholder="john@example.com"
                  className="w-full glass rounded-xl px-4 py-3 text-text-primary placeholder-text-secondary/50 focus:outline-none focus:border-accent border border-transparent transition-colors"
                />
              </div>
            </div>
            <div>
              <label className="block text-sm text-text-secondary mb-2">Subject</label>
              <input
                type="text"
                name="subject"
                value={form.subject}
                onChange={handleChange}
                required
                placeholder="Project Inquiry"
                className="w-full glass rounded-xl px-4 py-3 text-text-primary placeholder-text-secondary/50 focus:outline-none focus:border-accent border border-transparent transition-colors"
              />
            </div>
            <div>
              <label className="block text-sm text-text-secondary mb-2">Message</label>
              <textarea
                name="message"
                value={form.message}
                onChange={handleChange}
                required
                rows={5}
                placeholder="Tell me about your project..."
                className="w-full glass rounded-xl px-4 py-3 text-text-primary placeholder-text-secondary/50 focus:outline-none focus:border-accent border border-transparent transition-colors resize-none"
              />
            </div>

            {error && (
              <p className="text-red-400 text-sm">{error}</p>
            )}

            <button
              type="submit"
              disabled={loading}
              className="w-full flex items-center justify-center gap-2 px-6 py-4 bg-accent hover:bg-accent-light text-white font-semibold rounded-xl transition-all duration-200 hover:scale-[1.02] glow disabled:opacity-60 disabled:cursor-not-allowed"
            >
              {loading ? (
                <span className="flex items-center gap-2">
                  <svg className="animate-spin h-5 w-5" viewBox="0 0 24 24" fill="none">
                    <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" />
                    <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4z" />
                  </svg>
                  Sending...
                </span>
              ) : (
                <>
                  <FiSend size={18} />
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
