# Обновление SAMOSALE в GitHub

1. Откройте существующий репозиторий `strvtverBigStepper/samosale`.
2. Распакуйте архив и откройте папку `samosale`.
3. В GitHub выберите **Add file → Upload files** и перетащите всё содержимое папки `samosale` в корень репозитория. Существующие файлы замените новыми.
4. Нажмите **Commit changes**.
5. Важно: GitHub не удаляет файлы, которых нет в загружаемом архиве. Поэтому отдельно удалите старый файл `src/app/demo-access/page.tsx`: откройте его в репозитории и нажмите Delete this file. После удаления маршрут больше не будет собираться.
6. Дождитесь нового deployment в Cloudflare Pages. Сайт автоматически обновится по адресу `https://samosale.pages.dev`.

В репозитории должны остаться `package.json`, `package-lock.json`, папки `src/`, `public/`, `docs/`, `.github/` и другие исходные файлы. Не загружайте `node_modules/`, `.next/`, `out/`, `.env` или `.git/`.
