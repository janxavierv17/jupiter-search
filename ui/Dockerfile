FROM node:23-alpine3.20

WORKDIR /app

COPY package.json package-lock.json* ./

RUN npm i

COPY . .

EXPOSE 5173 6006

CMD ["npm", "run", "start"]
