FROM node:13-alpine

WORKDIR /home/app

COPY ./app/package.json ./

RUN npm install

COPY ./app ./

CMD ["node", "server.js"]