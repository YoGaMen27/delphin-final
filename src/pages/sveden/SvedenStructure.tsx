import PageLayout from '@/components/pages/PageLayout';
import SidebarNav, { svedenNavItems } from '@/components/pages/SidebarNav';
import {
  Network,
  Users,
  Trophy,
  Gavel,
  UserCog,
} from 'lucide-react';

export default function SvedenStructure() {
  return (
    <PageLayout
      title="Структура и органы управления"
      description="Организационная структура управления СШОР «Дельфин»: директор, заместители, руководители отделений, тренерский и административный состав."
      breadcrumbs={[
        { label: 'Сведения об ОО', path: '/sveden' },
        { label: 'Структура и органы управления' },
      ]}
      sidebar={<SidebarNav title="Сведения об ОО" items={svedenNavItems} />}
    >
      {/* Organizational Structure */}
      <section className="mb-10">
        <h2 className="font-display font-bold text-xl text-[#2D3436] mb-4 flex items-center gap-2">
          <Network className="w-5 h-5 text-[#00BCD4]" />
          Организационная структура
        </h2>
        <div className="bg-white rounded-[16px] shadow-[0_4px_16px_rgba(26,58,74,0.08)] border border-[#E0E8EB] p-6">
          <p className="text-[#2D3436] leading-relaxed">
            МАУ ДО СШОР «Дельфин» имеет единоначальную систему управления. Высший должностное лицо —{' '}
            <span className="font-medium">директор учреждения</span>, назначаемый по контракту
            Администрацией города Хабаровска.
          </p>
        </div>
      </section>

      {/* Management Schema */}
      <section className="mb-10">
        <h2 className="font-display font-bold text-xl text-[#2D3436] mb-4 flex items-center gap-2">
          <Network className="w-5 h-5 text-[#00BCD4]" />
          Схема управления
        </h2>
        <div className="bg-white rounded-[16px] shadow-[0_4px_16px_rgba(26,58,74,0.08)] border border-[#E0E8EB] p-6">
          <div className="flex flex-col items-center gap-4">
            {/* Director */}
            <div className="w-full max-w-[260px] bg-gradient-to-br from-[#00BCD4] to-[#4ECDC4] text-white rounded-[12px] p-4 text-center">
              <p className="font-display font-bold text-sm">Директор</p>
              <p className="text-white/90 text-sm mt-1">Подгорный А.В.</p>
            </div>

            {/* Connector */}
            <div className="w-px h-4 bg-[#00BCD4]" />
            <div className="w-48 h-px bg-[#00BCD4]" />
            <div className="flex justify-center w-48">
              <div className="w-px h-4 bg-[#00BCD4]" />
            </div>

            {/* Deputies Row */}
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 w-full max-w-[700px]">
              <div className="bg-[#F0FAFB] rounded-[12px] p-4 text-center border border-[#E0E8EB]">
                <p className="font-display font-bold text-[#2D3436] text-xs">Зам. по УТР</p>
                <p className="text-[#7A8B94] text-sm mt-1">Литвинчук А.А.</p>
              </div>
              <div className="bg-[#F0FAFB] rounded-[12px] p-4 text-center border border-[#E0E8EB]">
                <p className="font-display font-bold text-[#2D3436] text-xs">Зам. по коммерч. работе</p>
                <p className="text-[#7A8B94] text-sm mt-1">Черевко Н.Б.</p>
              </div>
              <div className="bg-[#F0FAFB] rounded-[12px] p-4 text-center border border-[#E0E8EB]">
                <p className="font-display font-bold text-[#2D3436] text-xs">Зам. по АХЧ</p>
                <p className="text-[#7A8B94] text-sm mt-1">Заиграев И.В.</p>
              </div>
            </div>

            {/* Connector to departments */}
            <div className="w-48 h-px bg-[#E0E8EB] mt-2" />
            <div className="flex justify-center w-48">
              <div className="w-px h-4 bg-[#E0E8EB]" />
            </div>

            {/* Departments Row */}
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 w-full max-w-[600px]">
              <div className="bg-white rounded-[12px] p-3 text-center border border-[#E0E8EB]">
                <p className="font-medium text-[#2D3436] text-xs">Отделение плавания</p>
              </div>
              <div className="bg-white rounded-[12px] p-3 text-center border border-[#E0E8EB]">
                <p className="font-medium text-[#2D3436] text-xs">Отделение водного поло</p>
              </div>
              <div className="bg-white rounded-[12px] p-3 text-center border border-[#E0E8EB]">
                <p className="font-medium text-[#2D3436] text-xs">Отделение ГБК</p>
              </div>
              <div className="bg-white rounded-[12px] p-3 text-center border border-[#E0E8EB]">
                <p className="font-medium text-[#2D3436] text-xs">Отделение парусного спорта</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Officials Table */}
      <section className="mb-10">
        <h2 className="font-display font-bold text-xl text-[#2D3436] mb-4 flex items-center gap-2">
          <Users className="w-5 h-5 text-[#00BCD4]" />
          Должностные лица
        </h2>
        <div className="bg-white rounded-[16px] shadow-[0_4px_16px_rgba(26,58,74,0.08)] border border-[#E0E8EB] overflow-hidden">
          <div className="overflow-x-auto">
            <table className="w-full text-sm">
              <thead>
                <tr className="bg-[#F0FAFB]">
                  <th className="px-6 py-3 text-left font-display font-bold text-[#2D3436] whitespace-nowrap">
                    Должность
                  </th>
                  <th className="px-6 py-3 text-left font-display font-bold text-[#2D3436] whitespace-nowrap">
                    Ф.И.О.
                  </th>
                  <th className="px-6 py-3 text-left font-display font-bold text-[#2D3436]">
                    Обязанности
                  </th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[#E0E8EB]">
                <tr>
                  <td className="px-6 py-4 text-[#2D3436] font-medium whitespace-nowrap">Директор</td>
                  <td className="px-6 py-4 text-[#2D3436] font-medium whitespace-nowrap">
                    Подгорный Алексей Викторович
                  </td>
                  <td className="px-6 py-4 text-[#7A8B94]">
                    Общее руководство учреждением, представление интересов, утверждение программ,
                    кадровые решения, финансово-хозяйственная деятельность
                  </td>
                </tr>
                <tr>
                  <td className="px-6 py-4 text-[#2D3436] font-medium whitespace-nowrap">
                    Заместитель директора по учебно-тренерской работе
                  </td>
                  <td className="px-6 py-4 text-[#2D3436] font-medium whitespace-nowrap">
                    Литвинчук Арина Александровна
                  </td>
                  <td className="px-6 py-4 text-[#7A8B94]">
                    Организация учебно-тренировочного процесса, методическая работа, подготовка
                    спортсменов, контроль качества образовательных программ
                  </td>
                </tr>
                <tr>
                  <td className="px-6 py-4 text-[#2D3436] font-medium whitespace-nowrap">
                    Заместитель директора по коммерческой работе
                  </td>
                  <td className="px-6 py-4 text-[#2D3436] font-medium whitespace-nowrap">
                    Черевко Наталья Борисовна
                  </td>
                  <td className="px-6 py-4 text-[#7A8B94]">
                    Организация платных образовательных услуг, договорная работа, внебюджетная
                    деятельность
                  </td>
                </tr>
                <tr>
                  <td className="px-6 py-4 text-[#2D3436] font-medium whitespace-nowrap">
                    Заместитель директора по административно-хозяйственной части
                  </td>
                  <td className="px-6 py-4 text-[#2D3436] font-medium whitespace-nowrap">
                    Заиграев Игорь Валерьевич
                  </td>
                  <td className="px-6 py-4 text-[#7A8B94]">
                    Материально-техническое обеспечение, содержание объектов, охрана труда,
                    обеспечение безопасности
                  </td>
                </tr>
              </tbody>
            </table>
          </div>
        </div>
      </section>

      {/* Sports Departments */}
      <section className="mb-10">
        <h2 className="font-display font-bold text-xl text-[#2D3436] mb-4 flex items-center gap-2">
          <Trophy className="w-5 h-5 text-[#00BCD4]" />
          Спортивные отделения
        </h2>
        <div className="bg-white rounded-[16px] shadow-[0_4px_16px_rgba(26,58,74,0.08)] border border-[#E0E8EB] overflow-hidden">
          <div className="overflow-x-auto">
            <table className="w-full text-sm">
              <thead>
                <tr className="bg-[#F0FAFB]">
                  <th className="px-6 py-3 text-left font-display font-bold text-[#2D3436]">
                    Отделение
                  </th>
                  <th className="px-6 py-3 text-left font-display font-bold text-[#2D3436]">
                    Вид спорта
                  </th>
                  <th className="px-6 py-3 text-left font-display font-bold text-[#2D3436]">
                    Контингент
                  </th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[#E0E8EB]">
                <tr>
                  <td className="px-6 py-4 text-[#2D3436] font-medium">Отделение плавания</td>
                  <td className="px-6 py-4 text-[#7A8B94]">Плавание</td>
                  <td className="px-6 py-4 text-[#2D3436]">
                    1157 чел. (бюджет) + 77 чел. (СОГ)
                  </td>
                </tr>
                <tr>
                  <td className="px-6 py-4 text-[#2D3436] font-medium">Отделение водного поло</td>
                  <td className="px-6 py-4 text-[#7A8B94]">Водное поло</td>
                  <td className="px-6 py-4 text-[#2D3436]">46 чел. (СОГ)</td>
                </tr>
                <tr>
                  <td className="px-6 py-4 text-[#2D3436] font-medium">Отделение ГБК</td>
                  <td className="px-6 py-4 text-[#7A8B94]">Гребля на байдарках и каноэ</td>
                  <td className="px-6 py-4 text-[#2D3436]">24 чел. (бюджет) + 10 чел. (СОГ)</td>
                </tr>
                <tr>
                  <td className="px-6 py-4 text-[#2D3436] font-medium">Отделение парусного спорта</td>
                  <td className="px-6 py-4 text-[#7A8B94]">Парусный спорт</td>
                  <td className="px-6 py-4 text-[#2D3436]">22 чел. (бюджет) + 20 чел. (СОГ)</td>
                </tr>
              </tbody>
            </table>
          </div>
        </div>
      </section>

      {/* Collegial Bodies */}
      <section className="mb-10">
        <h2 className="font-display font-bold text-xl text-[#2D3436] mb-4 flex items-center gap-2">
          <Gavel className="w-5 h-5 text-[#00BCD4]" />
          Коллегиальные органы
        </h2>
        <div className="bg-white rounded-[16px] shadow-[0_4px_16px_rgba(26,58,74,0.08)] border border-[#E0E8EB] p-6 space-y-4">
          <div>
            <h3 className="font-display font-bold text-[#2D3436] mb-1">Педагогический совет</h3>
            <p className="text-[#7A8B94] leading-relaxed">
              Коллегиальный орган, рассматривающий вопросы организации учебно-тренировочного
              процесса, методической работы, повышения квалификации педагогов, итогов спортивного
              сезона.
            </p>
          </div>
          <div className="border-t border-[#E0E8EB] pt-4">
            <h3 className="font-display font-bold text-[#2D3436] mb-1">Распорядительный совет</h3>
            <p className="text-[#7A8B94] leading-relaxed">
              Орган, рассматривающий вопросы организации повседневной деятельности учреждения.
            </p>
          </div>
        </div>
      </section>

      {/* Administrative Staff */}
      <section className="mb-10">
        <h2 className="font-display font-bold text-xl text-[#2D3436] mb-4 flex items-center gap-2">
          <UserCog className="w-5 h-5 text-[#00BCD4]" />
          Административный персонал
        </h2>
        <div className="bg-white rounded-[16px] shadow-[0_4px_16px_rgba(26,58,74,0.08)] border border-[#E0E8EB] p-6">
          <p className="text-[#7A8B94] mb-3">В состав административно-управленческого персонала входят:</p>
          <ul className="grid grid-cols-1 sm:grid-cols-2 gap-2 text-[#2D3436]">
            <li className="flex items-center gap-2">
              <span className="w-1.5 h-1.5 rounded-full bg-[#00BCD4]" />
              Специалисты по учебно-методической работе
            </li>
            <li className="flex items-center gap-2">
              <span className="w-1.5 h-1.5 rounded-full bg-[#00BCD4]" />
              Методисты
            </li>
            <li className="flex items-center gap-2">
              <span className="w-1.5 h-1.5 rounded-full bg-[#00BCD4]" />
              Секретариат
            </li>
            <li className="flex items-center gap-2">
              <span className="w-1.5 h-1.5 rounded-full bg-[#00BCD4]" />
              Бухгалтерия
            </li>
            <li className="flex items-center gap-2">
              <span className="w-1.5 h-1.5 rounded-full bg-[#00BCD4]" />
              Кадровая служба
            </li>
            <li className="flex items-center gap-2">
              <span className="w-1.5 h-1.5 rounded-full bg-[#00BCD4]" />
              Администраторы бассейна
            </li>
          </ul>
        </div>
      </section>
    </PageLayout>
  );
}
