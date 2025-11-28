import { motion } from 'framer-motion';
import { Building2, Globe, Award, TrendingUp, Lightbulb, Shield, Users2, Rocket } from 'lucide-react';

export default function AboutPage() {
  const values = [
    {
      icon: <Lightbulb className="w-8 h-8" />,
      title: 'Innovation First',
      description: 'We leverage cutting-edge AI technology to push the boundaries of gaming',
    },
    {
      icon: <Shield className="w-8 h-8" />,
      title: 'Trust & Security',
      description: 'Built on enterprise-grade infrastructure with world-class security',
    },
    {
      icon: <Users2 className="w-8 h-8" />,
      title: 'Player-Centric',
      description: 'Every decision is made with player experience and satisfaction in mind',
    },
    {
      icon: <Rocket className="w-8 h-8" />,
      title: 'Rapid Deployment',
      description: 'Fast iteration cycles to bring new games to market quickly',
    },
  ];

  const milestones = [
    { year: '2020', event: 'Zensar Technologies enters gaming domain' },
    { year: '2021', event: 'Launch of first AI-powered game engine' },
    { year: '2022', event: 'Reached 10M+ active players globally' },
    { year: '2023', event: 'Expanded to crash games and betting platforms' },
    { year: '2024', event: 'Launched gaming factory concept' },
  ];

  return (
    <div className="relative z-10 pt-32 px-6 pb-20">
      <div className="container mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="text-center mb-20"
        >
          <motion.div
            initial={{ scale: 0 }}
            animate={{ scale: 1 }}
            transition={{ duration: 0.5, delay: 0.2 }}
            className="inline-block mb-6"
          >
            <Building2 className="w-20 h-20 text-cyan-400" />
          </motion.div>
          <h1 className="text-6xl md:text-7xl font-display font-bold mb-6 text-white">
            About <span className="text-cyan-400">Zensar Gaming</span>
          </h1>
          <p className="text-xl md:text-2xl text-gray-400 font-body max-w-4xl mx-auto leading-relaxed">
            A division of Zensar Technologies, pioneering the future of AI-powered gaming experiences
          </p>
        </motion.div>

        <section className="mb-32">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="backdrop-blur-xl bg-gradient-to-br from-white/5 to-white/10 p-12 md:p-16 rounded-3xl border border-cyan-400/20"
            style={{
              boxShadow: '0 8px 32px rgba(0, 0, 0, 0.3)',
            }}
          >
            <h2 className="text-4xl md:text-5xl font-display font-bold text-white mb-8">
              Our Story
            </h2>
            <div className="space-y-6 text-gray-300 font-body text-lg leading-relaxed">
              <p>
                Zensar Gaming is the innovative gaming division of Zensar Technologies, a global leader in
                digital solutions and technology services. Building on decades of technological excellence,
                we've entered the gaming industry with a revolutionary approach.
              </p>
              <p>
                Our mission is to create a gaming factory that produces high-quality, engaging games at scale.
                By combining artificial intelligence with proven gaming mechanics, we're developing crash games,
                betting platforms, and seasonal experiences that captivate millions of players worldwide.
              </p>
              <p>
                Unlike traditional casino games, our focus is on skill-based, addictive gameplay that rewards
                strategy and timing. We're building games that are easy to learn, hard to master, and impossible
                to put down.
              </p>
            </div>
          </motion.div>
        </section>

        <section className="mb-32">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="text-center mb-16"
          >
            <h2 className="text-4xl md:text-5xl font-display font-bold text-white mb-6">
              Our Values
            </h2>
            <p className="text-xl text-gray-400 font-body max-w-3xl mx-auto">
              The principles that guide everything we do
            </p>
          </motion.div>

          <div className="grid md:grid-cols-2 gap-8">
            {values.map((value, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, x: index % 2 === 0 ? -30 : 30 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                whileHover={{ y: -10, scale: 1.02 }}
                className="backdrop-blur-xl bg-gradient-to-br from-white/5 to-white/10 p-10 rounded-2xl border border-cyan-400/20 hover:border-cyan-400/40 transition-all group cursor-pointer"
              >
                <div className="text-cyan-400 mb-4 group-hover:scale-110 transition-transform">
                  {value.icon}
                </div>
                <h3 className="text-2xl font-display font-bold text-white mb-4">
                  {value.title}
                </h3>
                <p className="text-gray-400 font-body leading-relaxed text-lg">
                  {value.description}
                </p>
              </motion.div>
            ))}
          </div>
        </section>

        <section className="mb-32">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="text-center mb-16"
          >
            <h2 className="text-4xl md:text-5xl font-display font-bold text-white mb-6">
              Our Journey
            </h2>
            <p className="text-xl text-gray-400 font-body max-w-3xl mx-auto">
              Key milestones in our gaming revolution
            </p>
          </motion.div>

          <div className="max-w-4xl mx-auto">
            {milestones.map((milestone, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, x: -50 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                className="relative pl-8 pb-12 border-l-2 border-cyan-400/30 last:pb-0"
              >
                <div className="absolute left-0 top-0 w-4 h-4 bg-cyan-400 rounded-full -translate-x-[9px]" />
                <div className="backdrop-blur-xl bg-white/5 p-6 rounded-xl border border-cyan-400/20 hover:border-cyan-400/40 transition-all">
                  <div className="text-3xl font-display font-bold text-cyan-400 mb-2">
                    {milestone.year}
                  </div>
                  <div className="text-gray-300 font-body text-lg">
                    {milestone.event}
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </section>

        <section className="mb-20">
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="backdrop-blur-xl bg-gradient-to-br from-cyan-500/10 to-blue-600/10 p-16 rounded-3xl border border-cyan-400/30 text-center"
            style={{
              boxShadow: '0 8px 32px rgba(34, 211, 238, 0.2)',
            }}
          >
            <Globe className="w-16 h-16 text-cyan-400 mx-auto mb-6" />
            <h2 className="text-4xl md:text-5xl font-display font-bold text-white mb-6">
              Powered by Zensar Technologies
            </h2>
            <p className="text-xl text-gray-300 font-body max-w-3xl mx-auto mb-8 leading-relaxed">
              Built on the foundation of a global technology leader with over 11,000 associates across 30+ countries.
              We bring enterprise-grade reliability, security, and innovation to the gaming industry.
            </p>
            <div className="grid md:grid-cols-3 gap-8 mt-12">
              <div>
                <div className="text-4xl font-display font-bold text-cyan-400 mb-2">30+</div>
                <div className="text-gray-400 font-body">Countries</div>
              </div>
              <div>
                <div className="text-4xl font-display font-bold text-cyan-400 mb-2">11,000+</div>
                <div className="text-gray-400 font-body">Associates</div>
              </div>
              <div>
                <div className="text-4xl font-display font-bold text-cyan-400 mb-2">35+</div>
                <div className="text-gray-400 font-body">Years of Excellence</div>
              </div>
            </div>
          </motion.div>
        </section>
      </div>
    </div>
  );
}
