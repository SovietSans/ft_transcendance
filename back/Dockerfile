FROM node:lts-alpine

WORKDIR /back

COPY package*.json ./

RUN npm ci --include=dev

COPY . .

RUN chmod +x config.sh

ENTRYPOINT ["./config.sh"]