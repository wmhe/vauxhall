FROM node:lts as build
WORKDIR /app
COPY package.json package-lock.json ./
RUN --mount=type=cache,target=/root/.npm npm install
COPY . .
EXPOSE 4200
CMD ["npm", "run", "start", "--", "--host"]
