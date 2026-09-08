FROM node:lts-alpine

RUN mkdir /back
COPY . /back

WORKDIR  /back

RUN chmod +x config.sh

ENTRYPOINT ["./config.sh"]
