# Research Analytics Site

Сайт исследовательско-аналитической команды с раздельной архитектурой:

- `frontend` — интерфейс на React + Vite + TypeScript
- `backend` — API для форм на Node.js + Express + TypeScript

## Структура проекта

```txt
research-analytics-site/
├─ README.md
├─ .env.example
├─ frontend/
│  ├─ package.json
│  ├─ tsconfig.json
│  ├─ vite.config.ts
│  └─ src/
├─ backend/
│  ├─ package.json
│  ├─ tsconfig.json
│  └─ src/
└─ docs/
   ├─ backend_spec.md
   ├─ api_contract.md
   └─ codex_task.md
```

## Что уже заложено в архитектуру

### Frontend
- отдельные страницы:
  - Главная
  - Услуги
  - Кейсы
  - Как работаем
  - FAQ
  - Контакты
- модальное окно для CTA `Получить пример отчёта`
- встроенная форма на странице `Контакты`
- раскрывающиеся кейсы
- анимации через Framer Motion
- контент вынесен в отдельные файлы (`content`), чтобы можно было менять наполнение без переписывания компонентов

### Backend
- endpoint для заявок:
  - `POST /api/leads`
- валидация входящих данных
- подготовка к отправке заявок:
  - в Telegram
  - на email
- health-check:
  - `GET /health`

## Переменные окружения

Создай `.env` на основе `.env.example`.

### Для frontend
- `VITE_API_URL` — адрес backend API

### Для backend
- `PORT` — порт сервера
- `FRONTEND_ORIGIN` — адрес frontend для CORS (разрешённого источника запросов)
- `TELEGRAM_BOT_TOKEN` — токен Telegram-бота
- `TELEGRAM_CHAT_ID` — id чата для заявок
- `SMTP_HOST` — SMTP-сервер для email
- `SMTP_PORT` — SMTP-порт
- `SMTP_USER` — логин SMTP
- `SMTP_PASS` — пароль SMTP
- `LEADS_EMAIL_TO` — email, на который отправлять заявки

## Установка

### 1. Frontend

```bash
cd frontend
npm install
```

### 2. Backend

```bash
cd backend
npm install
```

## Запуск в разработке

### Frontend

```bash
cd frontend
npm run dev
```

Обычно frontend будет доступен на:

```txt
http://localhost:5173
```

### Backend

```bash
cd backend
npm run dev
```

Обычно backend будет доступен на:

```txt
http://localhost:8080
```

Проверка:

```txt
GET http://localhost:8080/health
```

## Сборка production-версии

### Frontend

```bash
cd frontend
npm run build
```

### Backend

```bash
cd backend
npm run build
npm run start
```

## Формат API

### `POST /api/leads`

Пример body:

```json
{
  "name": "Андрей",
  "company": "Research Team",
  "contact": "@telegram_or_email",
  "message": "Нужен пример отчёта по задаче позиционирования",
  "type": "sample_report"
}
```

Возможные значения `type`:
- `sample_report`
- `discuss_task`

Успешный ответ:

```json
{
  "success": true,
  "message": "Заявка отправлена"
}
```

Ошибка валидации:

```json
{
  "success": false,
  "message": "Укажите имя"
}
```

## Что удобно менять без риска сломать логику

Меняй в первую очередь:
- `frontend/src/content/hero.ts`
- `frontend/src/content/services.ts`
- `frontend/src/content/cases.ts`
- `frontend/src/content/faq.ts`
- `frontend/src/content/contacts.ts`

Это безопасный слой контента.

## Что лучше не менять хаотично

Лучше фиксировать аккуратно:
- состав полей формы
- названия API endpoint
- формат payload (тела запроса)
- success/error response
- env-переменные
- структуру модального окна и страницы `Контакты`

## Рекомендуемый порядок работы с Codex

1. Разнести текущий большой React-файл по папкам `pages`, `components`, `content`, `hooks`, `lib`.
2. Подключить API-слой frontend.
3. Поднять backend.
4. Проверить отправку формы.
5. После этого уже спокойно менять тексты, кейсы и hero-блок через `content`.

## Ближайшие технические задачи

- подключить реальные Telegram-уведомления
- подключить email-отправку
- добавить success-state формы
- добавить error-state формы
- добавить rate limit (ограничение частоты запросов)
- добавить защиту от спама
- подготовить production deploy
