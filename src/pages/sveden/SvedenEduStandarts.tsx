import PageLayout from '@/components/pages/PageLayout';
import SidebarNav, { svedenNavItems } from '@/components/pages/SidebarNav';
import {
  BookOpen,
  CheckCircle2,
  FileCheck,
  GraduationCap,
  Award,
} from 'lucide-react';

const standards = [
  {
    code: 'ФГОС ДО',
    name: 'Федеральный государственный образовательный стандарт дополнительного образования детей и взрослых',
    description:
      'Устанавливает требования к условиям реализации дополнительных общеобразовательных программ, в том числе программ спортивной подготовки.',
    apply: 'Применяется для всех программ спортивной подготовки СШОР «Дельфин»',
  },
  {
    code: 'ФГОС НОО',
    name: 'Федеральный государственный образовательный стандарт начального общего образования',
    description:
      'Определяет требования к физкультурно-оздоровительной и спортивной деятельности в образовательных организациях.',
    apply: 'Учитывается при организации занятий с детьми младшего школьного возраста',
  },
  {
    code: 'ФГОС СОО',
    name: 'Федеральный государственный образовательный стандарт среднего общего образования',
    description:
      'Устанавливает требования к физической культуре и спорту в образовательном процессе.',
    apply: 'Учитывается при организации занятий с подростками и юношами',
  },
  {
    code: 'ФГТ ДООД',
    name: 'Федеральные государственные требования к дополнительным общеобразовательным программам в сфере физической культуры и спорта',
    description:
      'Специализированные требования к программам спортивной подготовки, включающие нормативы нагрузок, квалификационные требования к педагогам и условиям реализации.',
    apply: 'Применяется для программ спортивной подготовки по плаванию, водному поло, ГБК и парусному спорту',
  },
];

const requirements = [
  {
    title: 'Требования к условиям реализации программ',
    items: [
      'Наличие лицензии на осуществление образовательной деятельности',
      'Соответствие материально-технической базы установленным нормам',
      'Наличие квалифицированного педагогического состава',
      'Соблюдение санитарно-эпидемиологических норм',
      'Обеспечение безопасности обучающихся',
    ],
  },
  {
    title: 'Требования к структуре программ',
    items: [
      'Наличие учебного плана с распределением часов по видам деятельности',
      'Календарно-тематическое планирование',
      'Система оценки результатов освоения программы',
      'Учет индивидуальных особенностей обучающихся',
      'Поэтапность спортивной подготовки',
    ],
  },
  {
    title: 'Требования к результатам освоения программ',
    items: [
      'Формирование двигательных навыков и умений',
      'Развитие физических качеств',
      'Овладение техникой выбранного вида спорта',
      'Воспитание спортивного характера и командного духа',
      'Выполнение спортивных разрядов и нормативов',
    ],
  },
];

