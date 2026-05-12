import { Scale, Phone, Mail, MapPin } from 'lucide-react';

const Footer = () => (
  <footer className="bg-[#0A1929] text-white">
    <div className="h-px bg-[#C6A15B]"></div>
    <div className="max-w-7xl mx-auto px-6 py-12">
      <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-8">
        <div>
          <div className="flex items-center gap-2 mb-4">
            <Scale size={28} className="text-[#C6A15B]" />
            <h3 className="text-lg font-bold" style={{ fontFamily: "'Playfair Display', serif" }}>
              Іван Петренко
            </h3>
          </div>
          <p className="text-gray-300 text-sm leading-relaxed">
            Професійний захист ваших прав з досвідом понад 20 років
          </p>
        </div>
        <div>
          <h4 className="font-semibold mb-4 text-[#C6A15B]">Контакти</h4>
          <div className="space-y-3 text-sm text-gray-300">
            <div className="flex items-center gap-2">
              <Phone size={16} />
              <span>+380 44 123 4567</span>
            </div>
            <div className="flex items-center gap-2">
              <Mail size={16} />
              <span>contact@petrenko-law.ua</span>
            </div>
            <div className="flex items-center gap-2">
              <MapPin size={16} />
              <span>вул. Хрещатик 1, Київ</span>
            </div>
          </div>
        </div>
        <div>
          <h4 className="font-semibold mb-4 text-[#C6A15B]">Робочі години</h4>
          <div className="space-y-2 text-sm text-gray-300">
            <p>Понеділок - П'ятниця: 9:00 - 18:00</p>
            <p>Субота: 10:00 - 14:00</p>
            <p>Неділя: Вихідний</p>
          </div>
        </div>
      </div>
      <div className="pt-8 border-t border-gray-700 text-center text-sm text-gray-400">
        © 2024 Іван Петренко, Адвокат. Всі права захищені.
      </div>
    </div>
  </footer>
);

export default Footer;