#!/usr/bin/env bash
# deploy.sh - placeholder deployment script (customize for your infra)
# Example: build frontend, copy to server, restart services

echo "Building frontend..."
( cd frontend && npm run build )

echo "Stopping services (placeholder)..."
# systemctl or docker commands go here

echo "Copying files to server (placeholder)"
# scp/build pipeline steps

echo "Restarting services..."
# systemctl start inr-backend etc.

echo "Deploy finished (customize deploy.sh for your environment)."

