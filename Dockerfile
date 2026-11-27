FROM nginx:alpine
COPY . /usr/share/nginx/html
RUN printf 'server {\n\
    listen 80;\n\
    location / {\n\
        root /usr/share/nginx/html;\n\
        index index.html;\n\
    }\n\
    location /api/ {\n\
        proxy_pass http://backend:8080/api/;\n\
    }\n\
}\n' > /etc/nginx/conf.d/default.conf