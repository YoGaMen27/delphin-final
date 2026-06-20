import { useState } from 'react';
import { Link } from 'react-router-dom';
import {
  Send,
  Calendar,
  Clock,
  User,
  Phone,
  Mail,
  FileText,
  ChevronRight,
  ListOrdered,
  MessageSquare,
} from 'lucide-react';
import PageLayout from '@/components/pages/PageLayout';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { Label } from '@/components/ui/label';
import SEO from '@/components/SEO';

const receptionSchedule = [
  { day: 'Понедельник', time: '14:00 – 17:00', person: 'Подгорный А.В. — директор' },
  { day: 'Среда', time: '10:00 – 13:00', person: 'Литвинчук А.А. — зам. по УТР' },
  { day: 'Пятница', time: '14:00 – 17:00', person: 'Черевко Н.Б. — зам. по коммерческой работе' },
];

const appealSteps = [
  'Обращение регистрируется в день поступления в секретариате учреждения.',
  'В течение 3 рабочих дней обращение направляется ответственному лицу для рассмотрения.',
  'Ответ на обращение даётся в письменной или электронной форме не позднее 30 дней с даты регистрации.',
  'В случае необходимости получения дополнительной информации срок может быть продлён ещё на 30 дней с уведомлением заявителя.',
  'Ответ направляется по почте или на электронный адрес, указанный в обращении.',
];

