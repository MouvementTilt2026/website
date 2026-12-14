# Image de développement uniquement : la production est statique (GitHub Pages).
FROM node:26-bookworm-slim
# Le volume node_modules hérite de ce propriétaire.
RUN mkdir -p /app/node_modules && chown -R node:node /app
USER node
WORKDIR /app
