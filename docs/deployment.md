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

## GitHub

Исходный проект можно загрузить в обычный GitHub-репозиторий. Не добавляйте `node_modules`, `.next`, `out`, `.git`, `.DS_Store` и `.env`. Файл `package-lock.json` нужно сохранить.

Если потребуется GitHub Pages, используйте статический экспорт и опубликуйте содержимое `out/`. Для репозитория в подпапке может потребоваться задать `basePath` и `assetPrefix` в `next.config.ts`, чтобы внутренние маршруты и ресурсы корректно открывались по адресу вида `username.github.io/repository/`.

## Демо-режим

- CTA ведут на локальный `/demo-access`.
- Рабочий BotHelp/MAX не вызывается.
- Телефон и другие контактные данные не запрашиваются и не отправляются.
- Аналитика, рекламные пиксели и внешние виджеты не подключены.
- Юридические страницы явно помечены как демонстрационные шаблоны.

Отключение CTA в коде лендинга не меняет настройки самостоятельного MAX-бота или BotHelp-аккаунта.

## SEO

В `layout.tsx` и `public/sitemap.xml` задан домен `https://samosale.ru`. Если проект будет опубликован на GitHub Pages или другом домене, перед публикацией обновите `metadataBase`, Open Graph URL, canonical при его добавлении, `robots.txt` и sitemap.
