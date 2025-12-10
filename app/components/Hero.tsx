'use client';

import { motion } from 'framer-motion';
import { TrendingUp, ArrowRight, BarChart3, LineChart } from 'lucide-react';
import Image from 'next/image';

const Hero = () => {
  return (
    <section id="hero" className="relative min-h-screen flex items-center justify-center overflow-hidden pt-20">
      <div className="absolute inset-0 z-0">
        <div className="relative w-full h-full">
          <Image
            src="/folder-albany-trading-stockmarket.jpg"
            alt="Albany Trading Background"
            fill
            className="object-cover opacity-20"
            priority
          />
        </div>
        <div className="absolute inset-0 bg-gradient-to-b from-[#0c0c0c] via-[#0c0c0c]/95 to-[#0c0c0c] z-10"></div>
        <div className="absolute inset-0 bg-[#d4af37]/5 mix-blend-overlay z-10"></div>
      </div>

      <div className="absolute top-20 left-10 opacity-30">
        <motion.div
          animate={{
            y: [0, -20, 0],
            rotate: [0, 5, 0],
          }}
          transition={{
            duration: 5,
            repeat: Infinity,
            ease: 'easeInOut',
          }}
        >
          <BarChart3 className="w-32 h-32 text-[#d4af37]" />
        </motion.div>
      </div>

      <div className="absolute bottom-20 right-10 opacity-30">
        <motion.div
          animate={{
            y: [0, 20, 0],
            rotate: [0, -5, 0],
          }}
          transition={{
            duration: 6,
            repeat: Infinity,
            ease: 'easeInOut',
          }}
        >
          <LineChart className="w-40 h-40 text-[#d4af37]" />
        </motion.div>
      </div>

      <div className="container mx-auto px-6 relative z-20">
        <div className="max-w-5xl mx-auto text-center">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="mb-6"
          >
            <span className="inline-block px-6 py-2 bg-[#d4af37]/10 border border-[#d4af37]/30 rounded-full text-[#d4af37] text-sm font-semibold mb-6">
              Trading de Excelência
            </span>
          </motion.div>

          <motion.h1
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="text-5xl md:text-7xl lg:text-8xl font-bold mb-6 leading-tight"
          >
            <span className="text-white">Albany Trading</span>
            <br />
            <span className="gold-gradient font-serif">& Stock Market</span>
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.4 }}
            className="text-xl md:text-2xl text-gray-400 mb-12 max-w-3xl mx-auto leading-relaxed"
          >
            Excelência em trading e investimentos com tecnologia de ponta, estratégias comprovadas e análise de mercado em tempo real
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.6 }}
            className="flex flex-col sm:flex-row items-center justify-center gap-6"
          >
            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className="group px-8 py-4 bg-gradient-to-r from-[#d4af37] to-[#b8941f] text-[#0c0c0c] rounded-lg font-bold text-lg shadow-lg shadow-[#d4af37]/30 hover:shadow-[#d4af37]/50 transition-all flex items-center space-x-2"
            >
              <span>Começar Agora</span>
              <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
            </motion.button>

            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className="px-8 py-4 bg-transparent border-2 border-[#d4af37] text-[#d4af37] rounded-lg font-bold text-lg hover:bg-[#d4af37]/10 transition-all"
            >
              Saiba Mais
            </motion.button>
          </motion.div>

          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 1, delay: 0.8 }}
            className="mt-16 grid grid-cols-2 md:grid-cols-4 gap-8"
          >
            {[
              { value: '10K+', label: 'Clientes Ativos' },
              { value: '98%', label: 'Satisfação' },
              { value: '$500M+', label: 'Volume Negociado' },
              { value: '24/7', label: 'Suporte' },
            ].map((stat, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: 0.9 + i * 0.1 }}
                className="relative group"
              >
                <div className="absolute inset-0 bg-[#d4af37]/5 rounded-lg blur-xl group-hover:bg-[#d4af37]/10 transition-all"></div>
                <div className="relative p-6 border border-[#d4af37]/20 rounded-lg hover:border-[#d4af37]/40 transition-all">
                  <div className="text-3xl md:text-4xl font-bold text-[#d4af37] mb-2">
                    {stat.value}
                  </div>
                  <div className="text-sm text-gray-400">{stat.label}</div>
                </div>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </div>

      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 1, delay: 1.2 }}
        className="absolute bottom-10 left-1/2 transform -translate-x-1/2 z-20"
      >
        <motion.div
          animate={{ y: [0, 10, 0] }}
          transition={{
            duration: 2,
            repeat: Infinity,
            ease: 'easeInOut',
          }}
          className="flex flex-col items-center space-y-2"
        >
          <span className="text-[#d4af37] text-sm">Explore</span>
          <TrendingUp className="w-6 h-6 text-[#d4af37]" />
        </motion.div>
      </motion.div>
    </section>
  );
};

export default Hero;
