# Awesome Funding Rate Arbitrage & 7-Venue Open Dataset (Live + 90-Day Settled Backtest)

[![Daily Snapshot](https://github.com/perpspread/awesome-funding-rate-arbitrage/actions/workflows/daily-funding-update.yml/badge.svg)](https://github.com/perpspread/awesome-funding-rate-arbitrage/actions/workflows/daily-funding-update.yml)
[![License: MIT](https://img.shields.io/badge/License-MIT-blue.svg)](LICENSE)
[![90D Backtest: 29,328 Settled Prints](https://img.shields.io/badge/90D%20Backtest-29%2C328%20Settled%20Prints%20(CSV%20%2B%20Parquet)-green.svg)](data/perpspread-90d-majors-settled-funding.parquet)
[![Fee Baseline: Standard VIP 0](https://img.shields.io/badge/Fee%20Baseline-Standard%20VIP%200%20(0%25%20Rebate)-blue.svg)](https://perpspread.com/methodology)
[![Open Live Google Sheet (No Login Required)](https://img.shields.io/badge/Google%20Sheets-Open%20Live%20Sheet%20(No%20Login%20Required)%20%E2%86%97-16a34a?logo=googlesheets&logoColor=white)](https://docs.google.com/spreadsheets/d/10GHOKeWZ3bsYpGSHztES9U9n36D-L9MDoMPKcgqIZNc/edit?usp=sharing)

> ### 📊 **[Open Live Google Sheet (No Login Required) ↗](https://docs.google.com/spreadsheets/d/10GHOKeWZ3bsYpGSHztES9U9n36D-L9MDoMPKcgqIZNc/edit?usp=sharing)** &nbsp;|&nbsp; **[Make a Copy ↗](https://docs.google.com/spreadsheets/d/10GHOKeWZ3bsYpGSHztES9U9n36D-L9MDoMPKcgqIZNc/copy)**
> Instant anonymous read-only access (0 login wall, 0 `#REF!`, synced daily): **5 Tabs · 170 Standard VIP 0 live formulas · daily 7-venue live funding spreads · major liquid benchmarks (`BTC`/`ETH`/`SOL`/`HYPE`/`XRP`/`BNB`/`SUI`/`DOGE`)**.

Open, daily-updated perpetual futures funding-rate carry dataset, **Day-1 90-day real settled historical backtest dataset (`29,328` settled prints in CSV + Snappy Parquet)**, live Google Sheets `=IMPORTDATA` CSV feeds, **170-formula 7-venue carry breakeven workbook**, runnable Python / Jupyter / TypeScript / curl / MCP examples, and curated quant research directory — **100% aligned across all 7 live venues: Binance, OKX, Bybit, Bitget, Gate.io, Hyperliquid, and Aster**.

- **Live Multi-Venue Funding Radar & Calendar**: [https://perpspread.com/funding-rate-calendar](https://perpspread.com/funding-rate-calendar)
- **Fee, L2 Slippage & Breakeven Methodology**: [https://perpspread.com/methodology](https://perpspread.com/methodology)
- **Live Funding Spread Screener**: [https://perpspread.com](https://perpspread.com)

> **Scenario / Simulation / Audit Notice**: All tables, CSVs, Parquet datasets, and spreadsheets in this repository use a neutral **Standard VIP 0** fee baseline (`0%` fee rebate by default) and represent historical backtests or pre-screen scenario audits — **not** guaranteed yields, live execution quotes, or "risk-free arbitrage." Funding rates can invert rapidly, cross-exchange basis can widen during volatility, and isolated margin liquidation risk must always be audited leg-by-leg before sizing capital.

---

## Contents

- [Day-1 90-Day Real Settled Backtest Dataset (29,328 Prints · CSV + Parquet)](#day-1-90-day-real-settled-backtest-dataset-29328-prints--csv--parquet)
- [Live Google Sheets & Python One-Liners](#live-google-sheets--python-one-liners-auto-updated-daily-at-0800-utc)
- [Live Daily Snapshot](#live-daily-snapshot)
- [Included 170-Formula 7-Venue Carry & Basis-Exit Workbook](#included-170-formula-7-venue-carry--basis-exit-workbook-workbook)
- [Runnable Code Examples (Jupyter, Python, TypeScript, curl, MCP)](#runnable-code-examples-jupyter-python-typescript-curl-mcp)
- [7-Venue Official APIs & Standard VIP 0 Reference](#7-venue-official-apis--standard-vip-0-reference)
- [Open On-Chain Analytics (Dune)](#open-on-chain-analytics-dune)
- [Academic Papers & Perpetual Microstructure Research](#academic-papers--perpetual-microstructure-research)
- [Open-Source Quant, Execution & Exchange SDKs](#open-source-quant-execution--exchange-sdks)
- [Market Data, Oracles & Agent Protocols](#market-data-oracles--agent-protocols)
- [Contributing & License](#contributing--license)

---

## Day-1 90-Day Real Settled Backtest Dataset (29,328 Prints · CSV + Parquet)

Run real carry backtests, drawdown simulations, and cadence-normalized cross-venue spread studies immediately — **zero interpolated or fabricated rows**:

| File | Format | Contents |
|---|---|---|
| [`data/perpspread-90d-majors-settled-funding.parquet`](data/perpspread-90d-majors-settled-funding.parquet) | Apache Parquet (Snappy) | **29,328 real settled funding prints** across 8 majors (`BTC`, `ETH`, `SOL`, `HYPE`, `XRP`, `BNB`, `SUI`, `DOGE`) × 7 live venues (`585 KB`, `< 1e-12` parity with CSV) |
| [`data/perpspread-90d-majors-settled-funding.csv`](data/perpspread-90d-majors-settled-funding.csv) | RFC-4180 CSV | Complete 29,328-row UTF-8 CSV (`11` columns: `venue`, `symbol`, `contract_symbol`, `settled_at_utc`, `settled_ts_ms`, `interval_hours`, `funding_rate`, `funding_rate_bps`, `annualized_rate`, `annualized_pct`, `source_endpoint`) |
| [`data/perpspread-90d-coverage-summary.csv`](data/perpspread-90d-coverage-summary.csv) | RFC-4180 CSV | Per-pair coverage ledger across all 56 `(venue, symbol)` pairs (`48 complete_90d + 8 api_capped`) |
| [`data/perpspread-90d-coverage-manifest.json`](data/perpspread-90d-coverage-manifest.json) | JSON | Machine-readable provenance, endpoints, and exact UTC coverage windows |

### Transparent Venue Coverage (`2026-09-08` → `2026-12-07` · Zero Fabrication)

| Venue | Majors | Observed Cadence | Settled Rows | Coverage Status | Provenance Notes |
|---|---:|---|---:|---|---|
| **Binance** | 8 | `8h` (7 majors), `4h` (`HYPE`) | 2,430 | `complete_90d` (8/8) | Official Binance Vision monthly funding archives + public settled tail |
| **OKX** | 8 | `8h` (8/8) | 2,160 | `complete_90d` (8/8) | Direct OKX v5 public funding-rate-history pagination |
| **Bybit** | 8 | `8h` (8/8) | 168 | **`api_capped` (7d, 8/8)** | Direct `api.bybit.com` returned CloudFront HTTP 403 from build egress IP; transparently fell back to PerpSpread public settled API (`7d`, 21 prints/pair, zero backfilled rows) |
| **Bitget** | 8 | `8h` (7 majors), `4h` (`HYPE`) | 2,430 | `complete_90d` (8/8) | Direct Bitget v2 mix funding history pagination |
| **Gate.io** | 8 | `8h` (7 majors), `4h` (`HYPE`) | 2,430 | `complete_90d` (8/8) | Direct Gate.io v4 USDT perpetual funding history |
| **Hyperliquid** | 8 | `1h` native (8/8) | 17,280 | `complete_90d` (8/8) | Direct Hyperliquid `fundingHistory` (2,160 hourly prints/major) |
| **Aster** | 8 | `8h` (7 majors), `4h` (`HYPE`) | 2,430 | `complete_90d` (8/8) | Direct Aster `fapi/v1/fundingRate` ascending pagination |

```python
import pyarrow.parquet as pq

table = pq.read_table("data/perpspread-90d-majors-settled-funding.parquet")
print(table.num_rows, table.schema.names)  # 29328 rows
```

---

## Live Google Sheets & Python One-Liners (Auto-Updated Daily at 08:00 UTC)

### 1. Google Sheets (Instant Live Sheet or `=IMPORTDATA`)
Open the pre-built, daily-synced 5-tab workbook directly with zero login: **[Open Live Google Sheet (No Login Required) ↗](https://docs.google.com/spreadsheets/d/10GHOKeWZ3bsYpGSHztES9U9n36D-L9MDoMPKcgqIZNc/edit?usp=sharing)** · **[Make a Copy ↗](https://docs.google.com/spreadsheets/d/10GHOKeWZ3bsYpGSHztES9U9n36D-L9MDoMPKcgqIZNc/copy)**

Or open a blank sheet (`sheets.new`) and paste into cell `A1` for the mega-cap benchmark table (`BTC`, `ETH`, `SOL`, `HYPE`, `XRP`, `BNB`, `SUI`, `DOGE`):

```excel
=IMPORTDATA("https://raw.githubusercontent.com/perpspread/awesome-funding-rate-arbitrage/main/data/major-benchmarks.csv")
```

Paste into a second tab (`A1`) for the full qualifying 7-venue funding spread table:

```excel
=IMPORTDATA("https://raw.githubusercontent.com/perpspread/awesome-funding-rate-arbitrage/main/data/latest-funding-spreads.csv")
```

Paste into a third tab (`A1`) for the 7-venue volume & settlement cadence summary (or `data/perpspread-90d-coverage-summary.csv` for the 56-pair historical coverage table):

```excel
=IMPORTDATA("https://raw.githubusercontent.com/perpspread/awesome-funding-rate-arbitrage/main/data/latest-venue-pulse.csv")
```

### 2. Python (`pandas`)
```python
import pandas as pd

url = "https://raw.githubusercontent.com/perpspread/awesome-funding-rate-arbitrage/main/data/latest-funding-spreads.csv"
df = pd.read_csv(url)
same_cadence = df[(df["cross_cadence"] == False) & (df["min_vol_24h_usd"] >= 5_000_000)]
print(same_cadence[["symbol", "long_venue", "short_venue", "spread_apr_pct", "breakeven_hours", "est_net_7d_usd_10k"]].head(10))
```

Rolling monthly historical daily snapshots are archived openly under [`data/daily-history/`](data/daily-history/).

---

## Live Daily Snapshot

<!-- AUTO-SNAPSHOT:START -->
> **Last Automated Snapshot (UTC)**: `2026-12-21T17:39:27.986Z` · **Fee Baseline**: Standard VIP 0 (0% rebate default) · **Reference Size**: $10,000 total ($5,000/leg)
> **Market Pulse**: 591 cross-venue symbols (2957 legs) · 75.1% positive funding · BTC avg `4.39%` · ETH avg `4.35%` · SOL avg `0.06%` · Liquid executable pairs: **54** (median APR `19.22%`, median breakeven `5.8d`)

### 1. Major Liquid Benchmarks (BTC, ETH, SOL & Mega-Cap Perpetuals)

_Deep-book benchmark pairs evaluated on neutral Standard VIP 0 taker fees + estimated L2 slippage. Live spread APRs on mega-caps are typically modest (`10%–30%`) and serve as the institutional baseline before evaluating mid-cap opportunities. Full CSV: [`data/major-benchmarks.csv`](data/major-benchmarks.csv)._

| Symbol | Long → Short | Cadence | Spread APR | 24h Avg APR | Entry Basis | Est. Slippage | VIP 0 Breakeven | Min 24h Leg Vol | Quality |
|---|---|---|---:|---:|---:|---:|---:|---:|---|
| [**BTC**](https://perpspread.com/funding/btc) | Bybit → Hyperliquid | 8h / 1h* | 11.4% | 10.7% | 0.029% | 2 bps | 7.7d | $3.08B | `solid` |
| [**ETH**](https://perpspread.com/funding/eth) | OKX → Hyperliquid | 8h / 1h* | 10.4% | 14.8% | -0.008% | 2 bps | 8.1d | $626.1M | `solid` |
| [**SOL**](https://perpspread.com/funding/sol) | Bybit → Hyperliquid | 8h / 1h* | 15.1% | 16.6% | 0.004% | 2 bps | 5.8d | $111.3M | `solid` |
| [**HYPE**](https://perpspread.com/funding/hype) | Bybit → Aster | 8h / 4h* | 15.1% | 10.6% | 0.011% | 4 bps | 6.3d | $18.8M | `solid` |
| [**XRP**](https://perpspread.com/funding/xrp) | Bybit → Hyperliquid | 8h / 1h* | 28.4% | 19.7% | 0.003% | 4 bps | 3.6d | $23.9M | `solid` |
| [**BNB**](https://perpspread.com/funding/bnb) | Bybit → Gate.io | 8h / 8h | 17.5% | 24.6% | 0.025% | 4 bps | 6.0d | $20.2M | `solid` |
| [**SUI**](https://perpspread.com/funding/sui) | Binance → Aster | 8h / 8h | 17.6% | 11.0% | -0.019% | 25 bps | 13.9d | $327K | `low_liq` |
| [**DOGE**](https://perpspread.com/funding/doge) | Bybit → Binance | 8h / 8h | 13.0% | 14.4% | 0.007% | 2 bps | 7.0d | $54.3M | `solid` |

### 2. Top 15 Executable Liquid Spreads (Min 24h Leg Vol >= $5M, Sorted by Liquidity Depth)

_Filtered to pairs clearing Standard VIP 0 taker + estimated L2 slippage friction (`yieldWithheld = false`) and ranked by **minimum 24h leg volume** first so deep-liquidity pairs appear ahead of thin tail spikes. Live funding rates and depth change continuously — verify L2 orderbook capacity & isolated margin cushion on PerpSpread before sizing capital._

| # | Symbol | Long → Short | Cadence | Min 24h Leg Vol | Spread APR | Friction (Leg) | Est. Breakeven | 7D Scenario ($10k) |
|---:|---|---|---|---:|---:|---:|---:|---:|
| 1 | [**XAU**](https://perpspread.com/funding/xau) | Gate.io → Bitget | 4h / 4h | **$277.3M** | 19.7% | 26 bps | 115.6h | $5.90 |
| 2 | [**ONDO**](https://perpspread.com/funding/ondo) | Gate.io → OKX | 4h / 8h* | **$66.8M** | 63.1% | 24 bps | 33.3h | $48.54 |
| 3 | [**BTW**](https://perpspread.com/funding/btw) | Gate.io → Bybit | 4h / 1h* | **$56.6M** | 803.7% | 25 bps | 2.7h | $758.21 |
| 4 | [**JELLYJELLY**](https://perpspread.com/funding/jellyjelly) | Binance → Bybit | 4h / 4h | **$24.7M** | 359.5% | 29 bps | 7.1h | $330.27 |
| 5 | [**XRP**](https://perpspread.com/funding/xrp) | Bybit → Hyperliquid | 8h / 1h* | **$23.9M** | 28.4% | 28 bps | 86.3h | $13.24 |
| 6 | [**INIT**](https://perpspread.com/funding/init) | Hyperliquid → OKX | 1h / 4h* | **$12.4M** | 4674.1% | 27 bps | 0.5h | $4468.54 |
| 7 | [**STRK**](https://perpspread.com/funding/strk) | Gate.io → OKX | 4h / 4h | **$11.7M** | 23.5% | 28 bps | 104.4h | $8.52 |
| 8 | [**SKYAI**](https://perpspread.com/funding/skyai) | Gate.io → Aster | 4h / 4h | **$10.7M** | 22.0% | 25 bps | 99.4h | $8.63 |
| 9 | [**XLM**](https://perpspread.com/funding/xlm) | Binance → Bybit | 8h / 8h | **$10.5M** | 44.4% | 29 bps | 57.2h | $28.06 |
| 10 | [**FRAX**](https://perpspread.com/funding/frax) | Gate.io → Bitget | 4h / 4h | **$9.9M** | 35.0% | 30 bps | 75.0h | $18.58 |
| 11 | [**CYS**](https://perpspread.com/funding/cys) | Bybit → Binance | 4h / 4h | **$8.8M** | 42.0% | 29 bps | 60.5h | $25.74 |
| 12 | [**MMT**](https://perpspread.com/funding/mmt) | Gate.io → OKX | 8h / 4h* | **$8.2M** | 113.1% | 28 bps | 21.7h | $94.41 |
| 13 | [**APR**](https://perpspread.com/funding/apr) | Binance → OKX | 4h / 4h | **$6.9M** | 87.8% | 28 bps | 27.9h | $70.18 |
| 14 | [**TRUMP**](https://perpspread.com/funding/trump) | OKX → Gate.io | 4h / 4h | **$6.4M** | 42.0% | 28 bps | 58.5h | $26.24 |
| 15 | [**KAT**](https://perpspread.com/funding/kat) | Bybit → Bitget | 1h / 1h | **$6.3M** | 1370.3% | 31 bps | 2.0h | $1298.45 |

_`*` Cross-cadence pair (long and short legs settle on different funding intervals). Full qualifying dataset (`>= $1M` leg volume): [`data/latest-funding-spreads.csv`](data/latest-funding-spreads.csv)._

### 3. 7-Venue Settlement Schedule & Live Market Pulse

| Venue | Type | Active Contracts | Median APR | Positive Legs | 24h Volume | Dominant Cadence | Major 8h Cliffs (UTC) |
|---|---|---:|---:|---:|---:|---|---|
| **OKX** | CEX | 304 | 10.95% | 62.2% | $16.44B | 4h | 00:00 / 08:00 / 16:00 (plus 4h/1h contracts) |
| **Binance** | CEX | 545 | 10.95% | 71.9% | $31.26B | 4h | 00:00 / 08:00 / 16:00 (plus 4h/1h contracts) |
| **Bybit** | CEX | 498 | 10.95% | 83.3% | $9.34B | 4h | 00:00 / 08:00 / 16:00 (plus 4h/1h contracts) |
| **Bitget** | CEX | 480 | 10.95% | 79.0% | $4.81B | 4h | 00:00 / 08:00 / 16:00 (plus 4h/1h contracts) |
| **Gate.io** | CEX | 528 | 10.95% | 73.9% | $9.29B | 4h | 00:00 / 08:00 / 16:00 (plus 4h/1h contracts) |
| **Hyperliquid** | DEX | 177 | 10.95% | 75.1% | $4.53B | 1h | Hourly (every :00 UTC) |
| **Aster** | DEX | 425 | 10.95% | 75.8% | $1.12B | 4h | 00:00 / 08:00 / 16:00 (plus 4h/1h contracts) |
<!-- AUTO-SNAPSHOT:END -->

---

## Included 170-Formula 7-Venue Carry & Basis-Exit Workbook (`workbook/`)

This repository bundles the open-source multi-tab **PerpSpread 7-Venue Perpetual Funding Carry Audit Workbook (`v1.1.0`, MIT)** — **100% unified across all 7 live venues (`Binance`, `OKX`, `Bybit`, `Bitget`, `Gate.io`, `Hyperliquid`, `Aster`)** and seeded from real `2026-12-07T08:00:00Z` settled funding prints reconciling 1:1 with the 90-day historical dataset:

| File | Description |
|---|---|
| [`workbook/perpspread-7venue-carry-audit.xlsx`](workbook/perpspread-7venue-carry-audit.xlsx) | 3-tab Excel / Google Sheets workbook with **170 live formulas** (`INDEX/MATCH` VIP 0 fee lookups, 4-leg fee + L2 slippage breakeven hours, isolated-margin liquidation safety cushion, and `-25` to `+25 bps` exit-basis sensitivity matrix) |
| [`workbook/7venue-carry-audit.csv`](workbook/7venue-carry-audit.csv) | Main 8-major scenario audit tab CSV (`BTC`, `ETH`, `SOL`, `HYPE`, `XRP`, `BNB`, `SUI`, `DOGE`) |
| [`workbook/venue-specs-vip0.csv`](workbook/venue-specs-vip0.csv) | Neutral Standard VIP 0 maker/taker & maintenance-margin reference schedule for all 7 live venues (`Binance`, `OKX`, `Bybit`, `Bitget`, `Gate.io`, `Hyperliquid`, `Aster`) |
| [`workbook/basis-exit-scenarios.csv`](workbook/basis-exit-scenarios.csv) | Exit-basis sensitivity scenarios (`-25`, `-10`, `0`, `+10`, `+25 bps`) |
| [`workbook/README.md`](workbook/README.md) | Full formula breakdown and 1-click Google Sheets / Excel import instructions |

---

## Runnable Code Examples (Jupyter, Python, TypeScript, curl, MCP)

All scripts under [`examples/`](examples/) run out of the box with zero API keys:

| Script | Language | Purpose |
|---|---|---|
| [`examples/quickstart_funding_audit.ipynb`](examples/quickstart_funding_audit.ipynb) | Jupyter Notebook (Python) | 1-click quant & Kaggle notebook loading the 29,328-row 90d Parquet/CSV backtest + live spreads + `±25 bps` exit-basis matrix |
| [`examples/analyze_spreads.py`](examples/analyze_spreads.py) | Python 3 (stdlib) | Reads live `latest-funding-spreads.csv` and screens same-cadence pairs with `>=$5M` leg volume and `<=48h` VIP 0 breakeven |
| [`examples/fetch_mcp.ts`](examples/fetch_mcp.ts) | TypeScript (Node 22+) | Lists PerpSpread Streamable HTTP MCP tools and queries live `get_funding_calendar` |
| [`examples/curl_examples.sh`](examples/curl_examples.sh) | Bash / `curl` | Tests `/api/v1/pulse`, `/api/v1/calendar`, `/api/v1/spreads`, and `/api/mcp` |

### Public Read-Only REST Endpoints
- `GET https://perpspread.com/api/v1/pulse` — 7-venue market pulse, median APRs, liquid executable summary, and quality tags (`cash_cow`, `solid`, `low_liq`, `pulse_trap`, `basis_drag`)
- `GET https://perpspread.com/api/v1/calendar` — 7-venue settlement schedule, 8h cliff windows, and VIP 0 pre-screened opportunities
- `GET https://perpspread.com/api/v1/spreads?limit=25` — Top cross-venue spreads with venue-level funding breakdown

### Streamable HTTP MCP Server (`https://perpspread.com/api/mcp`)
6 read-only tools for Claude, Cursor, Windsurf, and custom quant agents (`get_top_funding_spreads`, `get_symbol_funding_breakdown`, `audit_orderbook_slippage`, `get_research_screen`, `get_frozen_audit_evidence`, `get_funding_calendar`):

```bash
curl -sS -X POST https://perpspread.com/api/mcp \
  -H "content-type: application/json" \
  -d '{"jsonrpc":"2.0","id":1,"method":"tools/call","params":{"name":"get_funding_calendar","arguments":{}}}'
```

---

## 7-Venue Official APIs & Standard VIP 0 Reference

Always verify current venue fee tiers and per-contract funding intervals directly with each exchange before trading:

| Venue | Type | Standard VIP 0 Maker / Taker | Funding Cadence | Official Docs / SDK Reference |
|---|---|---:|---|---|
| **Binance** | CEX | 2.0 / 5.0 bps | 8h default (4h / 1h dynamic contracts) | [Binance Python Connector](https://github.com/binance/binance-connector-python) |
| **OKX** | CEX | 2.0 / 5.0 bps | 8h default (4h / 1h dynamic contracts) | [OKX Official Python SDK](https://github.com/okxapi/python-okx) |
| **Bybit** | CEX | 2.0 / 5.5 bps | 8h default (4h / 1h dynamic contracts) | [Bybit v5 Funding History Docs](https://bybit-exchange.github.io/docs/v5/market/history-fund-rate) · [pybit](https://github.com/bybit-exchange/pybit) |
| **Bitget** | CEX | 2.0 / 6.0 bps | 8h default (4h / 1h dynamic contracts) | [Bitget v2 Funding API Docs](https://www.bitget.com/api-doc/contract/market/Get-Current-Funding-Rate) · [Bitget SDK](https://github.com/BitgetLimited/v3-bitget-api-sdk) |
| **Gate.io** | CEX | 2.0 / 5.0 bps | 8h default (4h / 2h / 1h dynamic contracts) | [Gate.io Official Python SDK](https://github.com/gateio/gateapi-python) |
| **Hyperliquid** | DEX | 1.5 / 4.5 bps | 1h continuous (hourly settlement) | [Hyperliquid Perpetuals API](https://hyperliquid.gitbook.io/hyperliquid-docs/for-developers/api/info-endpoint/perpetuals) · [Funding Mechanics](https://hyperliquid.gitbook.io/hyperliquid-docs/trading/funding) · [Fees](https://hyperliquid.gitbook.io/hyperliquid-docs/trading/fees) |
| **Aster** | DEX | 1.0 / 3.5 bps | 8h default (`4h` on `HYPE`, per-contract) | [Aster Perpetual Futures Docs](https://docs.asterdex.com/) |

### Additional Perpetual Futures Venues (Reference Documentation)
- [**Deribit API Docs**](https://docs.deribit.com/) — Crypto options and perpetual futures exchange API reference
- [**Drift Protocol Docs**](https://docs.drift.trade/) & [**Drift Protocol v2**](https://github.com/drift-labs/protocol-v2) — Solana decentralized perpetuals with continuous funding rate mechanics
- [**GMX Docs**](https://docs.gmx.io/) & [**GMX Synthetics**](https://github.com/gmx-io/gmx-synthetics) — On-chain perpetuals funding & borrowing fee smart contracts

---

## Open On-Chain Analytics (Dune)

Cross-reference CEX/DEX funding carry with live on-chain stablecoin liquidity regimes and perpetual DEX microstructure via PerpSpread's public Dune dashboards and materialized views:

- [**7-Venue Perpetual Funding Rate Arbitrage Dashboard**](https://dune.com/perpspread/crypto-perpetual-funding-rate-arbitrage-7-venues) — Multi-venue funding regime and spread tracking
- [**5-Chain × 5-CEX Stablecoin Liquidity Z-Score & Whale Dry Powder**](https://dune.com/perpspread/5-chain-x-5-cex-stablecoin-liquidity-z-score-regime-whale-dry-powder) — Stablecoin exchange flow z-scores across major chains and venues
- [**Perp DEX Wars: Hyperliquid & Aster vs 5 CEXs Microstructure**](https://dune.com/perpspread/perp-dex-wars-hyperliquid-aster-vs-5-cexes-microstructure-cohorts-whale-alpha) — Cohort volume, open interest, and DEX vs CEX flow structure
- [**DuneSQL Documentation**](https://docs.dune.com/) — Query public materialized views directly: `dune.perpspread.result_hl_bridge_wallets_alltime`, `dune.perpspread.result_multichain_5cex_flows_90d`

---

## Academic Papers & Perpetual Microstructure Research

### Foundational Perpetual Pricing & Funding Mechanism Papers
- **He, Manela, Ross, von Wachter (2022)** — [*Fundamentals of Perpetual Futures*](https://arxiv.org/abs/2212.06888) — Derives no-arbitrage bounds between perpetuals and spot, explains funding-rate anchoring, and documents empirical CEX funding deviations
- **Ackerer, Hugonnier, Jermann (2023)** — [*Perpetual Futures Pricing*](https://arxiv.org/abs/2310.11771) — Closed-form perpetual futures pricing under continuous funding mechanisms and stochastic interest rates
- **Anger, Krückeberg, Scholz (2022)** — [*A Primer on Perpetuals*](https://arxiv.org/abs/2209.03307) — Mechanics overview of perpetual contract design, mark-price anchoring, and carry strategies
- **BitMEX Research** — [*Perpetual Contracts Guide*](https://www.bitmex.com/app/perpetualContractsGuide) — Original index price, premium index, interest-rate clamp band, and 8-hour funding formula specification

### Recent Research on Funding Design, Slippage Risk & Execution (2025–2026)
- **Kim & Park (2025)** — [*Designing Funding Rates for Perpetual Futures in Cryptocurrency Markets*](https://arxiv.org/abs/2506.08573) — Analyzes funding-rate controller design and peg stability across volatile regimes
- **Rao (2025)** — [*Agent-Based Simulation of a Perpetual Futures Market*](https://arxiv.org/abs/2501.09404) — Simulates arbitrageur vs directional trader interactions around funding settlement windows
- **Deng (2025)** — [*AutoQuant: An Auditable Expert-System Framework for Execution-Constrained Auto-Tuning in Cryptocurrency Perpetual Futures*](https://arxiv.org/abs/2512.22476) — Execution-constrained perpetual strategy auditing
- **Sepper (2026)** — [*Slippage-at-Risk (SaR): A Forward-Looking Liquidity Risk Framework for Perpetual Futures Exchanges*](https://arxiv.org/abs/2603.09164) — Models orderbook depth and tail slippage risk on perpetual exchanges
- **Zeng, Yang, Han (2026)** — [*Point-in-Time Audit Before Alpha: Public-Archive Availability and a Negative Matched-Budget Study on BTC Perpetual Futures*](https://arxiv.org/abs/2608.25348) — Highlights point-in-time data pitfalls and backtest leakage in BTC perpetual studies

---

## Open-Source Quant, Execution & Exchange SDKs

### Multi-Exchange Market Data & Connectivity
- [**CCXT**](https://github.com/ccxt/ccxt) — Unified JavaScript/Python/PHP/C#/Go REST & WebSocket API library for 100+ cryptocurrency exchanges
- [**Cryptofeed**](https://github.com/bmoscon/cryptofeed) — Async Python handler for normalized L2 orderbook, trades, open interest, and funding feeds
- [**Hyperliquid Python SDK**](https://github.com/hyperliquid-dex/hyperliquid-python-sdk) — Official Python SDK for Hyperliquid perpetuals info, funding, and order execution
- [**Hyperliquid Rust SDK**](https://github.com/hyperliquid-dex/hyperliquid-rust-sdk) — Official low-latency Rust SDK for Hyperliquid

### Algorithmic Trading, Market Making & Backtesting Engines
- [**NautilusTrader**](https://github.com/nautechsystems/nautilus_trader) — High-performance Rust/Python event-driven algorithmic trading and backtesting engine
- [**Hummingbot**](https://github.com/hummingbot/hummingbot) — Open-source framework for crypto market making, funding-rate arbitrage, and cross-exchange execution
- [**HftBacktest**](https://github.com/nkaz001/hftbacktest) — High-frequency L2/L3 orderbook backtesting engine with queue position and latency modeling
- [**Freqtrade**](https://github.com/freqtrade/freqtrade) — Open-source Python crypto trading bot supporting spot and futures backtesting
- [**VectorBT**](https://github.com/polakowo/vectorbt) — Vectorized Numba-accelerated quantitative research and portfolio backtesting library
- [**Backtrader**](https://github.com/mementum/backtrader) — Mature Python backtesting and live-trading framework
- [**QuantConnect Lean**](https://github.com/QuantConnect/Lean) — Open-source institutional-grade algorithmic trading engine (C# / Python)
- [**vn.py**](https://github.com/vnpy/vnpy) — Event-driven quantitative trading framework widely used across futures and crypto desks
- [**Jesse**](https://github.com/jesse-ai/jesse) — Python framework focused on researching and backtesting cryptocurrency futures strategies
- [**Superalgos**](https://github.com/Superalgos/Superalgos) — Visual open-source crypto trading and data-mining platform
- [**AutoTrader**](https://github.com/kieran-mackle/AutoTrader) — Lightweight Python algorithmic trading and backtesting toolkit
- [**Pyfolio**](https://github.com/quantopian/pyfolio) — Portfolio performance, drawdown, and risk tearsheet library
- [**Machine Learning for Trading**](https://github.com/stefan-jansen/machine-learning-for-trading) — Comprehensive open-source notebooks covering market microstructure, alpha research, and risk management

---

## Market Data, Oracles & Agent Protocols

- [**Tardis.dev Documentation**](https://docs.tardis.dev/) — Tick-level historical orderbook, liquidation, open interest, and funding-rate replay API documentation
- [**Pyth Network Price Feeds**](https://docs.pyth.network/price-feeds) & [**Pyth Crosschain Repo**](https://github.com/pyth-network/pyth-crosschain) — High-frequency institutional oracle feeds used by decentralized perpetual venues
- [**DefiLlama Adapters**](https://github.com/DefiLlama/DefiLlama-Adapters) — Open-source protocol TVL, volume, and perpetual DEX metric adapters
- [**Model Context Protocol (MCP) Intro**](https://modelcontextprotocol.io/introduction) — Open standard for connecting AI agents to live market data and audit tools
- [**MCP Official Specification**](https://github.com/modelcontextprotocol/modelcontextprotocol) — Protocol schema and Streamable HTTP transport reference
- [**MCP Reference Servers**](https://github.com/modelcontextprotocol/servers) — Official Model Context Protocol server directory
- [**MCP TypeScript SDK**](https://github.com/modelcontextprotocol/typescript-sdk) & [**MCP Python SDK**](https://github.com/modelcontextprotocol/python-sdk) — Official SDKs for building quantitative MCP servers and clients

---

## Contributing & License

Pull requests adding verified open-source quant tools, academic papers, or exchange API updates are welcome. See [CONTRIBUTING.md](CONTRIBUTING.md) for guidelines.

Released under the [MIT License](LICENSE).
