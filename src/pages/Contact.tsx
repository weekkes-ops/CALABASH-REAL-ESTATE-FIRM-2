import * as React from 'react';
import { useState } from 'react';
import { motion } from 'motion/react';
import { Mail, Phone, MapPin, Send, MessageSquare, Clock, Loader2 } from 'lucide-react';

export default function Contact() {
  const [loading, setLoading] = useState(false);
  const [sent, setSent] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setTimeout(() => {
      setLoading(false);
      setSent(true);
    }, 1500);
  };

  return (
    <div className="min-h-screen bg-stone-50">
      {/* Hero */}
      <section className="bg-stone-900 py-32 text-center relative overflow-hidden">
        <div className="absolute top-0 left-0 w-full h-full bg-[url('https://www.transparenttextures.com/patterns/cubes.png')] opacity-10" />
        <div className="max-w-4xl mx-auto px-4 space-y-6 relative z-10">
          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-5xl md:text-6xl font-bold text-white tracking-tight"
          >
            Get In Touch
          </motion.h1>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
            className="text-stone-400 text-lg font-light"
          >
            We're here to help you with all your real estate needs in Sierra Leone.
          </motion.p>
        </div>
      </section>

      <section className="max-w-7xl mx-auto px-4 py-24">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-12">
          {/* Contact Info */}
          <div className="lg:col-span-1 space-y-8">
            <div className="bg-white p-10 rounded-[2.5rem] border border-stone-200/50 shadow-sm space-y-10">
              <div className="space-y-6">
                <h3 className="text-2xl font-bold text-stone-900">Contact Information</h3>
                <p className="text-stone-500 text-sm leading-relaxed">
                  Visit our office or reach out to us through any of the following channels.
                </p>
              </div>

              <div className="space-y-6">
                <div className="flex items-start space-x-4">
                  <div className="w-12 h-12 bg-emerald-50 rounded-xl flex items-center justify-center text-emerald-600 shrink-0">
                    <MapPin className="w-6 h-6" />
                  </div>
                  <div>
                    <p className="text-xs font-bold text-stone-400 uppercase tracking-widest mb-1">Our Office</p>
                    <p className="text-stone-900 font-medium">Number 11 Dillet street, Freetown, Sierra Leone</p>
                  </div>
                </div>
                <div className="flex items-start space-x-4">
                  <div className="w-12 h-12 bg-emerald-50 rounded-xl flex items-center justify-center text-emerald-600 shrink-0">
                    <Phone className="w-6 h-6" />
                  </div>
                  <div>
                    <p className="text-xs font-bold text-stone-400 uppercase tracking-widest mb-1">Phone Number</p>
                    <p className="text-stone-900 font-medium">+232 77 123 456</p>
                  </div>
                </div>
                <div className="flex items-start space-x-4">
                  <div className="w-12 h-12 bg-emerald-50 rounded-xl flex items-center justify-center text-emerald-600 shrink-0">
                    <Mail className="w-6 h-6" />
                  </div>
                  <div>
                    <p className="text-xs font-bold text-stone-400 uppercase tracking-widest mb-1">Email Address</p>
                    <p className="text-stone-900 font-medium">info@calabashrealestate.sl</p>
                  </div>
                </div>
                <div className="flex items-start space-x-4">
                  <div className="w-12 h-12 bg-emerald-50 rounded-xl flex items-center justify-center text-emerald-600 shrink-0">
                    <Clock className="w-6 h-6" />
                  </div>
                  <div>
                    <p className="text-xs font-bold text-stone-400 uppercase tracking-widest mb-1">Working Hours</p>
                    <p className="text-stone-900 font-medium">Mon - Fri: 9:00 AM - 5:00 PM</p>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Contact Form */}
          <div className="lg:col-span-2">
            <div className="bg-white p-10 md:p-16 rounded-[2.5rem] border border-stone-200/50 shadow-sm">
              {sent ? (
                <motion.div
                  initial={{ opacity: 0, scale: 0.9 }}
                  animate={{ opacity: 1, scale: 1 }}
                  className="text-center space-y-6 py-10"
                >
                  <div className="w-20 h-20 bg-emerald-100 text-emerald-600 rounded-full flex items-center justify-center mx-auto">
                    <Send className="w-10 h-10" />
                  </div>
                  <h3 className="text-3xl font-bold text-stone-900">Message Sent!</h3>
                  <p className="text-stone-500 max-w-md mx-auto">
                    Thank you for reaching out. One of our agents will get back to you within 24 hours.
                  </p>
                  <button
                    onClick={() => setSent(false)}
                    className="px-8 py-3 bg-stone-900 text-white font-bold rounded-full hover:bg-stone-800 transition-all"
                  >
                    Send Another Message
                  </button>
                </motion.div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-8">
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                    <div className="space-y-2">
                      <label className="text-xs font-bold text-stone-400 uppercase tracking-wider">Full Name</label>
                      <input
                        required
                        type="text"
                        className="w-full px-6 py-4 bg-stone-50 border-none rounded-2xl text-sm focus:ring-2 focus:ring-emerald-500 transition-all"
                        placeholder="John Doe"
                      />
                    </div>
                    <div className="space-y-2">
                      <label className="text-xs font-bold text-stone-400 uppercase tracking-wider">Email Address</label>
                      <input
                        required
                        type="email"
                        className="w-full px-6 py-4 bg-stone-50 border-none rounded-2xl text-sm focus:ring-2 focus:ring-emerald-500 transition-all"
                        placeholder="john@example.com"
                      />
                    </div>
                  </div>
                  <div className="space-y-2">
                    <label className="text-xs font-bold text-stone-400 uppercase tracking-wider">Subject</label>
                    <input
                      required
                      type="text"
                      className="w-full px-6 py-4 bg-stone-50 border-none rounded-2xl text-sm focus:ring-2 focus:ring-emerald-500 transition-all"
                      placeholder="How can we help?"
                    />
                  </div>
                  <div className="space-y-2">
                    <label className="text-xs font-bold text-stone-400 uppercase tracking-wider">Message</label>
                    <textarea
                      required
                      rows={6}
                      className="w-full px-6 py-4 bg-stone-50 border-none rounded-2xl text-sm focus:ring-2 focus:ring-emerald-500 transition-all resize-none"
                      placeholder="Your message here..."
                    />
                  </div>
                  <button
                    disabled={loading}
                    className="w-full md:w-auto px-12 py-4 bg-emerald-600 text-white font-bold rounded-full hover:bg-emerald-700 transition-all shadow-lg shadow-emerald-900/10 flex items-center justify-center space-x-2"
                  >
                    {loading ? <Loader2 className="w-5 h-5 animate-spin" /> : (
                      <>
                        <span>Send Message</span>
                        <Send className="w-4 h-4" />
                      </>
                    )}
                  </button>
                </form>
              )}
            </div>
          </div>
        </div>
      </section>

      {/* Map Placeholder */}
      <section className="max-w-7xl mx-auto px-4 pb-24">
        <div className="h-[400px] bg-stone-200 rounded-[3rem] overflow-hidden relative group">
          <div className="absolute inset-0 flex items-center justify-center bg-stone-300/50 backdrop-blur-[2px]">
            <div className="text-center space-y-4">
              <MapPin className="w-12 h-12 text-stone-500 mx-auto" />
              <p className="text-stone-600 font-bold">Interactive Map Coming Soon</p>
              <p className="text-stone-500 text-sm">Visit us at 11 Dillet Street, Freetown</p>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
