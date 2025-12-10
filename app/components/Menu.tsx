'use client';

import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Menu as MenuIcon, X, TrendingUp, Award, Briefcase, BookOpen } from 'lucide-react';
import Image from 'next/image';

const Menu = () => {
  const [isOpen, setIsOpen] = useState(false);

  const toggleMenu = () => setIsOpen(!isOpen);

  const menuItems = [
    { name: 'Início', href: '#hero', icon: TrendingUp },
    { name: 'Benefícios', href: '#benefits', icon: Award },
    { name: 'Serviços', href: '#services', icon: Briefcase },
    { name: 'Portfólio', href: '#portfolio', icon: BookOpen },
  ];

  const menuVariants = {
    closed: {
      x: '-100%',
    },
    open: {
      x: 0,
    },
  };

  const overlayVariants = {
    closed: {
      opacity: 0,
    },
    open: {
      opacity: 1,
    },
  };

  const itemVariants = {
    closed: { opacity: 0, x: -20 },
    open: (i: number) => ({
      opacity: 1,
      x: 0,
    }),
  };

  return (
    <>
      <nav className="fixed top-0 left-0 right-0 z-50 bg-[#0c0c0c]/80 backdrop-blur-xl border-b border-[#d4af37]/20">
        <div className="container mx-auto px-6 py-4 flex items-center justify-between">
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.5 }}
            className="flex items-center space-x-3"
          >
            <div className="relative w-12 h-12">
              <div className="absolute inset-0 bg-[#d4af37] rounded-lg blur-md opacity-50"></div>
              <div className="relative w-full h-full bg-gradient-to-br from-[#d4af37] to-[#b8941f] rounded-lg flex items-center justify-center">
                <TrendingUp className="w-6 h-6 text-[#0c0c0c]" />
              </div>
            </div>
            <div>
              <h1 className="text-xl font-bold text-[#d4af37]">Albany Trading</h1>
              <p className="text-xs text-gray-400">Stock Market</p>
            </div>
          </motion.div>

          <div className="hidden md:flex items-center space-x-8">
            {menuItems.map((item, i) => (
              <motion.a
                key={item.name}
                href={item.href}
                initial={{ opacity: 0, y: -20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: i * 0.1 }}
                className="text-gray-300 hover:text-[#d4af37] transition-colors font-medium"
              >
                {item.name}
              </motion.a>
            ))}
          </div>

          <motion.button
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.5 }}
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            className="hidden md:block bg-gradient-to-r from-[#d4af37] to-[#b8941f] text-[#0c0c0c] px-6 py-2 rounded-lg font-semibold hover:shadow-lg hover:shadow-[#d4af37]/50 transition-all"
          >
            Comece Agora
          </motion.button>

          <motion.button
            whileHover={{ scale: 1.1 }}
            whileTap={{ scale: 0.9 }}
            onClick={toggleMenu}
            className="md:hidden text-[#d4af37] p-2"
          >
            {isOpen ? <X size={28} /> : <MenuIcon size={28} />}
          </motion.button>
        </div>
      </nav>

      <AnimatePresence>
        {isOpen && (
          <>
            <motion.div
              initial="closed"
              animate="open"
              exit="closed"
              variants={overlayVariants}
              onClick={toggleMenu}
              className="fixed inset-0 bg-black/80 backdrop-blur-sm z-40"
            />

            <motion.aside
              initial="closed"
              animate="open"
              exit="closed"
              variants={menuVariants}
              className="fixed top-0 left-0 h-full w-80 bg-[#0c0c0c] border-r border-[#d4af37]/30 z-50 shadow-2xl shadow-[#d4af37]/20"
            >
              <div className="p-8">
                <div className="flex items-center space-x-3 mb-12">
                  <div className="relative w-14 h-14">
                    <div className="absolute inset-0 bg-[#d4af37] rounded-lg blur-md opacity-50"></div>
                    <div className="relative w-full h-full bg-gradient-to-br from-[#d4af37] to-[#b8941f] rounded-lg flex items-center justify-center">
                      <TrendingUp className="w-7 h-7 text-[#0c0c0c]" />
                    </div>
                  </div>
                  <div>
                    <h2 className="text-2xl font-bold text-[#d4af37]">Albany Trading</h2>
                    <p className="text-sm text-gray-400">Stock Market</p>
                  </div>
                </div>

                <nav className="space-y-2">
                  {menuItems.map((item, i) => {
                    const Icon = item.icon;
                    return (
                      <motion.a
                        key={item.name}
                        href={item.href}
                        custom={i}
                        variants={itemVariants}
                        initial="closed"
                        animate="open"
                        onClick={toggleMenu}
                        className="flex items-center space-x-4 p-4 rounded-lg hover:bg-[#d4af37]/10 transition-all group"
                      >
                        <Icon className="w-5 h-5 text-[#d4af37] group-hover:scale-110 transition-transform" />
                        <span className="text-gray-300 group-hover:text-[#d4af37] font-medium transition-colors">
                          {item.name}
                        </span>
                      </motion.a>
                    );
                  })}
                </nav>

                <motion.button
                  custom={menuItems.length}
                  variants={itemVariants}
                  initial="closed"
                  animate="open"
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                  className="w-full mt-8 bg-gradient-to-r from-[#d4af37] to-[#b8941f] text-[#0c0c0c] px-6 py-3 rounded-lg font-semibold hover:shadow-lg hover:shadow-[#d4af37]/50 transition-all"
                >
                  Comece Agora
                </motion.button>

                <motion.div
                  custom={menuItems.length + 1}
                  variants={itemVariants}
                  initial="closed"
                  animate="open"
                  className="mt-12 pt-8 border-t border-[#d4af37]/20"
                >
                  <p className="text-gray-500 text-sm text-center">
                    Excelência em Trading e Investimentos
                  </p>
                </motion.div>
              </div>
            </motion.aside>
          </>
        )}
      </AnimatePresence>
    </>
  );
};

export default Menu;
