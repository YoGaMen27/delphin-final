import { } from 'react-router-dom';
import { Shield, Users, Calendar, Trophy } from 'lucide-react';
import PageLayout from '@/components/pages/PageLayout';
import SidebarNav, { departmentsNavItems } from '@/components/pages/SidebarNav';

const teams = [
  { name: '«Дельфин»', category: 'Основная команда' },
  { name: '«Дельфин 2000-2002»', category: 'Команда игроков 2000-2002 годов рождения' },
  { name: '«Дельфин Ветераны»', category: 'Ветеранская команда' },
  { name: '«Лидер»', category: 'Молодёжный состав' },
  { name: '«Наутилус»', category: 'Юношеская команда' },
];

const ageGroups = [
  { age: '2010 год рождения и младше', desc: 'Начальная спортивная подготовка, освоение базовых элементов игры' },
  { age: '2009 год рождения и старше', desc: 'Учебно-тренировочный этап, участие в юношеских соревнованиях' },
  { age: '15-17 лет', desc: 'Этап спортивного совершенствования, выступление на окружных и всероссийских стартах' },
];

const competitions = [
  { name: 'Кубок памяти В.Б. Степина', desc: 'Традиционный домашний турнир, проводимый на базе СШОР «Дельфин»' },
  { name: 'Чемпионат города Хабаровска', desc: 'Ежегодное первенство среди команд мужских и юношеских категорий' },
  { name: 'Первенство Дальнего Востока', desc: 'Окружной турнир, в котором принимают участие сильнейшие команды ДФО' },
];

