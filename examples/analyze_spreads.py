#!/usr/bin/env python3
"""
Quick analysis of the daily-updated 7-venue funding-rate spread CSV.
Works directly against the live GitHub Raw CSV or local data/latest-funding-spreads.csv.

Usage:
    python3 examples/analyze_spreads.py
"""

import csv
import urllib.request
from pathlib import Path

RAW_URL = (
    "https://raw.githubusercontent.com/perpspread/"
    "awesome-funding-rate-arbitrage/main/data/latest-funding-spreads.csv"
)
LOCAL_PATH = Path(__file__).resolve().parent.parent / "data" / "latest-funding-spreads.csv"


def load_rows():
    if LOCAL_PATH.exists():
        with LOCAL_PATH.open("r", encoding="utf-8", newline="") as f:
            return list(csv.DictReader(f))
    with urllib.request.urlopen(RAW_URL, timeout=15) as resp:
        text = resp.read().decode("utf-8")
        return list(csv.DictReader(text.splitlines()))


def main():
    rows = load_rows()
    # Filter for same-cadence pairs with >= $5M min 24h leg volume and <= 48h VIP 0 breakeven
    screened = [
        r
        for r in rows
        if r.get("cross_cadence") == "false"
        and float(r["min_vol_24h_usd"]) >= 5_000_000
        and float(r["breakeven_hours"]) <= 48.0
    ]
    screened.sort(key=lambda r: float(r["est_net_7d_usd_10k"]), reverse=True)

    print(f"Loaded {len(rows)} qualifying VIP 0 pairs ({len(screened)} same-cadence, >=$5M leg vol, <=48h breakeven)")
    print(f"{'Symbol':<8} {'Long -> Short':<24} {'APR %':>8} {'BE (h)':>8} {'7D $10k':>10} {'MinVol $M':>10}")
    print("-" * 74)
    for r in screened[:10]:
        pair = f"{r['long_venue']} -> {r['short_venue']}"
        vol_m = float(r["min_vol_24h_usd"]) / 1e6
        print(
            f"{r['symbol']:<8} {pair:<24} {float(r['spread_apr_pct']):>8.1f} "
            f"{float(r['breakeven_hours']):>8.1f} {float(r['est_net_7d_usd_10k']):>10.2f} {vol_m:>10.1f}"
        )


if __name__ == "__main__":
    main()
