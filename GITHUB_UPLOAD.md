# Как загрузить SAMOSALE в GitHub

1. Создайте новый репозиторий на GitHub. Для отправки рекрутеру можно сделать его публичным; не добавляйте секреты и личные данные.
2. Распакуйте архив проекта и откройте Terminal в папке `samosale`.
3. Выполните команды, заменив `<username>` на свой логин GitHub и `<repository>` на название репозитория:

```bash
git init
git add .
git commit -m "Prepare SAMOSALE demo landing"
git branch -M main
git remote add origin https://github.com/<username>/<repository>.git
git push -u origin main
```

4. Дождитесь выполнения GitHub Actions `Validate SAMOSALE`. Workflow проверяет ESLint, TypeScript и production-сборку.
5. Отправьте рекрутеру ссылку на репозиторий.

## Важно

В репозитории должны быть `package.json` и `package-lock.json`, исходники `src/`, `public/` и `docs/`. Не загружайте `node_modules/`, `.next/`, `out/`, `.env` или `.git/` из другого проекта. Папка `out/` создаётся командой `npm run build`.

Если хотите, чтобы рекрутер не только изучил код, но и открыл сайт по ссылке, дополнительно настройте деплой (например, Vercel или GitHub Pages). Для GitHub Pages при публикации из подпапки может понадобиться настроить `basePath`.
