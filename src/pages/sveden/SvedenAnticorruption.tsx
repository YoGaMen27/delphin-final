import PageLayout from '@/components/pages/PageLayout';
import SidebarNav, { svedenNavItems } from '@/components/pages/SidebarNav';
import {
  ShieldCheck,
  FileText,
  Gavel,
  Eye,
  Phone,
  Mail,
  UserCheck,
  AlertTriangle,
  BookOpen,
  Download,
} from 'lucide-react';

const measures = [
  {
    icon: FileText,
    title: 'Нормативно-правовая база',
    description:
      'Деятельность учреждения осуществляется в соответствии с Федеральным законом № 273-ФЗ «Об образовании в Российской Федерации», Федеральным законом № 79-ФЗ «О государственной гражданской службе» и иными нормативными актами.',
  },
  {
    icon: Gavel,
    title: 'Противодействие коррупции',
    description:
      'В учреждении реализуются меры по предупреждению и противодействию коррупции в соответствии с Федеральным законом № 273-ФЗ «О противодействии коррупции».',
  },
  {
    icon: Eye,
    title: 'Прозрачность деятельности',
    description:
      'Вся информация о деятельности учреждения, включая финансовую, размещается на официальном сайте в соответствии с требованиями законодательства.',
  },
  {
    icon: UserCheck,
    title: 'Контроль и надзор',
    description:
      'Деятельность учреждения подлежит государственному и муниципальному контролю, внутреннему финансовому контролю и аудиту.',
  },
];

const docs = [
  { name: 'Устав МАУ ДО СШОР «Дельфин»', type: 'Учредительный документ' },
  { name: 'Коллективный договор', type: 'Локальный нормативный акт' },
  { name: 'Правила внутреннего трудового распорядка', type: 'Локальный нормативный акт' },
  { name: 'Положение о противодействии коррупции', type: 'Локальный нормативный акт' },
  { name: 'Кодекс этики и служебного поведения', type: 'Локальный нормативный акт' },
];

const signals = [
  'Незаконное вознаграждение должностным лицам',
  'Злоупотребление служебным положением',
  'Нарушение порядка прохождения государственной службы',
  'Конфликт интересов',
  'Неэтичное поведение сотрудников',
];

function DownloadBtn({ label = 'Скачать PDF' }: { label?: string }) {
  return (
    <button
      onClick={() => alert('Документ будет доступен для скачивания позднее')}
      className="inline-flex items-center gap-2 px-3 py-1.5 text-xs font-medium text-[#005F8C] bg-[#E3F2FD] rounded-[8px] hover:bg-[#005F8C] hover:text-white transition-all cursor-pointer"
    >
      <Download className="w-3.5 h-3.5" />
      {label}
    </button>
  );
}

