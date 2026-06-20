import { Link } from 'react-router-dom';
import PageLayout from '@/components/pages/PageLayout';
import SidebarNav, { parentsNavItems } from '@/components/pages/SidebarNav';
import {
  FileCheck,
  FlaskConical,
  ShieldCheck,
  ClipboardList,
  Square,
  CheckSquare,
  Clock,
  AlertTriangle,
  Lightbulb,
} from 'lucide-react';

export default function MedicalPage() {
  return (
    <PageLayout
      title="Необходимые документы"
      description="Какие документы нужны для записи ребёнка в бассейн «Дельфин» Хабаровск. Справка 083/4-89, анализы, согласие на обработку персональных данных, договор."
      breadcrumbs={[
        { label: 'Родителям', path: '/parents' },
        { label: 'Необходимые документы' },
      ]}
      sidebar={<SidebarNav title="Родителям" items={parentsNavItems} />}
    >
      <div className="space-y-10">
        {/* Intro */}
        <div className="bg-white rounded-[16px] shadow-[0_4px_16px_rgba(26,58,74,0.08)] border border-[#E0E8EB] p-6">
          <div className="flex items-start gap-3">
            <AlertTriangle className="w-5 h-5 text-[#FFD93D] shrink-0 mt-0.5" />
            <p className="text-[#5A6B7F] text-sm leading-relaxed">
              Для заключения договора и начала занятий в СШОР «Дельфин»
              необходимо предоставить полный пакет документов. Без хотя бы
              одного из перечисленных документов оказание услуг невозможно.
            </p>
          </div>
        </div>

        {/* Справка 083/4-89 */}
        <section>
          <div className="flex items-center gap-3 mb-4">
            <div className="bg-[#00BCD4] w-10 h-10 rounded-[10px] flex items-center justify-center">
              <FileCheck className="w-5 h-5 text-white" />
            </div>
            <h2 className="font-display font-bold text-xl text-[#2D3436]">
              Справка от врача (форма 083/4-89)
            </h2>
          </div>
          <div className="bg-white rounded-[16px] shadow-[0_4px_16px_rgba(26,58,74,0.08)] border border-[#E0E8EB] p-6 space-y-4">
            <p className="text-[#5A6B7F] leading-relaxed">
              <strong className="text-[#2D3436]">Наименование:</strong>{' '}
              Справка об отсутствии противопоказаний для занятий плаванием.
              Форма: 083/4-89.
            </p>

            <div>
              <h3 className="font-semibold text-[#2D3436] mb-2">Где получить:</h3>
              <ul className="list-disc list-inside text-[#5A6B7F] space-y-1">
                <li>В поликлинике по месту жительства (участковый педиатр)</li>
                <li>В частных медицинских центрах, имеющих лицензию</li>
              </ul>
            </div>

            <div className="flex items-start gap-2 bg-[#E0F7FA] p-4 rounded-[10px]">
              <Clock className="w-5 h-5 text-[#00BCD4] shrink-0 mt-0.5" />
              <div>
                <p className="font-semibold text-[#2D3436] text-sm">
                  Срок действия
                </p>
                <p className="text-[#5A6B7F] text-sm">
                  Справка действует в течение{' '}
                  <strong className="text-[#00BCD4]">6 месяцев</strong> с даты
                  выдачи. По истечении срока необходимо получить новую.
                </p>
              </div>
            </div>

            <div>
              <h3 className="font-semibold text-[#2D3436] mb-2">
                Что проверяет врач:
              </h3>
              <ul className="list-disc list-inside text-[#5A6B7F] space-y-1">
                <li>Общее состояние здоровья ребёнка</li>
                <li>Отсутствие острых инфекционных заболеваний</li>
                <li>Состояние кожных покровов</li>
                <li>Состояние сердечно-сосудистой системы</li>
                <li>Отсутствие противопоказаний для занятий в воде</li>
              </ul>
            </div>

            <div className="bg-[#FFF8E1] border-l-4 border-[#FFD93D] p-4 rounded">
              <div className="flex items-start gap-2">
                <Lightbulb className="w-5 h-5 text-[#FFD93D] shrink-0 mt-0.5" />
                <p className="text-[#2D3436] text-sm">
                  <strong>Совет:</strong> запишитесь к врачу заранее — в
                  сезонный период (август–сентябрь) очереди на приём
                  увеличиваются.
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* Анализы */}
        <section>
          <div className="flex items-center gap-3 mb-4">
            <div className="bg-[#4ECDC4] w-10 h-10 rounded-[10px] flex items-center justify-center">
              <FlaskConical className="w-5 h-5 text-white" />
            </div>
            <h2 className="font-display font-bold text-xl text-[#2D3436]">
              Анализы
            </h2>
          </div>
          <div className="bg-white rounded-[16px] shadow-[0_4px_16px_rgba(26,58,74,0.08)] border border-[#E0E8EB] p-6 space-y-4">
            <p className="text-[#5A6B7F] leading-relaxed">
              Перед началом занятий необходимо предоставить результаты
              следующих анализов:
            </p>

            <div className="overflow-x-auto">
              <table className="w-full text-sm">
                <thead>
                  <tr className="border-b-2 border-[#E0E8EB]">
                    <th className="text-left py-3 px-4 font-semibold text-[#2D3436]">
                      Анализ
                    </th>
                    <th className="text-left py-3 px-4 font-semibold text-[#2D3436]">
                      Назначение
                    </th>
                    <th className="text-left py-3 px-4 font-semibold text-[#2D3436]">
                      Срок действия
                    </th>
                  </tr>
                </thead>
                <tbody>
                  <tr className="border-b border-[#F0F4F8]">
                    <td className="py-3 px-4 text-[#2D3436]">
                      Анализ на энтеробиоз (соскоб)
                    </td>
                    <td className="py-3 px-4 text-[#5A6B7F]">
                      Выявление остриц
                    </td>
                    <td className="py-3 px-4 text-[#00BCD4] font-medium">
                      3 месяца
                    </td>
                  </tr>
                  <tr>
                    <td className="py-3 px-4 text-[#2D3436]">
                      Анализ на яйцеглист (кала)
                    </td>
                    <td className="py-3 px-4 text-[#5A6B7F]">
                      Выявление гельминтов
                    </td>
                    <td className="py-3 px-4 text-[#00BCD4] font-medium">
                      3 месяца
                    </td>
                  </tr>
                </tbody>
              </table>
            </div>

            <div>
              <h3 className="font-semibold text-[#2D3436] mb-2">Где сдать:</h3>
              <ul className="list-disc list-inside text-[#5A6B7F] space-y-1">
                <li>
                  В поликлинике по месту жительства (бесплатно по полису ОМС)
                </li>
                <li>В частных лабораториях</li>
              </ul>
            </div>

            <div className="flex items-start gap-2 bg-[#FFF3E0] p-4 rounded-[10px]">
              <AlertTriangle className="w-5 h-5 text-[#FF9800] shrink-0 mt-0.5" />
              <p className="text-[#5A6B7F] text-sm">
                <strong className="text-[#2D3436]">Важно:</strong> анализы
                должны быть сданы не ранее чем за 3 месяца до начала занятий.
                Проследите, чтобы результаты были оформлены на бумажном
                носителе с печатью медицинского учреждения и подписью врача.
              </p>
            </div>
          </div>
        </section>

        {/* Согласие на обработку ПДн */}
        <section>
          <div className="flex items-center gap-3 mb-4">
            <div className="bg-[#00BCD4] w-10 h-10 rounded-[10px] flex items-center justify-center">
              <ShieldCheck className="w-5 h-5 text-white" />
            </div>
            <h2 className="font-display font-bold text-xl text-[#2D3436]">
              Согласие на обработку персональных данных
            </h2>
          </div>
          <div className="bg-white rounded-[16px] shadow-[0_4px_16px_rgba(26,58,74,0.08)] border border-[#E0E8EB] p-6 space-y-4">
            <p className="text-[#5A6B7F] leading-relaxed">
              Документ, подтверждающий согласие законного представителя на
              сбор, хранение и обработку персональных данных ребёнка в рамках
              оказания услуг СШОР «Дельфин».
            </p>
            <ul className="list-disc list-inside text-[#5A6B7F] space-y-1">
              <li>Бланк согласия выдаётся администратором бассейна</li>
              <li>
                Заполняется законным представителем (родителем или опекуном)
              </li>
              <li>Подписывается лично при предъявлении паспорта</li>
            </ul>
            <p className="text-sm">
              <Link
                to="/parents/personal-data"
                className="text-[#00BCD4] hover:underline font-medium"
              >
                Подробнее — в разделе «Согласие на обработку персональных
                данных»
              </Link>
            </p>
          </div>
        </section>

        {/* Договор */}
        <section>
          <div className="flex items-center gap-3 mb-4">
            <div className="bg-[#4ECDC4] w-10 h-10 rounded-[10px] flex items-center justify-center">
              <ClipboardList className="w-5 h-5 text-white" />
            </div>
            <h2 className="font-display font-bold text-xl text-[#2D3436]">
              Договор об оказании услуг
            </h2>
          </div>
          <div className="bg-white rounded-[16px] shadow-[0_4px_16px_rgba(26,58,74,0.08)] border border-[#E0E8EB] p-6 space-y-4">
            <p className="text-[#5A6B7F] leading-relaxed">
              Официальный документ, регламентирующий отношения между родителем
              (законным представителем) и СШОР «Дельфин». Договор заключается
              на основании предоставленного пакета документов.
            </p>
            <p className="text-sm">
              <Link
                to="/parents/contract"
                className="text-[#00BCD4] hover:underline font-medium"
              >
                Подробнее — в разделе «Договор об оказании услуг»
              </Link>
            </p>
          </div>
        </section>

        {/* Чек-лист */}
        <section>
          <div className="flex items-center gap-3 mb-4">
            <div className="bg-[#FFD93D] w-10 h-10 rounded-[10px] flex items-center justify-center">
              <CheckSquare className="w-5 h-5 text-[#2D3436]" />
            </div>
            <h2 className="font-display font-bold text-xl text-[#2D3436]">
              Чек-лист документов
            </h2>
          </div>
          <div className="bg-white rounded-[16px] shadow-[0_4px_16px_rgba(26,58,74,0.08)] border border-[#E0E8EB] p-6">
            <p className="text-[#5A6B7F] mb-4">
              Проверьте, что у вас есть все необходимые документы:
            </p>
            <div className="space-y-3">
              {[
                'Справка 083/4-89 (действующая)',
                'Анализ на энтеробиоз (не старше 3 мес.)',
                'Анализ на яйцеглист (не старше 3 мес.)',
                'Согласие на обработку персональных данных',
                'Паспорт родителя/законного представителя',
                'Договор об оказании услуг (заключается в бассейне)',
              ].map((item, i) => (
                <div
                  key={i}
                  className="flex items-center gap-3 p-3 rounded-[10px] bg-[#F8FAFB] border border-[#E0E8EB]"
                >
                  <Square className="w-5 h-5 text-[#B0BEC5] shrink-0" />
                  <span className="text-[#2D3436] text-sm">{item}</span>
                </div>
              ))}
            </div>
          </div>
        </section>
      </div>
    </PageLayout>
  );
}
