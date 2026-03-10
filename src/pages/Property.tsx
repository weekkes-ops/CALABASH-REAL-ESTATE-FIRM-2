import * as React from 'react';
import { useState, useEffect } from 'react';
import { useAuth } from '../context/AuthContext';
import { MapPin, Bed, Bath, Maximize, Plus, X, Loader2, Search, Filter } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';

export default function Property() {
  const { user } = useAuth();
  const [properties, setProperties] = useState([]);
  const [showForm, setShowForm] = useState(false);
  const [loading, setLoading] = useState(true);
  const [submitting, setSubmitting] = useState(false);

  // Form state
  const [formData, setFormData] = useState({
    title: '',
    description: '',
    price: '',
    location: '',
    type: 'House',
    bedrooms: '',
    bathrooms: '',
    area: '',
    image_url: ''
  });

  const fetchProperties = async () => {
    setLoading(true);
    try {
      const res = await fetch('/api/properties');
      const data = await res.json();
      setProperties(data);
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchProperties();
  }, []);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitting(true);
    try {
      const res = await fetch('/api/properties', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(formData),
      });
      if (res.ok) {
        setShowForm(false);
        setFormData({
          title: '',
          description: '',
          price: '',
          location: '',
          type: 'House',
          bedrooms: '',
          bathrooms: '',
          area: '',
          image_url: ''
        });
        fetchProperties();
      }
    } catch (err) {
      console.error(err);
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div className="min-h-screen bg-stone-50 py-20">
      <div className="max-w-7xl mx-auto px-4">
        <div className="flex flex-col md:flex-row justify-between items-center mb-12 gap-6">
          <div className="space-y-2 text-center md:text-left">
            <h1 className="text-4xl font-bold text-stone-900 tracking-tight">Property Listings</h1>
            <p className="text-stone-500">Discover the best properties in Sierra Leone</p>
          </div>
          
          <div className="flex items-center space-x-4">
            {user ? (
              <button
                onClick={() => setShowForm(true)}
                className="flex items-center space-x-2 px-6 py-3 bg-emerald-600 text-white font-bold rounded-full hover:bg-emerald-700 transition-all shadow-lg shadow-emerald-900/10"
              >
                <Plus className="w-5 h-5" />
                <span>List Property</span>
              </button>
            ) : (
              <div className="text-sm font-medium text-stone-500 bg-stone-200/50 px-4 py-2 rounded-full">
                Sign in to list your property
              </div>
            )}
          </div>
        </div>

        {/* Filters */}
        <div className="bg-white p-6 rounded-3xl shadow-sm border border-stone-200/50 mb-12 flex flex-wrap gap-4 items-center">
          <div className="flex-grow min-w-[200px] relative">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-stone-400" />
            <input type="text" placeholder="Search by title or location..." className="w-full pl-10 pr-4 py-2 bg-stone-50 border-none rounded-xl text-sm focus:ring-2 focus:ring-emerald-500" />
          </div>
          <select className="px-4 py-2 bg-stone-50 border-none rounded-xl text-sm focus:ring-2 focus:ring-emerald-500">
            <option>All Types</option>
            <option>House</option>
            <option>Apartment</option>
            <option>Commercial</option>
          </select>
          <select className="px-4 py-2 bg-stone-50 border-none rounded-xl text-sm focus:ring-2 focus:ring-emerald-500">
            <option>Any Price</option>
            <option>$0 - $100k</option>
            <option>$100k - $500k</option>
            <option>$500k+</option>
          </select>
          <button className="p-2 bg-stone-900 text-white rounded-xl hover:bg-stone-800 transition-all">
            <Filter className="w-5 h-5" />
          </button>
        </div>

        {loading ? (
          <div className="flex justify-center py-20">
            <Loader2 className="w-10 h-10 text-emerald-600 animate-spin" />
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {properties.map((prop: any) => (
              <motion.div
                layout
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                key={prop.id}
                className="bg-white rounded-3xl overflow-hidden shadow-sm hover:shadow-xl transition-all border border-stone-200/50 group"
              >
                <div className="relative h-64 overflow-hidden">
                  <img
                    src={prop.image_url || 'https://images.unsplash.com/photo-1560514481-f740959fe3f0?auto=format&fit=crop&q=80&w=1000'}
                    alt={prop.title}
                    className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                    referrerPolicy="no-referrer"
                  />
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
                  <div className="pt-2 text-[10px] text-stone-400 italic">
                    Listed by {prop.owner_name}
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        )}

        {/* Modal Form */}
        <AnimatePresence>
          {showForm && (
            <div className="fixed inset-0 z-[100] flex items-center justify-center px-4">
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                onClick={() => setShowForm(false)}
                className="absolute inset-0 bg-stone-900/60 backdrop-blur-sm"
              />
              <motion.div
                initial={{ opacity: 0, scale: 0.9, y: 20 }}
                animate={{ opacity: 1, scale: 1, y: 0 }}
                exit={{ opacity: 0, scale: 0.9, y: 20 }}
                className="relative w-full max-w-2xl bg-white rounded-[2.5rem] shadow-2xl overflow-hidden"
              >
                <div className="p-8 border-b border-stone-100 flex justify-between items-center bg-stone-50">
                  <h2 className="text-2xl font-bold text-stone-900">List Your Property</h2>
                  <button onClick={() => setShowForm(false)} className="p-2 hover:bg-stone-200 rounded-full transition-colors">
                    <X className="w-6 h-6" />
                  </button>
                </div>
                <form onSubmit={handleSubmit} className="p-8 grid grid-cols-1 md:grid-cols-2 gap-6 max-h-[70vh] overflow-y-auto">
                  <div className="space-y-2 md:col-span-2">
                    <label className="text-xs font-bold text-stone-400 uppercase tracking-wider">Property Title</label>
                    <input
                      required
                      type="text"
                      value={formData.title}
                      onChange={(e) => setFormData({ ...formData, title: e.target.value })}
                      className="w-full px-4 py-3 bg-stone-50 border-none rounded-xl text-sm focus:ring-2 focus:ring-emerald-500"
                      placeholder="e.g. Modern Villa with Sea View"
                    />
                  </div>
                  <div className="space-y-2 md:col-span-2">
                    <label className="text-xs font-bold text-stone-400 uppercase tracking-wider">Description</label>
                    <textarea
                      required
                      value={formData.description}
                      onChange={(e) => setFormData({ ...formData, description: e.target.value })}
                      className="w-full px-4 py-3 bg-stone-50 border-none rounded-xl text-sm focus:ring-2 focus:ring-emerald-500 min-h-[100px]"
                      placeholder="Describe your property..."
                    />
                  </div>
                  <div className="space-y-2">
                    <label className="text-xs font-bold text-stone-400 uppercase tracking-wider">Price ($)</label>
                    <input
                      required
                      type="number"
                      value={formData.price}
                      onChange={(e) => setFormData({ ...formData, price: e.target.value })}
                      className="w-full px-4 py-3 bg-stone-50 border-none rounded-xl text-sm focus:ring-2 focus:ring-emerald-500"
                    />
                  </div>
                  <div className="space-y-2">
                    <label className="text-xs font-bold text-stone-400 uppercase tracking-wider">Location</label>
                    <input
                      required
                      type="text"
                      value={formData.location}
                      onChange={(e) => setFormData({ ...formData, location: e.target.value })}
                      className="w-full px-4 py-3 bg-stone-50 border-none rounded-xl text-sm focus:ring-2 focus:ring-emerald-500"
                      placeholder="e.g. Aberdeen, Freetown"
                    />
                  </div>
                  <div className="space-y-2">
                    <label className="text-xs font-bold text-stone-400 uppercase tracking-wider">Type</label>
                    <select
                      value={formData.type}
                      onChange={(e) => setFormData({ ...formData, type: e.target.value })}
                      className="w-full px-4 py-3 bg-stone-50 border-none rounded-xl text-sm focus:ring-2 focus:ring-emerald-500"
                    >
                      <option>House</option>
                      <option>Apartment</option>
                      <option>Commercial</option>
                      <option>Land</option>
                    </select>
                  </div>
                  <div className="space-y-2">
                    <label className="text-xs font-bold text-stone-400 uppercase tracking-wider">Area (m²)</label>
                    <input
                      required
                      type="number"
                      value={formData.area}
                      onChange={(e) => setFormData({ ...formData, area: e.target.value })}
                      className="w-full px-4 py-3 bg-stone-50 border-none rounded-xl text-sm focus:ring-2 focus:ring-emerald-500"
                    />
                  </div>
                  <div className="space-y-2">
                    <label className="text-xs font-bold text-stone-400 uppercase tracking-wider">Bedrooms</label>
                    <input
                      type="number"
                      value={formData.bedrooms}
                      onChange={(e) => setFormData({ ...formData, bedrooms: e.target.value })}
                      className="w-full px-4 py-3 bg-stone-50 border-none rounded-xl text-sm focus:ring-2 focus:ring-emerald-500"
                    />
                  </div>
                  <div className="space-y-2">
                    <label className="text-xs font-bold text-stone-400 uppercase tracking-wider">Bathrooms</label>
                    <input
                      type="number"
                      value={formData.bathrooms}
                      onChange={(e) => setFormData({ ...formData, bathrooms: e.target.value })}
                      className="w-full px-4 py-3 bg-stone-50 border-none rounded-xl text-sm focus:ring-2 focus:ring-emerald-500"
                    />
                  </div>
                  <div className="space-y-2 md:col-span-2">
                    <label className="text-xs font-bold text-stone-400 uppercase tracking-wider">Image URL</label>
                    <input
                      type="url"
                      value={formData.image_url}
                      onChange={(e) => setFormData({ ...formData, image_url: e.target.value })}
                      className="w-full px-4 py-3 bg-stone-50 border-none rounded-xl text-sm focus:ring-2 focus:ring-emerald-500"
                      placeholder="https://images.unsplash.com/..."
                    />
                  </div>
                  <div className="md:col-span-2 pt-4">
                    <button
                      disabled={submitting}
                      className="w-full py-4 bg-stone-900 text-white font-bold rounded-2xl hover:bg-stone-800 transition-all flex items-center justify-center space-x-2"
                    >
                      {submitting ? <Loader2 className="w-5 h-5 animate-spin" /> : <span>Submit Listing</span>}
                    </button>
                  </div>
                </form>
              </motion.div>
            </div>
          )}
        </AnimatePresence>
      </div>
    </div>
  );
}
