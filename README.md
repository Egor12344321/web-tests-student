# UI-тесты TestBoard

Практика по архитектуре UI-тестов на JavaScript и Playwright. В `tests/practice/login.spec.js` два сценария:

- **Пустая форма входа.** Тест отправляет пустую форму и проверяет сообщения «Email обязателен» и «Пароль обязателен».
- **Профиль после входа через API.** Тест получает авторизованную вкладку через `authedPage`, открывает профиль через меню и сравнивает отображаемый email с email из `.env`.

## Подготовка

Установите Node.js версии 22.15 или новее. Из корня проекта выполните:

```bash
npm ci
npx playwright install chromium
```

Для теста профиля скопируйте `.env.example` в `.env` и заполните `E2E_USER_EMAIL` и `E2E_USER_PASSWORD` данными учебного аккаунта TestBoard. Укажите email так, как он отображается в профиле. Адрес сайта задаётся через `BASE_URL`, по умолчанию используется `https://testboard.avito.com`.

Тест пустой формы можно запускать без аккаунта. Файл `.env` игнорируется Git.

## Запуск тестов

```bash
# Оба сценария
npm test -- tests/practice

# Каждый сценарий отдельно
npm test -- tests/practice -g "пустая форма"
npm test -- tests/practice -g "профиль"

# Каждый сценарий три раза
npm test -- tests/practice --repeat-each=3

# HTML-отчёт
npm run report
```

## Структура проекта

- `pages/` — Page Object с локаторами и действиями.
- `tests/practice/login.spec.js` — сценарии и проверки `expect`.
- `helpers/auth.js` — вход через API и подготовка сессии в браузере.
- `fixtures/auth.fixture.js` — фикстура `authedPage`.
- `configs/environment.js` — загрузка `.env` и чтение настроек.