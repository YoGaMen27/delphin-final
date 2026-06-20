import PageLayout from '@/components/pages/PageLayout';
import SidebarNav, { svedenNavItems } from '@/components/pages/SidebarNav';
import {
  DoorOpen,
  ExternalLink,
  ClipboardList,
  FileText,
  Phone,
  Mail,
  MapPin,
  Info,
  CheckCircle2,
} from 'lucide-react';

const admissionConditions = [
  'Возрастные ограничения: в соответствии с требованиями выбранной образовательной программы',
  'Медицинский допуск: наличие справки о допуске к занятиям плаванием по форме, установленной приказом Минздрава России',
  'Подача заявления: через АИС «Мой спорт» с приложением необходимых документов',
  'Зачисление: на основании приказа директора по результатам рассмотрения заявлений',
];

const requiredDocs = [
  'Заявление о приёме (подаётся через АИС «Мой спорт»)',
  'Паспорт законного представителя (для несовершеннолетних)',
  'Свидетельство о рождении ребёнка (для несовершеннолетних)',
  'Медицинская справка о допуске к занятиям плаванием',
  'Фотография (при необходимости)',
];

export default function SvedenVacant() {
  return (
    <PageLayout
      title="Вакантные места для приёма (перевода) обучающихся"
      description="Информация о вакантных местах для зачисления и перевода обучающихся в СШОР «Дельфин»: 35 мест по СОГ «Плавание». Порядок и условия зачисления через АИС «Мой спорт»."
      breadcrumbs={[
        { label: 'Сведения об ОО', path: '/sveden' },
        { label: 'Вакантные места для приёма' },
      ]}
      sidebar={<SidebarNav title="Сведения об ОО" items={svedenNavItems} />}
    >
      {/* Vacant Places Info */}
      <section className="mb-10">
        <h2 className="font-display font-bold text-xl text-[#2D3436] mb-4 flex items-center gap-2">
          <DoorOpen className="w-5 h-5 text-[#00BCD4]" />
          Информация о вакантных местах
        </h2>
        <div className="bg-white rounded-[16px] shadow-[0_4px_16px_rgba(26,58,74,0.08)] border border-[#E0E8EB] overflow-hidden">
          <div className="overflow-x-auto">
            <table className="w-full text-sm">
              <thead>
                <tr className="bg-[#F0FAFB]">
                  <th className="px-6 py-3 text-left font-display font-bold text-[#2D3436]">
                    Образовательная программа
                  </th>
                  <th className="px-6 py-3 text-left font-display font-bold text-[#2D3436]">
                    Тип программы
                  </th>
                  <th className="px-6 py-3 text-left font-display font-bold text-[#2D3436]">
                    Количество вакантных мест
                  </th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[#E0E8EB]">
                <tr>
                  <td className="px-6 py-4 text-[#2D3436] font-medium">СОГ «Плавание»</td>
                  <td className="px-6 py-4">
                    <span className="inline-block px-2.5 py-1 rounded-full text-xs font-medium bg-[#FFF8E1] text-[#F57F17]">
                      Средства от приносящей доход деятельности
                    </span>
                  </td>
                  <td className="px-6 py-4">
                    <span className="text-[#00BCD4] font-bold text-lg">35 мест</span>
                  </td>
                </tr>
              </tbody>
            </table>
          </div>
        </div>
        <div className="mt-4 bg-[#E0F7FA] rounded-[12px] p-4 flex items-center gap-3">
          <Info className="w-5 h-5 text-[#00BCD4] shrink-0" />
          <p className="text-[#2D3436] text-sm font-medium">
            Всего вакантных мест: 35
          </p>
        </div>
      </section>

      {/* Admission Procedure */}
      <section className="mb-10">
        <h2 className="font-display font-bold text-xl text-[#2D3436] mb-4 flex items-center gap-2">
          <ClipboardList className="w-5 h-5 text-[#00BCD4]" />
          Порядок зачисления
        </h2>
        <div className="bg-white rounded-[16px] shadow-[0_4px_16px_rgba(26,58,74,0.08)] border border-[#E0E8EB] p-6">
          <p className="text-[#2D3436] leading-relaxed mb-4">
            Зачисление в МАУ ДО СШОР «Дельфин» осуществляется через автоматизированную
            информационную систему <span className="font-medium">«Мой спорт»</span>.
          </p>
          <a
            href="https://enrollment.moisport.ru/schools/1866/announcements"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 bg-gradient-to-r from-[#00BCD4] to-[#4ECDC4] text-white font-semibold px-6 py-3 rounded-[12px] hover:shadow-lg hover:-translate-y-0.5 transition-all duration-200"
          >
            <ExternalLink className="w-5 h-5" />
            Подать заявление через АИС «Мой спорт»
          </a>
        </div>
      </section>

      {/* Admission Conditions */}
      <section className="mb-10">
        <h2 className="font-display font-bold text-xl text-[#2D3436] mb-4 flex items-center gap-2">
          <CheckCircle2 className="w-5 h-5 text-[#00BCD4]" />
          Условия приёма
        </h2>
        <div className="space-y-3">
          {admissionConditions.map((c, i) => (
            <div
              key={i}
              className="flex items-start gap-3 bg-white rounded-[12px] shadow-[0_4px_16px_rgba(26,58,74,0.08)] border border-[#E0E8EB] p-4"
            >
              <div className="w-7 h-7 rounded-full bg-gradient-to-br from-[#00BCD4] to-[#4ECDC4] flex items-center justify-center shrink-0 mt-0.5">
                <span className="text-white font-bold text-xs">{i + 1}</span>
              </div>
              <p className="text-[#2D3436] text-sm leading-relaxed pt-1">{c}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Required Documents */}
      <section className="mb-10">
        <h2 className="font-display font-bold text-xl text-[#2D3436] mb-4 flex items-center gap-2">
          <FileText className="w-5 h-5 text-[#00BCD4]" />
          Необходимые документы для зачисления
        </h2>
        <div className="bg-white rounded-[16px] shadow-[0_4px_16px_rgba(26,58,74,0.08)] border border-[#E0E8EB] p-6">
          <ul className="space-y-2.5">
            {requiredDocs.map((doc, i) => (
              <li key={i} className="flex items-start gap-2 text-[#2D3436]">
                <FileText className="w-4 h-4 text-[#00BCD4] shrink-0 mt-0.5" />
                {doc}
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* 2025/2026 Info */}
      <section className="mb-10">
        <h2 className="font-display font-bold text-xl text-[#2D3436] mb-4 flex items-center gap-2">
          <Info className="w-5 h-5 text-[#00BCD4]" />
          Информация о приёме в 2025/2026 учебный год
        </h2>
        <div className="bg-white rounded-[16px] shadow-[0_4px_16px_rgba(26,58,74,0.08)] border border-[#E0E8EB] p-6">
          <p className="text-[#2D3436] leading-relaxed">
            Приём заявлений на вакантные места осуществляется в текущем режиме через АИС «Мой
            спорт». Рекомендуется следить за обновлениями на странице учреждения в системе.
          </p>
        </div>
      </section>

      {/* Contacts */}
      <section>
        <h2 className="font-display font-bold text-xl text-[#2D3436] mb-4 flex items-center gap-2">
          <Phone className="w-5 h-5 text-[#00BCD4]" />
          Контакты для справок
        </h2>
        <div className="bg-white rounded-[16px] shadow-[0_4px_16px_rgba(26,58,74,0.08)] border border-[#E0E8EB] p-6">
          <p className="text-[#7A8B94] mb-4">
            По вопросам зачисления и наличия вакантных мест обращаться:
          </p>
          <div className="space-y-2.5 text-sm">
            <div className="flex items-center gap-2">
              <Phone className="w-4 h-4 text-[#00BCD4]" />
              <span className="text-[#7A8B94]">Телефон:</span>
              <a href="tel:84212361554" className="text-[#2D3436] font-medium">
                8 (4212) 36-15-54
              </a>
              <span className="text-[#7A8B94]">(администрация)</span>
            </div>
            <div className="flex items-center gap-2">
              <Phone className="w-4 h-4 text-[#00BCD4]" />
              <span className="text-[#7A8B94]">Телефон:</span>
              <a href="tel:84212362064" className="text-[#2D3436] font-medium">
                8 (4212) 36-20-64
              </a>
              <span className="text-[#7A8B94]">(администратор)</span>
            </div>
            <div className="flex items-center gap-2">
              <Mail className="w-4 h-4 text-[#00BCD4]" />
              <span className="text-[#7A8B94]">Email:</span>
              <a href="mailto:delfinkhv@mail.ru" className="text-[#2D3436] font-medium">
                delfinkhv@mail.ru
              </a>
            </div>
            <div className="flex items-center gap-2">
              <MapPin className="w-4 h-4 text-[#00BCD4]" />
              <span className="text-[#7A8B94]">Адрес:</span>
              <span className="text-[#2D3436] font-medium">г. Хабаровск, ул. Королёва, 4В</span>
            </div>
          </div>
        </div>
      </section>
    </PageLayout>
  );
}
