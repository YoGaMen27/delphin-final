import PageLayout from '@/components/pages/PageLayout';
import SidebarNav, { svedenNavItems } from '@/components/pages/SidebarNav';
import {
  User,
  GraduationCap,
  Briefcase,
  Award,
  Users,
  Star,
  BookOpen,
  TrendingUp,
} from 'lucide-react';

function getInitials(fullName: string): string {
  const parts = fullName.split(' ');
  if (parts.length >= 2) {
    return (parts[0][0] + parts[1][0]).toUpperCase();
  }
  return fullName.slice(0, 2).toUpperCase();
}

function Avatar({ name, size = 'md' }: { name: string; size?: 'sm' | 'md' | 'lg' }) {
  const initials = getInitials(name);
  const sizeClasses = {
    sm: 'w-10 h-10 text-sm',
    md: 'w-16 h-16 text-lg',
    lg: 'w-20 h-20 text-xl',
  };
  return (
    <div
      className={`${sizeClasses[size]} rounded-full bg-gradient-to-br from-[#00BCD4] to-[#4ECDC4] flex items-center justify-center text-white font-display font-bold shrink-0`}
    >
      {initials}
    </div>
  );
}

const topTrainers = [
  { num: 1, name: 'Остроушко Сергей Викторович', direction: 'Спортивное плавание', category: 'Высшая' },
  { num: 2, name: 'Халазий Наталья Владимировна', direction: 'Спортивное плавание', category: 'Высшая' },
  { num: 3, name: 'Вергулес Инна Петровна', direction: 'Обучение плаванию', category: 'Высшая' },
  { num: 4, name: 'Малых Елена Витальевна', direction: 'Обучение плаванию', category: 'Высшая' },
  { num: 5, name: 'Парунина Татьяна Вениаминовна', direction: 'Спортивное плавание', category: 'Высшая' },
  { num: 6, name: 'Яблонская Фаина Геннадьевна', direction: 'Обучение плаванию', category: 'Высшая' },
];

const trainers = [
  { num: 1, name: 'Бережанский Михаил Владимирович', direction: 'Обучение взрослых, спортивное плавание' },
  { num: 2, name: 'Кашуба Елена Васильевна', direction: 'Обучение детей' },
  { num: 3, name: 'Литвинчук Арина Александровна', direction: 'Обучение детей' },
  { num: 4, name: 'Калашникова Анна Юрьевна', direction: 'Обучение плаванию, спортивное плавание' },
];

const awards = [
  { award: 'Грамота Президента Российской Федерации', year: '2014', reason: 'За вклад в подготовку и проведение XXII Олимпийских зимних игр и XI Паралимпийских зимних игр 2014 года в г. Сочи' },
  { award: 'Медаль Министерства обороны Российской Федерации', year: '—', reason: 'За работу по ликвидации последствий паводка на реке Амур' },
  { award: 'Благодарность Министра спорта Российской Федерации', year: '2018', reason: 'За вклад в развитие физической культуры и спорта' },
  { award: 'Благодарность Губернатора Хабаровского края', year: '2022', reason: 'За плодотворную работу по развитию спорта в регионе' },
  { award: 'Знак «За вклад в развитие города»', year: '2022', reason: 'За значительный вклад в социально-экономическое развитие города Хабаровска' },
];