export default function SvedenEduStandarts() {
  return (
    <PageLayout
      title="Образовательные стандарты"
      description="Федеральные государственные образовательные стандарты и требования, применяемые в образовательной деятельности СШОР «Дельфин»."
      breadcrumbs={[
        { label: 'Сведения об ОО', path: '/sveden' },
        { label: 'Образовательные стандарты' },
      ]}
      sidebar={<SidebarNav title="Сведения об ОО" items={svedenNavItems} />}
    >
      {/* Introduction */}
      <section className="mb-10">
        <div className="bg-white rounded-[16px] shadow-[0_4px_16px_rgba(26,58,74,0.08)] border border-[#E0E8EB] p-6">
          <p className="text-[#2D3436] leading-relaxed mb-3">
            МАУ ДО СШОР «Дельфин» реализует образовательные программы в соответствии с
            федеральными государственными образовательными стандартами и требованиями,
            установленными законодательством Российской Федерации в сфере образования и спорта.
          </p>
          <p className="text-[#7A8B94] leading-relaxed">
            Образовательные программы спортивной подготовки разрабатываются с учётом федеральных
            государственных требований к дополнительным общеобразовательным программам в сфере
            физической культуры и спорта, а также с учётом специфики конкретного вида спорта.
          </p>
        </div>
      </section>

      {/* Standards Table */}
      <section className="mb-10">
        <h2 className="font-display font-bold text-xl text-[#2D3436] mb-4 flex items-center gap-2">
          <BookOpen className="w-5 h-5 text-[#00BCD4]" />
          Применяемые образовательные стандарты
        </h2>
        <div className="space-y-4">
          {standards.map((s, i) => (
            <div
              key={i}
              className="bg-white rounded-[16px] shadow-[0_4px_16px_rgba(26,58,74,0.08)] border border-[#E0E8EB] p-6"
            >
              <div className="flex items-start gap-3 mb-2">
                <div className="w-10 h-10 rounded-[10px] bg-gradient-to-br from-[#00BCD4] to-[#4ECDC4] flex items-center justify-center shrink-0">
                  <FileCheck className="w-5 h-5 text-white" />
                </div>
                <div>
                  <span className="inline-block px-2.5 py-0.5 bg-[#E0F7FA] text-[#00838F] rounded-full text-xs font-bold mb-1">
                    {s.code}
                  </span>
                  <h3 className="font-display font-bold text-[#2D3436]">{s.name}</h3>
                </div>
              </div>
              <p className="text-[#7A8B94] text-sm leading-relaxed ml-[52px]">{s.description}</p>
              <div className="ml-[52px] mt-3 flex items-start gap-2 bg-[#F0FAFB] rounded-[8px] p-3">
                <CheckCircle2 className="w-4 h-4 text-[#00BCD4] shrink-0 mt-0.5" />
                <p className="text-sm text-[#2D3436]">{s.apply}</p>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Requirements */}
      <section className="mb-10">
        <h2 className="font-display font-bold text-xl text-[#2D3436] mb-4 flex items-center gap-2">
          <GraduationCap className="w-5 h-5 text-[#00BCD4]" />
          Требования к реализации образовательных программ
        </h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
          {requirements.map((r, i) => (
            <div
              key={i}
              className="bg-white rounded-[16px] shadow-[0_4px_16px_rgba(26,58,74,0.08)] border border-[#E0E8EB] p-5"
            >
              <h3 className="font-display font-bold text-[#2D3436] mb-3 text-sm">{r.title}</h3>
              <ul className="space-y-2">
                {r.items.map((item, j) => (
                  <li key={j} className="flex items-start gap-2 text-sm text-[#7A8B94]">
                    <span className="w-1.5 h-1.5 rounded-full bg-[#00BCD4] shrink-0 mt-1.5" />
                    {item}
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </section>

      {/* Sport Classification */}
      <section className="mb-10">
        <h2 className="font-display font-bold text-xl text-[#2D3436] mb-4 flex items-center gap-2">
          <Award className="w-5 h-5 text-[#00BCD4]" />
          Единая всероссийская спортивная классификация
        </h2>
        <div className="bg-white rounded-[16px] shadow-[0_4px_16px_rgba(26,58,74,0.08)] border border-[#E0E8EB] p-6">
          <p className="text-[#2D3436] leading-relaxed mb-4">
            Все программы спортивной подготовки СШОР «Дельфин» направлены на подготовку спортсменов
            в соответствии с требованиями{' '}
            <span className="font-medium">Единой всероссийской спортивной классификации (ЕВСК)</span>{' '}
            по соответствующим видам спорта:
          </p>
          <ul className="space-y-2 text-[#2D3436]">
            <li className="flex items-center gap-2">
              <span className="w-1.5 h-1.5 rounded-full bg-[#00BCD4]" />
              Плавание (спорт спорта включён в Олимпийскую программу)
            </li>
            <li className="flex items-center gap-2">
              <span className="w-1.5 h-1.5 rounded-full bg-[#00BCD4]" />
              Водное поло
            </li>
            <li className="flex items-center gap-2">
              <span className="w-1.5 h-1.5 rounded-full bg-[#00BCD4]" />
              Гребля на байдарках и каноэ
            </li>
            <li className="flex items-center gap-2">
              <span className="w-1.5 h-1.5 rounded-full bg-[#00BCD4]" />
              Парусный спорт
            </li>
          </ul>
          <p className="text-[#7A8B94] mt-4 text-sm">
            Обучающиеся имеют возможность выполнять спортивные разряды и нормы кандидата в мастера
            спорта по соответствующим видам спорта.
          </p>
        </div>
      </section>
    </PageLayout>
  );
}
