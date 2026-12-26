# Сборка и публикация SAMOSALE

## Стек

Next.js 16 + React 19 + TypeScript + Tailwind CSS v4 + Lucide. Включён статический экспорт (`output: "export"`), backend и серверные формы отсутствуют.

## Локальный запуск

Требуется Node.js 20.9 или новее.

```bash
npm ci
npm run dev
```

Откройте `http://localhost:3000`.

## Проверки и production-сборка

```bash
npm run lint
npx tsc --noEmit
npm run build
```

Статические файлы появятся в `out/`.

## GitHub и Cloudflare Pages

Исходный проект хранится в GitHub-репозитории `strvtverBigStepper/samosale`. Ветка `main` подключена к Cloudflare Pages; каждый commit запускает новую статическую сборку.

Не добавляйте `node_modules`, `.next`, `out`, `.git`, `.DS_Store` и `.env`. Файл `package-lock.json` нужно сохранить. Публичный адрес: `https://samosale.pages.dev`.

## Текущая конфигурация

- CTA открывают публичный MAX-бот SAMOSALE.
- Лендинг сам не запрашивает контактные данные. Пользователь может самостоятельно отправить номер внутри MAX-бота.
- Аналитика, рекламные пиксели и внешние виджеты не подключены.
- Юридические страницы содержат плейсхолдеры и статус проекта документа; перед публикацией их нужно заполнить и согласовать.

Отключение CTA в коде лендинга не меняет настройки самостоятельного MAX-бота или BotHelp-аккаунта.

## SEO

В `layout.tsx`, `robots.txt` и `public/sitemap.xml` задан текущий адрес `https://samosale.pages.dev`. При подключении собственного домена обновите `metadataBase`, Open Graph URL, canonical при его добавлении, `robots.txt` и sitemap.
