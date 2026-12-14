# FILM!

Сервис киноафиши и бронирования билетов. Frontend написан на React и Vite, backend — на NestJS, основная база данных — PostgreSQL.

## Готовое приложение

**[Открыть FILM!](http://81.26.180.148)**

API доступен по адресу `http://81.26.180.148/api/afisha`.

## Архитектура и деплой

Приложение запускается через Docker Compose и состоит из трёх сервисов:

- `frontend` — production-сборка React, которую раздаёт Nginx;
- `backend` — production-сборка NestJS;
- `database` — PostgreSQL 16 с автоматической загрузкой тестовых данных.

У frontend и backend используются multi-stage Dockerfile. В финальный образ frontend попадает только собранная статика, а в финальный образ backend — только `dist`, статические файлы и production-зависимости. Для всех сервисов настроены healthcheck, внутренняя сеть и политика перезапуска.

Для запуска скопируйте пример переменных окружения и замените пароль базы данных:

```bash
cp .env.example .env
docker compose up -d --build
```

После запуска приложение доступно по адресу `http://localhost`. Проверить состояние контейнеров можно командой:

```bash
docker compose ps
```

Для первоначальной настройки Ubuntu-сервера и деплоя ветки `review-2` используется идемпотентный установщик `deploy/setup-server.sh`. Он устанавливает Docker, создаёт swap для сборки, формирует закрытый `.env` и запускает все сервисы.

SQL-заготовки находятся в `backend/test`: `prac.init.sql`, `prac.films.sql` и `prac.schedules.sql`. Они выполняются автоматически при первом создании Docker volume базы данных.

## Переменные окружения

Корневой `.env.example` содержит все параметры Docker Compose:

- `POSTGRES_DB`, `POSTGRES_USER`, `POSTGRES_PASSWORD` — создание PostgreSQL;
- `DATABASE_DRIVER` — используемый драйвер (`postgres` или `mongodb`);
- `DATABASE_URL`, `DATABASE_HOST`, `DATABASE_PORT` — адрес базы данных;
- `DATABASE_USERNAME`, `DATABASE_PASSWORD`, `DATABASE_NAME` — подключение backend к PostgreSQL;
- `PORT` — внутренний порт backend;
- `LOGGER` — формат логов: `dev`, `json` или `tskv`;
- `HTTP_PORT` — внешний HTTP-порт frontend.

Примеры переменных для отдельного локального запуска также находятся в `backend/.env.example` и `frontend/.env.example`.

## Локальная разработка

Backend:

```bash
cd backend
npm ci
cp .env.example .env
npm run start:dev
```

Frontend во втором терминале:

```bash
cd frontend
npm ci
cp .env.example .env
npm run dev
```

По умолчанию frontend доступен на `http://localhost:5173`, backend — на `http://localhost:3000/api/afisha`.

Backend также поддерживает MongoDB. Для неё установите `DATABASE_DRIVER=mongodb` и укажите строку подключения в `DATABASE_URL`. Стартовые данные находятся в `backend/test/mongodb_initial_stub.json`.

## API

- `GET /api/afisha/films` — список фильмов;
- `GET /api/afisha/films/:id/schedule` — расписание фильма;
- `POST /api/afisha/order` — бронирование билетов;
- `GET /content/afisha/*` — изображения афиши.

Спецификация находится в `film.yml`, коллекция Postman — в `film.postman.json`.

## Проверка проекта

```bash
cd backend
npm run lint
npm run build
npm test -- --runInBand
npm run test:e2e -- --runInBand

cd ../frontend
npm run lint
npm run build
```

При каждом push в `main` GitHub Actions собирает frontend и backend и публикует образы в GitHub Container Registry. Для проверки до слияния тот же workflow запускается в ветке `review-2`.
