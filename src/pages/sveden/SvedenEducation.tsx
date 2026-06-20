import PageLayout from '@/components/pages/PageLayout';
import SidebarNav, { svedenNavItems } from '@/components/pages/SidebarNav';
import {
  GraduationCap,
  Layers,
  Waves,
  Timer,
  Users,
} from 'lucide-react';

const programs = [
  { num: 1, name: 'Плавание', sport: 'Плавание', count: 1157, type: 'Бюджетная' },
  { num: 2, name: 'Водное поло', sport: 'Водное поло', count: 0, type: 'Бюджетная' },
  { num: 3, name: 'Гребля на байдарках и каноэ (ГБК)', sport: 'Гребля на байдарках и каноэ', count: 24, type: 'Бюджетная' },
  { num: 4, name: 'Парусный спорт', sport: 'Парусный спорт', count: 22, type: 'Бюджетная' },
  { num: 5, name: 'СОГ «Плавание»', sport: 'Плавание', count: 77, type: 'Средства от приносящей доход деятельности' },
  { num: 6, name: 'СОГ «Водное поло»', sport: 'Водное поло', count: 46, type: 'Средства от приносящей доход деятельности' },
  { num: 7, name: 'СОГ «ГБК»', sport: 'Гребля на байдарках и каноэ', count: 10, type: 'Средства от приносящей доход деятельности' },
  { num: 8, name: 'СОГ «Парусный спорт»', sport: 'Парусный спорт', count: 20, type: 'Средства от приносящей доход деятельности' },
];

const stages = [
  {
    stage: 'Начальная подготовка (НП)',
    duration: '2–3 года',
    age: '7–9 лет',
    goals: 'Обучение основам плавания, формирование двигательных навыков, привитие интереса к спорту',
  },
  {
    stage: 'Учебно-тренировочный этап (УТЭ)',
    duration: '5 лет',
    age: '10–15 лет',
    goals: 'Совершенствование техники, развитие физических качеств, участие в соревнованиях',
  },
  {
    stage: 'Этап совершенствования спортивного мастерства',
    duration: '3 и более лет',
    age: '15–18 лет',
    goals: 'Достижение высоких спортивных результатов, выполнение спортивных разрядов',
  },
  {
    stage: 'Этап высшего спортивного мастерства',
    duration: 'Индивидуально',
    age: '18+ лет',
    goals: 'Подготовка кандидатов в сборные команды, участие в чемпионатах России и международных соревнованиях',
  },
];

const sportPrograms = [
  {
    title: 'Плавание',
    description:
      'Программа спортивной подготовки по плаванию спортивных стилей (кроль, брасс, баттерфляй, спина, комплексное плавание)',
    count: '1234 человека (1157 бюджет + 77 СОГ)',
    base: 'Бассейн СШОР «Дельфин» (ул. Королёва, 4В)',
    term: 'от 2 до 10 лет в зависимости от этапа подготовки',
  },
  {
    title: 'Водное поло',
    description: 'Программа спортивной подготовки по водному поло',
    count: '46 человек (СОГ)',
    base: 'Бассейн СШОР «Дельфин»',
    term: 'от 3 до 8 лет',
  },
  {
    title: 'Гребля на байдарках и каноэ (ГБК)',
    description: 'Программа спортивной подготовки по гребле на байдарках и каноэ',
    count: '34 человека (24 бюджет + 10 СОГ)',
    base: 'Акватория реки Амур (затон РЭБ Флота)',
    term: 'от 3 до 8 лет',
  },
  {
    title: 'Парусный спорт',
    description: 'Программа спортивной подготовки по парусному спорту',
    count: '42 человека (22 бюджет + 20 СОГ)',
    base: 'Акватория реки Амур (затон РЭБ Флота), элинг для лодок',
    term: 'от 3 до 8 лет',
  },
];

