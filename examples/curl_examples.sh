#!/usr/bin/env bash
# Copy-paste curl examples for PerpSpread's public read-only REST & MCP APIs (no API key required).
set -eu

echo "=== 1. 7-Venue Market Pulse ==="
curl -sS "https://perpspread.com/api/v1/pulse" | cut -c 1-300
echo ""

echo "=== 2. 7-Venue Settlement Calendar & VIP 0 Pre-Screen ==="
curl -sS "https://perpspread.com/api/v1/calendar" | cut -c 1-300
echo ""

echo "=== 3. Top Cross-Venue Funding Spreads ==="
curl -sS "https://perpspread.com/api/v1/spreads?limit=5" | cut -c 1-300
echo ""

echo "=== 4. Streamable HTTP MCP: tools/list ==="
curl -sS -X POST "https://perpspread.com/api/mcp" \
  -H "content-type: application/json" \
  -d '{"jsonrpc":"2.0","id":1,"method":"tools/list"}' | cut -c 1-300
echo ""
