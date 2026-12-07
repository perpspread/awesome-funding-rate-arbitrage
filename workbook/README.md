# PerpSpread 7-Venue Perpetual Funding Carry Audit Workbook & 90-Day Settled Historical Dataset (`v1.1.0`, Standard VIP 0 Baseline)

Live multi-venue perpetual futures funding-rate carry audit, 4-leg fee & L2 slippage breakeven calculator, isolated-margin liquidation safety cushion model, exit-basis sensitivity matrix, and **real 90-day settled historical funding rate dataset (`CSV` + `Snappy Parquet`)** across all 7 live venues tracked on PerpSpread (`Binance`, `OKX`, `Bybit`, `Bitget`, `Gate.io`, `Hyperliquid`, `Aster`).

- **Live Funding Rate Calendar**: https://perpspread.com/funding-rate-calendar
- **Audit & Fee Methodology**: https://perpspread.com/methodology
- **Baseline Discipline**: Neutral **Standard VIP 0** taker/maker fees by default across all 7 venues; optional fee rebate defaults strictly to **`0%` (`0.00`)** and is explicitly opt-in (any OKX 20% invitee rebate is strictly secondary/opt-in via Column M).
- **Live 7-Venue Roster**: `Binance`, `OKX`, `Bybit`, `Bitget`, `Gate.io`, `Hyperliquid`, `Aster` (with Aster Base Perp DEX VIP 0 fees: `1.0 bps` maker / `3.5 bps` taker, `8h` default / `4h` on `HYPE`).

> **Scenario / Simulation / Audit Disclaimer**: Pre-filled funding rates in `7Venue_Carry_Audit` are seeded from real settled funding prints at `2026-12-07T08:00:00Z` (reconciling 1:1 with `perpspread-90d-majors-settled-funding.csv`); slippage and basis drag are editable scenario assumptions — not guaranteed yields or "risk-free arbitrage." Funding rates can invert rapidly and exit basis can widen during volatility. Always verify live orderbook depth and margin rules before sizing capital.

---

## 1. Real 90-Day Settled Historical Funding Rate Dataset (`8 Majors × 7 Venues`)

Designed for immediate Day-1 carry backtests, drawdown curves, and cadence-normalized cross-venue spread analysis without scraping or cleaning exchange quirks:

- **Files**:
  - `perpspread-90d-majors-settled-funding.csv` — Full RFC-4180 UTF-8 CSV (`29,328` real settled prints)
  - `perpspread-90d-majors-settled-funding.parquet` — Standard **Snappy Parquet** (PyArrow v2.6, 100% row count, schema, and `< 1e-12` numeric parity verified against CSV)
  - `perpspread-90d-coverage-manifest.json` — Machine-readable 56-pair coverage & provenance manifest
  - `perpspread-90d-coverage-summary.csv` — Tabular 56-pair coverage summary (`actual_start_utc`, `actual_end_utc`, `row_count`, `coverage_days`, `interval_hours_observed`, `status`, `notes`)
- **Universe (56 Pairs)**:
  - **8 Majors**: `BTC`, `ETH`, `SOL`, `HYPE`, `XRP`, `BNB`, `SUI`, `DOGE`
  - **7 Venues**: `Binance`, `OKX`, `Bybit`, `Bitget`, `Gate.io`, `Hyperliquid`, `Aster`
- **Window**: `2026-09-08T08:51:18.932Z` → `2026-12-07T08:51:18.932Z` (trailing 90 UTC days)
- **Zero Fabrication Guarantee**: Every row is an actual settled print from official public exchange REST/archive endpoints (zero interpolated or backfilled rows).

### Coverage Summary by Venue (`56 Pairs = 48 complete_90d + 8 api_capped`)