export default function SvedenEducation() {
  return (
    <PageLayout
      title="Образование"
      description="Перечень образовательных программ спортивной подготовки СШОР «Дельфин»: плавание, водное поло, гребля на байдарках и каноэ, парусный спорт."
      breadcrumbs={[
        { label: 'Сведения об ОО', path: '/sveden' },
        { label: 'Образование' },
      ]}
      sidebar={<SidebarNav title="Сведения об ОО" items={svedenNavItems} />}
    >
      {/* Programs List */}
      <section className="mb-10">
        <h2 className="font-display font-bold text-xl text-[#2D3436] mb-4 flex items-center gap-2">
          <GraduationCap className="w-5 h-5 text-[#00BCD4]" />
          Перечень образовательных программ
        </h2>
        <div className="bg-[#F0FAFB] rounded-[12px] p-4 mb-4">
          <p className="text-[#2D3436] leading-relaxed">
            МАУ ДО СШОР «Дельфин» реализует{' '}
            <span className="font-medium">8 образовательных программ</span> спортивной подготовки.
            Общий контингент обучающихся —{' '}
            <span className="font-bold text-[#00BCD4]">1356 человек</span>.
          </p>
        </div>
        <div className="bg-white rounded-[16px] shadow-[0_4px_16px_rgba(26,58,74,0.08)] border border-[#E0E8EB] overflow-hidden">
          <div className="overflow-x-auto">
            <table className="w-full text-sm">
              <thead>
                <tr className="bg-[#F0FAFB]">
                  <th className="px-4 py-3 text-left font-display font-bold text-[#2D3436]">№</th>
                  <th className="px-4 py-3 text-left font-display font-bold text-[#2D3436]">
                    Образовательная программа
                  </th>
                  <th className="px-4 py-3 text-left font-display font-bold text-[#2D3436]">
                    Вид спорта
                  </th>
                  <th className="px-4 py-3 text-left font-display font-bold text-[#2D3436]">
                    Контингент
                  </th>
                  <th className="px-4 py-3 text-left font-display font-bold text-[#2D3436]">
                    Тип программы
                  </th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[#E0E8EB]">
                {programs.map((p) => (
                  <tr key={p.num}>
                    <td className="px-4 py-3.5 text-[#7A8B94]">{p.num}</td>
                    <td className="px-4 py-3.5 text-[#2D3436] font-medium">{p.name}</td>
                    <td className="px-4 py-3.5 text-[#7A8B94]">{p.sport}</td>
                    <td className="px-4 py-3.5 text-[#2D3436] font-medium">{p.count} чел.</td>
                    <td className="px-4 py-3.5">
                      <span
                        className={`inline-block px-2.5 py-1 rounded-full text-xs font-medium ${
                          p.type === 'Бюджетная'
                            ? 'bg-[#E0F7FA] text-[#00838F]'
                            : 'bg-[#FFF8E1] text-[#F57F17]'
                        }`}
                      >
                        {p.type}
                      </span>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
        <div className="mt-4 flex flex-wrap gap-4">
          <div className="flex items-center gap-2 bg-[#E0F7FA] rounded-[8px] px-4 py-2">
            <Users className="w-4 h-4 text-[#00838F]" />
            <span className="text-sm text-[#00838F] font-medium">1203 чел. — бюджетные программы</span>
          </div>
          <div className="flex items-center gap-2 bg-[#FFF8E1] rounded-[8px] px-4 py-2">
            <Users className="w-4 h-4 text-[#F57F17]" />
            <span className="text-sm text-[#F57F17] font-medium">153 чел. — СОГ</span>
          </div>
        </div>
      </section>

      {/* Training Stages */}
      <section className="mb-10">
        <h2 className="font-display font-bold text-xl text-[#2D3436] mb-4 flex items-center gap-2">
          <Layers className="w-5 h-5 text-[#00BCD4]" />
          Этапы спортивной подготовки
        </h2>
        <p className="text-[#7A8B94] mb-4">
          В СШОР «Дельфин» реализуется многоуровневая система спортивной подготовки, включающая
          следующие этапы:
        </p>
        <div className="bg-white rounded-[16px] shadow-[0_4px_16px_rgba(26,58,74,0.08)] border border-[#E0E8EB] overflow-hidden">
          <div className="overflow-x-auto">
            <table className="w-full text-sm">
              <thead>
                <tr className="bg-[#F0FAFB]">
                  <th className="px-4 py-3 text-left font-display font-bold text-[#2D3436]">
                    Этап
                  </th>
                  <th className="px-4 py-3 text-left font-display font-bold text-[#2D3436]">
                    Сроки
                  </th>
                  <th className="px-4 py-3 text-left font-display font-bold text-[#2D3436]">
                    Возраст
                  </th>
                  <th className="px-4 py-3 text-left font-display font-bold text-[#2D3436]">
                    Цели
                  </th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[#E0E8EB]">
                {stages.map((s, i) => (
                  <tr key={i}>
                    <td className="px-4 py-4 text-[#2D3436] font-medium whitespace-nowrap">
                      {s.stage}
                    </td>
                    <td className="px-4 py-4 text-[#2D3436] font-medium whitespace-nowrap">
                      {s.duration}
                    </td>
                    <td className="px-4 py-4 text-[#7A8B94] whitespace-nowrap">{s.age}</td>
                    <td className="px-4 py-4 text-[#7A8B94]">{s.goals}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </section>

      {/* Programs by Sport */}
      <section className="mb-10">
        <h2 className="font-display font-bold text-xl text-[#2D3436] mb-4 flex items-center gap-2">
          <Waves className="w-5 h-5 text-[#00BCD4]" />
          Образовательные программы по видам спорта
        </h2>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
          {sportPrograms.map((sp, i) => (
            <div
              key={i}
              className="bg-white rounded-[16px] shadow-[0_4px_16px_rgba(26,58,74,0.08)] border border-[#E0E8EB] p-5"
            >
              <h3 className="font-display font-bold text-lg text-[#2D3436] mb-3">{sp.title}</h3>
              <p className="text-[#7A8B94] text-sm leading-relaxed mb-3">{sp.description}</p>
              <div className="space-y-2 text-sm">
                <div>
                  <span className="text-[#7A8B94]">Контингент:</span>{' '}
                  <span className="text-[#2D3436] font-medium">{sp.count}</span>
                </div>
                <div>
                  <span className="text-[#7A8B94]">База:</span>{' '}
                  <span className="text-[#2D3436] font-medium">{sp.base}</span>
                </div>
                <div>
                  <span className="text-[#7A8B94]">Нормативный срок освоения:</span>{' '}
                  <span className="text-[#2D3436] font-medium">{sp.term}</span>
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Implementation Conditions */}
      <section className="mb-10">
        <h2 className="font-display font-bold text-xl text-[#2D3436] mb-4 flex items-center gap-2">
          <Waves className="w-5 h-5 text-[#00BCD4]" />
          Условия реализации образовательных программ
        </h2>
        <div className="bg-white rounded-[16px] shadow-[0_4px_16px_rgba(26,58,74,0.08)] border border-[#E0E8EB] p-6">
          <ul className="space-y-2.5 text-[#2D3436]">
            <li className="flex items-start gap-2">
              <span className="text-[#00BCD4] mt-0.5">•</span>
              Образовательные программы реализуются в очной форме
            </li>
            <li className="flex items-start gap-2">
              <span className="text-[#00BCD4] mt-0.5">•</span>
              Обучение ведётся на русском языке
            </li>
            <li className="flex items-start gap-2">
              <span className="text-[#00BCD4] mt-0.5">•</span>
              Образовательный процесс осуществляется в соответствии с утверждёнными учебными
              планами и календарно-тематическим планированием
            </li>
            <li className="flex items-start gap-2">
              <span className="text-[#00BCD4] mt-0.5">•</span>
              Используются индивидуальные и групповые формы организации занятий
            </li>
            <li className="flex items-start gap-2">
              <span className="text-[#00BCD4] mt-0.5">•</span>
              Применяются современные технические средства обучения и спортивное оборудование
            </li>
          </ul>
        </div>
      </section>

      {/* Standard Terms */}
      <section className="mb-10">
        <h2 className="font-display font-bold text-xl text-[#2D3436] mb-4 flex items-center gap-2">
          <Timer className="w-5 h-5 text-[#00BCD4]" />
          Нормативные сроки освоения программ
        </h2>
        <div className="bg-white rounded-[16px] shadow-[0_4px_16px_rgba(26,58,74,0.08)] border border-[#E0E8EB] overflow-hidden">
          <div className="overflow-x-auto">
            <table className="w-full text-sm">
              <thead>
                <tr className="bg-[#F0FAFB]">
                  <th className="px-6 py-3 text-left font-display font-bold text-[#2D3436]">
                    Этап подготовки
                  </th>
                  <th className="px-6 py-3 text-left font-display font-bold text-[#2D3436]">
                    Срок освоения
                  </th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[#E0E8EB]">
                <tr>
                  <td className="px-6 py-4 text-[#2D3436] font-medium">
                    Начальная подготовка (НП)
                  </td>
                  <td className="px-6 py-4 text-[#2D3436] font-medium">2–3 года</td>
                </tr>
                <tr>
                  <td className="px-6 py-4 text-[#2D3436] font-medium">
                    Учебно-тренировочный этап (УТЭ)
                  </td>
                  <td className="px-6 py-4 text-[#2D3436] font-medium">5 лет</td>
                </tr>
                <tr>
                  <td className="px-6 py-4 text-[#2D3436] font-medium">
                    Этап совершенствования спортивного мастерства
                  </td>
                  <td className="px-6 py-4 text-[#2D3436] font-medium">3 и более лет</td>
                </tr>
                <tr>
                  <td className="px-6 py-4 text-[#2D3436] font-medium">
                    Этап высшего спортивного мастерства
                  </td>
                  <td className="px-6 py-4 text-[#2D3436] font-medium">
                    Устанавливается индивидуально
                  </td>
                </tr>
              </tbody>
            </table>
          </div>
        </div>
      </section>
    </PageLayout>
  );
}
