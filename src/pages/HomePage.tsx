import { motion } from 'framer-motion';
import { Cpu, Zap, Trophy, Sparkles, TrendingUp, Users, Clock, Target } from 'lucide-react';

export default function HomePage() {
  const features = [
    {
      icon: <Cpu className="w-8 h-8" />,
      title: 'AI-Powered Games',
      description: 'Revolutionary game development using cutting-edge artificial intelligence',
    },
    {
      icon: <Zap className="w-8 h-8" />,
      title: 'Instant Play',
      description: 'Quick, addictive gameplay that keeps players coming back for more',
    },
    {
      icon: <Trophy className="w-8 h-8" />,
      title: 'Betting Excellence',
      description: 'Engaging crash and betting games designed for maximum excitement',
    },
    {
      icon: <Sparkles className="w-8 h-8" />,
      title: 'Seasonal Content',
      description: 'Fresh, time-limited games that create urgency and engagement',
    },
    {
      icon: <TrendingUp className="w-8 h-8" />,
      title: 'High Retention',
      description: 'Proven mechanics that keep players engaged and coming back',
    },
    {
      icon: <Users className="w-8 h-8" />,
      title: 'Social Features',
      description: 'Built-in social mechanics for community and competition',
    },
  ];

  const stats = [
    { value: '100+', label: 'Games in Pipeline' },
    { value: '50M+', label: 'Players Reached' },
    { value: '99.9%', label: 'Uptime' },
    { value: '24/7', label: 'Support' },
  ];

  return (
    <div className="relative z-10">
      <section className="min-h-screen flex items-center justify-center pt-20 px-6">
        <div className="container mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="text-center max-w-5xl mx-auto"
          >
            <motion.div
              initial={{ scale: 0.9, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              transition={{ duration: 1, delay: 0.2 }}
              className="inline-block mb-6"
            >
              <div className="px-6 py-2 backdrop-blur-lg bg-gradient-to-r from-cyan-500/20 to-blue-500/20 rounded-full border border-cyan-400/30">
                <span className="text-cyan-400 font-body text-sm uppercase tracking-widest">
                  The Future of Gaming is Here
                </span>
              </div>
            </motion.div>

            <motion.h1
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.4 }}
              className="text-6xl md:text-8xl font-display font-bold mb-6 leading-tight"
            >
              <span className="bg-gradient-to-r from-cyan-400 via-blue-500 to-purple-600 bg-clip-text text-transparent">
                AI-Powered Gaming
              </span>
              <br />
              <span className="text-white">Factory</span>
            </motion.h1>

            <motion.p
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.8, delay: 0.6 }}
              className="text-xl md:text-2xl text-gray-300 font-body mb-12 max-w-3xl mx-auto leading-relaxed"
            >
              Creating the next generation of crash games, betting experiences, and addictive gameplay.
              Powered by AI, designed for engagement, built for scale.
            </motion.p>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.8 }}
              className="flex gap-4 justify-center"
            >
              <button className="btn btn-lg bg-gradient-to-r from-cyan-500 to-blue-600 border-none text-white font-body hover:scale-105 transition-transform">
                <Sparkles className="w-5 h-5" />
                Explore Games
              </button>
              <button className="btn btn-lg backdrop-blur-lg bg-white/10 border border-cyan-400/30 text-cyan-400 font-body hover:bg-white/20 hover:scale-105 transition-transform">
                Learn More
              </button>
            </motion.div>
          </motion.div>
        </div>
      </section>

      <section className="py-32 px-6">
        <div className="container mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="text-center mb-20"
          >
            <h2 className="text-5xl md:text-6xl font-display font-bold mb-6 text-white">
              Why Choose <span className="text-cyan-400">Zensar Gaming</span>
            </h2>
            <p className="text-xl text-gray-400 font-body max-w-3xl mx-auto">
              We combine AI technology with proven gaming mechanics to create experiences that players love
            </p>
          </motion.div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {features.map((feature, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                whileHover={{ y: -10, scale: 1.02 }}
                className="backdrop-blur-xl bg-gradient-to-br from-white/5 to-white/10 p-8 rounded-2xl border border-cyan-400/20 hover:border-cyan-400/40 transition-all cursor-pointer group"
                style={{
                  boxShadow: '0 8px 32px rgba(0, 0, 0, 0.3)',
                }}
              >
                <div className="text-cyan-400 mb-4 group-hover:scale-110 transition-transform">
                  {feature.icon}
                </div>
                <h3 className="text-2xl font-display font-bold text-white mb-3">
                  {feature.title}
                </h3>
                <p className="text-gray-400 font-body leading-relaxed">
                  {feature.description}
                </p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      <section className="py-32 px-6">
        <div className="container mx-auto">
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="backdrop-blur-xl bg-gradient-to-br from-cyan-500/10 to-blue-600/10 p-16 rounded-3xl border border-cyan-400/30"
            style={{
              boxShadow: '0 8px 32px rgba(34, 211, 238, 0.2)',
            }}
          >
            <div className="text-center mb-16">
              <h2 className="text-5xl font-display font-bold text-white mb-4">
                Our Impact
              </h2>
              <p className="text-xl text-gray-400 font-body">
                Numbers that speak for themselves
              </p>
            </div>

            <div className="grid md:grid-cols-4 gap-8">
              {stats.map((stat, index) => (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.5, delay: index * 0.1 }}
                  className="text-center"
                >
                  <div className="text-5xl md:text-6xl font-display font-bold bg-gradient-to-r from-cyan-400 to-blue-500 bg-clip-text text-transparent mb-2">
                    {stat.value}
                  </div>
                  <div className="text-gray-400 font-body uppercase tracking-wider text-sm">
                    {stat.label}
                  </div>
                </motion.div>
              ))}
            </div>
          </motion.div>
        </div>
      </section>

      <section className="py-32 px-6">
        <div className="container mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="text-center mb-20"
          >
            <h2 className="text-5xl md:text-6xl font-display font-bold mb-6 text-white">
              Game Categories
            </h2>
            <p className="text-xl text-gray-400 font-body max-w-3xl mx-auto">
              From crash games to seasonal specials, we're building the most addictive gaming experiences
            </p>
          </motion.div>

          <div className="grid md:grid-cols-2 gap-8 max-w-4xl mx-auto">
            {[
              {
                icon: <Target className="w-12 h-12" />,
                title: 'Crash Games',
                description: 'High-tension multiplier games with instant gratification and strategic cash-out mechanics',
              },
              {
                icon: <Trophy className="w-12 h-12" />,
                title: 'Betting Games',
                description: 'Skill-based betting experiences that reward strategy and timing',
              },
              {
                icon: <Clock className="w-12 h-12" />,
                title: 'Seasonal Games',
                description: 'Limited-time events and holiday specials that create urgency and excitement',
              },
              {
                icon: <Sparkles className="w-12 h-12" />,
                title: 'Mini Games',
                description: 'Quick, addictive mini-games perfect for short play sessions',
              },
            ].map((category, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, x: index % 2 === 0 ? -30 : 30 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                whileHover={{ scale: 1.05 }}
                className="backdrop-blur-xl bg-gradient-to-br from-white/5 to-white/10 p-10 rounded-2xl border border-cyan-400/20 hover:border-cyan-400/40 transition-all cursor-pointer"
              >
                <div className="text-cyan-400 mb-4">{category.icon}</div>
                <h3 className="text-3xl font-display font-bold text-white mb-4">
                  {category.title}
                </h3>
                <p className="text-gray-400 font-body text-lg leading-relaxed">
                  {category.description}
                </p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
