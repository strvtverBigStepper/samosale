"use client";

import Image from "next/image";
import { useMemo, useState, useSyncExternalStore } from "react";
import { ArrowDown, ArrowRight, ArrowUpRight, BarChart3, Check, ChevronDown, Gift, MessageCircle, Sparkles, UsersRound, Zap } from "lucide-react";

const DEMO_ACCESS_URL = "/demo-access";
const campaignHeadlines: Record<string, string> = {
  guest_return: "Возвращайте гостей, которые давно не были в ресторане.",
  return_guests: "Возвращайте гостей, которые давно не были в ресторане.",
  revenue_growth: "Зарабатывайте на повторных визитах гостей.",
  repeat_revenue: "Зарабатывайте на повторных визитах гостей.",
  database: "Соберите базу гостей и работайте с ней системно.",
  guest_base: "Соберите базу гостей и работайте с ней системно.",
  automation: "Автоматизируйте работу с гостями после визита.",
};

function DemoLink({ children, className = "button button-primary" }: { children: React.ReactNode; className?: string }) {
  return <a className={className} href={DEMO_ACCESS_URL}>{children}<ArrowUpRight size={17} strokeWidth={2.2} /></a>;
}

function ProductScene() {
  return <div className="hero-visual">
    <Image
      className="hero-photo"
      src="/hero-return-guest.jpg"
      alt="Сотрудница приветствует гостью в ресторане"
      fill
      priority
      sizes="(max-width: 700px) 100vw, (max-width: 980px) 50vw, 46vw"
    />
  </div>;
}
function Calculator() {
  const [guests, setGuests] = useState(1800);
  const [check, setCheck] = useState(1900);
  const [repeat, setRepeat] = useState(32);
  const [visits, setVisits] = useState(0.12);
  const estimate = useMemo(() => Math.round(guests * (repeat / 100) * visits * check), [guests, repeat, visits, check]);
  const rubles = new Intl.NumberFormat("ru-RU").format(estimate);
  return <div className="calculator" id="calculator">
    <div className="calculator-controls">
      <label className="calc-field"><span>Гостей в месяц <b>{guests.toLocaleString("ru-RU")}</b></span><input aria-label="Количество гостей в месяц" type="range" min="200" max="10000" step="100" value={guests} onChange={(e) => setGuests(Number(e.target.value))} /></label>
      <label className="calc-field"><span>Средний чек <b>{check.toLocaleString("ru-RU")} ₽</b></span><input aria-label="Средний чек" type="range" min="500" max="8000" step="100" value={check} onChange={(e) => setCheck(Number(e.target.value))} /></label>
      <label className="calc-field"><span>Доля повторных гостей <b>{repeat}%</b></span><input aria-label="Доля повторных гостей" type="range" min="5" max="80" step="1" value={repeat} onChange={(e) => setRepeat(Number(e.target.value))} /></label>
      <label className="calc-field"><span>Дополнительные визиты на гостя в месяц <b>{visits.toFixed(2).replace(".", ",")}</b></span><input aria-label="Дополнительные визиты на гостя в месяц" type="range" min="0.01" max="0.5" step="0.01" value={visits} onChange={(e) => setVisits(Number(e.target.value))} /></label>
    </div>
    <div className="calc-result"><span className="result-label">Примерный дополнительный оборот в месяц</span><strong>{rubles}<i> ₽</i></strong><p>Расчёт: гости × доля повторных гостей × дополнительные визиты × средний чек.</p><small>Это модельный пример, а не прогноз или гарантия. Фактический результат зависит от показателей ресторана и механик программы.</small></div>
  </div>;
}

const faqs = [
  ["Нужно ли гостям скачивать приложение?", "Нет. На странице SAMOSALE для ресторанов указано, что подключение работает через мессенджеры и не требует установки отдельного приложения."],
  ["Как гости попадают в программу лояльности?", "По материалам SAMOSALE, регистрация и анкета доступны через чат-бота. Конкретный способ подключения в ресторане зависит от выбранного сценария и настроек."],
  ["Можно ли вернуть гостей, которые давно не приходили?", "В SAMOSALE можно настроить сценарии коммуникаций по числу дней с последней покупки и другим событиям. Сообщения отправляются по правилам, заданным в системе."],
  ["Какие данные можно анализировать?", "Официальная документация перечисляет выручку, количество чеков, средний чек, новых и повторных покупателей, частоту покупок и другие показатели."],
  ["С какими кассовыми системами работает сервис?", "Актуальный список интеграций нужно сверить с командой SAMOSALE перед подключением. На лендинге не перечисляем системы, пока не подтвердим их текущую поддержку."],
  ["Сколько занимает внедрение?", "Срок зависит от процессов ресторана, кассовой системы и переноса данных. Точный срок лучше уточнить у команды SAMOSALE после короткого обсуждения вашей конфигурации."],
];

