FROM node:23-alpine3.20

WORKDIR /app

COPY package.json ./
COPY tsconfig.json ./
COPY drizzle.config.ts ./
COPY src ./src

RUN ls -a
RUN npm i && npm i -g nodemon

EXPOSE 4000

CMD ["sh", "-c", "npm run db:seed && npm run dev"]

