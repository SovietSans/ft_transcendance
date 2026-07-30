FROM node:lts-alpine

RUN mkdir back
COPY . /back

WORKDIR  /back

RUN  chmod 777 config.sh

ENTRYPOINT ["./config.sh"]