export default function WaterpoloPage() {
  return (
    <PageLayout
      title="Отделение водного поло"
      description="Водное поло в СШОР «Дельфин»: команды «Дельфин», «Лидер», «Наутилус», группы СОГ для детей и подростков."
      breadcrumbs={[
        { label: 'Отделения', path: '/departments' },
        { label: 'Водное поло' },
      ]}
      sidebar={<SidebarNav title="Отделения" items={departmentsNavItems} />}
    >
      {/* Описание */}
      <section className="mb-10">
        <h2 className="font-display font-bold text-2xl text-[#2D3436] mb-4">Описание отделения</h2>
        <p className="text-[#5A6B7F] leading-relaxed mb-4">
          Водное поло — один из старейших и наиболее зрелищных водных видов спорта, представленный в СШОР «Дельфин».
          Отделение поддерживает традиции хабаровского водного поло, воспитывая спортсменов сильного духа и высокой выносливости.
          В отделении занимаются <strong className="text-[#2D3436]">46 воспитанников</strong> в группах спортивно-оздоровительной гимнастики (СОГ).
        </p>
        <p className="text-[#5A6B7F] leading-relaxed mb-4">
          Водное поло развивает комплексные физические качества: силу, выносливость, скорость, гибкость и координацию.
          Игра требует от участников уверенного владения техникой плавания, умения работать в команде и мгновенно принимать тактические решения.
          Именно поэтому водное поло часто называют «шахматами в воде».
        </p>
        <p className="text-[#5A6B7F] leading-relaxed">
          Тренировки проходят в бассейне СШОР «Дельфин» (<strong className="text-[#2D3436]">ул. Королёва, 4В</strong>),
          который полностью соответствует требованиям для проведения занятий по водному поло.
        </p>
      </section>

      {/* Тренерский состав */}
      <section className="mb-10">
        <div className="flex items-center gap-2 mb-4">
          <Users className="w-5 h-5 text-[#00BCD4]" />
          <h2 className="font-display font-bold text-2xl text-[#2D3436]">Тренерский состав</h2>
        </div>
        <div className="bg-white rounded-[12px] shadow-[0_2px_8px_rgba(26,58,74,0.06)] border border-[#E0E8EB] overflow-hidden">
          <table className="w-full text-sm">
            <thead className="bg-[#F0FAFB]">
              <tr>
                <th className="text-left px-4 py-3 font-semibold text-[#2D3436]">Ф.И.О.</th>
                <th className="text-left px-4 py-3 font-semibold text-[#2D3436]">Должность</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[#E0E8EB]">
              <tr>
                <td className="px-4 py-3 text-[#2D3436]">Егорчев Александр</td>
                <td className="px-4 py-3 text-[#5A6B7F]">Главный тренер отделения</td>
              </tr>
              <tr>
                <td className="px-4 py-3 text-[#2D3436]">Степин Владимир Борисович</td>
                <td className="px-4 py-3 text-[#5A6B7F]">Тренер-преподаватель</td>
              </tr>
            </tbody>
          </table>
        </div>
      </section>

      {/* Команды */}
      <section className="mb-10">
        <div className="flex items-center gap-2 mb-4">
          <Shield className="w-5 h-5 text-[#4ECDC4]" />
          <h2 className="font-display font-bold text-2xl text-[#2D3436]">Команды отделения</h2>
        </div>
        <p className="text-[#5A6B7F] leading-relaxed mb-4">
          В структуре отделения функционируют пять команд, рассчитанных на разные возрастные и игровые категории:
        </p>
        <div className="bg-white rounded-[12px] shadow-[0_2px_8px_rgba(26,58,74,0.06)] border border-[#E0E8EB] overflow-hidden">
          <table className="w-full text-sm">
            <thead className="bg-[#F0FAFB]">
              <tr>
                <th className="text-left px-4 py-3 font-semibold text-[#2D3436]">Команда</th>
                <th className="text-left px-4 py-3 font-semibold text-[#2D3436]">Категория</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[#E0E8EB]">
              {teams.map((t) => (
                <tr key={t.name}>
                  <td className="px-4 py-3 font-medium text-[#2D3436]">{t.name}</td>
                  <td className="px-4 py-3 text-[#5A6B7F]">{t.category}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>

      {/* Возрастные группы */}
      <section className="mb-10">
        <h2 className="font-display font-bold text-2xl text-[#2D3436] mb-4">Возрастные группы</h2>
        <p className="text-[#5A6B7F] leading-relaxed mb-4">
          Отделение осуществляет подготовку спортсменов в следующих возрастных категориях:
        </p>
        <div className="space-y-3">
          {ageGroups.map((g) => (
            <div key={g.age} className="bg-white rounded-[12px] shadow-[0_2px_8px_rgba(26,58,74,0.06)] border border-[#E0E8EB] p-4 flex items-start gap-3">
              <div className="w-8 h-8 rounded-full bg-[#4ECDC4]/10 flex items-center justify-center shrink-0">
                <Users className="w-4 h-4 text-[#4ECDC4]" />
              </div>
              <div>
                <h3 className="font-display font-bold text-[#2D3436] mb-1">{g.age}</h3>
                <p className="text-[#5A6B7F] text-sm">{g.desc}</p>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Соревнования */}
      <section className="mb-10">
        <div className="flex items-center gap-2 mb-4">
          <Calendar className="w-5 h-5 text-[#FFD93D]" />
          <h2 className="font-display font-bold text-2xl text-[#2D3436]">Соревнования</h2>
        </div>
        <p className="text-[#5A6B7F] leading-relaxed mb-4">
          Отделение водного поло регулярно участвует и принимает ключевые соревнования Хабаровского края и Дальнего Востока:
        </p>
        <div className="space-y-4">
          {competitions.map((c) => (
            <div key={c.name} className="bg-white rounded-[12px] shadow-[0_2px_8px_rgba(26,58,74,0.06)] border border-[#E0E8EB] p-5">
              <div className="flex items-center gap-2 mb-2">
                <Trophy className="w-4 h-4 text-[#FFD93D]" />
                <h3 className="font-display font-bold text-[#2D3436]">{c.name}</h3>
              </div>
              <p className="text-[#5A6B7F] text-sm">{c.desc}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Как записаться */}
      <section className="mb-6">
        <h2 className="font-display font-bold text-2xl text-[#2D3436] mb-4">Как записаться</h2>
        <div className="bg-[#F0FAFB] rounded-[12px] border border-[#E0E8EB] p-5">
          <p className="text-[#5A6B7F] leading-relaxed mb-3">
            Набор в группы водного поло осуществляется через систему АИС «Мой спорт":{' '}
            <a
              href="https://enrollment.moisport.ru/schools/1866/announcements"
              target="_blank"
              rel="noopener noreferrer"
              className="text-[#00BCD4] hover:underline"
            >
              enrollment.moisport.ru
            </a>
          </p>
          <p className="text-[#5A6B7F] leading-relaxed">
            Дополнительную информацию можно получить по телефону администратора:{' '}
            <a href="tel:84212362064" className="text-[#00BCD4] hover:underline">8 (4212) 36-20-64</a>{' '}
            или у тренеров отделения.
          </p>
        </div>
      </section>
    </PageLayout>
  );
}
