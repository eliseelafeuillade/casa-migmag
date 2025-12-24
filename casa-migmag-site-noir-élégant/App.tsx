import React, { useState, useEffect, useRef } from 'react';
import { Menu, X, ChevronRight, Droplet, Sun, Wind, Check, Facebook, Instagram } from 'lucide-react';
import { Language } from './types';
import { TRANSLATIONS, IMAGES } from './constants';
import Button from './components/Button';
import PortugalMap from './components/PortugalMap';
import BrandLogo from './components/BrandLogo';

// --- COMPONENTS ---

const LanguageSelector: React.FC<{ current: Language, onChange: (l: Language) => void }> = ({ current, onChange }) => {
  const [isOpen, setIsOpen] = useState(false);
  const wrapperRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    function handleClickOutside(event: MouseEvent) {
      if (wrapperRef.current && !wrapperRef.current.contains(event.target as Node)) {
        setIsOpen(false);
      }
    }
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, [wrapperRef]);

  return (
    <div className="relative z-50" ref={wrapperRef}>
      <button 
        onClick={() => setIsOpen(!isOpen)} 
        className="flex items-center gap-2 text-xs tracking-widest uppercase text-migmag-gold hover:text-white transition-colors"
      >
        {current} <span className="text-[10px] transform scale-75">▼</span>
      </button>
      {isOpen && (
        <div className="absolute top-full right-0 mt-2 bg-migmag-black border border-migmag-gray py-2 w-20 flex flex-col shadow-xl">
          {Object.values(Language).map((lang) => (
            <button
              key={lang}
              onClick={() => { onChange(lang); setIsOpen(false); }}
              className={`text-xs uppercase py-2 hover:text-migmag-gold transition-colors ${current === lang ? 'text-migmag-gold' : 'text-migmag-cream'}`}
            >
              {lang}
            </button>
          ))}
        </div>
      )}
    </div>
  );
};

const Navbar: React.FC<{ 
  lang: Language, 
  setLang: (l: Language) => void, 
  activeTab: string, 
  setTab: (t: string) => void 
}> = ({ lang, setLang, activeTab, setTab }) => {
  const [scrolled, setScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const t = TRANSLATIONS[lang].nav;

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 50);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks = [
    { key: 'home', label: t.home },
    { key: 'story', label: t.story },
    { key: 'oil', label: t.oil },
    { key: 'contact', label: t.contact },
  ];

  return (
    <nav className={`fixed w-full z-40 transition-all duration-700 ${scrolled ? 'bg-migmag-black/95 py-2 border-b border-migmag-gray' : 'bg-transparent py-6'}`}>
      <div className="container mx-auto px-6 flex justify-between items-center">
        <div className="flex items-center cursor-pointer z-50 group" onClick={() => setTab('home')}>
          <BrandLogo className={`text-migmag-gold transition-all duration-500 ${scrolled ? 'w-24' : 'w-32'}`} />
        </div>

        <div className="hidden md:flex items-center gap-12">
          {navLinks.map((link) => (
            <button
              key={link.key}
              onClick={() => { setTab(link.key); window.scrollTo({ top: 0, behavior: 'smooth' }); }}
              className={`text-xs tracking-[0.2em] uppercase transition-all duration-300 ${activeTab === link.key ? 'text-migmag-gold' : 'text-migmag-cream hover:text-migmag-gold'}`}
            >
              {link.label}
            </button>
          ))}
          <LanguageSelector current={lang} onChange={setLang} />
        </div>

        <div className="md:hidden flex items-center gap-6">
          <LanguageSelector current={lang} onChange={setLang} />
          <button onClick={() => setMobileMenuOpen(!mobileMenuOpen)} className="text-migmag-gold">
            {mobileMenuOpen ? <X /> : <Menu />}
          </button>
        </div>

        <div className={`fixed inset-0 bg-migmag-black z-40 flex flex-col items-center justify-center gap-8 transition-transform duration-500 md:hidden ${mobileMenuOpen ? 'translate-x-0' : 'translate-x-full'}`}>
           {navLinks.map((link) => (
            <button
              key={link.key}
              onClick={() => { setTab(link.key); setMobileMenuOpen(false); window.scrollTo({ top: 0, behavior: 'smooth' }); }}
              className={`text-2xl font-serif text-migmag-cream hover:text-migmag-gold transition-colors`}
            >
              {link.label}
            </button>
          ))}
        </div>
      </div>
    </nav>
  );
};

// --- VIEWS ---