export default function FeedbackPage() {
  const [formData, setFormData] = useState({
    fullName: '',
    email: '',
    subject: '',
    message: '',
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    alert('Спасибо! Ваше обращение отправлено. Мы ответим вам в ближайшее время.');
    setFormData({ fullName: '', email: '', subject: '', message: '' });
  };

  return (
    <>
      <SEO
        title="Обращения граждан"
        description="Подать обращение в СШОР «Дельфин» Хабаровск. Электронная форма, график личного приёма, порядок рассмотрения."
      />
      <PageLayout
        title="Обращения граждан"
        description="Порядок подачи обращений в СШОР «Дельфин»: электронная форма, личный приём, контакты"
        breadcrumbs={[{ label: 'Обращения граждан' }]}
      >
        {/* Электронное обращение */}
        <section className="mb-12">
          <h2 className="text-2xl font-bold text-[#1E293B] mb-6 flex items-center gap-2">
            <Send className="w-6 h-6 text-[#005F8C]" />
            Электронное обращение
          </h2>
          <div className="bg-white rounded-[16px] shadow-[0_4px_16px_rgba(26,58,74,0.08)] p-6 md:p-8">
            <form onSubmit={handleSubmit} className="space-y-5 max-w-2xl">
              <div>
                <Label htmlFor="fullName" className="text-[#1E293B] mb-1.5 block">
                  ФИО
                </Label>
                <Input
                  id="fullName"
                  value={formData.fullName}
                  onChange={(e) => setFormData({ ...formData, fullName: e.target.value })}
                  placeholder="Фамилия Имя Отчество"
                  required
                />
              </div>
              <div>
                <Label htmlFor="email" className="text-[#1E293B] mb-1.5 block">
                  Email
                </Label>
                <Input
                  id="email"
                  type="email"
                  value={formData.email}
                  onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                  placeholder="example@mail.ru"
                  required
                />
              </div>
              <div>
                <Label htmlFor="subject" className="text-[#1E293B] mb-1.5 block">
                  Тема обращения
                </Label>
                <Input
                  id="subject"
                  value={formData.subject}
                  onChange={(e) => setFormData({ ...formData, subject: e.target.value })}
                  placeholder="Тема вашего обращения"
                  required
                />
              </div>
              <div>
                <Label htmlFor="message" className="text-[#1E293B] mb-1.5 block">
                  Текст обращения
                </Label>
                <Textarea
                  id="message"
                  value={formData.message}
                  onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                  placeholder="Опишите суть вашего обращения..."
                  rows={6}
                  required
                />
              </div>
              <Button
                type="submit"
                className="bg-[#005F8C] hover:bg-[#005F8C] text-white font-semibold px-8 py-3 rounded-xl transition-all"
              >
                <Send className="w-4 h-4" />
                Отправить обращение
              </Button>
            </form>
          </div>
        </section>

        {/* График личного приёма */}
        <section className="mb-12">
          <h2 className="text-2xl font-bold text-[#1E293B] mb-6 flex items-center gap-2">
            <Calendar className="w-6 h-6 text-[#00A8C6]" />
            График личного приёма
          </h2>
          <div className="bg-white rounded-[16px] shadow-[0_4px_16px_rgba(26,58,74,0.08)] overflow-hidden">
            <div className="overflow-x-auto">
              <table className="w-full">
                <thead>
                  <tr className="bg-[#F1F5F9]">
                    <th className="text-left px-6 py-4 text-sm font-semibold text-[#1E293B]">
                      <div className="flex items-center gap-1.5">
                        <Calendar className="w-4 h-4 text-[#005F8C]" />
                        День недели
                      </div>
                    </th>
                    <th className="text-left px-6 py-4 text-sm font-semibold text-[#1E293B]">
                      <div className="flex items-center gap-1.5">
                        <Clock className="w-4 h-4 text-[#005F8C]" />
                        Время
                      </div>
                    </th>
                    <th className="text-left px-6 py-4 text-sm font-semibold text-[#1E293B]">
                      <div className="flex items-center gap-1.5">
                        <User className="w-4 h-4 text-[#005F8C]" />
                        Принимает
                      </div>
                    </th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-[#E2E8F0]">
                  {receptionSchedule.map((item, index) => (
                    <tr key={index} className="hover:bg-[#F8FCFD] transition-colors">
                      <td className="px-6 py-4 text-sm text-[#1E293B] font-medium">{item.day}</td>
                      <td className="px-6 py-4 text-sm text-[#1E293B]">{item.time}</td>
                      <td className="px-6 py-4 text-sm text-[#1E293B]">{item.person}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </section>

        {/* Порядок рассмотрения обращений */}
        <section className="mb-12">
          <h2 className="text-2xl font-bold text-[#1E293B] mb-6 flex items-center gap-2">
            <ListOrdered className="w-6 h-6 text-[#F39C12]" />
            Порядок рассмотрения обращений
          </h2>
          <div className="bg-white rounded-[16px] shadow-[0_4px_16px_rgba(26,58,74,0.08)] p-6 md:p-8">
            <ol className="space-y-4">
              {appealSteps.map((step, index) => (
                <li key={index} className="flex items-start gap-4">
                  <div className="w-8 h-8 rounded-full bg-gradient-to-br from-[#005F8C] to-[#00A8C6] flex items-center justify-center text-white font-bold text-sm shrink-0">
                    {index + 1}
                  </div>
                  <p className="text-[#1E293B] leading-relaxed pt-1">{step}</p>
                </li>
              ))}
            </ol>
          </div>
        </section>

        {/* Контактные данные для обращений */}
        <section>
          <h2 className="text-2xl font-bold text-[#1E293B] mb-6 flex items-center gap-2">
            <MessageSquare className="w-6 h-6 text-[#005F8C]" />
            Контактные данные для обращений
          </h2>
          <div className="bg-white rounded-[16px] shadow-[0_4px_16px_rgba(26,58,74,0.08)] p-6 md:p-8">
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
              <div className="flex items-start gap-3">
                <Phone className="w-5 h-5 text-[#005F8C] mt-0.5 shrink-0" />
                <div>
                  <p className="text-sm text-[#64748B] mb-1">Телефон</p>
                  <p className="text-[#1E293B] font-medium">8 (4212) 36-15-54</p>
                </div>
              </div>
              <div className="flex items-start gap-3">
                <Mail className="w-5 h-5 text-[#00A8C6] mt-0.5 shrink-0" />
                <div>
                  <p className="text-sm text-[#64748B] mb-1">Email</p>
                  <a
                    href="mailto:delfinkhv@mail.ru"
                    className="text-[#1E293B] font-medium hover:text-[#005F8C] transition-colors"
                  >
                    delfinkhv@mail.ru
                  </a>
                </div>
              </div>
              <div className="flex items-start gap-3">
                <FileText className="w-5 h-5 text-[#F39C12] mt-0.5 shrink-0" />
                <div>
                  <p className="text-sm text-[#64748B] mb-1">Почтовый адрес</p>
                  <p className="text-[#1E293B]">680000, г. Хабаровск, ул. Королёва, 4В</p>
                </div>
              </div>
              <div className="flex items-start gap-3">
                <User className="w-5 h-5 text-[#64748B] mt-0.5 shrink-0" />
                <div>
                  <p className="text-sm text-[#64748B] mb-1">Ответственный за работу с обращениями</p>
                  <p className="text-[#1E293B]">Секретарь учреждения</p>
                </div>
              </div>
            </div>

            <div className="mt-6 pt-6 border-t border-[#E2E8F0]">
              <Link
                to="/anti-corruption"
                className="inline-flex items-center gap-2 text-[#005F8C] hover:text-[#005F8C] font-medium transition-colors"
              >
                Перейти в раздел «Противодействие коррупции»
                <ChevronRight className="w-4 h-4" />
              </Link>
            </div>
          </div>
        </section>
      </PageLayout>
    </>
  );
}
