import PageLayout from '@/components/pages/PageLayout';
import SidebarNav, { svedenNavItems } from '@/components/pages/SidebarNav';
import { Link } from 'react-router-dom';
import {
  Building2,
  CalendarDays,
  Landmark,
  Award,
  Phone,
  Mail,
  Globe,
  MapPin,
  FileText,
} from 'lucide-react';

export default function SvedenCommon() {
  return (
    <PageLayout
      title="Основные сведения"
      description="Официальные сведения о муниципальном автономном учреждении дополнительного образования «Специализированная спортивная олимпийская резервная школа «Дельфин»»"
      breadcrumbs={[
        { label: 'Сведения об ОО', path: '/sveden' },
        { label: 'Основные сведения' },
      ]}
      sidebar={<SidebarNav title="Сведения об ОО" items={svedenNavItems} />}
    >
      {/* Full Name */}
      <section className="mb-10">
        <h2 className="font-display font-bold text-xl text-[#2D3436] mb-4 flex items-center gap-2">
          <Building2 className="w-5 h-5 text-[#00BCD4]" />
          Полное наименование
        </h2>
        <div className="bg-white rounded-[16px] shadow-[0_4px_16px_rgba(26,58,74,0.08)] border border-[#E0E8EB] p-6">
          <p className="text-[#2D3436] leading-relaxed">
            Муниципальное автономное учреждение дополнительного образования «Специализированная
            спортивная олимпийская резервная школа «Дельфин» (сокращенное наименование — МАУ ДО
            СШОР «Дельфин»).
          </p>
        </div>
      </section>

      {/* Creation Date */}
      <section className="mb-10">
        <h2 className="font-display font-bold text-xl text-[#2D3436] mb-4 flex items-center gap-2">
          <CalendarDays className="w-5 h-5 text-[#00BCD4]" />
          Дата создания
        </h2>
        <div className="bg-white rounded-[16px] shadow-[0_4px_16px_rgba(26,58,74,0.08)] border border-[#E0E8EB] p-6">
          <p className="text-[#2D3436] leading-relaxed">22 января 2016 года.</p>
        </div>
      </section>

      {/* Founder */}
      <section className="mb-10">
        <h2 className="font-display font-bold text-xl text-[#2D3436] mb-4 flex items-center gap-2">
          <Landmark className="w-5 h-5 text-[#00BCD4]" />
          Учредитель
        </h2>
        <div className="bg-white rounded-[16px] shadow-[0_4px_16px_rgba(26,58,74,0.08)] border border-[#E0E8EB] p-6">
          <p className="text-[#2D3436] leading-relaxed">
            Городской округ «Город Хабаровск» (в лице Администрации города Хабаровска).
          </p>
          <p className="text-[#7A8B94] mt-2">
            Учреждено в форме муниципального автономного учреждения дополнительного образования.
          </p>
        </div>
      </section>

      {/* License */}
      <section className="mb-10">
        <h2 className="font-display font-bold text-xl text-[#2D3436] mb-4 flex items-center gap-2">
          <Award className="w-5 h-5 text-[#00BCD4]" />
          Лицензия на осуществление образовательной деятельности
        </h2>
        <div className="bg-white rounded-[16px] shadow-[0_4px_16px_rgba(26,58,74,0.08)] border border-[#E0E8EB] p-6">
          <ul className="space-y-2 text-[#2D3436]">
            <li>
              <span className="text-[#7A8B94]">Номер лицензии:</span>{' '}
              <span className="font-medium">№ ЛО35-01286-27/00237610</span>
            </li>
            <li>
              <span className="text-[#7A8B94]">Дата выдачи:</span>{' '}
              <span className="font-medium">15 ноября 2019 года</span>
            </li>
            <li>
              <span className="text-[#7A8B94]">Лицензиат:</span>{' '}
              <span className="font-medium">МАУ ДО СШОР «Дельфин»</span>
            </li>
            <li>
              <span className="text-[#7A8B94]">Виды образовательной деятельности:</span>{' '}
              <span className="font-medium">дополнительные общеобразовательные программы в сфере физической культуры и спорта</span>
            </li>
          </ul>
        </div>
      </section>

      {/* Contact Info */}
      <section className="mb-10">
        <h2 className="font-display font-bold text-xl text-[#2D3436] mb-4 flex items-center gap-2">
          <Phone className="w-5 h-5 text-[#00BCD4]" />
          Контактная информация
        </h2>
        <div className="bg-white rounded-[16px] shadow-[0_4px_16px_rgba(26,58,74,0.08)] border border-[#E0E8EB] overflow-hidden">
          <div className="overflow-x-auto">
            <table className="w-full text-sm">
              <tbody className="divide-y divide-[#E0E8EB]">
                <tr>
                  <td className="px-6 py-4 text-[#7A8B94] whitespace-nowrap w-[220px]">
                    <div className="flex items-center gap-2">
                      <MapPin className="w-4 h-4 text-[#00BCD4]" />
                      Юридический адрес
                    </div>
                  </td>
                  <td className="px-6 py-4 text-[#2D3436] font-medium">
                    680000, Россия, г. Хабаровск, ул. Королёва, 4В
                  </td>
                </tr>
                <tr>
                  <td className="px-6 py-4 text-[#7A8B94] whitespace-nowrap">
                    <div className="flex items-center gap-2">
                      <Phone className="w-4 h-4 text-[#00BCD4]" />
                      Телефон (администратор)
                    </div>
                  </td>
                  <td className="px-6 py-4 text-[#2D3436] font-medium">8 (4212) 36-20-64</td>
                </tr>
                <tr>
                  <td className="px-6 py-4 text-[#7A8B94] whitespace-nowrap">
                    <div className="flex items-center gap-2">
                      <Phone className="w-4 h-4 text-[#00BCD4]" />
                      Телефон (администрация)
                    </div>
                  </td>
                  <td className="px-6 py-4 text-[#2D3436] font-medium">8 (4212) 36-15-54</td>
                </tr>
                <tr>
                  <td className="px-6 py-4 text-[#7A8B94] whitespace-nowrap">
                    <div className="flex items-center gap-2">
                      <Mail className="w-4 h-4 text-[#00BCD4]" />
                      Электронная почта
                    </div>
                  </td>
                  <td className="px-6 py-4 text-[#2D3436] font-medium">delfinkhv@mail.ru</td>
                </tr>
                <tr>
                  <td className="px-6 py-4 text-[#7A8B94] whitespace-nowrap">
                    <div className="flex items-center gap-2">
                      <Globe className="w-4 h-4 text-[#00BCD4]" />
                      Официальный сайт
                    </div>
                  </td>
                  <td className="px-6 py-4 text-[#2D3436] font-medium">https://delfinkhv.ru</td>
                </tr>
              </tbody>
            </table>
          </div>
        </div>
      </section>

      {/* Branches */}
      <section className="mb-10">
        <h2 className="font-display font-bold text-xl text-[#2D3436] mb-4 flex items-center gap-2">
          <MapPin className="w-5 h-5 text-[#00BCD4]" />
          Структурные подразделения и филиалы
        </h2>
        <div className="bg-white rounded-[16px] shadow-[0_4px_16px_rgba(26,58,74,0.08)] border border-[#E0E8EB] p-6">
          <p className="text-[#2D3436] leading-relaxed mb-3">
            Учреждение не имеет филиалов и представительств. Основная деятельность осуществляется
            по адресу: г. Хабаровск, ул. Королёва, 4В.
          </p>
          <p className="text-[#7A8B94] leading-relaxed">Спортивные отделения функционируют на базе:</p>
          <ul className="mt-2 space-y-1.5 text-[#2D3436]">
            <li className="flex items-start gap-2">
              <span className="text-[#00BCD4] mt-1">•</span>
              Бассейна СШОР «Дельфин» (ул. Королёва, 4В)
            </li>
            <li className="flex items-start gap-2">
              <span className="text-[#00BCD4] mt-1">•</span>
              Акватории реки Амур (затон РЭБ Флота) — для занятий парусным спортом
            </li>
          </ul>
        </div>
      </section>

      {/* Founding Documents */}
      <section className="mb-10">
        <h2 className="font-display font-bold text-xl text-[#2D3436] mb-4 flex items-center gap-2">
          <FileText className="w-5 h-5 text-[#00BCD4]" />
          Учредительные документы
        </h2>
        <div className="bg-white rounded-[16px] shadow-[0_4px_16px_rgba(26,58,74,0.08)] border border-[#E0E8EB] p-6">
          <ul className="space-y-2 text-[#2D3436]">
            <li className="flex items-start gap-2">
              <span className="text-[#00BCD4] mt-1">•</span>
              Устав МАУ ДО СШОР «Дельфин»
            </li>
            <li className="flex items-start gap-2">
              <span className="text-[#00BCD4] mt-1">•</span>
              Свидетельство о государственной регистрации (ОГРН)
            </li>
            <li className="flex items-start gap-2">
              <span className="text-[#00BCD4] mt-1">•</span>
              Свидетельство о постановке на налоговый учет (ИНН)
            </li>
          </ul>
          <p className="mt-4 text-[#7A8B94]">
            Копии учредительных документов доступны в разделе{' '}
            <Link to="/sveden/document" className="text-[#00BCD4] hover:underline font-medium">
              Документы
            </Link>
          </p>
        </div>
      </section>

      {/* Summary Table */}
      <section className="mb-10">
        <h2 className="font-display font-bold text-xl text-[#2D3436] mb-4 flex items-center gap-2">
          <FileText className="w-5 h-5 text-[#00BCD4]" />
          Сводная таблица основных сведений
        </h2>
        <div className="bg-white rounded-[16px] shadow-[0_4px_16px_rgba(26,58,74,0.08)] border border-[#E0E8EB] overflow-hidden">
          <div className="overflow-x-auto">
            <table className="w-full text-sm">
              <thead>
                <tr className="bg-[#F0FAFB]">
                  <th className="px-6 py-3 text-left font-display font-bold text-[#2D3436]">
                    Показатель
                  </th>
                  <th className="px-6 py-3 text-left font-display font-bold text-[#2D3436]">
                    Значение
                  </th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[#E0E8EB]">
                <tr>
                  <td className="px-6 py-4 text-[#7A8B94]">Полное наименование</td>
                  <td className="px-6 py-4 text-[#2D3436] font-medium">
                    Муниципальное автономное учреждение дополнительного образования
                    «Специализированная спортивная олимпийская резервная школа «Дельфин»
                  </td>
                </tr>
                <tr>
                  <td className="px-6 py-4 text-[#7A8B94]">Сокращённое наименование</td>
                  <td className="px-6 py-4 text-[#2D3436] font-medium">МАУ ДО СШОР «Дельфин»</td>
                </tr>
                <tr>
                  <td className="px-6 py-4 text-[#7A8B94]">Дата создания</td>
                  <td className="px-6 py-4 text-[#2D3436] font-medium">22.01.2016</td>
                </tr>
                <tr>
                  <td className="px-6 py-4 text-[#7A8B94]">Учредитель</td>
                  <td className="px-6 py-4 text-[#2D3436] font-medium">
                    Городской округ «Город Хабаровск»
                  </td>
                </tr>
                <tr>
                  <td className="px-6 py-4 text-[#7A8B94]">Форма собственности</td>
                  <td className="px-6 py-4 text-[#2D3436] font-medium">Муниципальная</td>
                </tr>
                <tr>
                  <td className="px-6 py-4 text-[#7A8B94]">Вид образовательной организации</td>
                  <td className="px-6 py-4 text-[#2D3436] font-medium">
                    Организация дополнительного образования
                  </td>
                </tr>
                <tr>
                  <td className="px-6 py-4 text-[#7A8B94]">Тип образовательной организации</td>
                  <td className="px-6 py-4 text-[#2D3436] font-medium">Спортивная школа</td>
                </tr>
                <tr>
                  <td className="px-6 py-4 text-[#7A8B94]">Наличие филиалов</td>
                  <td className="px-6 py-4 text-[#2D3436] font-medium">Нет</td>
                </tr>
                <tr>
                  <td className="px-6 py-4 text-[#7A8B94]">Наличие представительств</td>
                  <td className="px-6 py-4 text-[#2D3436] font-medium">Нет</td>
                </tr>
                <tr>
                  <td className="px-6 py-4 text-[#7A8B94]">Лицензия</td>
                  <td className="px-6 py-4 text-[#2D3436] font-medium">
                    № ЛО35-01286-27/00237610 от 15.11.2019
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
