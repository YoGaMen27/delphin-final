import {
  Shield,
  Database,
  Target,
  Lock,
  UserCheck,
  Cookie,
  Phone,
  Mail,
} from 'lucide-react';
import PageLayout from '@/components/pages/PageLayout';
import SEO from '@/components/SEO';

export default function PrivacyPage() {
  return (
    <>
      <SEO
        title="Политика конфиденциальности"
        description="Политика обработки персональных данных СШОР «Дельфин» Хабаровск. Права пользователей, использование cookies."
      />
      <PageLayout
      title="Политика конфиденциальности"
      description="Порядок обработки и защиты персональных данных на сайте СШОР «Дельфин»"
      breadcrumbs={[{ label: 'Политика конфиденциальности' }]}
    >
      {/* Общие положения */}
      <section className="mb-10">
        <h2 className="text-2xl font-bold text-[#2D3436] mb-4 flex items-center gap-2">
          <Shield className="w-6 h-6 text-[#00BCD4]" />
          Общие положения
        </h2>
        <div className="bg-white rounded-[16px] shadow-[0_4px_16px_rgba(26,58,74,0.08)] p-6 md:p-8">
          <p className="text-[#2D3436] leading-relaxed mb-4">
            Настоящая Политика конфиденциальности персональных данных (далее — Политика) 
            действует в отношении всей информации, которую муниципальное автономное учреждение 
            дополнительного образования «Спортивная школа олимпийского резерва «Дельфин»» 
            (далее — СШОР «Дельфин») может получить о пользователе во время использования 
            сайта, форм обратной связи и других сервисов.
          </p>
          <p className="text-[#2D3436] leading-relaxed mb-4">
            Использование сайта означает безоговорочное согласие пользователя с настоящей 
            Политикой и указанными в ней условиями обработки его персональных данных. 
            В случае несогласия с этими условиями пользователь должен воздержаться от 
            использования сайта.
          </p>
          <p className="text-[#7A8B94] text-sm">
            Дата последнего обновления: 20 июня 2026 г.
          </p>
        </div>
      </section>

      {/* Какие данные собираются */}
      <section className="mb-10">
        <h2 className="text-2xl font-bold text-[#2D3436] mb-4 flex items-center gap-2">
          <Database className="w-6 h-6 text-[#4ECDC4]" />
          Какие данные собираются
        </h2>
        <div className="bg-white rounded-[16px] shadow-[0_4px_16px_rgba(26,58,74,0.08)] p-6 md:p-8">
          <p className="text-[#2D3436] leading-relaxed mb-4">
            В рамках работы сайта и предоставления услуг мы можем собирать следующие 
            персональные данные пользователей:
          </p>
          <ul className="space-y-3">
            {[
              'Фамилия, имя, отчество — при заполнении форм обратной связи и обращений',
              'Контактный телефон — для связи по вопросам записи и консультаций',
              'Адрес электронной почты — для отправки ответов на обращения',
              'Технические данные: IP-адрес, cookies, сведения о браузере и операционной системе',
              'Информация о посещениях сайта и действиях на нём',
            ].map((item, i) => (
              <li key={i} className="flex items-start gap-3">
                <div className="w-2 h-2 rounded-full bg-[#00BCD4] mt-2 shrink-0" />
                <span className="text-[#2D3436] leading-relaxed">{item}</span>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* Цели обработки данных */}
      <section className="mb-10">
        <h2 className="text-2xl font-bold text-[#2D3436] mb-4 flex items-center gap-2">
          <Target className="w-6 h-6 text-[#FFD93D]" />
          Цели обработки данных
        </h2>
        <div className="bg-white rounded-[16px] shadow-[0_4px_16px_rgba(26,58,74,0.08)] p-6 md:p-8">
          <p className="text-[#2D3436] leading-relaxed mb-4">
            Персональные данные пользователей обрабатываются в следующих целях:
          </p>
          <ul className="space-y-3">
            {[
              'Обработка обращений граждан и предоставление консультаций',
              'Организация записи в группы и на занятия',
              'Информирование о расписании, соревнованиях и событиях школы',
              'Улучшение работы сайта и качества предоставляемых услуг',
              'Выполнение требований законодательства РФ',
            ].map((item, i) => (
              <li key={i} className="flex items-start gap-3">
                <div className="w-2 h-2 rounded-full bg-[#4ECDC4] mt-2 shrink-0" />
                <span className="text-[#2D3436] leading-relaxed">{item}</span>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* Хранение и защита данных */}
      <section className="mb-10">
        <h2 className="text-2xl font-bold text-[#2D3436] mb-4 flex items-center gap-2">
          <Lock className="w-6 h-6 text-[#FF6B6B]" />
          Хранение и защита данных
        </h2>
        <div className="bg-white rounded-[16px] shadow-[0_4px_16px_rgba(26,58,74,0.08)] p-6 md:p-8">
          <p className="text-[#2D3436] leading-relaxed mb-4">
            СШОР «Дельфин» принимает все необходимые организационные и технические меры 
            для защиты персональных данных пользователей от неправомерного доступа, 
            уничтожения, изменения, блокирования, копирования, распространения и других 
            противоправных действий.
          </p>
          <p className="text-[#2D3436] leading-relaxed mb-4">
            К таким мерам относятся:
          </p>
          <ul className="space-y-3">
            {[
              'Использование защищённых каналов передачи данных (HTTPS)',
              'Ограничение доступа к персональным данным уполномоченных сотрудников',
              'Регулярное обновление программного обеспечения и систем безопасности',
              'Хранение данных только на территории Российской Федерации',
              'Уничтожение данных по истечении установленных сроков хранения',
            ].map((item, i) => (
              <li key={i} className="flex items-start gap-3">
                <div className="w-2 h-2 rounded-full bg-[#FF6B6B] mt-2 shrink-0" />
                <span className="text-[#2D3436] leading-relaxed">{item}</span>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* Права пользователей */}
      <section className="mb-10">
        <h2 className="text-2xl font-bold text-[#2D3436] mb-4 flex items-center gap-2">
          <UserCheck className="w-6 h-6 text-[#00BCD4]" />
          Права пользователей
        </h2>
        <div className="bg-white rounded-[16px] shadow-[0_4px_16px_rgba(26,58,74,0.08)] p-6 md:p-8">
          <p className="text-[#2D3436] leading-relaxed mb-4">
            В соответствии с законодательством РФ пользователь имеет право:
          </p>
          <ul className="space-y-3">
            {[
              'Получать информацию об обработке своих персональных данных',
              'Требовать уточнения, блокирования или уничтожения своих данных',
              'Отозвать согласие на обработку персональных данных',
              'Обжаловать действия или бездействие оператора в уполномоченном органе',
              'Получать ответ на запрос в течение 30 дней с момента его поступления',
            ].map((item, i) => (
              <li key={i} className="flex items-start gap-3">
                <div className="w-2 h-2 rounded-full bg-[#00BCD4] mt-2 shrink-0" />
                <span className="text-[#2D3436] leading-relaxed">{item}</span>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* Cookies */}
      <section className="mb-10">
        <h2 className="text-2xl font-bold text-[#2D3436] mb-4 flex items-center gap-2">
          <Cookie className="w-6 h-6 text-[#FFD93D]" />
          Использование cookies
        </h2>
        <div className="bg-white rounded-[16px] shadow-[0_4px_16px_rgba(26,58,74,0.08)] p-6 md:p-8">
          <p className="text-[#2D3436] leading-relaxed mb-4">
            Сайт использует файлы cookies (куки) для улучшения работы и повышения удобства 
            использования. Cookies — это небольшие текстовые файлы, которые сохраняются 
            на устройстве пользователя при посещении сайта.
          </p>
          <p className="text-[#2D3436] leading-relaxed mb-4">
            На сайте используются:
          </p>
          <ul className="space-y-3 mb-4">
            {[
              'Технические cookies — обеспечивают корректную работу сайта',
              'Аналитические cookies — помогают анализировать посещаемость и поведение пользователей',
              'Функциональные cookies — сохраняют настройки и предпочтения пользователей',
            ].map((item, i) => (
              <li key={i} className="flex items-start gap-3">
                <div className="w-2 h-2 rounded-full bg-[#FFD93D] mt-2 shrink-0" />
                <span className="text-[#2D3436] leading-relaxed">{item}</span>
              </li>
            ))}
          </ul>
          <p className="text-[#7A8B94] text-sm">
            Пользователь может отключить использование cookies в настройках браузера. 
            Однако это может повлиять на функциональность сайта.
          </p>
        </div>
      </section>

      {/* Контакты для вопросов */}
      <section>
        <h2 className="text-2xl font-bold text-[#2D3436] mb-4 flex items-center gap-2">
          <Phone className="w-6 h-6 text-[#4ECDC4]" />
          Контакты для вопросов по персональным данным
        </h2>
        <div className="bg-white rounded-[16px] shadow-[0_4px_16px_rgba(26,58,74,0.08)] p-6 md:p-8">
          <p className="text-[#2D3436] leading-relaxed mb-4">
            По всем вопросам, связанным с обработкой персональных данных, вы можете 
            связаться с нами:
          </p>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div className="flex items-start gap-3">
              <Phone className="w-5 h-5 text-[#00BCD4] mt-0.5 shrink-0" />
              <div>
                <p className="text-sm text-[#7A8B94] mb-0.5">Телефон</p>
                <p className="text-[#2D3436] font-medium">8 (4212) 36-15-54</p>
              </div>
            </div>
            <div className="flex items-start gap-3">
              <Mail className="w-5 h-5 text-[#4ECDC4] mt-0.5 shrink-0" />
              <div>
                <p className="text-sm text-[#7A8B94] mb-0.5">Email</p>
                <a
                  href="mailto:delfinkhv@mail.ru"
                  className="text-[#2D3436] font-medium hover:text-[#00BCD4] transition-colors"
                >
                  delfinkhv@mail.ru
                </a>
              </div>
            </div>
          </div>
          <div className="mt-4 pt-4 border-t border-[#E0E8EB]">
            <p className="text-sm text-[#7A8B94]">
              Юридический адрес: 680000, Россия, г. Хабаровск, ул. Королёва, 4В
            </p>
          </div>
        </div>
      </section>
    </PageLayout>
    </>
  );
}
