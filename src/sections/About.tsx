import { useEffect, useRef, useState } from 'react';

export default function About() {
  const sectionRef = useRef<HTMLElement>(null);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => { if (entry.isIntersecting) { setVisible(true); observer.disconnect(); } },
      { threshold: 0.2 }
    );
    if (sectionRef.current) observer.observe(sectionRef.current);
    return () => observer.disconnect();
  }, []);

  return (
    <section
      id="about"
      ref={sectionRef}
      className="relative py-20 lg:py-28 overflow-hidden"
      style={{ background: '#FFFDF7' }}
    >
      {/* Decorative blobs */}
      <div className="absolute top-20 -left-32 w-64 h-64 rounded-full bg-[#00BCD4] opacity-[0.08] blur-[80px]" />
      <div className="absolute bottom-10 -right-24 w-48 h-48 rounded-full bg-[#4ECDC4] opacity-[0.08] blur-[80px]" />

      <div className="relative max-w-[1280px] mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-16 items-center">
          {/* Text */}
          <div
            className={`transition-all duration-700 ${
              visible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'
            }`}
          >
            <p className="font-body font-bold text-xs tracking-[0.15em] uppercase text-[#FF6B6B] mb-3">
              О ШКОЛЕ
            </p>
            <h2
              className="font-display font-extrabold text-[#2D3436] mb-4"
              style={{ fontSize: 'clamp(1.75rem, 4vw, 2.5rem)', lineHeight: 1.2 }}
            >
              О школе
            </h2>
            <p className="font-body text-base text-[#7A8B94] leading-relaxed mb-6">
              Муниципальное автономное учреждение дополнительного образования — спортивная школа олимпийского резерва по водным видам спорта
            </p>
            <div className="font-body text-base text-[#7A8B94] leading-relaxed space-y-4">
              <p>
                <strong className="text-[#2D3436]">История школы.</strong> СШОР «Дельфин» была создана 22 января 2016 года в Хабаровске с целью развития водных видов спорта в регионе. Школа имеет государственную лицензию на образовательную деятельность № ЛО35-01286-27/00237610 и осуществляет подготовку спортсменов по четырём направлениям: спортивное плавание, общефизкультурное плавание, водное поло и гребля на байдарках и каноэ.
              </p>
              <p>
                <strong className="text-[#2D3436]">Наша миссия.</strong> Мы готовим чемпионов — от начального этапа спортивной подготовки до высшего спортивного мастерства. Одновременно мы обучаем плаванию детей и взрослых, проводим физкультурно-оздоровительные программы и формируем у подрастающего поколения любовь к здоровому образу жизни и водным видам спорта.
              </p>
            </div>
            <button
              onClick={() => document.querySelector('#programs')?.scrollIntoView({ behavior: 'smooth' })}
              className="mt-6 inline-flex font-display font-bold text-sm text-[#00BCD4] border-2 border-[#00BCD4] px-6 py-3 rounded-[16px] hover:bg-[#00BCD4] hover:text-white transition-all duration-250"
            >
              Подробнее о школе
            </button>
          </div>

          {/* Photo */}
          <div
            className={`relative transition-all duration-700 delay-200 ${
              visible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'
            }`}
          >
            <div className="relative rounded-[20px] overflow-hidden shadow-[0_8px_24px_rgba(26,58,74,0.14)]">
              <img
                src="/images/about-pool.jpg"
                alt="Дети на занятии по плаванию в бассейне СШОР Дельфин"
                className="w-full h-auto object-cover"
              />
            </div>
            {/* Floating badge */}
            <div
              className="absolute -bottom-5 -left-5 bg-white rounded-[16px] px-5 py-4 shadow-[0_4px_16px_rgba(26,58,74,0.1)] flex items-center gap-3"
            >
              <div className="w-10 h-10 rounded-full bg-[#00BCD4]/10 flex items-center justify-center">
                <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="#00BCD4" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M22 12h-4l-3 9L9 3l-3 9H2" />
                </svg>
              </div>
              <div>
                <div className="font-display font-bold text-sm text-[#2D3436]">25-метровый бассейн</div>
                <div className="font-body text-xs text-[#7A8B94]">5 дорожек</div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
