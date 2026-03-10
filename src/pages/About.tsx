import { motion } from 'motion/react';
import { Target, Eye, Award, Users } from 'lucide-react';

export default function About() {
  return (
    <div className="min-h-screen">
      {/* Hero Section */}
      <section className="relative h-[50vh] flex items-center justify-center overflow-hidden">
        <div className="absolute inset-0 bg-stone-900/60 z-10" />
        <img
          src="https://images.unsplash.com/photo-1582407947304-fd86f028f716?auto=format&fit=crop&q=80&w=1920"
          className="absolute inset-0 w-full h-full object-cover"
          alt="About Us"
          referrerPolicy="no-referrer"
        />
        <div className="relative z-20 text-center space-y-4 px-4">
          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-5xl md:text-6xl font-bold text-white tracking-tight"
          >
            About Calabash
          </motion.h1>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
            className="text-stone-200 text-lg max-w-2xl mx-auto font-light"
          >
            Building trust and excellence in Sierra Leone's real estate market since inception.
          </motion.p>
        </div>
      </section>

      {/* Content Section */}
      <section className="max-w-7xl mx-auto px-4 py-24">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-20 items-center">
          <div className="space-y-8">
            <div className="space-y-4">
              <h2 className="text-sm font-bold text-emerald-600 uppercase tracking-[0.3em]">Our Story</h2>
              <h3 className="text-4xl font-bold text-stone-900 leading-tight">
                Sierra Leone's Most Trusted Real Estate Partner
              </h3>
            </div>
            <p className="text-stone-500 leading-relaxed">
              CALABASH REAL ESTATE FIRM1 was founded with a clear vision: to professionalize the real estate industry in Sierra Leone. Based in the heart of Freetown at 11 Dillet Street, we have grown to become a beacon of reliability and excellence.
            </p>
            <p className="text-stone-500 leading-relaxed">
              Our team combines local market expertise with international standards of service. Whether you are looking to buy your first home, manage a commercial portfolio, or invest in land, we provide the guidance and support you need.
            </p>
            <div className="grid grid-cols-2 gap-8 pt-4">
              <div className="space-y-1">
                <span className="text-4xl font-bold text-stone-900">10+</span>
                <p className="text-xs font-bold text-stone-400 uppercase tracking-widest">Years Experience</p>
              </div>
              <div className="space-y-1">
                <span className="text-4xl font-bold text-stone-900">500+</span>
                <p className="text-xs font-bold text-stone-400 uppercase tracking-widest">Properties Sold</p>
              </div>
            </div>
          </div>
          <div className="relative">
            <div className="aspect-square rounded-[3rem] overflow-hidden shadow-2xl">
              <img
                src="https://images.unsplash.com/photo-1560514481-f740959fe3f0?auto=format&fit=crop&q=80&w=1000"
                className="w-full h-full object-cover"
                alt="Office"
                referrerPolicy="no-referrer"
              />
            </div>
            <div className="absolute -bottom-10 -left-10 bg-emerald-600 p-10 rounded-[2.5rem] text-white hidden md:block shadow-xl">
              <Award className="w-12 h-12 mb-4" />
              <p className="font-bold text-xl">Best Firm 2023</p>
              <p className="text-emerald-100 text-sm">Real Estate Awards SL</p>
            </div>
          </div>
        </div>
      </section>

      {/* Mission & Vision */}
      <section className="bg-stone-900 py-24 text-white">
        <div className="max-w-7xl mx-auto px-4 grid grid-cols-1 md:grid-cols-2 gap-16">
          <div className="space-y-6 p-10 bg-white/5 rounded-[2.5rem] backdrop-blur-sm border border-white/10">
            <div className="w-16 h-16 bg-emerald-600 rounded-2xl flex items-center justify-center">
              <Target className="w-8 h-8" />
            </div>
            <h4 className="text-2xl font-bold">Our Mission</h4>
            <p className="text-stone-400 leading-relaxed">
              To provide transparent, efficient, and professional real estate services that empower our clients to make informed decisions and build wealth through property.
            </p>
          </div>
          <div className="space-y-6 p-10 bg-white/5 rounded-[2.5rem] backdrop-blur-sm border border-white/10">
            <div className="w-16 h-16 bg-emerald-600 rounded-2xl flex items-center justify-center">
              <Eye className="w-8 h-8" />
            </div>
            <h4 className="text-2xl font-bold">Our Vision</h4>
            <p className="text-stone-400 leading-relaxed">
              To be the leading real estate firm in West Africa, recognized for our integrity, innovation, and commitment to community development.
            </p>
          </div>
        </div>
      </section>

      {/* Team Section */}
      <section className="max-w-7xl mx-auto px-4 py-24">
        <div className="text-center max-w-3xl mx-auto mb-20 space-y-4">
          <h2 className="text-sm font-bold text-emerald-600 uppercase tracking-[0.3em]">Our Leadership</h2>
          <h3 className="text-4xl font-bold text-stone-900">The Minds Behind Calabash</h3>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-12">
          {[
            { name: 'Samuel Bangura', role: 'Managing Director', img: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&q=80&w=400' },
            { name: 'Fatu Kamara', role: 'Head of Sales', img: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&q=80&w=400' },
            { name: 'Ibrahim Sesay', role: 'Lead Consultant', img: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&q=80&w=400' },
          ].map((member, i) => (
            <div key={i} className="group text-center space-y-6">
              <div className="aspect-[4/5] rounded-[2.5rem] overflow-hidden shadow-lg group-hover:shadow-2xl transition-all">
                <img src={member.img} className="w-full h-full object-cover grayscale group-hover:grayscale-0 transition-all duration-500" alt={member.name} referrerPolicy="no-referrer" />
              </div>
              <div>
                <h5 className="text-xl font-bold text-stone-900">{member.name}</h5>
                <p className="text-emerald-600 font-medium text-sm">{member.role}</p>
              </div>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}