| Venue | Majors | Settlement Cadence Observed | Rows / Venue | Coverage Status | Source & Provenance Notes |
|---|---:|---|---:|---|---|
| **Binance** | 8 | `8h` (7 majors), `4h` (`HYPE`) | 2,430 | `complete_90d` (8/8) | Official Binance Vision monthly fundingRate archives (`2026-09`..`2026-11`) + PerpSpread public settled API for `2026-12-01`..`2026-12-07` tail (direct `fapi.binance.com` attempted first). |
| **OKX** | 8 | `8h` (8/8) | 2,160 | `complete_90d` (8/8) | Direct `www.okx.com/api/v5/public/funding-rate-history` pagination. |
| **Bybit** | 8 | `8h` (8/8) | 168 | `api_capped` (8/8) | Direct `api.bybit.com/v5/market/funding/history` returned HTTP 403 CloudFront regional block from build host egress IP; transparently fell back to PerpSpread public settled API (`days=7`, `2026-11-30T16:00Z`–`2026-12-07T08:00Z`, 21 prints/pair). Re-running `scripts/fetch-90d-funding.mjs` from a non-geo-blocked host paginates full 90d directly. |
| **Bitget** | 8 | `8h` (7 majors), `4h` (`HYPE`) | 2,430 | `complete_90d` (8/8) | Direct `api.bitget.com/api/v2/mix/market/history-fund-rate` pagination. |
| **Gate.io** | 8 | `8h` (7 majors), `4h` (`HYPE`) | 2,430 | `complete_90d` (8/8) | Direct `api.gateio.ws/api/v4/futures/usdt/funding_rate` (`from`/`to`, `limit=1000`). |
| **Hyperliquid** | 8 | `1h` native protocol (8/8) | 17,280 | `complete_90d` (8/8) | Direct `api.hyperliquid.xyz/info` (`fundingHistory`, 2,160 hourly prints/major). |
| **Aster** | 8 | `8h` (7 majors), `4h` (`HYPE`) | 2,430 | `complete_90d` (8/8) | Direct `fapi.asterdex.com/fapi/v1/fundingRate` ascending pagination. |

### Dataset Schema (`11 Columns`, sorted deterministically by `venue ASC, symbol ASC, settled_ts_ms ASC`)

| Column | Type | Formula / Description |
|---|---|---|
| `venue` | `string` | Canonical venue (`Binance`, `OKX`, `Bybit`, `Bitget`, `Gate.io`, `Hyperliquid`, `Aster`) |
| `symbol` | `string` | Canonical base asset (`BTC`, `ETH`, `SOL`, `HYPE`, `XRP`, `BNB`, `SUI`, `DOGE`) |
| `contract_symbol` | `string` | Exact exchange contract symbol (`BTCUSDT`, `BTC-USDT-SWAP`, `BTC_USDT`, `BTC`) |
| `settled_at_utc` | `string` | ISO-8601 UTC settlement timestamp |
| `settled_ts_ms` | `int64` | UTC epoch milliseconds (strictly monotonic per `(venue, symbol)`, zero duplicates) |
| `interval_hours` | `int32` | Settlement cadence in hours (`1`, `4`, `8`) verified against official venue schedule & consecutive deltas |
| `funding_rate` | `float64` | Raw decimal funding rate per settlement period (e.g. `0.0001` = `0.01%`) |
| `funding_rate_bps` | `float64` | `funding_rate * 10000` |
| `annualized_rate` | `float64` | `funding_rate * (8760 / interval_hours)` |
| `annualized_pct` | `float64` | `annualized_rate * 100` |
| `source_endpoint` | `string` | Public REST/archive endpoint domain & path (zero API keys, zero `?utm_*`) |

### Python Quick-Start (PyArrow / Pandas / DuckDB)

```python
import pyarrow.parquet as pq

table = pq.read_table("perpspread-90d-majors-settled-funding.parquet")
print(table.num_rows, table.schema.names)
```

### Reproducing the Dataset & Workbook

```bash
# 1. Refresh trailing 90-day settled historical funding rates (real UTC clock)
node scripts/fetch-90d-funding.mjs

# 2. Rebuild Snappy Parquet & verify 100% CSV parity (< 1e-12)
python3 scripts/build-parquet.py

# 3. Rebuild perpspread-7venue-carry-audit.xlsx and companion CSVs
node scripts/build-perpspread-workbook.mjs
```

---

## 2. 1-Click Import into Google Sheets or Microsoft Excel

### Google Sheets (Recommended — Full Multi-Tab Workbook)
1. Download `perpspread-7venue-carry-audit.xlsx`.
2. Open Google Sheets (`sheets.new`) and click **File → Import → Upload**.
3. Drop `perpspread-7venue-carry-audit.xlsx`, choose **Replace spreadsheet**, and click **Import data**.
4. Edit the yellow-highlighted input cells on `7Venue_Carry_Audit` (Notional, Leverage, Long/Short Venues, Intervals `1h/4h/8h`, Rates, L2 Slippage, Basis Drag, and optional Opt-In Rebate). All `170` live formulas (`INDEX/MATCH` fee lookups, breakeven hours, 7D/30D Net ROE, isolated liquidation cushions, and `Basis_Exit_Scenarios`) update automatically.

### Microsoft Excel & LibreOffice Calc
- Double-click `perpspread-7venue-carry-audit.xlsx`. Every formula cell includes both standard cross-platform Excel/Sheets formulas (`IF`, `IFERROR`, `AND`, `ISNUMBER`, `COUNT`, `INDEX`, `MATCH`, `SUM`, `MAX`, `MIN`, `AVERAGE`) and exact pre-computed cached `<v>` values.

