import { useEffect, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import { CheckCircle, Award, Users, Calendar, ArrowRight } from 'lucide-react';

const highlights = [
  { icon: Award, value: '1967', label: 'Год основания' },
  { icon: Users, value: '1157', label: 'Обучающихся' },
  { icon: Calendar, value: '4', label: 'Вида спорта' },
  { icon: CheckCircle, value: 'МС', label: 'Олимпийский резерв' },
];

export default function HomeAbout() {
  const [visible, setVisible] = useState(false);
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const obs = new IntersectionObserver(([e]) => { if (e.isIntersecting) { setVisible(true); obs.disconnect(); } }, { threshold: 0.15 });
    if (ref.current) obs.observe(ref.current);
    return () => obs.disconnect();
  }, []);

  return (
    <section className="py-16 lg:py-20 bg-[#F8FAFC]" id="about" ref={ref}>
      <div className="max-w-[1280px] mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          {/* Left: Content */}
          <div className={`transition-all duration-700 ${visible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-5'}`}>
            <span className="text-[#005F8C] text-xs uppercase tracking-wider font-bold">О школе</span>
            <h2 className="font-display font-black text-[#1E293B] text-2xl lg:text-3xl mt-2 mb-4">
              Спортивная школа олимпийского резерва «Дельфин»
            </h2>
            <p className="text-[#64748B] leading-relaxed mb-4">
              МАУ ДО СШОР «Дельфин» — ведущая спортивная школа Хабаровского края по водным видам спорта. 
              Мы готовим чемпионов с 1967 года. В школе обучается более 1157 спортсменов по четырём 
              направлениям: плавание, водное поло, гребля на байдарках и каноэ, парусный спорт.
            </p>
            <p className="text-[#64748B] leading-relaxed mb-6">
              Наша миссия — воспитание физически развитого поколения через спорт. Мы обучаем детей 
              плаванию с 3 лет и готовим спортсменов высшего уровня. Воспитанники школы — призёры 
              всероссийских и международных соревнований.
            </p>

            <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 mb-6">
              {highlights.map((item, i) => {
                const Icon = item.icon;
                return (
                  <div key={i} className="text-center p-3 rounded-[12px] bg-white shadow-sm">
                    <Icon className="w-5 h-5 text-[#005F8C] mx-auto mb-1" />
                    <div className="font-display font-bold text-lg text-[#1E293B]">{item.value}</div>
                    <div className="text-xs text-[#64748B]">{item.label}</div>
                  </div>
                );
              })}
            </div>

            <Link
              to="/sveden/common"
              className="inline-flex items-center gap-2 px-6 py-3 bg-gradient-to-r from-[#F39C12] to-[#E84C3D] text-white font-display font-bold rounded-[16px] shadow hover:shadow-lg transition-all hover:scale-105"
            >
              Подробнее о школе <ArrowRight className="w-4 h-4" />
            </Link>
          </div>

          {/* Right: Visual */}
          <div className={`relative transition-all duration-700 delay-200 ${visible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-5'}`}>
            <div className="relative rounded-[20px] overflow-hidden shadow-xl aspect-[4/3] bg-gradient-to-br from-[#005F8C] to-[#00A8C6] flex items-center justify-center">
              <div className="text-center text-white p-8">
                <div className="w-24 h-24 mx-auto mb-4 rounded-full bg-white/20 flex items-center justify-center">
                  <img src="/logo.png" alt="" className="w-16 h-16 object-contain" />
                </div>
                <h3 className="font-display font-bold text-2xl mb-2">СШОР «Дельфин»</h3>
                <p className="text-white/80">Хабаровск</p>
              </div>
              {/* Decorative elements */}
              <div className="absolute top-4 left-4 w-16 h-16 rounded-full bg-white/10" />
              <div className="absolute bottom-8 right-8 w-10 h-10 rounded-full bg-white/10" />
              <div className="absolute top-1/2 right-4 w-6 h-6 rounded-full bg-white/10" />
            </div>

            {/* Floating badge */}
            <div className="absolute -bottom-4 -left-4 bg-white rounded-[16px] shadow-lg p-4 flex items-center gap-3">
              <div className="w-10 h-10 rounded-full bg-gradient-to-br from-[#F39C12] to-[#E84C3D] flex items-center justify-center text-white font-display font-bold text-xs">
    МС
n              </div>
              <div>
                <p className="font-display font-bold text-sm text-[#1E293B]">Алина Церегородцева</p>
                <p className="text-xs text-[#64748B]">Мастер спорта России</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
