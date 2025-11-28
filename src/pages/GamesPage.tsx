import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X, Zap, Trophy, Clock, Sparkles, Target, Dice5, TrendingUp, Crown } from 'lucide-react';

interface Game {
  id: number;
  title: string;
  category: string;
  color: string;
  icon: JSX.Element;
}

export default function GamesPage() {
  const [selectedGame, setSelectedGame] = useState<Game | null>(null);

  const games: Game[] = [
    { id: 1, title: 'Rocket Crash', category: 'Crash Game', color: '#ef4444', icon: <Zap className="w-8 h-8" /> },
    { id: 2, title: 'Multiplier Madness', category: 'Crash Game', color: '#f59e0b', icon: <TrendingUp className="w-8 h-8" /> },
    { id: 3, title: 'Fortune Spin', category: 'Betting Game', color: '#10b981', icon: <Trophy className="w-8 h-8" /> },
    { id: 4, title: 'Quick Blast', category: 'Mini Game', color: '#3b82f6', icon: <Sparkles className="w-8 h-8" /> },
    { id: 5, title: 'Holiday Rush', category: 'Seasonal', color: '#8b5cf6', icon: <Clock className="w-8 h-8" /> },
    { id: 6, title: 'Target Master', category: 'Skill Game', color: '#ec4899', icon: <Target className="w-8 h-8" /> },
    { id: 7, title: 'Lucky Dice', category: 'Betting Game', color: '#14b8a6', icon: <Dice5 className="w-8 h-8" /> },
    { id: 8, title: 'Crown Jewels', category: 'Premium', color: '#f97316', icon: <Crown className="w-8 h-8" /> },
    { id: 9, title: 'Speed Runner', category: 'Mini Game', color: '#06b6d4', icon: <Zap className="w-8 h-8" /> },
    { id: 10, title: 'Mega Win', category: 'Crash Game', color: '#a855f7', icon: <Trophy className="w-8 h-8" /> },
    { id: 11, title: 'Time Attack', category: 'Seasonal', color: '#eab308', icon: <Clock className="w-8 h-8" /> },
    { id: 12, title: 'Precision Strike', category: 'Skill Game', color: '#22c55e', icon: <Target className="w-8 h-8" /> },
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
          <h1 className="text-6xl md:text-7xl font-display font-bold mb-6 text-white">
            Our <span className="text-cyan-400">Games</span>
          </h1>
          <p className="text-xl md:text-2xl text-gray-400 font-body max-w-4xl mx-auto leading-relaxed">
            Explore our collection of AI-powered gaming experiences
          </p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
          {games.map((game, index) => (
            <motion.div
              key={game.id}
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.5, delay: index * 0.05 }}
              whileHover={{ y: -10, scale: 1.05 }}
              onClick={() => setSelectedGame(game)}
              className="backdrop-blur-xl bg-gradient-to-br from-white/5 to-white/10 p-8 rounded-2xl border border-cyan-400/20 hover:border-cyan-400/40 transition-all cursor-pointer group relative overflow-hidden"
              style={{
                boxShadow: '0 8px 32px rgba(0, 0, 0, 0.3)',
              }}
            >
              <div
                className="absolute inset-0 opacity-0 group-hover:opacity-20 transition-opacity"
                style={{
                  background: `linear-gradient(135deg, ${game.color} 0%, transparent 100%)`,
                }}
              />

              <div className="relative z-10">
                <div
                  className="mb-4 group-hover:scale-110 transition-transform"
                  style={{ color: game.color }}
                >
                  {game.icon}
                </div>
                <h3 className="text-2xl font-display font-bold text-white mb-2">
                  {game.title}
                </h3>
                <div
                  className="inline-block px-3 py-1 rounded-full text-xs font-body uppercase tracking-wider"
                  style={{
                    backgroundColor: `${game.color}20`,
                    color: game.color,
                  }}
                >
                  {game.category}
                </div>
              </div>
            </motion.div>
          ))}
        </div>

        <AnimatePresence>
          {selectedGame && (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setSelectedGame(null)}
              className="fixed inset-0 bg-black/80 backdrop-blur-sm z-50 flex items-center justify-center p-4"
            >
              <motion.div
                initial={{ scale: 0.9, opacity: 0 }}
                animate={{ scale: 1, opacity: 1 }}
                exit={{ scale: 0.9, opacity: 0 }}
                onClick={(e) => e.stopPropagation()}
                className="backdrop-blur-xl bg-gradient-to-br from-gray-900/95 to-black/95 p-8 rounded-3xl border-2 max-w-4xl w-full relative"
                style={{
                  borderColor: selectedGame.color,
                  boxShadow: `0 0 60px ${selectedGame.color}40`,
                }}
              >
                <button
                  onClick={() => setSelectedGame(null)}
                  className="absolute top-6 right-6 text-white hover:text-cyan-400 transition-colors"
                >
                  <X className="w-8 h-8" />
                </button>

                <div className="flex items-center gap-4 mb-8">
                  <div style={{ color: selectedGame.color }}>
                    {selectedGame.icon}
                  </div>
                  <div>
                    <h2 className="text-4xl font-display font-bold text-white">
                      {selectedGame.title}
                    </h2>
                    <p
                      className="text-sm font-body uppercase tracking-wider mt-1"
                      style={{ color: selectedGame.color }}
                    >
                      {selectedGame.category}
                    </p>
                  </div>
                </div>

                <div
                  className="aspect-video rounded-2xl flex items-center justify-center text-2xl font-display font-bold"
                  style={{
                    backgroundColor: selectedGame.color,
                    boxShadow: `0 8px 32px ${selectedGame.color}40`,
                  }}
                >
                  <span className="text-white/90">
                    GAME PREVIEW
                  </span>
                </div>

                <div className="mt-6 text-gray-400 font-body text-center">
                  Coming Soon - Full game integration in progress
                </div>
              </motion.div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </div>
  );
}