const HomeView: React.FC<{ lang: Language, setTab: (t: string) => void }> = ({ lang, setTab }) => {
  const t = TRANSLATIONS[lang].home;
  const [currentSlide, setCurrentSlide] = useState(0);
  
  const slides = [IMAGES.grove, IMAGES.production, IMAGES.detail, IMAGES.chef];

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentSlide((prev) => (prev + 1) % slides.length);
    }, 5000);
    return () => clearInterval(timer);
  }, [slides.length]);

  return (
    <div className="w-full">
      <header className="relative h-screen flex items-center justify-center overflow-hidden">
        <div className="absolute inset-0 z-0">
          <img src={IMAGES.bottleHero} alt="Casa Migmag" className="w-full h-full object-cover opacity-60 scale-105 animate-[pulse_10s_ease-in-out_infinite]" />
          <div className="absolute inset-0 bg-gradient-to-b from-migmag-black/60 via-transparent to-migmag-black"></div>
        </div>
        <div className="relative z-10 text-center px-4 max-w-4xl mx-auto">
          <div className="mb-8 animate-[fade-in-up_1s_ease-out]">
            <BrandLogo className="w-64 mx-auto drop-shadow-2xl text-migmag-gold" />
          </div>
          <h1 className="text-4xl md:text-6xl font-serif text-migmag-cream mb-6 tracking-wide drop-shadow-lg">{t.slogan}</h1>
          <div className="flex flex-col md:flex-row gap-6 justify-center mt-12">
            <Button onClick={() => setTab('oil')}>{t.cta_discover}</Button>
            <Button variant="secondary" onClick={() => setTab('story')}>{t.cta_history}</Button>
          </div>
        </div>
      </header>

      <section className="bg-migmag-black py-20 relative">
        <div className="container mx-auto px-6">
          <div className="text-center mb-10"><span className="text-migmag-gold text-xs tracking-widest uppercase">Immersion</span></div>
          <div className="relative h-[600px] w-full overflow-hidden rounded-sm border border-migmag-gray/30 group">
             {slides.map((slide, index) => (
                <div key={index} className={`absolute inset-0 transition-opacity duration-1000 ease-in-out ${index === currentSlide ? 'opacity-100' : 'opacity-0'}`}>
                  <img src={slide} alt={`Slide ${index}`} className="w-full h-full object-cover" />
                  <div className="absolute inset-0 bg-gradient-to-t from-migmag-black/60 to-transparent"></div>
                </div>
             ))}
          </div>
        </div>
      </section>

      <section className="bg-migmag-gray/20 py-24">
        <div className="container mx-auto px-6">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-12 text-center">
            {[
              { icon: <Sun className="w-8 h-8 mx-auto mb-4 text-migmag-gold" />, text: t.features.terroir },
              { icon: <Check className="w-8 h-8 mx-auto mb-4 text-migmag-gold" />, text: t.features.harvest },
              { icon: <Droplet className="w-8 h-8 mx-auto mb-4 text-migmag-gold" />, text: t.features.press },
              { icon: <Wind className="w-8 h-8 mx-auto mb-4 text-migmag-gold" />, text: t.features.artisanal },
            ].map((feature, idx) => (
              <div key={idx} className="group p-6 border border-transparent hover:border-migmag-gold/20 transition-all duration-500">
                {feature.icon}
                <h3 className="font-serif text-xl text-migmag-cream group-hover:text-migmag-gold transition-colors">{feature.text}</h3>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
};

const StoryView: React.FC<{ lang: Language }> = ({ lang }) => {
  const t = TRANSLATIONS[lang].story;
  const Section: React.FC<{ title: string, p1: string, p2: string, img: string, reversed?: boolean }> = ({ title, p1, p2, img, reversed }) => (
    <div className={`flex flex-col md:flex-row min-h-screen ${reversed ? 'md:flex-row-reverse' : ''}`}>
      <div className="w-full md:w-1/2 relative h-[50vh] md:h-auto overflow-hidden">
        <img src={img} alt={title} className="absolute inset-0 w-full h-full object-cover grayscale hover:grayscale-0 transition-all duration-1000 transform hover:scale-105" />
      </div>
      <div className="w-full md:w-1/2 bg-migmag-black flex items-center justify-center p-12 md:p-24">
        <div className="max-w-lg">
          <div className="w-12 h-1 bg-migmag-gold mb-8"></div>
          <h2 className="text-3xl md:text-5xl font-serif text-migmag-cream mb-8 leading-tight">{title}</h2>
          <p className="text-migmag-cream/70 text-lg font-light leading-relaxed mb-6 font-sans text-justify">{p1}</p>
          <p className="text-migmag-cream/70 text-lg font-light leading-relaxed font-sans text-justify">{p2}</p>
        </div>
      </div>
    </div>
  );
  return (
    <div className="pt-20 bg-migmag-black">
      <Section title={t.values.tradition} p1={t.terroir.p1} p2={t.terroir.p2} img={IMAGES.landscape} />
      <Section title={t.values.heritage} p1={t.grove.p1} p2={t.grove.p2} img={IMAGES.grove} reversed />
    </div>
  );
};

const OilView: React.FC<{ lang: Language }> = ({ lang }) => {
  const t = TRANSLATIONS[lang].oil;

  return (
    <div className="bg-migmag-black min-h-screen">
      {/* 1. Hero Product Section */}
      <section className="relative min-h-screen flex flex-col lg:flex-row items-center pt-32 lg:pt-0">
        <div className="w-full lg:w-1/2 h-[60vh] lg:h-screen relative order-2 lg:order-1 overflow-hidden">
          <img src={IMAGES.bottleHero} alt="Casa Migmag Bottle" className="absolute inset-0 w-full h-full object-cover" />
          <div className="absolute inset-0 bg-gradient-to-r from-migmag-black/40 to-transparent"></div>
        </div>
        <div className="w-full lg:w-1/2 px-8 md:px-20 lg:px-24 py-16 order-1 lg:order-2">
          <div className="max-w-xl">
             <span className="text-migmag-gold uppercase tracking-[0.4em] text-xs mb-4 block">Édition Limitée</span>
             <h1 className="text-6xl md:text-8xl font-serif text-migmag-cream mb-6 leading-none">
               {t.hero.title} <br/>
               <span className="text-migmag-gold italic">{t.hero.highlight}</span>
             </h1>
             <p className="text-xl text-migmag-cream/60 font-light leading-relaxed mb-10">
               {t.hero.description}
             </p>
             <div className="flex items-center gap-4 text-migmag-gold">
               <Droplet size={20} />
               <span className="text-sm tracking-widest uppercase">Pureté Absolue</span>
             </div>
          </div>
        </div>
      </section>

      {/* 2. History & Photography Mix Section */}
      <section className="py-24 bg-migmag-gray/10">
        <div className="container mx-auto px-6">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-20 items-center">
            <div className="space-y-12">
              <div className="relative group overflow-hidden rounded-sm">
                <img src={IMAGES.production} alt="Harvest" className="w-full aspect-[4/5] object-cover transition-transform duration-1000 group-hover:scale-105" />
                <div className="absolute inset-0 bg-migmag-black/20 group-hover:bg-transparent transition-colors"></div>
              </div>
              <div className="hidden lg:block pl-12 border-l border-migmag-gold/30">
                <p className="text-xs text-migmag-gold uppercase tracking-[0.3em]">{t.origin.subtitle}</p>
                <p className="text-migmag-cream/40 font-serif italic text-sm mt-2">Beira Baixa, Portugal</p>
              </div>
            </div>
            
            <div className="relative">
              <div className="absolute -left-10 top-0 text-migmag-gold/10 text-9xl font-serif select-none pointer-events-none">1924</div>
              <h2 className="text-4xl md:text-5xl font-serif text-migmag-cream mb-8 leading-tight relative z-10">
                {t.history.title}
              </h2>
              <div className="w-16 h-px bg-migmag-gold mb-8"></div>
              <p className="text-lg text-migmag-cream/70 font-light leading-relaxed mb-12 text-justify">
                {t.history.text}
              </p>
              
              <div className="grid grid-cols-2 gap-8">
                <div className="p-6 bg-migmag-black border border-migmag-gray group hover:border-migmag-gold/50 transition-colors">
                  <span className="text-migmag-gold text-xs uppercase tracking-widest block mb-2">{t.characteristics.varieties}</span>
                  <p className="text-migmag-cream font-serif text-lg">Galega</p>
                </div>
                <div className="p-6 bg-migmag-black border border-migmag-gray group hover:border-migmag-gold/50 transition-colors">
                  <span className="text-migmag-gold text-xs uppercase tracking-widest block mb-2">{t.characteristics.harvest}</span>
                  <p className="text-migmag-cream font-serif text-lg">Octobre</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 3. Sensory Experience & Photography */}
      <section className="py-24 bg-migmag-black">
        <div className="container mx-auto px-6">
          <div className="text-center max-w-3xl mx-auto mb-20">
             <h3 className="font-serif text-4xl text-migmag-gold mb-6 italic">{t.tasting.label}</h3>
             <div className="w-px h-16 bg-gradient-to-b from-migmag-gold to-transparent mx-auto"></div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-12">
            {[
              { label: "Nez", content: t.tasting.nose, img: IMAGES.detail },
              { label: "Bouche", content: t.tasting.palate, img: IMAGES.chef },
              { label: "Accord", content: t.tasting.pairing, img: IMAGES.grove },
            ].map((item, idx) => (
              <div key={idx} className="flex flex-col gap-6">
                <div className="aspect-square overflow-hidden rounded-sm border border-migmag-gray group">
                   <img src={item.img} alt={item.label} className="w-full h-full object-cover grayscale opacity-50 group-hover:grayscale-0 group-hover:opacity-100 transition-all duration-700" />
                </div>
                <div>
                  <h4 className="text-migmag-gold uppercase tracking-[0.2em] text-xs mb-3">{item.label}</h4>
                  <p className="text-migmag-cream/80 font-light leading-relaxed italic">"{item.content}"</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 4. Origin & Map (Compact) */}
      <section className="pb-24 pt-12 border-t border-migmag-gray/30">
        <div className="container mx-auto px-6 flex flex-col md:flex-row items-center justify-between gap-12">
          <div className="max-w-sm">
             <h4 className="text-migmag-gold font-serif text-2xl mb-4">Beira Baixa</h4>
             <p className="text-sm text-migmag-cream/50 tracking-wide leading-relaxed">
               Située au cœur du Portugal, cette région offre le climat parfait pour l'épanouissement de la Galega. Entre montagnes et soleil ardent.
             </p>
          </div>
          <div className="w-48 opacity-60">
             <PortugalMap />
          </div>
        </div>
      </section>
    </div>
  );
};

const ContactView: React.FC<{ lang: Language }> = ({ lang }) => {
  const t = TRANSLATIONS[lang].contact;
  return (
    <div className="pt-32 min-h-screen bg-migmag-black flex items-center justify-center relative">
       <div className="container mx-auto px-6 relative z-10">
         <div className="max-w-2xl mx-auto text-center mb-16">
            <h1 className="text-5xl font-serif text-migmag-cream mb-4">{t.title} <span className="text-migmag-gold">{t.highlight}</span></h1>
            <p className="text-migmag-cream/60">{t.desc}</p>
         </div>
         <div className="max-w-xl mx-auto bg-migmag-gray/30 p-8 md:p-12 border border-migmag-gray backdrop-blur-sm">
            <form className="space-y-6" onSubmit={(e) => e.preventDefault()}>
              <input type="text" placeholder={t.form.name} className="w-full bg-transparent border-b border-migmag-cream/20 py-3 text-migmag-cream focus:outline-none focus:border-migmag-gold transition-colors" />
              <input type="email" placeholder={t.form.email} className="w-full bg-transparent border-b border-migmag-cream/20 py-3 text-migmag-cream focus:outline-none focus:border-migmag-gold transition-colors" />
              <textarea rows={4} placeholder={t.form.message} className="w-full bg-transparent border-b border-migmag-cream/20 py-3 text-migmag-cream focus:outline-none focus:border-migmag-gold transition-colors resize-none"></textarea>
              <div className="text-center pt-6"><Button type="submit">{t.form.send}</Button></div>
            </form>
         </div>
       </div>
    </div>
  );
};

// --- MAIN APP ---

const App: React.FC = () => {
  const [lang, setLang] = useState<Language>(Language.FR);
  const [activeTab, setActiveTab] = useState('home');

  return (
    <div className="bg-migmag-black text-migmag-cream min-h-screen font-sans selection:bg-migmag-gold selection:text-migmag-black">
      <Navbar lang={lang} setLang={setLang} activeTab={activeTab} setTab={setActiveTab} />
      <main>
        {activeTab === 'home' && <HomeView lang={lang} setTab={setActiveTab} />}
        {activeTab === 'story' && <StoryView lang={lang} />}
        {activeTab === 'oil' && <OilView lang={lang} />}
        {activeTab === 'contact' && <ContactView lang={lang} />}
      </main>
      <footer className="bg-migmag-black border-t border-migmag-gray py-12 mt-auto">
        <div className="container mx-auto px-6 text-center">
          <BrandLogo className="w-24 h-auto mx-auto mb-6 opacity-50 text-migmag-gold" />
          <p className="text-xs text-migmag-cream/30 tracking-widest uppercase">
            &copy; {new Date().getFullYear()} Casa Migmag. {TRANSLATIONS[lang].oil.origin.subtitle}.
          </p>
        </div>
      </footer>
    </div>
  );
};

export default App;