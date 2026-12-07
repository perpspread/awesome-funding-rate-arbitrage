# Awesome Funding Rate Arbitrage & 7-Venue Open Dataset

[![Daily Snapshot](https://github.com/perpspread/awesome-funding-rate-arbitrage/actions/workflows/daily-funding-update.yml/badge.svg)](https://github.com/perpspread/awesome-funding-rate-arbitrage/actions/workflows/daily-funding-update.yml)
[![License: MIT](https://img.shields.io/badge/License-MIT-blue.svg)](LICENSE)
[![Fee Baseline: Standard VIP 0](https://img.shields.io/badge/Fee%20Baseline-Standard%20VIP%200%20(0%25%20Rebate)-green.svg)](https://perpspread.com/methodology)

Open, daily-updated perpetual futures funding-rate carry dataset, live Google Sheets `=IMPORTDATA` CSV feeds, audited 7-venue carry breakeven workbook, runnable Python / TypeScript / curl / MCP examples, and a curated quant research directory covering **Binance, OKX, Bybit, Bitget, Gate.io, Hyperliquid, and Aster**.

- **Live Multi-Venue Funding Radar & Calendar**: [https://perpspread.com/funding-rate-calendar](https://perpspread.com/funding-rate-calendar)
- **Fee, L2 Slippage & Breakeven Methodology**: [https://perpspread.com/methodology](https://perpspread.com/methodology)
- **Live Funding Spread Screener**: [https://perpspread.com](https://perpspread.com)

> **Scenario / Simulation / Audit Notice**: All tables, CSVs, and spreadsheets in this repository use a neutral **Standard VIP 0** fee baseline (`0%` fee rebate by default) and represent pre-screen scenario audits — **not** guaranteed yields, live execution quotes, or "risk-free arbitrage." Funding rates can invert rapidly, cross-exchange basis can widen during volatility, and isolated margin liquidation risk must always be audited leg-by-leg before sizing capital.

---

## Contents

- [Live Google Sheets & Python One-Liners](#live-google-sheets--python-one-liners-auto-updated-daily-at-0800-utc)
- [Live Daily Snapshot](#live-daily-snapshot)
- [Included Audited Carry & Basis-Exit Workbook](#included-audited-carry--basis-exit-workbook-workbook)
- [Runnable Code Examples (Python, TypeScript, curl, MCP)](#runnable-code-examples-python-typescript-curl-mcp)
- [7-Venue Official APIs & Standard VIP 0 Reference](#7-venue-official-apis--standard-vip-0-reference)
- [Open On-Chain Analytics (Dune)](#open-on-chain-analytics-dune)
- [Academic Papers & Perpetual Microstructure Research](#academic-papers--perpetual-microstructure-research)
- [Open-Source Quant, Execution & Exchange SDKs](#open-source-quant-execution--exchange-sdks)
- [Market Data, Oracles & Agent Protocols](#market-data-oracles--agent-protocols)
- [Contributing & License](#contributing--license)

---

## Live Google Sheets & Python One-Liners (Auto-Updated Daily at 08:00 UTC)

### 1. Google Sheets (Zero-Setup Live Refresh)
Open a blank sheet (`sheets.new`) and paste into cell `A1` for the full qualifying 7-venue funding spread table:

```excel
=IMPORTDATA("https://raw.githubusercontent.com/perpspread/awesome-funding-rate-arbitrage/main/data/latest-funding-spreads.csv")
```

Paste into a second tab (`A1`) for the 7-venue market pulse & settlement cadence summary:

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
> **Last Automated Snapshot (UTC)**: `2026-12-07T07:53:47.676Z` · **Fee Baseline**: Standard VIP 0 (0% rebate default) · **Reference Size**: $10,000 total ($5,000/leg)
> **Market Pulse**: 648 cross-venue symbols (3144 legs) · 67.4% positive funding · BTC avg `-7.19%` · ETH avg `-2.02%` · SOL avg `-7.09%` · Liquid executable pairs: **75** (median APR `21.16%`, median breakeven `5.6d`)

### Today's Top 15 Executable 7-Venue Spreads (Standard VIP 0)

_Pre-screen scenario table filtered to pairs clearing Standard VIP 0 taker + estimated slippage friction (`min 24h leg volume >= $1M`, `yieldWithheld = false`). Live funding rates and orderbook depth change continuously — verify L2 depth & isolated margin cushion on PerpSpread before sizing capital._

| # | Symbol | Long → Short | Cadence | Spread APR | 8h Spread | Friction (Leg) | Est. Breakeven | 7D Scenario ($10k) | Min 24h Leg Vol |
|---:|---|---|---|---:|---:|---:|---:|---:|---:|
| 1 | [**MSTU**](https://perpspread.com/funding/mstu) | OKX → Bitget | 8h / 8h | 959.7% | 87.6 bps | 30 bps | 2.7h | $905.22 | $5.4M |
| 2 | [**KORU**](https://perpspread.com/funding/koru) | Bitget → Gate.io | 8h / 8h | 723.3% | 66.1 bps | 30 bps | 3.6h | $678.59 | $7.6M |
| 3 | [**STRK**](https://perpspread.com/funding/strk) | Hyperliquid → Bybit | 1h / 4h* | 527.1% | 48.1 bps | 24 bps | 4.0h | $493.45 | $63.2M |
| 4 | [**XEC**](https://perpspread.com/funding/xec) | Binance → Bybit | 4h / 1h* | 334.0% | 30.5 bps | 29 bps | 7.6h | $305.81 | $10.0M |
| 5 | [**BULLA**](https://perpspread.com/funding/bulla) | Aster → Gate.io | 1h / 1h | 330.1% | 30.1 bps | 37 bps | 9.8h | $298.08 | $1.4M |
| 6 | [**SAPIEN**](https://perpspread.com/funding/sapien) | Bybit → Bitget | 4h / 4h | 331.4% | 30.3 bps | 43 bps | 11.4h | $296.31 | $1.2M |
| 7 | [**CKB**](https://perpspread.com/funding/ckb) | Bybit → Bitget | 8h / 8h | 248.4% | 22.7 bps | 31 bps | 10.9h | $222.69 | $14.4M |
| 8 | [**ARX**](https://perpspread.com/funding/arx) | Bybit → OKX | 4h / 4h | 238.6% | 21.8 bps | 41 bps | 15.1h | $208.33 | $1.8M |
| 9 | [**ERA**](https://perpspread.com/funding/era) | Bybit → Gate.io | 4h / 4h | 232.2% | 21.2 bps | 41 bps | 15.5h | $202.20 | $3.3M |
| 10 | [**WLFI**](https://perpspread.com/funding/wlfi) | Hyperliquid → Binance | 1h / 4h* | 172.2% | 15.7 bps | 27 bps | 13.7h | $151.67 | $5.2M |
| 11 | [**AZTEC**](https://perpspread.com/funding/aztec) | OKX → Hyperliquid | 4h / 1h* | 156.0% | 14.3 bps | 39 bps | 21.9h | $130.09 | $3.3M |
| 12 | [**ESPORTS**](https://perpspread.com/funding/esports) | Bybit → Binance | 4h / 4h | 136.6% | 12.5 bps | 29 bps | 18.6h | $116.53 | $16.2M |
| 13 | [**FIGHT**](https://perpspread.com/funding/fight) | Bybit → Binance | 4h / 4h | 131.7% | 12.0 bps | 29 bps | 19.3h | $111.81 | $14.5M |
| 14 | [**POWER**](https://perpspread.com/funding/power) | Bitget → Binance | 4h / 4h | 129.0% | 11.8 bps | 26 bps | 17.7h | $110.66 | $63.2M |
| 15 | [**G**](https://perpspread.com/funding/g) | Gate.io → Bitget | 4h / 4h | 125.8% | 11.5 bps | 42 bps | 29.3h | $99.58 | $1.5M |

_`*` Cross-cadence pair (long and short legs settle on different funding intervals). Full qualifying dataset (up to 60 pairs): [`data/latest-funding-spreads.csv`](data/latest-funding-spreads.csv)._

### 7-Venue Settlement Schedule & Live Market Pulse

| Venue | Type | Contracts | Median APR | Positive Legs | 24h Volume | Open Interest | Dominant Cadence | Major 8h Cliffs (UTC) |
|---|---|---:|---:|---:|---:|---:|---|---|
| **OKX** | CEX | 337 | 0.00% | 48.7% | $24.88B | $4.12B | 4h | 00:00 / 08:00 / 16:00 (plus 4h/1h contracts) |
| **Binance** | CEX | 588 | 10.95% | 70.7% | $49.40B | $441.2M | 4h | 00:00 / 08:00 / 16:00 (plus 4h/1h contracts) |
| **Bybit** | CEX | 544 | 10.95% | 65.6% | $12.43B | $7.44B | 4h | 00:00 / 08:00 / 16:00 (plus 4h/1h contracts) |
| **Bitget** | CEX | 517 | 10.95% | 73.5% | $6.66B | $4.80B | 4h | 00:00 / 08:00 / 16:00 (plus 4h/1h contracts) |
| **Gate.io** | CEX | 542 | 10.95% | 72.0% | $12.96B | $4.00B | 4h | 00:00 / 08:00 / 16:00 (plus 4h/1h contracts) |
| **Hyperliquid** | DEX | 178 | 10.95% | 59.6% | $7.07B | $6.04B | 1h | Hourly (every :00 UTC) |
| **Aster** | DEX | 438 | 10.95% | 70.1% | $1.19B | $6.7M | 4h | 00:00 / 08:00 / 16:00 (plus 4h/1h contracts) |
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

_Note: The offline scenario workbook models 7 representative venues (`Binance`, `Bybit`, `OKX`, `Bitget`, `Gate`, `Hyperliquid`, `dYdX`) for deterministic sensitivity testing, while the live daily CSVs track PerpSpread's live 7-venue API (`Binance`, `OKX`, `Bybit`, `Bitget`, `Gate.io`, `Hyperliquid`, `Aster`). Optional fee rebates default strictly to `0%`._

---

## Runnable Code Examples (Python, TypeScript, curl, MCP)

All scripts under [`examples/`](examples/) run out of the box with zero API keys:

| Script | Language | Purpose |
|---|---|---|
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
| **Aster** | DEX | 1.0 / 3.5 bps | 8h / 4h / 1h per-contract cadence | [Aster Perpetual Futures Docs](https://docs.asterdex.com/) |

### Additional Perpetual Futures Venues (Reference Documentation)
- [**dYdX v4 Docs**](https://docs.dydx.xyz/) & [**dYdX v4 Official Clients**](https://github.com/dydxprotocol/v4-clients) — Decentralized Cosmos-based orderbook perpetuals with hourly funding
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
