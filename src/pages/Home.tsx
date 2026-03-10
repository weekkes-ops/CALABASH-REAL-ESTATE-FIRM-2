import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { ChevronLeft, ChevronRight, Search, Building2, Users, ShieldCheck, ArrowRight } from 'lucide-react';
import { Link } from 'react-router-dom';

const slides = [
  {
    image: 'https://images.unsplash.com/photo-1600585154340-be6199f7e009?auto=format&fit=crop&q=80&w=1920',
    title: 'Find Your Dream Home in Freetown',
    subtitle: 'Discover premium properties in the heart of Sierra Leone.',
  },
  {
    image: 'https://images.unsplash.com/photo-1600607687940-467f5b637a53?auto=format&fit=crop&q=80&w=1920',
    title: 'Luxury Living Redefined',
    subtitle: 'Experience the finest apartments and villas in Aberdeen and Hill Station.',
  },
  {
    image: 'https://images.unsplash.com/photo-1600566753190-17f0bb2a6c3e?auto=format&fit=crop&q=80&w=1920',
    title: 'Invest in Your Future',
    subtitle: 'Strategic commercial spaces and land for sustainable growth.',
  },
];

export default function Home() {
  const [currentSlide, setCurrentSlide] = useState(0);
  const [featuredProperties, setFeaturedProperties] = useState([]);

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentSlide((prev) => (prev + 1) % slides.length);
    }, 5000);
    return () => clearInterval(timer);
  }, []);

  useEffect(() => {
    fetch('/api/properties')
      .then(res => res.json())
      .then(data => setFeaturedProperties(data.slice(0, 3)));
  }, []);

  const nextSlide = () => setCurrentSlide((prev) => (prev + 1) % slides.length);
  const prevSlide = () => setCurrentSlide((prev) => (prev - 1 + slides.length) % slides.length);

  return (
    <div className="space-y-24 pb-24">
      {/* Hero Slider */}
      <section className="relative h-[85vh] overflow-hidden">
        <AnimatePresence mode="wait">
          <motion.div
            key={currentSlide}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 1 }}
            className="absolute inset-0"
          >
            <div className="absolute inset-0 bg-black/40 z-10" />
            <img
              src={slides[currentSlide].image}
              alt="Hero"
              className="w-full h-full object-cover"
              referrerPolicy="no-referrer"
            />
            <div className="absolute inset-0 z-20 flex items-center justify-center text-center px-4">
              <div className="max-w-4xl space-y-6">
                <motion.h1
                  initial={{ y: 20, opacity: 0 }}
                  animate={{ y: 0, opacity: 1 }}
                  transition={{ delay: 0.2 }}
                  className="text-5xl md:text-7xl font-bold text-white tracking-tight"
                >
                  {slides[currentSlide].title}
                </motion.h1>
                <motion.p
                  initial={{ y: 20, opacity: 0 }}
                  animate={{ y: 0, opacity: 1 }}
                  transition={{ delay: 0.4 }}
                  className="text-xl text-stone-200 font-light max-w-2xl mx-auto"
                >
                  {slides[currentSlide].subtitle}
                </motion.p>
                <motion.div
                  initial={{ y: 20, opacity: 0 }}
                  animate={{ y: 0, opacity: 1 }}
                  transition={{ delay: 0.6 }}
                  className="pt-8 flex flex-col sm:flex-row items-center justify-center gap-4"
                >
                  <Link
                    to="/property"
                    className="w-full sm:w-auto px-8 py-4 bg-emerald-600 text-white font-semibold rounded-full hover:bg-emerald-700 transition-all shadow-lg shadow-emerald-900/20"
                  >
                    Explore Properties
                  </Link>
                  <Link
                    to="/contact"
                    className="w-full sm:w-auto px-8 py-4 bg-white text-stone-900 font-semibold rounded-full hover:bg-stone-100 transition-all"
                  >
                    Contact Us
                  </Link>
                </motion.div>
              </div>
            </div>
          </motion.div>
        </AnimatePresence>

        {/* Slider Controls */}
        <button
          onClick={prevSlide}
          className="absolute left-4 top-1/2 -translate-y-1/2 z-30 p-3 rounded-full bg-white/10 backdrop-blur-md text-white hover:bg-white/20 transition-all"
        >
          <ChevronLeft className="w-6 h-6" />
        </button>
        <button
          onClick={nextSlide}
          className="absolute right-4 top-1/2 -translate-y-1/2 z-30 p-3 rounded-full bg-white/10 backdrop-blur-md text-white hover:bg-white/20 transition-all"
        >
          <ChevronRight className="w-6 h-6" />
        </button>

        {/* Slider Indicators */}
        <div className="absolute bottom-8 left-1/2 -translate-x-1/2 z-30 flex space-x-2">
          {slides.map((_, i) => (
            <button
              key={i}
              onClick={() => setCurrentSlide(i)}
              className={`w-2 h-2 rounded-full transition-all ${
                currentSlide === i ? 'w-8 bg-emerald-500' : 'bg-white/50'
              }`}
            />
          ))}
        </div>
      </section>

      {/* Search Bar Section */}
      <section className="max-w-7xl mx-auto px-4 -mt-36 relative z-40">
        <div className="bg-white p-8 rounded-3xl shadow-2xl shadow-stone-200/50 border border-stone-100">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
            <div className="space-y-2">
              <label className="text-xs font-bold text-stone-400 uppercase tracking-wider">Location</label>
              <div className="relative">
                <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-stone-400" />
                <input
                  type="text"
                  placeholder="Where are you looking?"
                  className="w-full pl-10 pr-4 py-3 bg-stone-50 border-none rounded-xl text-sm focus:ring-2 focus:ring-emerald-500 transition-all"
                />
              </div>
            </div>
            <div className="space-y-2">
              <label className="text-xs font-bold text-stone-400 uppercase tracking-wider">Property Type</label>
              <select className="w-full px-4 py-3 bg-stone-50 border-none rounded-xl text-sm focus:ring-2 focus:ring-emerald-500 transition-all">
                <option>All Types</option>
                <option>House</option>
                <option>Apartment</option>
                <option>Commercial</option>
                <option>Land</option>
              </select>
            </div>
            <div className="space-y-2">
              <label className="text-xs font-bold text-stone-400 uppercase tracking-wider">Price Range</label>
              <select className="w-full px-4 py-3 bg-stone-50 border-none rounded-xl text-sm focus:ring-2 focus:ring-emerald-500 transition-all">
                <option>Any Price</option>
                <option>$0 - $100k</option>
                <option>$100k - $500k</option>
                <option>$500k+</option>
              </select>
            </div>
            <div className="flex items-end">
              <button className="w-full py-3.5 bg-stone-900 text-white font-bold rounded-xl hover:bg-stone-800 transition-all shadow-lg shadow-stone-900/20">
                Search Properties
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="max-w-7xl mx-auto px-4 py-12">
        <div className="text-center max-w-3xl mx-auto mb-20 space-y-4">
          <h2 className="text-sm font-bold text-emerald-600 uppercase tracking-[0.3em]">Why Choose Us</h2>
          <h3 className="text-4xl font-bold text-stone-900">Excellence in Every Transaction</h3>
          <p className="text-stone-500 leading-relaxed">
            With years of experience in the Sierra Leonean market, we provide unmatched expertise and personalized service to help you achieve your real estate goals.
          </p>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-12">
          {[
            { icon: Building2, title: 'Premium Listings', desc: 'Access to the most exclusive properties in Freetown and beyond.' },
            { icon: Users, title: 'Expert Team', desc: 'Our professional agents are dedicated to finding your perfect match.' },
            { icon: ShieldCheck, title: 'Secure Transactions', desc: 'Transparent and legal processes for your peace of mind.' },
          ].map((feature, i) => (
            <div key={i} className="group p-8 rounded-3xl bg-white border border-stone-100 hover:border-emerald-100 hover:shadow-xl hover:shadow-emerald-500/5 transition-all">
              <div className="w-14 h-14 bg-emerald-50 rounded-2xl flex items-center justify-center text-emerald-600 mb-6 group-hover:bg-emerald-600 group-hover:text-white transition-all">
                <feature.icon className="w-7 h-7" />
              </div>
              <h4 className="text-xl font-bold text-stone-900 mb-4">{feature.title}</h4>
              <p className="text-stone-500 text-sm leading-relaxed">{feature.desc}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Featured Properties */}
      <section className="bg-stone-100 py-24">
        <div className="max-w-7xl mx-auto px-4">
          <div className="flex flex-col md:flex-row justify-between items-end mb-16 gap-6">
            <div className="space-y-4">
              <h2 className="text-sm font-bold text-emerald-600 uppercase tracking-[0.3em]">Featured Properties</h2>
              <h3 className="text-4xl font-bold text-stone-900">Our Best Selection</h3>
            </div>
            <Link to="/property" className="flex items-center space-x-2 text-emerald-600 font-bold hover:text-emerald-700 transition-colors group">
              <span>View All Properties</span>
              <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
            </Link>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {featuredProperties.map((prop: any) => (
              <div key={prop.id} className="bg-white rounded-3xl overflow-hidden shadow-sm hover:shadow-xl transition-all border border-stone-200/50">
                <div className="relative h-64">
                  <img src={prop.image_url} alt={prop.title} className="w-full h-full object-cover" referrerPolicy="no-referrer" />
                  <div className="absolute top-4 left-4 px-3 py-1 bg-white/90 backdrop-blur-md rounded-full text-[10px] font-bold uppercase tracking-wider text-stone-900">
                    {prop.type}
                  </div>
                </div>
                <div className="p-6 space-y-4">
                  <div className="flex justify-between items-start">
                    <h4 className="font-bold text-stone-900 text-lg line-clamp-1">{prop.title}</h4>
                    <span className="text-emerald-600 font-bold">${prop.price.toLocaleString()}</span>
                  </div>
                  <p className="text-stone-500 text-sm flex items-center">
                    <MapPin className="w-4 h-4 mr-1 shrink-0" />
                    {prop.location}
                  </p>
                  <div className="pt-4 border-t border-stone-100 flex justify-between text-xs font-medium text-stone-400">
                    <span className="flex items-center"><Bed className="w-4 h-4 mr-1" /> {prop.bedrooms} Beds</span>
                    <span className="flex items-center"><Bath className="w-4 h-4 mr-1" /> {prop.bathrooms} Baths</span>
                    <span className="flex items-center"><Maximize className="w-4 h-4 mr-1" /> {prop.area} m²</span>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="max-w-7xl mx-auto px-4">
        <div className="bg-stone-900 rounded-[3rem] p-12 md:p-20 relative overflow-hidden">
          <div className="absolute top-0 right-0 w-1/2 h-full bg-emerald-600/10 blur-[100px] rounded-full" />
          <div className="relative z-10 max-w-2xl space-y-8">
            <h2 className="text-4xl md:text-5xl font-bold text-white leading-tight">
              Ready to List Your Property with Sierra Leone's Best?
            </h2>
            <p className="text-stone-400 text-lg">
              Join hundreds of satisfied property owners. Create an account today and start reaching potential buyers and tenants.
            </p>
            <div className="flex flex-col sm:flex-row gap-4">
              <Link
                to="/register"
                className="px-8 py-4 bg-emerald-600 text-white font-bold rounded-full hover:bg-emerald-700 transition-all text-center"
              >
                Create Account
              </Link>
              <Link
                to="/contact"
                className="px-8 py-4 bg-white/10 text-white font-bold rounded-full hover:bg-white/20 transition-all text-center backdrop-blur-md"
              >
                Talk to an Agent
              </Link>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}

import { MapPin, Bed, Bath, Maximize } from 'lucide-react';
