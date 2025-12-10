'use client';

import { motion } from 'framer-motion';
import { Sparkles, Target, Brain, Gem, Rocket, Crown } from 'lucide-react';

const Services = () => {
  const services = [
    {
      icon: Target,
      title: 'Trading Automatizado',
      description: 'Estratégias algorítmicas avançadas executadas automaticamente 24/7 para maximizar seus lucros.',
      features: [
        'Bots de trading inteligentes',
        'Backtesting completo',
        'Otimização contínua',
        'Gestão de risco automática',
      ],
      price: 'A partir de $499/mês',
    },
    {
      icon: Brain,
      title: 'Análise de IA',
      description: 'Inteligência artificial de última geração para prever movimentos do mercado com alta precisão.',
      features: [
        'Machine Learning avançado',
        'Análise de sentimento',
        'Padrões de mercado',
        'Previsões em tempo real',
      ],
      price: 'A partir de $799/mês',
    },
    {
      icon: Gem,
      title: 'Gestão de Portfólio Premium',
      description: 'Gerenciamento profissional personalizado do seu portfólio por especialistas certificados.',
      features: [
        'Gestor dedicado',
        'Estratégia personalizada',
        'Relatórios detalhados',
        'Consultoria exclusiva',
      ],
      price: 'A partir de $1,999/mês',
    },
    {
      icon: Rocket,
      title: 'Copy Trading Elite',
      description: 'Copie automaticamente as operações dos traders mais bem-sucedidos da plataforma.',
      features: [
        'Top traders verificados',
        'Replicação instantânea',
        'Diversificação inteligente',
        'Controle total',
      ],
      price: 'A partir de $299/mês',
    },
    {
      icon: Crown,
      title: 'Mentoria Exclusiva',
      description: 'Programa de mentoria individual com traders profissionais de alto desempenho.',
      features: [
        'Sessões 1-on-1',
        'Estratégias avançadas',
        'Análise de operações',
        'Suporte prioritário',
      ],
      price: 'A partir de $2,499/mês',
    },
    {
      icon: Sparkles,
      title: 'Sinais Premium',
      description: 'Alertas de trading em tempo real baseados em análise técnica e fundamental profunda.',
      features: [
        'Alertas instantâneos',
        'Múltiplos mercados',
        'Taxa de acerto alta',
        'Análise detalhada',
      ],
      price: 'A partir de $199/mês',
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
    <section id="services" className="py-24 bg-[#0c0c0c] relative overflow-hidden">
      <div className="absolute inset-0">
        <div className="absolute top-1/4 left-0 w-full h-px bg-gradient-to-r from-transparent via-[#d4af37]/30 to-transparent"></div>
        <div className="absolute bottom-1/4 left-0 w-full h-px bg-gradient-to-r from-transparent via-[#d4af37]/30 to-transparent"></div>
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
            Nossos Serviços
          </span>
          <h2 className="text-4xl md:text-6xl font-bold mb-6">
            <span className="text-white">Soluções </span>
            <span className="gold-gradient">Profissionais</span>
          </h2>
          <p className="text-xl text-gray-400 max-w-3xl mx-auto">
            Escolha o serviço perfeito para suas necessidades e objetivos de investimento
          </p>
        </motion.div>

        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8"
        >
          {services.map((service, index) => {
            const Icon = service.icon;
            return (
              <motion.div
                key={index}
                variants={itemVariants}
                whileHover={{ scale: 1.03, y: -5 }}
                className="relative group"
              >
                <div className="absolute inset-0 bg-gradient-to-br from-[#d4af37]/10 via-transparent to-transparent rounded-2xl blur-2xl opacity-0 group-hover:opacity-100 transition-all duration-500"></div>

                <div className="relative p-8 bg-gradient-to-br from-[#1a1a1a] to-[#0c0c0c] border border-[#d4af37]/20 rounded-2xl hover:border-[#d4af37]/50 transition-all duration-300 h-full flex flex-col">
                  <div className="mb-6">
                    <div className="w-14 h-14 bg-gradient-to-br from-[#d4af37] to-[#b8941f] rounded-lg flex items-center justify-center shadow-lg shadow-[#d4af37]/30 group-hover:shadow-[#d4af37]/50 group-hover:scale-110 transition-all">
                      <Icon className="w-7 h-7 text-[#0c0c0c]" />
                    </div>
                  </div>

                  <h3 className="text-2xl font-bold text-white mb-3 group-hover:text-[#d4af37] transition-colors">
                    {service.title}
                  </h3>

                  <p className="text-gray-400 mb-6 leading-relaxed">
                    {service.description}
                  </p>

                  <div className="mb-6 space-y-3 flex-grow">
                    {service.features.map((feature, i) => (
                      <div key={i} className="flex items-start space-x-2">
                        <div className="w-1.5 h-1.5 rounded-full bg-[#d4af37] mt-2 flex-shrink-0"></div>
                        <span className="text-gray-400 text-sm">{feature}</span>
                      </div>
                    ))}
                  </div>

                  <div className="pt-6 border-t border-[#d4af37]/20">
                    <div className="flex items-center justify-between mb-4">
                      <span className="text-[#d4af37] text-xl font-bold">{service.price}</span>
                    </div>
                    <motion.button
                      whileHover={{ scale: 1.05 }}
                      whileTap={{ scale: 0.95 }}
                      className="w-full py-3 bg-gradient-to-r from-[#d4af37] to-[#b8941f] text-[#0c0c0c] rounded-lg font-bold hover:shadow-lg hover:shadow-[#d4af37]/50 transition-all"
                    >
                      Contratar Agora
                    </motion.button>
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
          className="mt-16 p-8 bg-gradient-to-r from-[#d4af37]/10 to-transparent border border-[#d4af37]/30 rounded-2xl"
        >
          <div className="flex flex-col md:flex-row items-center justify-between">
            <div className="mb-6 md:mb-0">
              <h3 className="text-2xl font-bold text-white mb-2">Precisa de algo personalizado?</h3>
              <p className="text-gray-400">Entre em contato para soluções empresariais customizadas</p>
            </div>
            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className="px-8 py-4 bg-[#d4af37] text-[#0c0c0c] rounded-lg font-bold hover:shadow-lg hover:shadow-[#d4af37]/50 transition-all"
            >
              Falar com Especialista
            </motion.button>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default Services;