export default function Home() {
  const campaign = useSyncExternalStore(
    () => () => {},
    () => (new URLSearchParams(window.location.search).get("utm_campaign") || "").toLowerCase().replace(/[-\s]/g, "_"),
    () => "",
  );
  const headline = campaignHeadlines[campaign] || "Гости должны возвращаться. Не только по праздникам.";
  return <main>
    <header className="site-header"><a className="brand-mark" href="#top" aria-label="SAMOSALE — на главную"><span className="brand-symbol">S</span><span>SAMO<span>SALE</span></span></a><nav className="desktop-nav" aria-label="Основная навигация"><a href="#how">Как работает</a><a href="#scenarios">Возможности</a><a href="#calculator">Расчёт</a><a href="#faq">Вопросы</a></nav><DemoLink className="button button-header">Посмотреть демо</DemoLink><a className="mobile-cta" href={DEMO_ACCESS_URL}>Посмотреть демо <ArrowUpRight size={15}/></a></header>
    <section className="hero section-wrap" id="top"><div className="hero-copy"><div className="eyebrow"><span className="eyebrow-line" /> ЛОЯЛЬНОСТЬ ДЛЯ РЕСТОРАНОВ</div><h1>{headline}</h1><p className="hero-lede">SAMOSALE помогает собирать базу гостей, запускать бонусную программу и автоматизировать коммуникации после визита.</p><div className="hero-actions"><DemoLink>Посмотреть демо</DemoLink><a className="button button-quiet" href="#how">Посмотреть, как работает <ArrowDown size={16}/></a></div><p className="external-service-note">Демонстрационная версия: рабочий бот и передача номера телефона отключены. <a href="/privacy">Юридическая информация о демо-версии</a>.</p><div className="hero-proof"><div className="proof-icon"><Zap size={17}/></div><span>Бонусы, сегменты и автоматические сценарии<br/><b>в одной системе</b></span></div></div><ProductScene /><div className="hero-bottomline"><span>Для кафе, ресторанов и сетей</span><span>Работа с повторными визитами</span><span>Без отдельного приложения для гостя</span></div></section>

    <section className="problem section-wrap section-pad"><div className="section-heading"><div className="eyebrow"><span className="eyebrow-line"/> ПРОБЛЕМА</div><h2>Первый визит состоялся.<br/><em>Что поможет случиться следующему?</em></h2><p>Если связь с гостем заканчивается у двери ресторана, повторный визит остаётся на волю случая.</p></div><div className="problem-list"><div><span>01</span><b>Гость пришёл один раз</b><p>После визита у ресторана нет сценария, который напомнит о себе.</p></div><div><span>02</span><b>База лежит без дела</b><p>Неясно, кто возвращается, а кому нужно предложить повод.</p></div><div><span>03</span><b>Каждый раз ищем новых</b><p>Маркетинг тратится на привлечение, пока существующие гости выпадают из поля зрения.</p></div></div></section>

    <section className="solution section-wrap section-pad" id="scenarios"><div className="solution-intro"><div><div className="eyebrow"><span className="eyebrow-line"/> ВОЗМОЖНОСТИ</div><h2>Работайте с гостем<br/>и после визита</h2></div><p>SAMOSALE объединяет программу лояльности, клиентскую базу и автоматические коммуникации. Вы задаёте правила — система помогает поддерживать контакт.</p></div><div className="feature-grid"><article className="feature"><div className="feature-index">БАЗА ГОСТЕЙ</div><div className="feature-icon"><UsersRound size={21}/></div><h3>Понимайте, кто к вам возвращается</h3><p>Собирайте историю покупок и предпочтений, выделяйте новых, постоянных и давно не приходивших гостей.</p><ul className="feature-list"><li>Покупки и предпочтения</li><li>Сегменты по поведению</li></ul></article><article className="feature feature-dark"><div className="feature-index">ЛОЯЛЬНОСТЬ И СЦЕНАРИИ</div><div className="feature-icon"><Gift size={21}/></div><h3>Поддерживайте контакт после визита</h3><p>Настраивайте бонусы, автоматические сообщения по событиям и рекомендации для приглашения друзей.</p><ul className="feature-list"><li>Бонусная программа</li><li>Триггерные сообщения и рекомендации</li></ul></article><article className="feature"><div className="feature-index">ОБРАТНАЯ СВЯЗЬ И АНАЛИТИКА</div><div className="feature-icon"><BarChart3 size={21}/></div><h3>Замечайте, что происходит с базой</h3><p>Запрашивайте оценку после покупки, работайте с обратной связью и наблюдайте за ключевыми показателями.</p><ul className="feature-list"><li>Выручка, чеки и средний чек</li><li>Новые и повторные гости</li></ul></article></div></section>

    <section className="how section-wrap section-pad" id="how"><div className="how-heading"><div className="eyebrow"><span className="eyebrow-line"/> КАК ЭТО РАБОТАЕТ</div><h2>От знакомства с программой до анализа визитов</h2><p>Путь гостя и действия ресторана — в четырёх простых этапах.</p></div><div className="steps"><article><span className="step-number">01</span><div className="step-visual"><MessageCircle size={25}/><span>чат-бот</span></div><h3>Гость подключается</h3><p>Регистрируется в программе через чат-бота.</p></article><article><span className="step-number">02</span><div className="step-visual"><UsersRound size={25}/><span>клиентская база</span></div><h3>История помогает сегментировать</h3><p>Данные о госте и покупках помогают строить сегменты.</p></article><article><span className="step-number">03</span><div className="step-visual"><Gift size={25}/><span>бонусы и сообщения</span></div><h3>Вы задаёте правила</h3><p>Настраиваете бонусы и сценарии по событиям.</p></article><article><span className="step-number">04</span><div className="step-visual step-final"><BarChart3 size={25}/><span>показатели</span></div><h3>Смотрите на динамику</h3><p>Анализируете визиты и показатели программы.</p></article></div></section>

    <section className="economics section-wrap section-pad"><div className="economics-head"><div><div className="eyebrow"><span className="eyebrow-line"/> МОДЕЛЬНЫЙ РАСЧЁТ</div><h2>Проверьте сценарий<br/>на своих цифрах</h2></div><p>Оцените, каким может быть оборот при дополнительном визите части гостей. Это не прогноз SAMOSALE: только простая модель на ваших вводных.</p></div><Calculator /></section>

    <section className="proof section-wrap"><div className="proof-panel"><div className="proof-copy"><div className="eyebrow"><span className="eyebrow-line"/> ПРОЗРАЧНО О РЕЗУЛЬТАТАХ</div><h2>Результат зависит от исходной точки</h2><p>Повторные визиты зависят от продукта, сервиса, аудитории и настроек коммуникаций. Поэтому вместо обещаний роста покажем механику и дадим оценить сценарий на ваших данных.</p><DemoLink>Посмотреть сервис</DemoLink></div></div></section>

    <section className="integration section-wrap section-pad"><div className="integration-copy"><div className="eyebrow"><span className="eyebrow-line"/> ВНЕДРЕНИЕ</div><h2>Начните с текущих процессов ресторана</h2><p>В материалах SAMOSALE указаны готовые интеграции и работа через встроенную CRM. Состав интеграций и условия подключения уточняйте перед стартом.</p><div className="integration-points"><span><Check size={16}/> Перенос базы обсуждается с командой</span><span><Check size={16}/> Поддержка и помощь при настройке</span><span><Check size={16}/> Сценарии коммуникаций задаются под задачи</span></div></div><div className="integration-visual"><div className="stack-item stack-pos"><span className="stack-icon"><UsersRound size={18}/></span><div><b>Данные о покупках</b><small>для истории и сегментов</small></div><span className="stack-state">гости</span></div><div className="stack-connector"><i/><i/><i/></div><div className="stack-item stack-samo"><span className="stack-icon"><Sparkles size={18}/></span><div><b>SAMOSALE</b><small>база · лояльность · сценарии</small></div><ArrowRight size={17}/></div><div className="stack-connector"><i/><i/><i/></div><div className="stack-item stack-guest"><span className="stack-icon"><MessageCircle size={18}/></span><div><b>Коммуникация с гостем</b><small>сообщения по заданным условиям</small></div><span className="stack-state">сценарий</span></div></div></section>

    <section className="faq section-wrap section-pad" id="faq"><div className="faq-title"><div className="eyebrow"><span className="eyebrow-line"/> ВОПРОСЫ</div><h2>Перед тем как попробовать</h2><p>Если конкретный вопрос зависит от интеграции или ваших процессов — уточните его в команде SAMOSALE.</p><DemoLink>Посмотреть демо</DemoLink></div><div className="faq-list">{faqs.map(([question, answer], i) => <details key={question}><summary><span className="faq-index">0{i + 1}</span><b>{question}</b><ChevronDown size={19}/></summary><p>{answer}</p></details>)}</div></section>

    <section className="final-cta section-wrap"><div className="final-inner"><div><div className="eyebrow"><span className="eyebrow-line"/> SAMOSALE ДЛЯ РЕСТОРАНОВ</div><h2>Посмотрите, как это<br/>может работать у вас</h2><p>Откройте демонстрационный сценарий без передачи контактных данных.</p></div><DemoLink>Посмотреть демо</DemoLink><span className="final-stamp">без формы<br/>на этой странице</span></div></section>
    <footer className="site-footer section-wrap"><a className="brand-mark" href="#top"><span className="brand-symbol">S</span><span>SAMO<span>SALE</span></span></a><p>Программа лояльности и коммуникаций для ресторанного бизнеса.</p><div className="footer-links footer-legal-links"><a href="/privacy">Политика обработки персональных данных <ArrowUpRight size={13}/></a><a href="/consent">Согласие на обработку данных <ArrowUpRight size={13}/></a><a href="/cookies">Cookies и аналитика <ArrowUpRight size={13}/></a><a href="/demo-access">Демо-сценарий <ArrowUpRight size={13}/></a><a href="#top">Наверх ↑</a></div><small className="footer-company-details">Демонстрационный проект: сбор контактных данных и передача данных в MAX отключены.</small><small>© SAMOSALE. Демонстрационная версия для тестового задания.</small></footer>
  </main>;
}
