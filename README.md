# Chat History

[![GitHub Pages](https://img.shields.io/badge/demo-GitHub%20Pages-222?style=flat-square&logo=github&logoColor=white)](https://madmaxim22.github.io/chat-history/)

Приложение для отображения истории чата: список сообщений с автором, временем и типом (ответ, своё сообщение, индикатор набора текста).

## Технологии

- **React 19** + **TypeScript**
- **Vite 7** — сборка и dev-сервер
- Типизированные сообщения: `response` | `message` | `typing`

## Структура

- `MessageHistory` — список сообщений
- `MessageItem` — карточка одного сообщения (автор, время, текст или индикатор «печатает»)
- Данные в `src/data/messages.ts`, типы в `src/types/message.ts`

## Запуск

```bash
npm install
npm run dev
```

Сборка:

```bash
npm run build
```

Превью собранной версии:

```bash
npm run preview
```