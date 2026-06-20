import { Link } from 'react-router-dom';
import { Home, ArrowLeft } from 'lucide-react';
import SEO from '@/components/SEO';

export default function NotFoundPage() {
  return (
    <>
      <SEO title="Страница не найдена" description="Запрашиваемая страница не существует. Вернуться на главную СШОР «Дельфин» Хабаровск." />
      <div className="min-h-[70vh] flex items-center justify-center px-4" style={{ background: '#FFFDF7' }}>
        <div className="text-center">
          <div className="text-8xl font-display font-black text-[#00BCD4] mb-4">404</div>
        <h1 className="font-display font-bold text-2xl text-[#2D3436] mb-3">Страница не найдена</h1>
        <p className="text-[#7A8B94] mb-8 max-w-md mx-auto">
          К сожалению, запрашиваемая страница не существует или была удалена. 
          Проверьте адрес или вернитесь на главную страницу.
        </p>
        <div className="flex flex-col sm:flex-row gap-3 justify-center">
          <Link
            to="/"
            className="inline-flex items-center justify-center gap-2 px-6 py-3 bg-gradient-to-r from-[#FFD93D] to-[#FF6B6B] text-white font-display font-bold rounded-[16px] shadow hover:shadow-lg transition-all"
          >
            <Home className="w-5 h-5" />
            На главную
          </Link>
          <button
            onClick={() => window.history.back()}
            className="inline-flex items-center justify-center gap-2 px-6 py-3 border-2 border-[#E0E8EB] text-[#5A6B7F] font-display font-bold rounded-[16px] hover:border-[#00BCD4] hover:text-[#00BCD4] transition-all"
          >
            <ArrowLeft className="w-5 h-5" />
            Назад
          </button>
        </div>
      </div>
      </div>
    </>
  );
}
