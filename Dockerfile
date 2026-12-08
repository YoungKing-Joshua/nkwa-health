# Public demo image for Vercel (container-backed Function, FrankenPHP).
# See DEPLOY.md. The image holds no secrets: APP_KEY etc. are injected by Vercel at runtime.

# ---- base: FrankenPHP + the PHP extensions the app needs -------------------------------------
FROM dunglas/frankenphp:1-php8.4-bookworm AS base
RUN cp "$PHP_INI_DIR/php.ini-production" "$PHP_INI_DIR/php.ini" \
    && printf 'log_errors=On\nerror_log=/dev/stderr\nmemory_limit=256M\n' > "$PHP_INI_DIR/conf.d/zz-demo.ini"
RUN install-php-extensions intl zip pdo_sqlite
WORKDIR /app

# ---- build: PHP deps, then the Vite/Tailwind assets (needs PHP for Wayfinder route generation) --
FROM base AS build
COPY --from=composer:2 /usr/bin/composer /usr/bin/composer
COPY --from=node:22-bookworm-slim /usr/local/bin/node /usr/local/bin/node
COPY --from=node:22-bookworm-slim /usr/local/lib/node_modules /usr/local/lib/node_modules
RUN ln -s /usr/local/lib/node_modules/npm/bin/npm-cli.js /usr/local/bin/npm

# Dev dependencies stay in: the demo seeder uses the Faker library.
COPY composer.json composer.lock ./
RUN composer install --no-interaction --no-progress --no-scripts --prefer-dist

COPY package.json package-lock.json ./
RUN npm ci --no-audit --no-fund

COPY . .
RUN mkdir -p storage/framework/cache storage/framework/sessions storage/framework/views storage/logs bootstrap/cache \
    && composer dump-autoload --optimize --no-interaction
# A throwaway key, used only while building; the real APP_KEY comes from Vercel at runtime.
RUN export APP_KEY="base64:$(head -c 32 /dev/urandom | base64)" \
    && php artisan package:discover --ansi \
    && npm run build \
    && rm -rf node_modules

# ---- runtime ---------------------------------------------------------------------------------
FROM base AS runtime
COPY --from=build --chown=www-data:www-data /app /app
COPY Caddyfile /etc/frankenphp/Caddyfile
COPY --chmod=755 docker/start.sh /usr/local/bin/start-demo
RUN setcap CAP_NET_BIND_SERVICE=+eip /usr/local/bin/frankenphp \
    && chown -R www-data:www-data /config/caddy /data/caddy

ENV PORT=80 \
    APP_ENV=production \
    APP_DEBUG=false \
    APP_DEMO=true \
    LOG_CHANNEL=stderr \
    LOG_LEVEL=warning \
    SESSION_DRIVER=cookie \
    SESSION_SECURE_COOKIE=true \
    CACHE_STORE=array \
    QUEUE_CONNECTION=sync \
    MAIL_MAILER=log \
    DB_CONNECTION=sqlite \
    DB_DATABASE=/tmp/nkwa-demo.sqlite \
    TRUSTED_PROXIES=*

USER www-data
CMD ["start-demo"]