export default function SvedenEmployees() {
  return (
    <PageLayout
      title="Руководство. Педагогический состав"
      description="Руководящий состав СШОР «Дельфин»: директор Подгорный Алексей Викторович, заместители директора. Биография, образование, контактная информация."
      breadcrumbs={[
        { label: 'Сведения об ОО', path: '/sveden' },
        { label: 'Руководство. Педагогический состав' },
      ]}
      sidebar={<SidebarNav title="Сведения об ОО" items={svedenNavItems} />}
    >
      {/* Director */}
      <section className="mb-10">
        <h2 className="font-display font-bold text-xl text-[#2D3436] mb-4 flex items-center gap-2">
          <User className="w-5 h-5 text-[#00BCD4]" />
          Директор
        </h2>
        <div className="bg-white rounded-[16px] shadow-[0_4px_16px_rgba(26,58,74,0.08)] border border-[#E0E8EB] p-6">
          <div className="flex items-center gap-4 mb-6">
            <Avatar name="Подгорный Алексей Викторович" size="lg" />
            <h3 className="font-display font-bold text-2xl text-[#2D3436]">
              Подгорный Алексей Викторович
            </h3>
          </div>

          {/* Director Info Table */}
          <div className="overflow-x-auto mb-6">
            <table className="w-full text-sm">
              <tbody className="divide-y divide-[#E0E8EB]">
                <tr>
                  <td className="py-2.5 text-[#7A8B94] w-[200px]">Должность</td>
                  <td className="py-2.5 text-[#2D3436] font-medium">
                    Директор МАУ ДО СШОР «Дельфин»
                  </td>
                </tr>
                <tr>
                  <td className="py-2.5 text-[#7A8B94]">Год рождения</td>
                  <td className="py-2.5 text-[#2D3436] font-medium">1976</td>
                </tr>
                <tr>
                  <td className="py-2.5 text-[#7A8B94]">Место рождения</td>
                  <td className="py-2.5 text-[#2D3436] font-medium">г. Хабаровск</td>
                </tr>
                <tr>
                  <td className="py-2.5 text-[#7A8B94]">Срок полномочий</td>
                  <td className="py-2.5 text-[#2D3436] font-medium">По контракту</td>
                </tr>
                <tr>
                  <td className="py-2.5 text-[#7A8B94]">Назначен на должность</td>
                  <td className="py-2.5 text-[#2D3436] font-medium">Апрель 2023 года</td>
                </tr>
                <tr>
                  <td className="py-2.5 text-[#7A8B94]">Контактный телефон</td>
                  <td className="py-2.5 text-[#2D3436] font-medium">8 (4212) 36-15-54</td>
                </tr>
                <tr>
                  <td className="py-2.5 text-[#7A8B94]">Электронная почта</td>
                  <td className="py-2.5 text-[#2D3436] font-medium">delfinkhv@mail.ru</td>
                </tr>
              </tbody>
            </table>
          </div>

          {/* Education */}
          <div className="mb-6">
            <h4 className="font-display font-bold text-[#2D3436] mb-3 flex items-center gap-2">
              <GraduationCap className="w-4 h-4 text-[#00BCD4]" />
              Образование
            </h4>
            <div className="overflow-x-auto">
              <table className="w-full text-sm">
                <thead>
                  <tr className="bg-[#F0FAFB]">
                    <th className="px-4 py-2.5 text-left font-display font-bold text-[#2D3436]">
                      Учебное заведение
                    </th>
                    <th className="px-4 py-2.5 text-left font-display font-bold text-[#2D3436]">
                      Специальность
                    </th>
                    <th className="px-4 py-2.5 text-left font-display font-bold text-[#2D3436]">
                      Год окончания
                    </th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-[#E0E8EB]">
                  <tr>
                    <td className="px-4 py-3 text-[#2D3436]">
                      Дальневосточный государственный университет путей сообщения (ДВГУПС)
                    </td>
                    <td className="px-4 py-3 text-[#7A8B94]">Иженер-строитель</td>
                    <td className="px-4 py-3 text-[#2D3436] font-medium">1998</td>
                  </tr>
                  <tr>
                    <td className="px-4 py-3 text-[#2D3436]">
                      Дальневосточная академия государственной службы (ДВАГС)
                    </td>
                    <td className="px-4 py-3 text-[#7A8B94]">
                      Государственное и муниципальное управление
                    </td>
                    <td className="px-4 py-3 text-[#2D3436] font-medium">2003</td>
                  </tr>
                </tbody>
              </table>
            </div>
          </div>

          {/* Work Experience */}
          <div className="mb-6">
            <h4 className="font-display font-bold text-[#2D3436] mb-3 flex items-center gap-2">
              <Briefcase className="w-4 h-4 text-[#00BCD4]" />
              Трудовая деятельность
            </h4>
            <p className="text-[#2D3436] leading-relaxed bg-[#F0FAFB] rounded-[8px] p-4">
              Алексей Викторович Подгорный работает в сфере спортивной подготовки и управления
              спортивными учреждениями. С апреля 2023 года возглавляет МАУ ДО СШОР «Дельфин».
            </p>
          </div>

          {/* Awards */}
          <div>
            <h4 className="font-display font-bold text-[#2D3436] mb-3 flex items-center gap-2">
              <Award className="w-4 h-4 text-[#00BCD4]" />
              Награды и поощрения
            </h4>
            <div className="overflow-x-auto">
              <table className="w-full text-sm">
                <thead>
                  <tr className="bg-[#F0FAFB]">
                    <th className="px-4 py-2.5 text-left font-display font-bold text-[#2D3436]">
                      Награда
                    </th>
                    <th className="px-4 py-2.5 text-left font-display font-bold text-[#2D3436] w-[80px]">
                      Год
                    </th>
                    <th className="px-4 py-2.5 text-left font-display font-bold text-[#2D3436]">
                      За что присуждена
                    </th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-[#E0E8EB]">
                  {awards.map((a, i) => (
                    <tr key={i}>
                      <td className="px-4 py-3 text-[#2D3436] font-medium">{a.award}</td>
                      <td className="px-4 py-3 text-[#7A8B94]">{a.year}</td>
                      <td className="px-4 py-3 text-[#7A8B94]">{a.reason}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </div>
      </section>

      {/* Deputies */}
      <section className="mb-10">
        <h2 className="font-display font-bold text-xl text-[#2D3436] mb-4 flex items-center gap-2">
          <Users className="w-5 h-5 text-[#00BCD4]" />
          Заместители директора
        </h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
          {/* Deputy 1 */}
          <div className="bg-white rounded-[16px] shadow-[0_4px_16px_rgba(26,58,74,0.08)] border border-[#E0E8EB] p-5">
            <Avatar name="Литвинчук Арина Александровна" size="md" />
            <h3 className="font-display font-bold text-[#2D3436] mb-1 mt-3">Литвинчук Арина Александровна</h3>
            <p className="text-xs text-[#00BCD4] font-medium mb-2">Зам. по учебно-тренерской работе</p>
            <p className="text-[#7A8B94] text-sm leading-relaxed">
              Организация учебно-тренировочного процесса, методическая работа, подготовка
              спортсменов, контроль качества образовательных программ, работа с тренерским
              составом.
            </p>
            <p className="text-[#7A8B94] text-sm mt-2 italic">
              Также входит в состав тренеров-преподавателей.
            </p>
          </div>

          {/* Deputy 2 */}
          <div className="bg-white rounded-[16px] shadow-[0_4px_16px_rgba(26,58,74,0.08)] border border-[#E0E8EB] p-5">
            <Avatar name="Черевко Наталья Борисовна" size="md" />
            <h3 className="font-display font-bold text-[#2D3436] mb-1 mt-3">Черевко Наталья Борисовна</h3>
            <p className="text-xs text-[#00BCD4] font-medium mb-2">Зам. по коммерческой работе</p>
            <p className="text-[#7A8B94] text-sm leading-relaxed">
              Организация платных образовательных услуг, договорная работа с физическими и
              юридическими лицами, внебюджетная деятельность, коммерческое использование спортивных
              объектов.
            </p>
          </div>

          {/* Deputy 3 */}
          <div className="bg-white rounded-[16px] shadow-[0_4px_16px_rgba(26,58,74,0.08)] border border-[#E0E8EB] p-5">
            <Avatar name="Заиграев Игорь Валерьевич" size="md" />
            <h3 className="font-display font-bold text-[#2D3436] mb-1 mt-3">Заиграев Игорь Валерьевич</h3>
            <p className="text-xs text-[#00BCD4] font-medium mb-2">Зам. по административно-хозяйственной части</p>
            <p className="text-[#7A8B94] text-sm leading-relaxed">
              Материально-техническое обеспечение деятельности учреждения, содержание объектов
              спортивной инфраструктуры, охрана труда, обеспечение безопасности, хозяйственное
              обслуживание.
            </p>
          </div>
        </div>
      </section>

      {/* Top Trainers */}
      <section className="mb-10">
        <h2 className="font-display font-bold text-xl text-[#2D3436] mb-4 flex items-center gap-2">
          <Star className="w-5 h-5 text-[#00BCD4]" />
          Тренеры высшей категории
        </h2>
        <p className="text-[#7A8B94] mb-4">
          Тренеры высшей категории — это педагоги с наибольшим стажем работы и наивысшей
          квалификацией, имеющие право готовить спортсменов к выполнению разрядных норм и участию в
          соревнованиях высшего уровня.
        </p>
        <div className="bg-white rounded-[16px] shadow-[0_4px_16px_rgba(26,58,74,0.08)] border border-[#E0E8EB] overflow-hidden">
          <div className="overflow-x-auto">
            <table className="w-full text-sm">
              <thead>
                <tr className="bg-[#F0FAFB]">
                  <th className="px-4 py-3 text-left font-display font-bold text-[#2D3436]">№</th>
                  <th className="px-4 py-3 text-left font-display font-bold text-[#2D3436]">
                    Ф.И.О.
                  </th>
                  <th className="px-4 py-3 text-left font-display font-bold text-[#2D3436]">
                    Направление подготовки
                  </th>
                  <th className="px-4 py-3 text-left font-display font-bold text-[#2D3436]">
                    Категория
                  </th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[#E0E8EB]">
                {topTrainers.map((t) => (
                  <tr key={t.num}>
                    <td className="px-4 py-3.5 text-[#7A8B94]">{t.num}</td>
                    <td className="px-4 py-3.5">
                      <div className="flex items-center gap-3">
                        <Avatar name={t.name} size="sm" />
                        <span className="text-[#2D3436] font-medium">{t.name}</span>
                      </div>
                    </td>
                    <td className="px-4 py-3.5 text-[#7A8B94]">{t.direction}</td>
                    <td className="px-4 py-3.5">
                      <span className="inline-block px-2.5 py-1 rounded-full text-xs font-medium bg-[#E0F7FA] text-[#00838F]">
                        {t.category}
                      </span>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </section>

      {/* Trainers */}
      <section className="mb-10">
        <h2 className="font-display font-bold text-xl text-[#2D3436] mb-4 flex items-center gap-2">
          <BookOpen className="w-5 h-5 text-[#00BCD4]" />
          Тренеры-преподаватели
        </h2>
        <div className="bg-white rounded-[16px] shadow-[0_4px_16px_rgba(26,58,74,0.08)] border border-[#E0E8EB] overflow-hidden">
          <div className="overflow-x-auto">
            <table className="w-full text-sm">
              <thead>
                <tr className="bg-[#F0FAFB]">
                  <th className="px-4 py-3 text-left font-display font-bold text-[#2D3436]">№</th>
                  <th className="px-4 py-3 text-left font-display font-bold text-[#2D3436]">
                    Ф.И.О.
                  </th>
                  <th className="px-4 py-3 text-left font-display font-bold text-[#2D3436]">
                    Направление подготовки
                  </th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[#E0E8EB]">
                {trainers.map((t) => (
                  <tr key={t.num}>
                    <td className="px-4 py-3.5 text-[#7A8B94]">{t.num}</td>
                    <td className="px-4 py-3.5">
                      <div className="flex items-center gap-3">
                        <Avatar name={t.name} size="sm" />
                        <span className="text-[#2D3436] font-medium">{t.name}</span>
                      </div>
                    </td>
                    <td className="px-4 py-3.5 text-[#7A8B94]">{t.direction}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </section>

      {/* Qualification Requirements */}
      <section className="mb-10">
        <h2 className="font-display font-bold text-xl text-[#2D3436] mb-4 flex items-center gap-2">
          <Award className="w-5 h-5 text-[#00BCD4]" />
          Квалификационные требования
        </h2>
        <div className="bg-white rounded-[16px] shadow-[0_4px_16px_rgba(26,58,74,0.08)] border border-[#E0E8EB] p-6">
          <p className="text-[#7A8B94] mb-3">
            Все тренеры-преподаватели СШОР «Дельфин» соответствуют квалификационным требованиям,
            установленным для педагогических работников организаций дополнительного образования:
          </p>
          <ul className="space-y-2 text-[#2D3436]">
            <li className="flex items-start gap-2">
              <span className="text-[#00BCD4] mt-0.5">•</span>
              Наличие высшего или среднего профессионального образования по профилю деятельности
            </li>
            <li className="flex items-start gap-2">
              <span className="text-[#00BCD4] mt-0.5">•</span>
              Наличие квалификационной категории (присваивается на конкурсной основе)
            </li>
            <li className="flex items-start gap-2">
              <span className="text-[#00BCD4] mt-0.5">•</span>
              Прохождение повышения квалификации не реже одного раза в три года
            </li>
          </ul>
        </div>
      </section>

      {/* Professional Development */}
      <section className="mb-10">
        <h2 className="font-display font-bold text-xl text-[#2D3436] mb-4 flex items-center gap-2">
          <TrendingUp className="w-5 h-5 text-[#00BCD4]" />
          Повышение квалификации
        </h2>
        <div className="bg-white rounded-[16px] shadow-[0_4px_16px_rgba(26,58,74,0.08)] border border-[#E0E8EB] p-6">
          <p className="text-[#7A8B94] mb-3">
            Педагогические работники СШОР «Дельфин» регулярно проходят курсы повышения квалификации
            в области:
          </p>
          <ul className="grid grid-cols-1 sm:grid-cols-2 gap-2 text-[#2D3436]">
            <li className="flex items-center gap-2">
              <span className="w-1.5 h-1.5 rounded-full bg-[#00BCD4]" />
              Современных методик спортивной тренировки
            </li>
            <li className="flex items-center gap-2">
              <span className="w-1.5 h-1.5 rounded-full bg-[#00BCD4]" />
              Психологии спортивной деятельности
            </li>
            <li className="flex items-center gap-2">
              <span className="w-1.5 h-1.5 rounded-full bg-[#00BCD4]" />
              Методики обучения плаванию различным категориям населения
            </li>
            <li className="flex items-center gap-2">
              <span className="w-1.5 h-1.5 rounded-full bg-[#00BCD4]" />
              Организации спортивно-массовой работы
            </li>
            <li className="flex items-center gap-2">
              <span className="w-1.5 h-1.5 rounded-full bg-[#00BCD4]" />
              Оказания первой помощи на водных объектах
            </li>
          </ul>
        </div>
      </section>
    </PageLayout>
  );
}