### Companion CSV Exports (Manual Multi-Tab Import Note)
- **For instant zero-setup linking, always import `perpspread-7venue-carry-audit.xlsx` above.**
- If importing the individual CSV files into Google Sheets manually (**File → Import → Upload**, *Convert text to numbers, dates, and formulas: On*), import all three files into **the same spreadsheet** and rename the tabs to these exact names so cross-sheet `INDEX/MATCH` and `'7Venue_Carry_Audit'!` formulas resolve without `#REF!` / `"N/A"`:
  - `7venue-carry-audit.csv` → rename tab to **`7Venue_Carry_Audit`**
  - `venue-specs-vip0.csv` → rename tab to **`Venue_Specs_VIP0`**
  - `basis-exit-scenarios.csv` → rename tab to **`Basis_Exit_Scenarios`**

---

## 3. Workbook Tabs & Formula Breakdown (`170` Live OOXML Formulas)

### Tab 1: `7Venue_Carry_Audit` (`132` live formulas)
Covers all 8 high-liquidity majors (`BTC`, `ETH`, `SOL`, `HYPE`, `XRP`, `BNB`, `SUI`, `DOGE`) seeded from the real `2026-12-07T08:00:00Z` settled snapshot across all 7 live venues (`Binance`, `OKX`, `Bybit`, `Bitget`, `Gate.io`, `Hyperliquid`, `Aster`) and `1h` / `4h` / `8h` settlement intervals:

- **4-Leg VIP 0 Taker Fees (`bps`)**: Dynamically looks up Long and Short venue VIP 0 taker rates from `Venue_Specs_VIP0` via `INDEX/MATCH`:
  ```excel
  =IFERROR(2*(INDEX(Venue_Specs_VIP0!$C$4:$C$10,MATCH(D4,Venue_Specs_VIP0!$A$4:$A$10,0))+INDEX(Venue_Specs_VIP0!$C$4:$C$10,MATCH(E4,Venue_Specs_VIP0!$A$4:$A$10,0)))*(1-M4),"N/A")
  ```
- **Total Round-Trip Friction (`bps` & `$`)**: 4-leg VIP 0 taker fees + Long L2 slippage + Short L2 slippage + Entry/Exit basis drag.
- **Normalized Hourly Funding Rates (`%/hr`)**: Divides each leg's funding rate by its settlement interval (`1`, `4`, or `8` hours) so `1h` `Hyperliquid` compares apples-to-apples against `4h` (`HYPE` on `Binance`/`Bitget`/`Gate.io`/`Aster`) and `8h` CEX/DEX contracts.
- **Net Hourly Carry (`$/hr`)**: `=Notional * (Short_Hourly - Long_Hourly)`.
- **Exact Breakeven Hours**: `=IF(AND(ISNUMBER(U4),ISNUMBER(R4),U4>0),R4/U4,"N/A")`.
- **7-Day & 30-Day Scenario Net Carry (`$` & Net ROE %)**: Net carry over 168h / 720h divided by total dual-leg isolated margin collateral (`2 * Notional / Leverage`).
- **Isolated-Margin Liquidation Safety Cushion (`%`)**: Binding (tighter) single-leg adverse move cushion:
  ```excel
  =IF(C4<=0,"N/A",IFERROR(MAX(0,MIN(
    (1/C4) - Long_Maint_Margin_Rate - Long_Single_Leg_Fee_Slip_Frac,
    (1/C4) - Short_Maint_Margin_Rate - Short_Single_Leg_Fee_Slip_Frac
  )),"N/A"))
  ```

### Tab 2: `Venue_Specs_VIP0` (`3` live formulas)
Neutral Standard VIP 0 reference schedule for all 7 live venues (`Binance`, `OKX`, `Bybit`, `Bitget`, `Gate.io`, `Hyperliquid`, `Aster`): VIP 0 maker/taker bps, default settlement interval (`8h` for CEXs & Aster, `1h` for Hyperliquid, `4h` option noted), baseline maintenance margin rate, contract margin type, and public funding REST API endpoint.

### Tab 3: `Basis_Exit_Scenarios` (`35` live formulas)
Sensitivity matrix linked to Row 4 (`BTC` flagship pair: Long Bitget / Short Hyperliquid) evaluating `-25`, `-10`, `0`, `+10`, and `+25 bps` exit basis changes on **Exit Basis PnL ($)**, **Effective Friction Hurdle ($)**, **Adjusted Breakeven Hours**, **7D Scenario Net Carry ($)**, and **7D Scenario Net ROE (%)**.
