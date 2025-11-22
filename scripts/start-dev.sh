#!/usr/bin/env bash
# start-dev.sh - start backend, bot and frontend in dev mode (assumes you run this from project root)

echo "Starting backend..."
( cd backend && npm install && npm run dev ) &

echo "Starting bot..."
( cd bot && npm install && npm start ) &

echo "Starting frontend (if using vite/react-scripts)..."
# adjust for your frontend start script
( cd frontend && npm install && npm start ) &

wait

