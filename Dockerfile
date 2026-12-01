# Stage 1: Build the React + Vite frontend
FROM node:20-bookworm-slim AS client-builder
WORKDIR /app

COPY client/package*.json ./client/
RUN npm ci --prefix client

COPY client ./client
RUN npm run build --prefix client

# Stage 2: Unified runtime with Node.js API + Python FastAPI AI Optimizer + Static Frontend
FROM node:20-bookworm-slim
WORKDIR /app

RUN apt-get update \
  && apt-get install -y --no-install-recommends python3 python3-venv \
  && rm -rf /var/lib/apt/lists/*

COPY python_service/requirements.txt ./python_service/
RUN python3 -m venv /opt/venv \
  && /opt/venv/bin/pip install --no-cache-dir -r python_service/requirements.txt

COPY server/package*.json ./server/
RUN npm ci --omit=dev --prefix server

COPY package.json ./
COPY server ./server
COPY python_service ./python_service
COPY --from=client-builder /app/client/dist ./client/dist

ENV NODE_ENV=production \
    PORT=7860 \
    PYTHON_OPTIMIZER_URL=http://127.0.0.1:8000

EXPOSE 7860

CMD ["sh", "-c", "/opt/venv/bin/uvicorn python_service.main:app --host 127.0.0.1 --port 8000 & exec node server/src/index.js"]
