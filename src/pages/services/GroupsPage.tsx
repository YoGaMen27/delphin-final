import { Users, ClipboardList, CheckCircle2, AlertCircle } from 'lucide-react';
import PageLayout from '@/components/pages/PageLayout';
import SidebarNav, { servicesNavItems } from '@/components/pages/SidebarNav';

const subscriptions = [
  { sessions: '8 занятий', price: '4 000 руб.' },
  { sessions: '12 занятий', price: '6 000 руб.' },
];

const signupSteps = [
  'Ознакомиться с расписанием групп на стойке администратора или по телефону бассейна.',
  'Подготовить необходимые документы (справку от врача, анализы, согласие на обработку персональных данных).',
  'Заключить договор об оказании услуг.',
  'Приобрести абонемент.',
];

const requiredDocs = [
  'Справка об отсутствии противопоказаний для занятий плаванием (форма 083/4-89)',
  'Результаты анализов на энтеробиоз и яйцеглист',
  'Согласие на обработку персональных данных',
  'Договор об оказании услуг',
];

const rules = [
  'Приводить ребёнка за 10–15 минут до начала занятия.',
  'Опоздавшие к занятию не допускаются.',
  'Забирать ребёнка сразу после окончания тренировки.',
  'Не приводить ребёнка на занятия при наличии признаков заболевания (температура, насморк, кашель и др.).',
];

export default function GroupsPage() {
  return (
    <PageLayout
      title="Обучение плаванию детей"
      description="Групповые занятия по обучению плаванию для детей в СШОР «Дельфин» Хабаровск. Абонементы на 8 и 12 занятий в месяц."
      breadcrumbs={[
        { label: 'Услуги', path: '/services' },
        { label: 'Обучение плаванию детей' },
      ]}
      sidebar={<SidebarNav title="Услуги" items={servicesNavItems} />}
    >
      {/* Описание программы */}
      <section className="mb-10">
        <h2 className="font-display font-bold text-2xl text-[#2D3436] mb-4">Описание программы</h2>
        <p className="text-[#5A6B7F] leading-relaxed mb-4">
          СШОР «Дельфин» проводит групповые занятия по обучению плаванию для детей. Программа рассчитана на детей
          разного уровня подготовки — от начинающих, которые только знакомятся с водой, до юных спортсменов,
          осваивающих различные стили плавания.
        </p>
        <p className="text-[#5A6B7F] leading-relaxed mb-6">
          Обучение проходит в малых группах под руководством квалифицированных тренеров-педагогов.
        </p>

        <h3 className="font-display font-bold text-lg text-[#2D3436] mb-3">Занятия включают</h3>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
          {[
            'Акклиматизацию в воде и развитие водных навыков',
            'Обучение правильному дыханию в воде',
            'Освоение основных стилей плавания (кроль, брасс, спина)',
            'Развитие выносливости и координации',
            'Укрепление здоровья и закаливание организма',
          ].map((item) => (
            <div key={item} className="flex items-center gap-2 bg-white rounded-[8px] border border-[#E0E8EB] px-4 py-3">
              <CheckCircle2 className="w-4 h-4 text-[#4ECDC4] shrink-0" />
              <span className="text-[#2D3436] text-sm">{item}</span>
            </div>
          ))}
        </div>
      </section>

      {/* Абонементы */}
      <section className="mb-10">
        <div className="flex items-center gap-2 mb-4">
          <Users className="w-5 h-5 text-[#00BCD4]" />
          <h2 className="font-display font-bold text-2xl text-[#2D3436]">Абонементы</h2>
        </div>
        <div className="bg-white rounded-[12px] shadow-[0_2px_8px_rgba(26,58,74,0.06)] border border-[#E0E8EB] overflow-hidden">
          <table className="w-full text-sm">
            <thead className="bg-[#F0FAFB]">
              <tr>
                <th className="text-left px-4 py-3 font-semibold text-[#2D3436]">Количество занятий</th>
                <th className="text-left px-4 py-3 font-semibold text-[#2D3436]">Стоимость/месяц</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[#E0E8EB]">
              {subscriptions.map((s) => (
                <tr key={s.sessions}>
                  <td className="px-4 py-3 text-[#2D3436]">{s.sessions}</td>
                  <td className="px-4 py-3 font-semibold text-[#00BCD4]">{s.price}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>

      {/* Как записаться */}
      <section className="mb-10">
        <div className="flex items-center gap-2 mb-4">
          <ClipboardList className="w-5 h-5 text-[#4ECDC4]" />
          <h2 className="font-display font-bold text-2xl text-[#2D3436]">Как записаться</h2>
        </div>
        <div className="space-y-3 mb-6">
          {signupSteps.map((step, i) => (
            <div key={i} className="flex items-start gap-3">
              <span className="w-7 h-7 rounded-full bg-[#00BCD4] text-white text-xs font-bold flex items-center justify-center shrink-0">
                {i + 1}
              </span>
              <p className="text-[#5A6B7F] leading-relaxed pt-1">{step}</p>
            </div>
          ))}
        </div>

        <div className="bg-[#FFF8E1] rounded-[12px] border border-[#FFD93D]/30 p-5">
          <div className="flex items-start gap-2 mb-3">
            <AlertCircle className="w-5 h-5 text-[#F5A623] shrink-0 mt-0.5" />
            <h3 className="font-display font-bold text-[#2D3436]">Перед началом занятий обязательно</h3>
          </div>
          <ul className="space-y-2 ml-7">
            {requiredDocs.map((doc, i) => (
              <li key={i} className="flex items-start gap-2">
                <span className="w-1.5 h-1.5 rounded-full bg-[#F5A623] mt-2 shrink-0" />
                <span className="text-[#5A6B7F] text-sm">{doc}</span>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* Расписание */}
      <section className="mb-10">
        <div className="flex items-center gap-2 mb-4">
          <Users className="w-5 h-5 text-[#4ECDC4]" />
          <h2 className="font-display font-bold text-2xl text-[#2D3436]">Расписание занятий</h2>
        </div>
        <div className="bg-[#F0FAFB] rounded-[12px] border border-[#E0E8EB] p-5">
          <p className="text-[#5A6B7F] leading-relaxed">
            Точное расписание групп формируется на каждый учебный год.
            Уточняйте актуальное расписание у администратора бассейна или по контактному телефону.
          </p>
        </div>
      </section>

      {/* Правила посещения */}
      <section className="mb-6">
        <h2 className="font-display font-bold text-2xl text-[#2D3436] mb-4">Правила посещения групп</h2>
        <div className="space-y-3">
          {rules.map((rule, i) => (
            <div key={i} className="flex items-start gap-3 bg-white rounded-[8px] border border-[#E0E8EB] px-4 py-3">
              <AlertCircle className="w-4 h-4 text-[#4ECDC4] shrink-0 mt-0.5" />
              <span className="text-[#5A6B7F] text-sm">{rule}</span>
            </div>
          ))}
        </div>
      </section>
    </PageLayout>
  );
}
