# 🚀 Руководство по деплою I-Global Corp Landing

## Варианты деплоя

### 1. Vercel (Рекомендуется) ⭐

Vercel - это платформа от создателей Next.js, идеально подходящая для деплоя Next.js приложений.

#### Шаги:

1. **Создайте аккаунт на Vercel**
   - Перейдите на [vercel.com](https://vercel.com)
   - Зарегистрируйтесь через GitHub

2. **Подключите репозиторий**
   - Нажмите "New Project"
   - Выберите ваш GitHub репозиторий
   - Vercel автоматически определит Next.js проект

3. **Настройте переменные окружения** (если нужно)
   ```
   NEXT_PUBLIC_API_URL=your_api_url
   ```

4. **Деплой**
   - Нажмите "Deploy"
   - Vercel автоматически соберет и задеплоит проект
   - Каждый push в main ветку будет автоматически деплоиться

#### Преимущества:
- ✅ Автоматический деплой при push
- ✅ Preview деплои для PR
- ✅ CDN и edge functions
- ✅ Бесплатный SSL
- ✅ Отличная производительность

---

### 2. Netlify

Еще одна отличная платформа для статических сайтов и Next.js.

#### Шаги:

1. **Создайте аккаунт на Netlify**
   - [netlify.com](https://netlify.com)

2. **Подключите репозиторий**
   - "Add new site" → "Import an existing project"
   - Выберите GitHub репозиторий

3. **Настройки сборки**
   ```
   Build command: npm run build
   Publish directory: .next
   ```

4. **Деплой**
   - Netlify автоматически соберет проект

---

### 3. VPS (DigitalOcean, AWS, Hetzner и т.д.)

Для полного контроля над сервером.

#### Требования:
- Node.js 18+
- npm или yarn
- PM2 (для управления процессом)

#### Шаги:

1. **Подключитесь к серверу**
   ```bash
   ssh user@your-server-ip
   ```

2. **Установите Node.js**
   ```bash
   curl -fsSL https://deb.nodesource.com/setup_18.x | sudo -E bash -
   sudo apt-get install -y nodejs
   ```

3. **Клонируйте репозиторий**
   ```bash
   git clone your-repo-url
   cd igloballanding
   ```

4. **Установите зависимости**
   ```bash
   npm install
   ```

5. **Создайте production билд**
   ```bash
   npm run build
   ```

6. **Установите PM2**
   ```bash
   npm install -g pm2
   ```

7. **Запустите приложение**
   ```bash
   pm2 start npm --name "iglobal-landing" -- start
   pm2 save
   pm2 startup
   ```

8. **Настройте Nginx (опционально)**
   ```nginx
   server {
       listen 80;
       server_name your-domain.com;

       location / {
           proxy_pass http://localhost:3000;
           proxy_http_version 1.1;
           proxy_set_header Upgrade $http_upgrade;
           proxy_set_header Connection 'upgrade';
           proxy_set_header Host $host;
           proxy_cache_bypass $http_upgrade;
       }
   }
   ```

9. **Настройте SSL с Let's Encrypt**
   ```bash
   sudo apt install certbot python3-certbot-nginx
   sudo certbot --nginx -d your-domain.com
   ```

---

### 4. Docker

Для контейнеризации приложения.

#### Создайте Dockerfile:

```dockerfile
FROM node:18-alpine AS deps
WORKDIR /app
COPY package*.json ./
RUN npm ci

FROM node:18-alpine AS builder
WORKDIR /app
COPY --from=deps /app/node_modules ./node_modules
COPY . .
RUN npm run build

FROM node:18-alpine AS runner
WORKDIR /app

ENV NODE_ENV production

RUN addgroup --system --gid 1001 nodejs
RUN adduser --system --uid 1001 nextjs

COPY --from=builder /app/public ./public
COPY --from=builder /app/.next/standalone ./
COPY --from=builder /app/.next/static ./.next/static

USER nextjs

EXPOSE 3000

ENV PORT 3000

CMD ["node", "server.js"]
```

#### docker-compose.yml:

```yaml
version: '3.8'
services:
  web:
    build: .
    ports:
      - "3000:3000"
    environment:
      - NODE_ENV=production
    restart: unless-stopped
```

#### Запуск:

```bash
docker-compose up -d
```

---

## 📊 Перед деплоем

### Чек-лист:

- [ ] Проверьте все ссылки и пути
- [ ] Оптимизируйте изображения
- [ ] Проверьте мета-теги для SEO
- [ ] Настройте Google Analytics (если нужно)
- [ ] Проверьте мобильную версию
- [ ] Протестируйте формы
- [ ] Настройте переменные окружения
- [ ] Проверьте robots.txt и sitemap.xml

### Оптимизация производительности:

```bash
# Проверка производительности
npm run build
npm run start

# Анализ бандла (добавьте в package.json):
npm install @next/bundle-analyzer
```

---

## 🔒 Безопасность

1. **Переменные окружения**
   - Никогда не коммитьте `.env.local`
   - Используйте секреты на платформе деплоя

2. **HTTPS**
   - Всегда используйте SSL сертификат
   - Перенаправляйте HTTP на HTTPS

3. **Headers**
   - Настройте security headers в `next.config.mjs`

---

## 📈 Мониторинг

### Рекомендуемые инструменты:

1. **Vercel Analytics** (для Vercel)
2. **Google Analytics**
3. **Sentry** (для отслеживания ошибок)
4. **LogRocket** (для session replay)

---

## 🔄 CI/CD

### GitHub Actions пример:

```yaml
name: Deploy

on:
  push:
    branches: [ main ]

jobs:
  deploy:
    runs-on: ubuntu-latest
    steps:
      - uses: actions/checkout@v2
      
      - name: Setup Node.js
        uses: actions/setup-node@v2
        with:
          node-version: '18'
      
      - name: Install dependencies
        run: npm ci
      
      - name: Build
        run: npm run build
      
      - name: Deploy to Vercel
        uses: amondnet/vercel-action@v20
        with:
          vercel-token: ${{ secrets.VERCEL_TOKEN }}
          vercel-org-id: ${{ secrets.ORG_ID }}
          vercel-project-id: ${{ secrets.PROJECT_ID }}
```

---

## 🆘 Помощь

Если у вас возникли проблемы с деплоем:

1. Проверьте логи сборки
2. Убедитесь, что все зависимости установлены
3. Проверьте версию Node.js (должна быть 18+)
4. Свяжитесь с поддержкой: info@iglobal.kz

---

**Удачи с деплоем! 🚀**
