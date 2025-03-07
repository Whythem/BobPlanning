# Utilisation de l'image Node.js officielle
FROM node:latest

# Définition du répertoire de travail
WORKDIR /usr/src/app

# Copie des fichiers package.json et package-lock.json
COPY package*.json ./

# Installation des dépendances
RUN node -v && npm -v
RUN npm i
RUN rm dist -rf
RUN mkdir -p /usr/src/app/logs/ && npm run build --verbose || cp /root/.npm/_logs/*.log /usr/src/app/logs/

# Exposition du port de l'application
EXPOSE 3000

# Commande pour démarrer l'application
CMD ["npm", "start"]