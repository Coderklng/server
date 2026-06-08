# 1. Node ka official image use karenge
FROM node:18-alpine

# 2. Container ke andar ka working directory set kiya
WORKDIR /app

# 3. Pehle package files copy karenge (Isse baar-baar build fast hota hai - Docker Caching)
COPY package*.json ./

# 4. Saare dependencies install karenge
RUN npm install

# 5. Baaki ka saara code copy karenge
COPY . .

# 6. Container ka port expose kiya
EXPOSE 5000

# 7. Server start karne ka command
CMD ["node", "server.js"]