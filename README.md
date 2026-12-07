# Awesome Funding Rate Arbitrage & 7-Venue Open Dataset

[![Daily Snapshot](https://github.com/perpspread/awesome-funding-rate-arbitrage/actions/workflows/daily-funding-update.yml/badge.svg)](https://github.com/perpspread/awesome-funding-rate-arbitrage/actions/workflows/daily-funding-update.yml)
[![License: MIT](https://img.shields.io/badge/License-MIT-blue.svg)](LICENSE)
[![Fee Baseline: Standard VIP 0](https://img.shields.io/badge/Fee%20Baseline-Standard%20VIP%200%20(0%25%20Rebate)-green.svg)](https://perpspread.com/methodology)

Open, daily-updated perpetual futures funding-rate carry dataset, live Google Sheets `=IMPORTDATA` CSV feeds, audited 7-venue carry breakeven workbook, and curated quant reference directory covering **Binance, OKX, Bybit, Bitget, Gate.io, Hyperliquid, and Aster**.

- **Live Multi-Venue Funding Radar & Calendar**: [https://perpspread.com/funding-rate-calendar](https://perpspread.com/funding-rate-calendar)
- **Fee, Slippage & Breakeven Methodology**: [https://perpspread.com/methodology](https://perpspread.com/methodology)
- **Public On-Chain Dashboards (Dune)**: [https://dune.com/perpspread](https://dune.com/perpspread)

> **Scenario / Simulation / Audit Notice**: All tables, CSVs, and spreadsheets in this repository use a neutral **Standard VIP 0** fee baseline (`0%` fee rebate by default) and represent pre-screen scenario audits — **not** guaranteed yields, live execution quotes, or "risk-free arbitrage." Funding rates can invert rapidly, cross-exchange basis can widen during volatility, and isolated margin liquidation risk must always be checked leg-by-leg before deploying capital.

---

## Live Google Sheets & Python One-Liners (Auto-Updated Daily at 08:00 UTC)

Paste directly into cell `A1` of any Google Sheet (`sheets.new`) for a live-refreshing table of qualifying 7-venue funding spreads:

```excel
=IMPORTDATA("https://raw.githubusercontent.com/perpspread/awesome-funding-rate-arbitrage/main/data/latest-funding-spreads.csv")
```

Or pull the 7-venue market pulse & settlement cadence table:

```excel
=IMPORTDATA("https://raw.githubusercontent.com/perpspread/awesome-funding-rate-arbitrage/main/data/latest-venue-pulse.csv")
```

Or load directly in Python (`pandas`):

```python
import pandas as pd

url = "https://raw.githubusercontent.com/perpspread/awesome-funding-rate-arbitrage/main/data/latest-funding-spreads.csv"
df = pd.read_csv(url)
print(df[["symbol", "long_venue", "short_venue", "spread_apr_pct", "breakeven_hours", "est_net_7d_usd_10k"]].head(10))
```

Rolling monthly historical daily snapshots are archived openly under [`data/daily-history/`](data/daily-history/).

---

## Live Daily Snapshot

<!-- AUTO-SNAPSHOT:START -->
> **Last Automated Snapshot (UTC)**: `2026-12-07T07:44:37.442Z` · **Fee Baseline**: Standard VIP 0 (0% rebate default) · **Reference Size**: $10,000 total ($5,000/leg)
> **Market Pulse**: 648 cross-venue symbols (3143 legs) · 67.0% positive funding · BTC avg `-7.62%` · ETH avg `-2.58%` · SOL avg `-7.55%` · Liquid executable pairs: **74** (median APR `20.21%`, median breakeven `5.8d`)

### Today's Top 15 Executable 7-Venue Spreads (Standard VIP 0)

_Pre-screen scenario table filtered to pairs clearing Standard VIP 0 taker + estimated slippage friction (`min 24h leg volume >= $1M`, `yieldWithheld = false`). Live funding rates and orderbook depth change continuously — verify L2 depth & isolated margin cushion on PerpSpread before sizing capital._

| # | Symbol | Long → Short | Cadence | Spread APR | 8h Spread | Friction (Leg) | Est. Breakeven | 7D Scenario ($10k) | Min 24h Leg Vol |
|---:|---|---|---|---:|---:|---:|---:|---:|---:|
| 1 | [**MSTU**](https://perpspread.com/funding/mstu) | Binance → Bitget | 8h / 8h | 1031.5% | 94.2 bps | 30 bps | 2.5h | $974.15 | $7.6M |
| 2 | [**KORU**](https://perpspread.com/funding/koru) | Bitget → Gate.io | 8h / 8h | 768.8% | 70.2 bps | 30 bps | 3.4h | $722.22 | $7.6M |
| 3 | [**STRK**](https://perpspread.com/funding/strk) | Hyperliquid → Bybit | 1h / 4h* | 581.7% | 53.1 bps | 24 bps | 3.6h | $545.76 | $62.9M |
| 4 | [**XEC**](https://perpspread.com/funding/xec) | Binance → Bybit | 4h / 1h* | 369.3% | 33.7 bps | 29 bps | 6.9h | $339.65 | $10.0M |
| 5 | [**CKB**](https://perpspread.com/funding/ckb) | Bybit → Bitget | 8h / 8h | 249.2% | 22.8 bps | 31 bps | 10.9h | $223.42 | $14.3M |
| 6 | [**BULLA**](https://perpspread.com/funding/bulla) | Aster → Gate.io | 1h / 1h | 248.4% | 22.7 bps | 37 bps | 13.0h | $219.73 | $1.4M |
| 7 | [**ARX**](https://perpspread.com/funding/arx) | Bybit → OKX | 4h / 4h | 246.3% | 22.5 bps | 41 bps | 14.6h | $215.68 | $1.9M |
| 8 | [**ERA**](https://perpspread.com/funding/era) | Bybit → Gate.io | 4h / 4h | 230.7% | 21.1 bps | 41 bps | 15.6h | $200.74 | $3.2M |
| 9 | [**WLFI**](https://perpspread.com/funding/wlfi) | Hyperliquid → Binance | 1h / 4h* | 167.1% | 15.3 bps | 27 bps | 14.2h | $146.75 | $5.2M |
| 10 | [**MEME**](https://perpspread.com/funding/meme) | Bybit → Binance | 1h / 1h | 158.0% | 14.4 bps | 29 bps | 16.1h | $136.99 | $9.6M |
| 11 | [**ESPORTS**](https://perpspread.com/funding/esports) | Bybit → Binance | 4h / 4h | 147.3% | 13.5 bps | 29 bps | 17.2h | $126.79 | $16.1M |
| 12 | [**AZTEC**](https://perpspread.com/funding/aztec) | OKX → Hyperliquid | 4h / 1h* | 148.5% | 13.6 bps | 39 bps | 23.0h | $122.85 | $3.2M |
| 13 | [**POWER**](https://perpspread.com/funding/power) | Bitget → Binance | 4h / 4h | 131.1% | 12.0 bps | 26 bps | 17.4h | $112.67 | $62.6M |
| 14 | [**FIGHT**](https://perpspread.com/funding/fight) | Bybit → Binance | 4h / 4h | 130.8% | 11.9 bps | 29 bps | 19.4h | $110.91 | $14.6M |
| 15 | [**G**](https://perpspread.com/funding/g) | Gate.io → Bitget | 4h / 4h | 134.3% | 12.3 bps | 42 bps | 27.4h | $107.77 | $1.4M |

_`*` Cross-cadence pair (long and short legs settle on different funding intervals). Full qualifying dataset (up to 60 pairs): [`data/latest-funding-spreads.csv`](data/latest-funding-spreads.csv)._

### 7-Venue Settlement Schedule & Live Market Pulse

| Venue | Type | Contracts | Median APR | Positive Legs | 24h Volume | Open Interest | Dominant Cadence | Major 8h Cliffs (UTC) |
|---|---|---:|---:|---:|---:|---:|---|---|
| **OKX** | CEX | 336 | 0.00% | 49.4% | $24.91B | $4.11B | 4h | 00:00 / 08:00 / 16:00 (plus 4h/1h contracts) |
| **Binance** | CEX | 587 | 10.95% | 69.7% | $49.39B | $1.07B | 4h | 00:00 / 08:00 / 16:00 (plus 4h/1h contracts) |
| **Bybit** | CEX | 543 | 10.95% | 65.0% | $12.44B | $7.42B | 4h | 00:00 / 08:00 / 16:00 (plus 4h/1h contracts) |
| **Bitget** | CEX | 519 | 10.95% | 72.6% | $6.66B | $4.78B | 4h | 00:00 / 08:00 / 16:00 (plus 4h/1h contracts) |
| **Gate.io** | CEX | 542 | 10.95% | 71.4% | $12.87B | $3.98B | 4h | 00:00 / 08:00 / 16:00 (plus 4h/1h contracts) |
| **Hyperliquid** | DEX | 178 | 10.95% | 59.6% | $7.08B | $6.03B | 1h | Hourly (every :00 UTC) |
| **Aster** | DEX | 438 | 10.95% | 70.1% | $1.20B | $101.1M | 4h | 00:00 / 08:00 / 16:00 (plus 4h/1h contracts) |
<!-- AUTO-SNAPSHOT:END -->

---

## Included Audited Carry & Basis-Exit Workbook (`workbook/`)

This repository bundles the open-source multi-tab **PerpSpread 7-Venue Perpetual Funding Carry Audit Workbook** (`MIT`):

| File | Description |
|---|---|
| [`workbook/perpspread-7venue-carry-audit.xlsx`](workbook/perpspread-7venue-carry-audit.xlsx) | 3-tab Excel / Google Sheets workbook with live `INDEX/MATCH` VIP 0 fee lookups, 4-leg fee + L2 slippage breakeven hours, isolated-margin liquidation safety cushion, and `-25` to `+25 bps` exit-basis sensitivity matrix |
| [`workbook/7venue-carry-audit.csv`](workbook/7venue-carry-audit.csv) | Main scenario audit tab CSV |
| [`workbook/venue-specs-vip0.csv`](workbook/venue-specs-vip0.csv) | Neutral Standard VIP 0 maker/taker & maintenance-margin reference table |
| [`workbook/basis-exit-scenarios.csv`](workbook/basis-exit-scenarios.csv) | Exit-basis sensitivity scenarios (`-25`, `-10`, `0`, `+10`, `+25 bps`) |
| [`workbook/README.md`](workbook/README.md) | Full formula breakdown and 1-click Google Sheets / Excel import instructions |

_Note: The static scenario workbook models 7 representative venues (`Binance`, `Bybit`, `OKX`, `Bitget`, `Gate`, `Hyperliquid`, `dYdX`) for offline sensitivity testing, while the live daily CSVs track PerpSpread's live 7-venue API (`Binance`, `OKX`, `Bybit`, `Bitget`, `Gate.io`, `Hyperliquid`, `Aster`). Optional fee rebates default strictly to `0%`._

---

## 7-Venue Official API Docs & Standard VIP 0 Reference

Always verify current venue fee schedules and per-contract funding intervals directly on each exchange before trading:

| Venue | Type | Standard VIP 0 Maker / Taker | Funding Cadence | Official API & Funding Docs |
|---|---|---:|---|---|
| **Binance** | CEX | 2.0 / 5.0 bps | 8h default (4h / 1h dynamic contracts) | [Binance USD-M Futures API](https://developers.binance.com/docs/derivatives/usds-margined-futures/general-info) · [Funding Rate History](https://www.binance.com/en/futures/funding-history/perpetual/funding-fee-history) |
| **OKX** | CEX | 2.0 / 5.0 bps | 8h default (4h / 1h dynamic contracts) | [OKX v5 Public Funding Rate API](https://www.okx.com/docs-v5/en/#public-data-rest-api-get-funding-rate) |
| **Bybit** | CEX | 2.0 / 5.5 bps | 8h default (4h / 1h dynamic contracts) | [Bybit v5 Market Funding History API](https://bybit-exchange.github.io/docs/v5/market/history-fund-rate) |
| **Bitget** | CEX | 2.0 / 6.0 bps | 8h default (4h / 1h dynamic contracts) | [Bitget v2 Mix Market Funding API](https://www.bitget.com/api-doc/contract/market/Get-Current-Funding-Rate) |
| **Gate.io** | CEX | 2.0 / 5.0 bps | 8h default (4h / 2h / 1h dynamic contracts) | [Gate.io APIv4 Futures Funding](https://www.gate.io/docs/developers/apiv4/en/#futures-funding-rate-history) |
| **Hyperliquid** | DEX | 1.5 / 4.5 bps | 1h continuous (hourly settlement) | [Hyperliquid Info Endpoint & Funding Docs](https://hyperliquid.gitbook.io/hyperliquid-docs/for-developers/api/info-endpoint/perpetuals) |
| **Aster** | DEX | 1.0 / 3.5 bps | 8h / 4h / 1h per-contract cadence | [Aster Perpetual Futures API Docs](https://docs.asterdex.com/) |

---

## Public REST API & MCP Agent Integration (No API Key Required)

### Public Read-Only REST Endpoints

- `GET https://perpspread.com/api/v1/pulse` — 7-venue market pulse, median APRs, liquid executable summary, and quality breakdown (`cash_cow`, `solid`, `low_liq`, `pulse_trap`, `basis_drag`)
- `GET https://perpspread.com/api/v1/calendar` — 7-venue settlement schedule, 8h cliff windows, and VIP 0 pre-screened opportunities
- `GET https://perpspread.com/api/v1/spreads?limit=25` — Top cross-venue spreads with venue-level funding breakdown

### Model Context Protocol (MCP) Server for AI & Quant Agents

Connect Claude, Cursor, Windsurf, or custom agents directly to PerpSpread's read-only Streamable HTTP MCP endpoint (`https://perpspread.com/api/mcp`) with 6 tools (`get_top_funding_spreads`, `get_symbol_funding_breakdown`, `audit_orderbook_slippage`, `get_research_screen`, `get_frozen_audit_evidence`, `get_funding_calendar`):

```bash
curl -sS -X POST https://perpspread.com/api/mcp \
  -H "content-type: application/json" \
  -d '{"jsonrpc":"2.0","id":1,"method":"tools/call","params":{"name":"get_funding_calendar","arguments":{}}}'
```

---

## Open On-Chain Analytics (`dune.com/perpspread`)

Cross-reference CEX/DEX funding carry with live on-chain stablecoin flows and perpetual DEX microstructure via PerpSpread's public Dune dashboards and materialized views:

- **7-Venue Perpetual Funding Rate Arbitrage**: [https://dune.com/perpspread/crypto-perpetual-funding-rate-arbitrage-7-venues](https://dune.com/perpspread/crypto-perpetual-funding-rate-arbitrage-7-venues)
- **5-Chain × 5-CEX Stablecoin Liquidity Z-Score & Whale Dry Powder**: [https://dune.com/perpspread/5-chain-x-5-cex-stablecoin-liquidity-z-score-regime-whale-dry-powder](https://dune.com/perpspread/5-chain-x-5-cex-stablecoin-liquidity-z-score-regime-whale-dry-powder)
- **Perp DEX Wars: Hyperliquid & Aster vs 5 CEXs Microstructure**: [https://dune.com/perpspread/perp-dex-wars-hyperliquid-aster-vs-5-cexes-microstructure-cohorts-whale-alpha](https://dune.com/perpspread/perp-dex-wars-hyperliquid-aster-vs-5-cexes-microstructure-cohorts-whale-alpha)
- **Public Materialized Views (DuneSQL)**: `dune.perpspread.result_hl_bridge_wallets_alltime`, `dune.perpspread.result_multichain_5cex_flows_90d`

---

## Curated Perpetual Futures & Basis Research Library

### Academic Papers & Mechanics Primers
- **He, Manela, Ross, von Wachter (2022)** — [*Fundamentals of Perpetual Futures*](https://arxiv.org/abs/2212.06888) (No-arbitrage pricing bounds, funding-rate anchoring, and empirical CEX basis deviations)
- **Ackerer, Hugonnier, Jermann (2024)** — [*Perpetual Futures Pricing*](https://arxiv.org/abs/2310.11771) (Closed-form pricing of perpetual contracts under continuous funding and stochastic interest rates)
- **Anger, Krückeberg, Scholz (2023)** — [*Funding Rate Arbitrage in Crypto Perpetuals*](https://papers.ssrn.com/sol3/papers.cfm?abstract_id=4507152) (Empirical study of cash-and-carry returns, fees, and tail basis risk)
- **BitMEX Research** — [*Perpetual Contracts Guide*](https://www.bitmex.com/app/perpetualContractsGuide) (Original index price, premium index, clamp band, and 8-hour funding formula specification)

### Open-Source Quant & Execution Libraries
- [**CCXT**](https://github.com/ccxt/ccxt) — Unified REST/WebSocket market-data & order-execution library supporting 100+ crypto exchanges
- [**NautilusTrader**](https://github.com/nautechsystems/nautilustrader) — High-performance Rust/Python event-driven algorithmic trading and backtesting engine
- [**Hummingbot**](https://github.com/hummingbot/hummingbot) — Open-source market-making and cross-exchange arbitrage framework
- [**Hyperliquid Python SDK**](https://github.com/hyperliquid-dex/hyperliquid-python-sdk) — Official Python client for Hyperliquid perpetuals info and exchange endpoints

---

## Contributing & License

Pull requests adding verified open-source quant tools, academic papers, or exchange API documentation updates are welcome. Please keep descriptions factual, link directly to primary sources, and omit promotional claims or tracking parameters.

Released under the [MIT License](LICENSE).