export default function SvedenAnticorruption() {
  return (
    <PageLayout
      title="Противодействие коррупции"
      description="Меры по противодействию коррупции в образовательной организации МАУ ДО СШОР «Дельфин»."
      breadcrumbs={[
        { label: 'Сведения об ОО', path: '/sveden' },
        { label: 'Противодействие коррупции' },
      ]}
      sidebar={<SidebarNav title="Сведения об ОО" items={svedenNavItems} />}
    >
      {/* Introduction */}
      <section className="mb-10">
        <div className="bg-white rounded-[16px] shadow-[0_4px_16px_rgba(26,58,74,0.08)] border border-[#E2E8F0] p-6">
          <p className="text-[#1E293B] leading-relaxed mb-3">
            МАУ ДО СШОР «Дельфин» придерживается политики нулевой терпимости к коррупции.
            Учреждение принимает комплексные меры по предупреждению, выявлению и пресечению
            коррупционных проявлений в соответствии с законодательством Российской Федерации.
          </p>
          <p className="text-[#64748B] leading-relaxed">
            Основные направления противодействия коррупции: формирование антикоррупционной
            культуры, обеспечение открытости и прозрачности деятельности, минимизация
            коррупционных рисков.
          </p>
        </div>
      </section>

      {/* Measures */}
      <section className="mb-10">
        <h2 className="font-display font-bold text-xl text-[#1E293B] mb-4 flex items-center gap-2">
          <ShieldCheck className="w-5 h-5 text-[#005F8C]" />
          Меры противодействия коррупции
        </h2>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
          {measures.map((m, i) => {
            const Icon = m.icon;
            return (
              <div
                key={i}
                className="bg-white rounded-[16px] shadow-[0_4px_16px_rgba(26,58,74,0.08)] border border-[#E2E8F0] p-5"
              >
                <div className="w-10 h-10 rounded-[10px] bg-gradient-to-br from-[#005F8C] to-[#00A8C6] flex items-center justify-center mb-3">
                  <Icon className="w-5 h-5 text-white" />
                </div>
                <h3 className="font-display font-bold text-[#1E293B] mb-2">{m.title}</h3>
                <p className="text-[#64748B] text-sm leading-relaxed">{m.description}</p>
              </div>
            );
          })}
        </div>
      </section>

      {/* Documents */}
      <section className="mb-10">
        <h2 className="font-display font-bold text-xl text-[#1E293B] mb-4 flex items-center gap-2">
          <BookOpen className="w-5 h-5 text-[#005F8C]" />
          Нормативные документы
        </h2>
        <div className="bg-white rounded-[16px] shadow-[0_4px_16px_rgba(26,58,74,0.08)] border border-[#E2E8F0] overflow-hidden">
          <div className="overflow-x-auto">
            <table className="w-full text-sm">
              <thead>
                <tr className="bg-[#F1F5F9]">
                  <th className="px-6 py-3 text-left font-display font-bold text-[#1E293B]">
                    Документ
                  </th>
                  <th className="px-6 py-3 text-left font-display font-bold text-[#1E293B]">
                    Тип
                  </th>
                  <th className="px-6 py-3 text-left font-display font-bold text-[#1E293B]">
                    Действия
                  </th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[#E2E8F0]">
                {docs.map((d, i) => (
                  <tr key={i}>
                    <td className="px-6 py-4 text-[#1E293B] font-medium flex items-center gap-2">
                      <FileText className="w-4 h-4 text-[#005F8C] shrink-0" />
                      {d.name}
                    </td>
                    <td className="px-6 py-4 text-[#64748B]">{d.type}</td>
                    <td className="px-6 py-4">
                      <DownloadBtn />
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </section>

      {/* Corruption Signals */}
      <section className="mb-10">
        <h2 className="font-display font-bold text-xl text-[#1E293B] mb-4 flex items-center gap-2">
          <AlertTriangle className="w-5 h-5 text-[#005F8C]" />
          Какие действия считаются коррупционными
        </h2>
        <div className="bg-white rounded-[16px] shadow-[0_4px_16px_rgba(26,58,74,0.08)] border border-[#E2E8F0] p-6">
          <p className="text-[#64748B] mb-3">
            К коррупционным правонарушениям относятся:
          </p>
          <ul className="space-y-2">
            {signals.map((s, i) => (
              <li key={i} className="flex items-center gap-2 text-[#1E293B]">
                <span className="w-1.5 h-1.5 rounded-full bg-[#E84C3D] shrink-0" />
                {s}
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* Reporting */}
      <section>
        <h2 className="font-display font-bold text-xl text-[#1E293B] mb-4 flex items-center gap-2">
          <Phone className="w-5 h-5 text-[#005F8C]" />
          Куда сообщить о коррупции
        </h2>
        <div className="bg-white rounded-[16px] shadow-[0_4px_16px_rgba(26,58,74,0.08)] border border-[#E2E8F0] p-6">
          <p className="text-[#64748B] mb-4">
            Если вы стали свидетелем коррупционного правонарушения, можете сообщить об этом:
          </p>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div className="bg-[#F1F5F9] rounded-[8px] p-4">
              <p className="font-medium text-[#1E293B] text-sm mb-1">В администрацию учреждения</p>
              <div className="space-y-1 text-sm">
                <div className="flex items-center gap-2">
                  <Phone className="w-3.5 h-3.5 text-[#005F8C]" />
                  <a href="tel:84212361554" className="text-[#1E293B]">8 (4212) 36-15-54</a>
                </div>
                <div className="flex items-center gap-2">
                  <Mail className="w-3.5 h-3.5 text-[#005F8C]" />
                  <a href="mailto:delfinkhv@mail.ru" className="text-[#1E293B]">delfinkhv@mail.ru</a>
                </div>
              </div>
            </div>
            <div className="bg-[#F1F5F9] rounded-[8px] p-4">
              <p className="font-medium text-[#1E293B] text-sm mb-1">В правоохранительные органы</p>
              <p className="text-[#64748B] text-sm">
                По телефону 102 или в ближайший отдел полиции
              </p>
            </div>
          </div>
          <div className="mt-4 bg-[#FFF8E1] rounded-[8px] p-3 border border-[#F39C12]/30">
            <p className="text-[#1E293B] text-sm">
              <span className="font-medium">Важно:</span> Все обращения граждан рассматриваются
              конфиденциально. Законодательство РФ защищает лиц, сообщивших о коррупции, от
              неблагоприятных последствий.
            </p>
          </div>
        </div>
      </section>
    </PageLayout>
  );
}
