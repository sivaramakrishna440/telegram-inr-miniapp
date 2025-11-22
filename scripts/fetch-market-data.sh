#!/usr/bin/env bash
# fetch-market-data.sh - simple demo to fetch market data (useful for StockSense)
API=${MARKET_API:-https://api.coingecko.com/api/v3/simple/price?ids=bitcoin%2Cethereum&vs_currencies=inr}
curl -s "$API" | jq .

