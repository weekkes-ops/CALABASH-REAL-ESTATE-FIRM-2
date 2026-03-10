import { motion } from 'motion/react';
import { Building2, Home, Key, BarChart3, Gavel, ShieldCheck } from 'lucide-react';

const services = [
  {
    icon: Home,
    title: 'Property Sales',
    desc: 'We help you find and buy your dream home or investment property with ease and transparency.',
    features: ['Residential Sales', 'Commercial Sales', 'Land Acquisition']
  },
  {
    icon: Key,
    title: 'Property Management',
    desc: 'Comprehensive management services for landlords, ensuring your investment is well-maintained and profitable.',
    features: ['Tenant Screening', 'Maintenance', 'Rent Collection']
  },
  {
    icon: BarChart3,
    title: 'Real Estate Consulting',
    desc: 'Expert advice on market trends, investment strategies, and portfolio optimization in Sierra Leone.',
    features: ['Market Analysis', 'Investment Planning', 'Feasibility Studies']
  },
  {
    icon: Gavel,
    title: 'Legal Assistance',
    desc: 'Navigating the legal complexities of property ownership and transactions with our expert legal partners.',
    features: ['Title Verification', 'Contract Drafting', 'Dispute Resolution']
  },
  {
    icon: Building2,
    title: 'Commercial Leasing',
    desc: 'Finding the perfect space for your business to thrive in Freetown\'s competitive commercial landscape.',
    features: ['Office Spaces', 'Retail Units', 'Industrial Warehouses']
  },
  {
    icon: ShieldCheck,
    title: 'Valuation Services',
    desc: 'Accurate and professional property valuations for sales, insurance, or financial purposes.',
    features: ['Market Valuation', 'Rental Valuation', 'Asset Appraisal']
  }
];

export default function Services() {
  return (
    <div className="min-h-screen bg-stone-50">
      {/* Hero */}
      <section className="bg-stone-900 py-32 text-center">
        <div className="max-w-4xl mx-auto px-4 space-y-6">
          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-5xl md:text-6xl font-bold text-white tracking-tight"
          >
            Our Professional Services
          </motion.h1>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
            className="text-stone-400 text-lg font-light"
          >
            Comprehensive real estate solutions tailored to your unique needs.
          </motion.p>
        </div>
      </section>

      {/* Services Grid */}
      <section className="max-w-7xl mx-auto px-4 py-24">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {services.map((service, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1 }}
              className="bg-white p-10 rounded-[2.5rem] border border-stone-200/50 hover:border-emerald-200 hover:shadow-2xl hover:shadow-emerald-500/5 transition-all group"
            >
              <div className="w-16 h-16 bg-emerald-50 rounded-2xl flex items-center justify-center text-emerald-600 mb-8 group-hover:bg-emerald-600 group-hover:text-white transition-all">
                <service.icon className="w-8 h-8" />
              </div>
              <h3 className="text-2xl font-bold text-stone-900 mb-4">{service.title}</h3>
              <p className="text-stone-500 text-sm leading-relaxed mb-8">{service.desc}</p>
              <ul className="space-y-3">
                {service.features.map((feature, j) => (
                  <li key={j} className="flex items-center text-xs font-bold text-stone-400 uppercase tracking-wider">
                    <div className="w-1.5 h-1.5 bg-emerald-500 rounded-full mr-3" />
                    {feature}
                  </li>
                ))}
              </ul>
            </motion.div>
          ))}
        </div>
      </section>

      {/* Process Section */}
      <section className="bg-white py-24">
        <div className="max-w-7xl mx-auto px-4">
          <div className="text-center max-w-3xl mx-auto mb-20 space-y-4">
            <h2 className="text-sm font-bold text-emerald-600 uppercase tracking-[0.3em]">How We Work</h2>
            <h3 className="text-4xl font-bold text-stone-900">Our Simple Process</h3>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-4 gap-12">
            {[
              { step: '01', title: 'Consultation', desc: 'We discuss your goals and requirements in detail.' },
              { step: '02', title: 'Strategy', desc: 'We develop a customized plan to achieve your objectives.' },
              { step: '03', title: 'Execution', desc: 'Our team works tirelessly to implement the strategy.' },
              { step: '04', title: 'Success', desc: 'We deliver results that exceed your expectations.' },
            ].map((item, i) => (
              <div key={i} className="relative space-y-6">
                <span className="text-6xl font-black text-stone-100 absolute -top-10 -left-4 z-0">{item.step}</span>
                <div className="relative z-10 space-y-4">
                  <h4 className="text-xl font-bold text-stone-900">{item.title}</h4>
                  <p className="text-stone-500 text-sm leading-relaxed">{item.desc}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
