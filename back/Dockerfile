FROM node:22-alpine

ARG USER

RUN apk add openssl

WORKDIR /back

COPY package*.json ./

RUN openssl req -x509 -nodes -out /cert.crt -keyout /cert.key -subj "/C=FR/ST=IDF/L=Paris/O=42/OU=42/CN=ft_casino.backend.fr/UID=${USER}"

RUN npm ci --include=dev

COPY . .

RUN chmod +x config.sh

ENTRYPOINT ["./config.sh"]