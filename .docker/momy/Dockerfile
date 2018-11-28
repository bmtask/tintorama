FROM node:8.12.0-alpine

RUN apk update && apk upgrade && \
    apk add --no-cache bash git openssh

RUN git clone https://github.com/cognitom/momy.git

RUN cd momy && npm install && npm link

COPY momyfile.json .

CMD momy --config momyfile.json --import