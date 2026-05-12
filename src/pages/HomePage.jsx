import { ChevronRight, Briefcase, Shield, Heart, Award, TrendingUp, Phone, Mail, MapPin } from 'lucide-react';
const HomePage = () => (
  <main>
    {/* Hero Section */}
    <section className="min-h-[80vh] bg-[#F9F7F4] flex items-center pt-20">
      <div className="max-w-7xl mx-auto px-6 w-full">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-10 lg:gap-16 items-center">
          <div>
            <h2 className="text-4xl sm:text-5xl font-bold text-[#0A1929] mb-6 leading-tight" style={{ fontFamily: "'Playfair Display', serif" }}>
              20 Років Юридичної Досконалості
            </h2>
            <p className="text-lg sm:text-xl text-gray-600 mb-8 leading-relaxed">
              Захищаю ваші права з чесністю та точністю
            </p>
            <a href="#contact" className="bg-[#C6A15B] text-white px-8 py-4 rounded-lg text-lg font-medium hover:bg-[#B59150] transition-colors inline-flex items-center gap-2">
              Безкоштовна консультація
              <ChevronRight size={20} />
            </a>
          </div>
          <div className="flex justify-center">
            <img 
  src="https://images.unsplash.com/photo-1560250097-0b93528c311a?q=80&w=1000" 
  alt="Адвокат" 
  className="w-full h-64 lg:h-96 object-cover rounded-2xl shadow-2xl"
/>
          </div>
        </div>
      </div>
    </section>

    {/* Stats Bar */}
    <section className="bg-white py-12 lg:py-16">
      <div className="max-w-7xl mx-auto px-6">
        <div className="grid grid-cols-3 gap-4 lg:gap-8">
          <div className="text-center border-r border-[#C6A15B]">
            <div className="text-3xl sm:text-5xl font-bold text-[#0A1929] mb-2" style={{ fontFamily: "'Playfair Display', serif" }}>
              2000+
            </div>
            <div className="text-sm sm:text-base text-gray-600">Виграних справ</div>
          </div>
          <div className="text-center border-r border-[#C6A15B]">
            <div className="text-3xl sm:text-5xl font-bold text-[#0A1929] mb-2" style={{ fontFamily: "'Playfair Display', serif" }}>
              20
            </div>
            <div className="text-sm sm:text-base text-gray-600">Років досвіду</div>
          </div>
          <div className="text-center">
            <div className="text-3xl sm:text-5xl font-bold text-[#0A1929] mb-2" style={{ fontFamily: "'Playfair Display', serif" }}>
              98%
            </div>
            <div className="text-sm sm:text-base text-gray-600">Задоволених клієнтів</div>
          </div>
        </div>
      </div>
    </section>

    {/* Services Section */}
    <section id="services" className="bg-[#F9F7F4] py-16 lg:py-20">
      <div className="max-w-7xl mx-auto px-6">
        <h3 className="text-3xl sm:text-4xl font-bold text-[#0A1929] text-center mb-4" style={{ fontFamily: "'Playfair Display', serif" }}>
          Спеціалізації
        </h3>
        <p className="text-center text-gray-600 mb-10 lg:mb-12 text-base sm:text-lg">
          Професійна допомога в різних галузях права
        </p>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 lg:gap-8">
          <div className="bg-white rounded-xl shadow-md p-6 lg:p-8 border-t-4 border-[#C6A15B] hover:shadow-xl transition-shadow">
            <Briefcase className="text-[#0A1929] mb-4" size={40} />
            <h4 className="text-xl sm:text-2xl font-bold text-[#0A1929] mb-3" style={{ fontFamily: "'Playfair Display', serif" }}>
              Корпоративне право
            </h4>
            <p className="text-gray-600 leading-relaxed">
              Юридичний супровід бізнесу, договори, реєстрація компаній та захист корпоративних інтересів
            </p>
          </div>
          <div className="bg-white rounded-xl shadow-md p-6 lg:p-8 border-t-4 border-[#C6A15B] hover:shadow-xl transition-shadow">
            <Shield className="text-[#0A1929] mb-4" size={40} />
            <h4 className="text-xl sm:text-2xl font-bold text-[#0A1929] mb-3" style={{ fontFamily: "'Playfair Display', serif" }}>
              Кримінальна справа
            </h4>
            <p className="text-gray-600 leading-relaxed">
              Захист прав підозрюваних та обвинувачених на всіх стадіях кримінального процесу
            </p>
          </div>
          <div className="bg-white rounded-xl shadow-md p-6 lg:p-8 border-t-4 border-[#C6A15B] hover:shadow-xl transition-shadow">
            <Heart className="text-[#0A1929] mb-4" size={40} />
            <h4 className="text-xl sm:text-2xl font-bold text-[#0A1929] mb-3" style={{ fontFamily: "'Playfair Display', serif" }}>
              Сімейне право
            </h4>
            <p className="text-gray-600 leading-relaxed">
              Розлучення, аліменти, опіка над дітьми та розподіл спільного майна
            </p>
          </div>
        </div>
      </div>
    </section>

    {/* About Section */}
    <section id="about" className="bg-white py-16 lg:py-20">
      <div className="max-w-7xl mx-auto px-6">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-10 lg:gap-16 items-center">
          <div className="bg-gradient-to-br from-[#0A1929] to-[#1e3a5f] rounded-2xl h-64 lg:h-96 flex items-center justify-center shadow-2xl order-1 lg:order-none">
            <Award className="text-[#C6A15B] opacity-40" size={100} />
          </div>
          <div>
            <h3 className="text-3xl font-bold text-[#0A1929] mb-6" style={{ fontFamily: "'Playfair Display', serif" }}>
              Про Івана Петренка
            </h3>
            <div className="space-y-4 text-gray-700 leading-relaxed">
              <p>
                Іван Петренко — адвокат з понад 20-річним досвідом практики в різних галузях права.
              </p>
              <p>
                Протягом своєї кар'єри він представляв інтереси понад 2000 клієнтів у справах різної складності.
              </p>
              <div className="flex flex-wrap gap-3 pt-2">
                <div className="flex items-center gap-2 bg-[#F9F7F4] px-3 py-1.5 rounded-full text-sm">
                  <Award size={16} className="text-[#C6A15B]" /> Чесність
                </div>
                <div className="flex items-center gap-2 bg-[#F9F7F4] px-3 py-1.5 rounded-full text-sm">
                  <TrendingUp size={16} className="text-[#C6A15B]" /> Результат
                </div>
                <div className="flex items-center gap-2 bg-[#F9F7F4] px-3 py-1.5 rounded-full text-sm">
                  <Heart size={16} className="text-[#C6A15B]" /> Турбота
                </div>
              </div>
            </div>
            <a href="#contact" className="bg-[#C6A15B] text-white px-6 py-3 rounded-lg font-medium hover:bg-[#B59150] transition-colors mt-6 inline-flex items-center gap-2">
              Записатися на консультацію
              <ChevronRight size={16} />
            </a>
          </div>
        </div>
      </div>
    </section>

    {/* Testimonials Section */}
    <section id="testimonials" className="bg-[#F9F7F4] py-16 lg:py-20">
      <div className="max-w-7xl mx-auto px-6">
        <h3 className="text-3xl sm:text-4xl font-bold text-[#0A1929] text-center mb-10 lg:mb-12" style={{ fontFamily: "'Playfair Display', serif" }}>
          Відгуки клієнтів
        </h3>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 lg:gap-8">
          <div className="bg-white p-6 lg:p-8 rounded-xl relative shadow-md">
            <div className="text-[#C6A15B] text-6xl absolute top-4 left-4 opacity-30">"</div>
            <p className="text-gray-700 italic mb-6 relative z-10 pt-8">
              Іван Петренко врятував мій бізнес від несправедливого позову. Його професіоналізм та увага до деталей вразили мене. Рекомендую!
            </p>
            <p className="text-[#0A1929] font-semibold">— Олена Коваленко</p>
            <p className="text-sm text-gray-500">Власник ТОВ "Техносвіт"</p>
          </div>
          <div className="bg-white p-6 lg:p-8 rounded-xl relative shadow-md">
            <div className="text-[#C6A15B] text-6xl absolute top-4 left-4 opacity-30">"</div>
            <p className="text-gray-700 italic mb-6 relative z-10 pt-8">
              Завдяки адвокату Петренку я виграв складну кримінальну справу. Він був зі мною на кожному етапі і ніколи не здавався.
            </p>
            <p className="text-[#0A1929] font-semibold">— Андрій Мельник</p>
            <p className="text-sm text-gray-500">Підприємець</p>
          </div>
          <div className="bg-white p-6 lg:p-8 rounded-xl relative shadow-md">
            <div className="text-[#C6A15B] text-6xl absolute top-4 left-4 opacity-30">"</div>
            <p className="text-gray-700 italic mb-6 relative z-10 pt-8">
              Під час розлучення Іван допоміг мені зберегти спокій та отримати справедливе рішення. Дякую за підтримку в важкий час!
            </p>
            <p className="text-[#0A1929] font-semibold">— Марина Ткаченко</p>
            <p className="text-sm text-gray-500">Вчитель</p>
          </div>
        </div>
      </div>
    </section>

    {/* Contact Section */}
    <section id="contact" className="bg-white py-16 lg:py-20">
      <div className="max-w-7xl mx-auto px-6">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-10 lg:gap-16">
          <div>
            <h3 className="text-3xl font-bold text-[#0A1929] mb-6" style={{ fontFamily: "'Playfair Display', serif" }}>
              Зв'яжіться зі мною
            </h3>
            <p className="text-gray-600 mb-8 leading-relaxed">
              Запишіться на безкоштовну консультацію сьогодні
            </p>
            <div className="space-y-4">
              <div className="flex items-center gap-3">
                <Phone className="text-[#C6A15B]" size={20} />
                <span>+380 44 123 4567</span>
              </div>
              <div className="flex items-center gap-3">
                <Mail className="text-[#C6A15B]" size={20} />
                <span>contact@petrenko-law.ua</span>
              </div>
              <div className="flex items-center gap-3">
                <MapPin className="text-[#C6A15B]" size={20} />
                <span>вул. Хрещатик 1, Київ</span>
              </div>
            </div>
          </div>
          <div>
            <form className="space-y-4">
              <input type="text" placeholder="Ім'я" className="w-full px-4 py-3 bg-transparent border-b-2 border-[#C6A15B] focus:outline-none text-[#0A1929] placeholder:text-gray-400" />
              <input type="email" placeholder="Email" className="w-full px-4 py-3 bg-transparent border-b-2 border-[#C6A15B] focus:outline-none text-[#0A1929] placeholder:text-gray-400" />
              <input type="tel" placeholder="Телефон" className="w-full px-4 py-3 bg-transparent border-b-2 border-[#C6A15B] focus:outline-none text-[#0A1929] placeholder:text-gray-400" />
              <button type="submit" className="w-full bg-[#C6A15B] text-white py-3 rounded-lg font-medium hover:bg-[#B59150] transition-colors">
                Надіслати
              </button>
            </form>
          </div>
        </div>
      </div>
    </section>
  </main>
);

export default HomePage;
