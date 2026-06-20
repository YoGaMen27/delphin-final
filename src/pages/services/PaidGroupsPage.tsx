import { Link } from 'react-router-dom';
import { Dumbbell, ClipboardList, AlertCircle } from 'lucide-react';
import PageLayout from '@/components/pages/PageLayout';
import SidebarNav, { servicesNavItems } from '@/components/pages/SidebarNav';

const subscriptions = [
  { name: 'На 12 занятий', sessions: '12 занятий/месяц', price: '4 800 руб.' },
  { name: 'На 8 занятий', sessions: '8 занятий/месяц', price: '3 200 руб.' },
];

const signupSteps = [
  {
    text: 'Связаться с администратором бассейна по телефону.',
    detail: null,
  },
  {
    text: 'Уточнить наличие свободных мест в группах нужного уровня.',
    detail: null,
  },
  {
    text: 'Подготовить пакет документов:',
    detail: [
      'Справка об отсутствии противопоказаний (форма 083/4-89)',
      'Анализы на энтеробиоз и яйцеглист',
      'Согласие на обработку персональных данных',
      'Паспорт родителя (законного представителя)',
    ],
  },
  {
    text: 'Заключить договор об оказании услуг и приобрести абонемент.',
    detail: null,
  },
];

export default function PaidGroupsPage() {
  return (
    <PageLayout
      title="Платные спортивные группы 2025–2026"
      description="Платные спортивные группы по плаванию в СШОР «Дельфин» на 2025–2026 учебный год. Абонементы на 8 и 12 занятий."
      breadcrumbs={[
        { label: 'Услуги', path: '/services' },
        { label: 'Платные спортивные группы' },
      ]}
      sidebar={<SidebarNav title="Услуги" items={servicesNavItems} />}
    >
      {/* О программе */}
      <section className="mb-10">
        <h2 className="font-display font-bold text-2xl text-[#2D3436] mb-4">О программе</h2>
        <p className="text-[#5A6B7F] leading-relaxed">
          СШОР «Дельфин» приглашает детей в платные спортивные группы по обучению плаванию на 2025–2026 учебный год.
          Занятия проводятся в группах разного уровня подготовки под руководством квалифицированных тренеров.
        </p>
      </section>

      {/* Стоимость */}
      <section className="mb-10">
        <div className="flex items-center gap-2 mb-4">
          <Dumbbell className="w-5 h-5 text-[#00BCD4]" />
          <h2 className="font-display font-bold text-2xl text-[#2D3436]">Стоимость абонементов</h2>
        </div>
        <div className="bg-white rounded-[12px] shadow-[0_2px_8px_rgba(26,58,74,0.06)] border border-[#E0E8EB] overflow-hidden">
          <table className="w-full text-sm">
            <thead className="bg-[#F0FAFB]">
              <tr>
                <th className="text-left px-4 py-3 font-semibold text-[#2D3436]">Вид абонемента</th>
                <th className="text-left px-4 py-3 font-semibold text-[#2D3436]">Количество занятий</th>
                <th className="text-left px-4 py-3 font-semibold text-[#2D3436]">Стоимость</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[#E0E8EB]">
              {subscriptions.map((s) => (
                <tr key={s.name}>
                  <td className="px-4 py-3 font-medium text-[#2D3436]">{s.name}</td>
                  <td className="px-4 py-3 text-[#5A6B7F]">{s.sessions}</td>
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
        <div className="space-y-4">
          {signupSteps.map((step, i) => (
            <div key={i}>
              <div className="flex items-start gap-3">
                <span className="w-7 h-7 rounded-full bg-[#00BCD4] text-white text-xs font-bold flex items-center justify-center shrink-0">
                  {i + 1}
                </span>
                <div className="pt-1">
                  <p className="text-[#5A6B7F] leading-relaxed">{step.text}</p>
                  {step.detail && (
                    <ul className="mt-2 space-y-1.5 ml-1">
                      {step.detail.map((d, j) => (
                        <li key={j} className="flex items-start gap-2">
                          <span className="w-1.5 h-1.5 rounded-full bg-[#4ECDC4] mt-2 shrink-0" />
                          <span className="text-[#5A6B7F] text-sm">{d}</span>
                        </li>
                      ))}
                    </ul>
                  )}
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Расписание */}
      <section className="mb-6">
        <div className="flex items-center gap-2 mb-4">
          <AlertCircle className="w-5 h-5 text-[#FFD93D]" />
          <h2 className="font-display font-bold text-2xl text-[#2D3436]">Расписание</h2>
        </div>
        <div className="bg-[#F0FAFB] rounded-[12px] border border-[#E0E8EB] p-5">
          <p className="text-[#5A6B7F] leading-relaxed">
            Актуальное расписание занятий на 2025–2026 учебный год уточняйте у{' '}
            <Link to="/contacts" className="text-[#00BCD4] hover:underline">администратора бассейна</Link>.
          </p>
        </div>
      </section>
    </PageLayout>
  );
}
