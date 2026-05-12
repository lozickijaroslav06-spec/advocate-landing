import { Scale } from 'lucide-react';

const Header = () => (
  <header className="fixed top-0 left-0 right-0 bg-white/90 backdrop-blur-sm shadow-sm z-50">
    <div className="max-w-7xl mx-auto px-4 sm:px-6 py-3 sm:py-4 flex items-center justify-between">
      <div className="flex items-center gap-2">
        <Scale className="text-[#0A1929]" size={24} />
        <div>
          <h1 className="text-lg sm:text-xl font-bold text-[#0A1929]" style={{ fontFamily: "'Playfair Display', serif" }}>
            Іван Петренко
          </h1>
          <p className="text-xs text-gray-600">Адвокат</p>
        </div>
      </div>
      <nav className="hidden md:flex items-center gap-6">
        <a href="#about" className="text-sm font-medium text-[#0A1929] hover:text-[#C6A15B] transition-colors">Про мене</a>
        <a href="#services" className="text-sm font-medium text-[#0A1929] hover:text-[#C6A15B] transition-colors">Послуги</a>
        <a href="#testimonials" className="text-sm font-medium text-[#0A1929] hover:text-[#C6A15B] transition-colors">Відгуки</a>
        <a href="#contact" className="text-sm font-medium text-[#0A1929] hover:text-[#C6A15B] transition-colors">Контакти</a>
        <a href="#contact" className="bg-[#C6A15B] text-white px-4 py-2 rounded-lg text-sm font-medium hover:bg-[#B59150] transition-colors">
          Консультація
        </a>
      </nav>
    </div>
  </header>
);

export default Header;