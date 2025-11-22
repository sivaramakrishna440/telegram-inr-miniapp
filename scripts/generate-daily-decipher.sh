#!/usr/bin/env bash
# trigger daily decipher generation via backend endpoint (for admin or cron)
API=${BACKEND_API:-http://localhost:4000/api}
# This endpoint is part of backend cron; here we call a protected endpoint for generation if exists
curl -X POST "${API}/daily/generate" -H "Content-Type: application/json" -d '{}' || echo "Manual call failed - backend may generate automatically via cron"

