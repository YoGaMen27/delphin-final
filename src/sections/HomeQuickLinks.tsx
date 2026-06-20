import { useEffect, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import { FileText, Users, Waves, Baby, Calendar, Phone, Trophy, HelpCircle } from 'lucide-react';

const quickLinks = [
  {
    icon: FileText,
    label: 'Сведения об ОО',
    desc: 'Основная информация о школе',
    to: '/sveden',
    color: 'from-[#00BCD4] to-[#4ECDC4]',
  },
  {
    icon: Waves,
    label: 'Отделения',
    desc: 'Плавание, водное поло, гребля, парусный спорт',
    to: '/departments',
    color: 'from-[#0057B8] to-[#00BCD4]',
  },
  {
    icon: Baby,
    label: 'Обучение детей',
    desc: 'Запись в группы с 3 лет',
    to: '/services/groups',
    color: 'from-[#FFD93D] to-[#FF6B6B]',
  },
  {
    icon: Users,
    label: 'Свободное плавание',
    desc: 'Расписание и стоимость',
    to: '/services/free-swim',
    color: 'from-[#27AE60] to-[#4ECDC4]',
  },
  {
    icon: Calendar,
    label: 'Расписание',
    desc: 'Занятия по всем отделениям',
    to: '/schedule',
    color: 'from-[#9B59B6] to-[#E74C3C]',
  },
  {
    icon: Trophy,
    label: 'Соревнования',
    desc: 'Календарь и результаты',
    to: '/competitions',
    color: 'from-[#FF6B6B] to-[#FFD93D]',
  },
  {
    icon: HelpCircle,
    label: 'FAQ',
    desc: 'Ответы на вопросы',
    to: '/parents/faq',
    color: 'from-[#3498DB] to-[#00BCD4]',
  },
  {
    icon: Phone,
    label: 'Контакты',
    desc: 'Телефоны и адреса',
    to: '/contacts',
    color: 'from-[#4ECDC4] to-[#27AE60]',
  },
];

export default function HomeQuickLinks() {
  const [visible, setVisible] = useState(false);
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const obs = new IntersectionObserver(([e]) => { if (e.isIntersecting) { setVisible(true); obs.disconnect(); } }, { threshold: 0.1 });
    if (ref.current) obs.observe(ref.current);
    return () => obs.disconnect();
  }, []);

  return (
    <section className="py-10 bg-white" ref={ref}>
      <div className="max-w-[1280px] mx-auto px-4 sm:px-6 lg:px-8">
        <div className={`grid grid-cols-2 md:grid-cols-4 gap-4 transition-all duration-700 ${visible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-5'}`}>
          {quickLinks.map((link, i) => {
            const Icon = link.icon;
            return (
              <Link
                key={i}
                to={link.to}
                className="group flex flex-col items-center text-center p-5 rounded-[16px] bg-[#F7FBFC] hover:bg-gradient-to-br hover:from-[#00BCD4] hover:to-[#4ECDC4] transition-all duration-300 hover:shadow-lg hover:-translate-y-1"
                style={{ transitionDelay: `${i * 50}ms` }}
              >
                <div className={`w-12 h-12 rounded-2xl bg-gradient-to-br ${link.color} flex items-center justify-center mb-3 group-hover:bg-white/20 transition-all`}>
                  <Icon className="w-6 h-6 text-white" />
                </div>
                <span className="font-display font-bold text-sm text-[#2D3436] group-hover:text-white transition-colors">
                  {link.label}
                </span>
                <span className="text-xs text-[#7A8B94] mt-1 group-hover:text-white/80 transition-colors hidden md:block">
                  {link.desc}
                </span>
              </Link>
            );
          })}
        </div>
      </div>
    </section>
  );
}
