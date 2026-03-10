import { useState, useEffect } from 'react';
import { motion } from 'motion/react';
import { Calendar, User, ArrowRight, Loader2 } from 'lucide-react';
import { Link } from 'react-router-dom';

export default function Blog() {
  const [posts, setPosts] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetch('/api/blog')
      .then(res => res.json())
      .then(data => {
        setPosts(data);
        setLoading(false);
      });
  }, []);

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
            Real Estate Insights
          </motion.h1>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
            className="text-stone-400 text-lg font-light"
          >
            Stay updated with the latest trends and news in Sierra Leone's property market.
          </motion.p>
        </div>
      </section>

      <section className="max-w-7xl mx-auto px-4 py-24">
        {loading ? (
          <div className="flex justify-center py-20">
            <Loader2 className="w-10 h-10 text-emerald-600 animate-spin" />
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-12">
            {posts.map((post: any, i) => (
              <motion.article
                key={post.id}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
                className="bg-white rounded-[2.5rem] overflow-hidden border border-stone-200/50 hover:shadow-2xl hover:shadow-stone-200/50 transition-all group"
              >
                <div className="relative h-64 overflow-hidden">
                  <img
                    src={post.image_url}
                    alt={post.title}
                    className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                    referrerPolicy="no-referrer"
                  />
                  <div className="absolute top-4 left-4 px-3 py-1 bg-emerald-600 text-white rounded-full text-[10px] font-bold uppercase tracking-wider">
                    Market News
                  </div>
                </div>
                <div className="p-8 space-y-6">
                  <div className="flex items-center space-x-4 text-xs font-bold text-stone-400 uppercase tracking-widest">
                    <span className="flex items-center"><Calendar className="w-4 h-4 mr-2" /> {new Date(post.created_at).toLocaleDateString()}</span>
                    <span className="flex items-center"><User className="w-4 h-4 mr-2" /> {post.author}</span>
                  </div>
                  <h3 className="text-2xl font-bold text-stone-900 leading-tight group-hover:text-emerald-600 transition-colors">
                    {post.title}
                  </h3>
                  <p className="text-stone-500 text-sm leading-relaxed line-clamp-3">
                    {post.content}
                  </p>
                  <Link
                    to={`/blog/${post.id}`}
                    className="inline-flex items-center space-x-2 text-stone-900 font-bold hover:text-emerald-600 transition-colors group/link"
                  >
                    <span>Read More</span>
                    <ArrowRight className="w-4 h-4 group-hover/link:translate-x-1 transition-transform" />
                  </Link>
                </div>
              </motion.article>
            ))}
          </div>
        )}
      </section>

      {/* Newsletter */}
      <section className="max-w-7xl mx-auto px-4 pb-24">
        <div className="bg-emerald-600 rounded-[3rem] p-12 md:p-20 text-center space-y-8 relative overflow-hidden">
          <div className="absolute top-0 left-0 w-full h-full bg-[url('https://www.transparenttextures.com/patterns/carbon-fibre.png')] opacity-10" />
          <div className="relative z-10 max-w-2xl mx-auto space-y-6">
            <h2 className="text-4xl font-bold text-white">Subscribe to Our Newsletter</h2>
            <p className="text-emerald-100">
              Get the latest property listings and market insights delivered straight to your inbox.
            </p>
            <form className="flex flex-col sm:flex-row gap-4 max-w-md mx-auto">
              <input
                type="email"
                placeholder="Enter your email"
                className="flex-grow px-6 py-4 bg-white/10 border border-white/20 rounded-full text-white placeholder:text-emerald-100 focus:outline-none focus:ring-2 focus:ring-white/50 backdrop-blur-md"
              />
              <button className="px-8 py-4 bg-white text-emerald-600 font-bold rounded-full hover:bg-stone-100 transition-all">
                Subscribe
              </button>
            </form>
          </div>
        </div>
      </section>
    </div>
  );
}
