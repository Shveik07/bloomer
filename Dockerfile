FROM node:20-alpine AS base

# Установка необходимых системных пакетов
RUN apk add --no-cache libc6-compat

ENV LANG ru_RU.UTF-8
ENV LANGUAGE ru_RU:ru
ENV LC_ALL ru_RU.UTF-8

WORKDIR /app

# Копирование файлов зависимостей
COPY package*.json ./
COPY prisma ./prisma/

# Установка зависимостей
RUN npm ci

# Копирование исходного кода
COPY . .

# Генерация Prisma Client
RUN npx prisma generate

# Сборка Next.js приложения
RUN npm run build

# Запуск
EXPOSE 3000
CMD ["npm", "start"]