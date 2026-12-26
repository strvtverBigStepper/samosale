import type { ReactNode } from "react";
import Link from "next/link";
import { ArrowLeft, ArrowUpRight } from "lucide-react";

export default function LegalPageShell({
  eyebrow = "ЮРИДИЧЕСКАЯ ИНФОРМАЦИЯ",
  title,
  intro,
  children,
}: {
  eyebrow?: string;
  title: string;
  intro: string;
  children: ReactNode;
}) {
  return (
    <main className="legal-site">
      <header className="site-header legal-header">
        <Link className="brand-mark" href="/" aria-label="SAMOSALE — на главную">
          <span className="brand-symbol">S</span>
          <span>SAMO<span>SALE</span></span>
        </Link>
        <nav className="desktop-nav" aria-label="Основная навигация">
          <Link href="/#how">Как работает</Link>
          <Link href="/#scenarios">Возможности</Link>
          <Link href="/#calculator">Расчёт</Link>
          <Link href="/#faq">Вопросы</Link>
        </nav>
        <a className="button button-header" href="https://max.ru/id6319245888_3_bot?start=c1781844239895-1003085-ds" target="_blank" rel="noopener noreferrer">Попробовать бесплатно</a>
      </header>

      <div className="legal-content section-wrap">
        <Link className="legal-back" href="/"><ArrowLeft size={15} /> Вернуться на лендинг</Link>
        <div className="legal-heading">
          <div className="eyebrow"><span className="eyebrow-line" /> {eyebrow}</div>
          <h1>{title}</h1>
          <p>{intro}</p>
        </div>
        <article className="legal-card">{children}</article>
        <div className="legal-status-note">
          <b>Статус документа: проект для заполнения и согласования.</b>
          <span>Перед публикацией укажите фактические реквизиты оператора и проверьте, что описанные процессы соответствуют реальной обработке персональных данных.</span>
        </div>
      </div>

      <footer className="site-footer section-wrap legal-footer">
        <Link className="brand-mark" href="/" aria-label="SAMOSALE — на главную">
          <span className="brand-symbol">S</span>
          <span>SAMO<span>SALE</span></span>
        </Link>
        <p>Программа лояльности и коммуникаций для ресторанного бизнеса.</p>
        <div className="footer-links footer-legal-links">
          <Link href="/privacy">Политика обработки ПД <ArrowUpRight size={13} /></Link>
          <Link href="/consent">Согласие на обработку ПД <ArrowUpRight size={13} /></Link>
          <Link href="/cookies">Cookies и аналитика <ArrowUpRight size={13} /></Link>
        </div>
        <small>На сайте нет формы для ввода контактов. Переход по кнопке открывает внешний MAX-бот SAMOSALE.</small>
      </footer>
    </main>
  );
}
