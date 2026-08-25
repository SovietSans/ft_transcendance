FROM node:lts-alpine

COPY ./ /app/

WORKDIR /app

RUN yarn install

EXPOSE 5173

CMD ["yarn", "dev", "--host", "0.0.0.0"]
