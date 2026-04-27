FROM wordpress:6.4-php8.2-apache

RUN apt-get update && apt-get install -y \
    curl \
    default-mysql-client \
    && rm -rf /var/lib/apt/lists/*

# HABILITA MOD_REWRITE - essencial para REST API funcionar
RUN a2enmod rewrite

RUN curl -O https://raw.githubusercontent.com/wp-cli/builds/gh-pages/phar/wp-cli.phar \
    && chmod +x wp-cli.phar \
    && mv wp-cli.phar /usr/local/bin/wp

# Copia plugin com correcao de line ending
COPY wp-content/plugins/crud-usuarios/crud-usuarios.php /tmp/crud-usuarios.php
RUN sed -i 's/\r$//' /tmp/crud-usuarios.php \
    && mkdir -p /var/www/html/wp-content/plugins/crud-usuarios \
    && cp /tmp/crud-usuarios.php /var/www/html/wp-content/plugins/crud-usuarios/crud-usuarios.php

# Cria o .htaccess correto do WordPress
RUN echo '<IfModule mod_rewrite.c>\n\
RewriteEngine On\n\
RewriteBase /\n\
RewriteRule ^index\.php$ - [L]\n\
RewriteCond %{REQUEST_FILENAME} !-f\n\
RewriteCond %{REQUEST_FILENAME} !-d\n\
RewriteRule . /index.php [L]\n\
</IfModule>' > /var/www/html/.htaccess

RUN chown -R www-data:www-data /var/www/html