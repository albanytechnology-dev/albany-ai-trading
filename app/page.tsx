'use client';

import Menu from './components/Menu';
import Hero from './components/Hero';
import Benefits from './components/Benefits';
import Services from './components/Services';
import Portfolio from './components/Portfolio';

export default function Home() {
  return (
    <main className="min-h-screen bg-[#0c0c0c]">
      <Menu />
      <Hero />
      <Benefits />
      <Services />
      <Portfolio />

      <footer className="bg-[#0c0c0c] border-t border-[#d4af37]/20 py-12">
        <div className="container mx-auto px-6 text-center">
          <div className="mb-6">
            <h3 className="text-2xl font-bold text-[#d4af37] mb-2">Albany Trading & Stock Market</h3>
            <p className="text-gray-400">Excelência em Trading e Investimentos</p>
          </div>

          <div className="flex justify-center space-x-8 mb-6">
            <a href="#" className="text-gray-400 hover:text-[#d4af37] transition-colors">
              Sobre
            </a>
            <a href="#" className="text-gray-400 hover:text-[#d4af37] transition-colors">
              Serviços
            </a>
            <a href="#" className="text-gray-400 hover:text-[#d4af37] transition-colors">
              Contato
            </a>
            <a href="#" className="text-gray-400 hover:text-[#d4af37] transition-colors">
              Termos
            </a>
          </div>

          <p className="text-gray-500 text-sm">
            &copy; {new Date().getFullYear()} Albany Trading. Todos os direitos reservados.
          </p>
        </div>
      </footer>
    </main>
  );
}
