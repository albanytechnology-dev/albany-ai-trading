'use client';

import { motion } from 'framer-motion';
import { ArrowUpRight, TrendingUp } from 'lucide-react';

const Portfolio = () => {
  const portfolioItems = [
    {
      title: 'Estratégia Day Trade S&P 500',
      description: 'Sistema automatizado com 87% de taxa de acerto em 2024',
      roi: '+243%',
      period: '12 meses',
      category: 'Ações',
    },
    {
      title: 'Swing Trading Forex Premium',
      description: 'Múltiplos pares de moedas com gestão de risco avançada',
      roi: '+189%',
      period: '12 meses',
      category: 'Forex',
    },
    {
      title: 'Portfólio Cripto Institucional',
      description: 'Diversificação estratégica em ativos digitais principais',
      roi: '+321%',
      period: '12 meses',
      category: 'Cripto',
    },
    {
      title: 'Arbitragem Multi-Exchange',
      description: 'Exploração de diferenças de preços entre plataformas',
      roi: '+156%',
      period: '12 meses',
      category: 'Arbitragem',
    },
    {
      title: 'Options Trading Avançado',
      description: 'Estratégias complexas com derivativos e hedge',
      roi: '+198%',
      period: '12 meses',
      category: 'Opções',
    },
    {
      title: 'Commodities Trading Elite',
      description: 'Ouro, petróleo e metais preciosos com análise fundamental',
      roi: '+167%',
      period: '12 meses',
      category: 'Commodities',
    },
  ];

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.15,
      },
    },
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 50 },
    visible: {
      opacity: 1,
      y: 0,
      transition: {
        duration: 0.6,
      },
    },
  };

  return (
    <section id="portfolio" className="py-24 bg-gradient-to-b from-[#1a1a1a] to-[#0c0c0c] relative overflow-hidden">
      <div className="absolute inset-0 opacity-5">
        <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] bg-[#d4af37] rounded-full blur-3xl"></div>
      </div>

      <div className="container mx-auto px-6 relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="text-center mb-16"
        >
          <span className="inline-block px-6 py-2 bg-[#d4af37]/10 border border-[#d4af37]/30 rounded-full text-[#d4af37] text-sm font-semibold mb-4">
            Resultados Comprovados
          </span>
          <h2 className="text-4xl md:text-6xl font-bold mb-6">
            <span className="text-white">Nosso </span>
            <span className="gold-gradient">Portfólio</span>
          </h2>
          <p className="text-xl text-gray-400 max-w-3xl mx-auto">
            Estratégias que geraram resultados extraordinários para nossos clientes
          </p>
        </motion.div>

        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8"
        >
          {portfolioItems.map((item, index) => (
            <motion.div
              key={index}
              variants={itemVariants}
              whileHover={{ scale: 1.05, y: -10 }}
              className="relative group cursor-pointer"
            >
              <div className="absolute inset-0 bg-gradient-to-br from-[#d4af37]/20 to-transparent rounded-2xl blur-xl opacity-0 group-hover:opacity-100 transition-all duration-500"></div>

              <div className="relative h-full">
                <div className="h-48 bg-gradient-to-br from-[#d4af37]/20 via-[#d4af37]/10 to-transparent rounded-t-2xl border-t border-x border-[#d4af37]/20 flex items-center justify-center relative overflow-hidden">
                  <div className="absolute inset-0 opacity-10">
                    <div className="absolute top-4 left-4 w-32 h-32 border border-[#d4af37] rounded-full"></div>
                    <div className="absolute bottom-4 right-4 w-24 h-24 border border-[#d4af37] rounded-full"></div>
                  </div>

                  <div className="relative z-10 text-center">
                    <TrendingUp className="w-16 h-16 text-[#d4af37] mx-auto mb-4" />
                    <span className="inline-block px-4 py-1 bg-[#d4af37]/20 border border-[#d4af37] rounded-full text-[#d4af37] text-sm font-semibold">
                      {item.category}
                    </span>
                  </div>
                </div>

                <div className="p-6 bg-[#0c0c0c] border-b border-x border-[#d4af37]/20 rounded-b-2xl group-hover:border-[#d4af37]/50 transition-all">
                  <h3 className="text-xl font-bold text-white mb-3 group-hover:text-[#d4af37] transition-colors">
                    {item.title}
                  </h3>

                  <p className="text-gray-400 text-sm mb-4 leading-relaxed">
                    {item.description}
                  </p>

                  <div className="flex items-center justify-between pt-4 border-t border-[#d4af37]/10">
                    <div>
                      <div className="text-2xl font-bold text-[#d4af37] mb-1">
                        {item.roi}
                      </div>
                      <div className="text-xs text-gray-500">{item.period}</div>
                    </div>

                    <motion.div
                      whileHover={{ scale: 1.1, rotate: 45 }}
                      className="w-10 h-10 bg-gradient-to-br from-[#d4af37] to-[#b8941f] rounded-full flex items-center justify-center"
                    >
                      <ArrowUpRight className="w-5 h-5 text-[#0c0c0c]" />
                    </motion.div>
                  </div>
                </div>
              </div>
            </motion.div>
          ))}
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8, delay: 0.4 }}
          className="mt-16 text-center"
        >
          <p className="text-gray-400 mb-6">
            Estes resultados são baseados em desempenho histórico e não garantem retornos futuros
          </p>
          <motion.button
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            className="px-8 py-4 bg-gradient-to-r from-[#d4af37] to-[#b8941f] text-[#0c0c0c] rounded-lg font-bold text-lg shadow-lg shadow-[#d4af37]/30 hover:shadow-[#d4af37]/50 transition-all"
          >
            Ver Mais Resultados
          </motion.button>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8, delay: 0.6 }}
          className="mt-16 grid grid-cols-2 md:grid-cols-4 gap-6"
        >
          {[
            { label: 'ROI Médio', value: '215%' },
            { label: 'Estratégias Ativas', value: '47+' },
            { label: 'Taxa de Acerto', value: '84%' },
            { label: 'Volume Total', value: '$2.3B' },
          ].map((stat, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, scale: 0.8 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: 0.7 + i * 0.1 }}
              className="p-6 bg-gradient-to-br from-[#1a1a1a] to-[#0c0c0c] border border-[#d4af37]/20 rounded-xl text-center hover:border-[#d4af37]/50 transition-all"
            >
              <div className="text-3xl font-bold text-[#d4af37] mb-2">
                {stat.value}
              </div>
              <div className="text-sm text-gray-400">{stat.label}</div>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
};

export default Portfolio;
