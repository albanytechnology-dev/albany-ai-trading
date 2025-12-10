'use client';

import { motion } from 'framer-motion';
import { Shield, Zap, TrendingUp, Users, Lock, BarChart3 } from 'lucide-react';

const Benefits = () => {
  const benefits = [
    {
      icon: Shield,
      title: 'Segurança Total',
      description: 'Proteção avançada com criptografia de ponta e conformidade regulatória completa para seus investimentos.',
    },
    {
      icon: Zap,
      title: 'Execução Ultrarrápida',
      description: 'Plataforma de alta performance com latência mínima para aproveitar todas as oportunidades do mercado.',
    },
    {
      icon: TrendingUp,
      title: 'Análise Preditiva',
      description: 'Algoritmos avançados de IA para previsão de tendências e identificação de oportunidades lucrativas.',
    },
    {
      icon: Users,
      title: 'Comunidade Elite',
      description: 'Acesso exclusivo a uma comunidade de traders profissionais e insights de especialistas do mercado.',
    },
    {
      icon: Lock,
      title: 'Regulamentação Completa',
      description: 'Totalmente licenciados e regulamentados pelas principais autoridades financeiras globais.',
    },
    {
      icon: BarChart3,
      title: 'Ferramentas Profissionais',
      description: 'Suite completa de ferramentas de análise técnica e fundamental usadas pelos maiores traders.',
    },
  ];

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.2,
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
    <section id="benefits" className="py-24 bg-gradient-to-b from-[#0c0c0c] to-[#1a1a1a] relative overflow-hidden">
      <div className="absolute inset-0 opacity-5">
        <div className="absolute top-0 left-1/4 w-96 h-96 bg-[#d4af37] rounded-full blur-3xl"></div>
        <div className="absolute bottom-0 right-1/4 w-96 h-96 bg-[#d4af37] rounded-full blur-3xl"></div>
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
            Por Que Escolher Albany
          </span>
          <h2 className="text-4xl md:text-6xl font-bold mb-6">
            <span className="text-white">Benefícios </span>
            <span className="gold-gradient">Exclusivos</span>
          </h2>
          <p className="text-xl text-gray-400 max-w-3xl mx-auto">
            Tecnologia de ponta e expertise incomparável para maximizar seus resultados no mercado financeiro
          </p>
        </motion.div>

        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8"
        >
          {benefits.map((benefit, index) => {
            const Icon = benefit.icon;
            return (
              <motion.div
                key={index}
                variants={itemVariants}
                whileHover={{ scale: 1.05, y: -10 }}
                className="relative group"
              >
                <div className="absolute inset-0 bg-gradient-to-br from-[#d4af37]/20 to-transparent rounded-2xl blur-xl opacity-0 group-hover:opacity-100 transition-all duration-500"></div>

                <div className="relative p-8 bg-[#0c0c0c] border border-[#d4af37]/20 rounded-2xl hover:border-[#d4af37]/50 transition-all duration-300 h-full">
                  <div className="mb-6">
                    <div className="w-16 h-16 bg-gradient-to-br from-[#d4af37] to-[#b8941f] rounded-xl flex items-center justify-center shadow-lg shadow-[#d4af37]/30 group-hover:shadow-[#d4af37]/50 transition-all">
                      <Icon className="w-8 h-8 text-[#0c0c0c]" />
                    </div>
                  </div>

                  <h3 className="text-2xl font-bold text-white mb-4 group-hover:text-[#d4af37] transition-colors">
                    {benefit.title}
                  </h3>

                  <p className="text-gray-400 leading-relaxed">
                    {benefit.description}
                  </p>

                  <div className="mt-6 pt-6 border-t border-[#d4af37]/10">
                    <span className="text-[#d4af37] text-sm font-semibold group-hover:underline">
                      Saiba mais →
                    </span>
                  </div>
                </div>
              </motion.div>
            );
          })}
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8, delay: 0.4 }}
          className="mt-16 text-center"
        >
          <motion.button
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            className="px-8 py-4 bg-gradient-to-r from-[#d4af37] to-[#b8941f] text-[#0c0c0c] rounded-lg font-bold text-lg shadow-lg shadow-[#d4af37]/30 hover:shadow-[#d4af37]/50 transition-all"
          >
            Começar Minha Jornada
          </motion.button>
        </motion.div>
      </div>
    </section>
  );
};

export default Benefits;
