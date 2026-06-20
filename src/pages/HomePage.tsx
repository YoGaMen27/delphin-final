import Hero from '@/sections/Hero';
import HomeQuickLinks from '@/sections/HomeQuickLinks';
import HomeAbout from '@/sections/HomeAbout';
import Departments from '@/sections/Departments';
import HomeAnnouncements from '@/sections/HomeAnnouncements';
import News from '@/sections/News';
import Stats from '@/sections/Stats';
import HomeUsefulLinks from '@/sections/HomeUsefulLinks';
import CTA from '@/sections/CTA';
import SEO from '@/components/SEO';

export default function HomePage() {
  return (
    <>
      <SEO title="Главная" description="СШОР «Дельфин» — спортивная школа олимпийского резерва в Хабаровске. Плавание, водное поло, гребля, парусный спорт. Обучение с 3 лет. Запись на занятия." />
      <div id="hero"><Hero /></div>
      <HomeQuickLinks />
      <HomeAbout />
      <Departments />
      <HomeAnnouncements />
      <News />
      <Stats />
      <HomeUsefulLinks />
      <CTA />
    </>
  );
}
