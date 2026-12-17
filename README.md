# Золото ацтеков

Браузерный слот на чистом HTML/CSS/ES-модулях для личного использования. Игра использует только виртуальные кредиты, не требует регистрации и работает на GitHub Pages.

## Локальный запуск

Из-за ES-модулей откройте через локальный сервер:

```bash
python3 -m http.server 8000
```

Затем откройте `http://localhost:8000`.

## GitHub Pages

Загрузите содержимое репозитория `aztec-gold-slot` в ветку `main`, затем: Settings → Pages → Deploy from branch → `main` / `/ (root)`.

## Управление

START или Space/Enter — вращение. BET ONE, BET MAX и LINES меняют ставку. AUTO START включает автоматические вращения. После выигрыша доступны DOUBLE и TAKE WIN. Баланс сохраняется в localStorage.

MIT License.
