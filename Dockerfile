FROM node:26-bookworm-slim
# The node_modules volume inherits this ownership.
RUN mkdir -p /app/node_modules && chown -R node:node /app
USER node
WORKDIR /app
