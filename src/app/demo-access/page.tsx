import type { Metadata } from "next";
import Link from "next/link";
import { ArrowLeft, CheckCircle2, ShieldCheck } from "lucide-react";
import LegalPageShell from "../../components/LegalPageShell";

export const metadata: Metadata = {
  title: "Демонстрационный сценарий — SAMOSALE",
  description: "Локальная демонстрация сценария запроса презентации SAMOSALE без передачи персональных данных.",
};

export default function DemoAccessPage() {
  return (
    <LegalPageShell
      eyebrow="ДЕМО-СЦЕНАРИЙ"
      title="Посмотрите, как начинается подключение"
      intro="В этой версии можно оценить путь пользователя, но нельзя отправить реальный номер телефона или создать заявку."
    >
      <div className="legal-alert">
        <strong><ShieldCheck size={17} style={{ verticalAlign: "-3px", marginRight: 7 }} />Демонстрационный режим включён</strong>
        <p>Кнопки на лендинге ведут сюда. Номер телефона не запрашивается, данные в MAX/BotHelp не передаются, заявка не создаётся.</p>
      </div>
      <div className="demo-status"><CheckCircle2 size={16} /> Локальный сценарий без отправки данных</div>
      <div className="demo-steps">
        <div className="demo-step"><span>ШАГ 01</span><b>Пользователь выбирает демодоступ</b><p>На реальном проекте этот переход ведёт к сценарию регистрации. Здесь он остаётся внутри сайта.</p></div>
        <div className="demo-step"><span>ШАГ 02</span><b>В рабочем сценарии пользователь передаёт контакт</b><p>Сейчас поле и кнопка передачи номера отключены. Это исключает случайный сбор данных при просмотре портфолио.</p></div>
        <div className="demo-step"><span>ШАГ 03</span><b>Команда выдаёт доступ и отправляет материалы</b><p>В этой демоверсии сообщение, CRM-интеграции и автоматические рассылки не запускаются.</p></div>
      </div>
      <div className="legal-divider" />
      <h2>Что потребуется для рабочего запуска</h2>
      <ul>
        <li>Подтвердить оператора, реквизиты и контакт для обращений по персональным данным.</li>
        <li>Проверить весь сценарий MAX/BotHelp: автоматические данные, номер телефона, интеграции и получателей.</li>
        <li>Утвердить политику и отдельный текст согласия под фактическую обработку.</li>
        <li>Проверить локализацию хранения, уведомление Роскомнадзора и сроки удаления данных.</li>
        <li>Если планируются рекламные сообщения — отдельно настроить добровольное согласие на рекламу и механизм отказа.</li>
      </ul>
      <div className="demo-actions"><Link className="button button-primary" href="/"><ArrowLeft size={16} /> Вернуться на лендинг</Link><Link className="button button-quiet" href="/privacy">Посмотреть политику-черновик</Link></div>
    </LegalPageShell>
  );
}
