FROM node:14-alpine

WORKDIR /app

COPY sfc_client/package*.json ./

RUN npm install

COPY sfc_client/. .

RUN npm run build

EXPOSE 5173

CMD ["npm", "start"]
