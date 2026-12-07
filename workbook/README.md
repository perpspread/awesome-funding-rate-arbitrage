# PerpSpread 7-Venue Perpetual Funding Carry Audit Workbook (`v1.0.0`, Standard VIP 0 Baseline)

Live multi-venue perpetual futures funding-rate carry audit, 4-leg fee & L2 slippage breakeven calculator, isolated-margin liquidation safety cushion model, and exit-basis sensitivity matrix across all 7 tracked venues (`Binance`, `Bybit`, `OKX`, `Bitget`, `Gate`, `Hyperliquid`, `dYdX`).

- **Live Funding Rate Calendar**: https://perpspread.com/funding-rate-calendar
- **Audit & Fee Methodology**: https://perpspread.com/methodology
- **Baseline Discipline**: Neutral **Standard VIP 0** taker/maker fees by default across all 7 venues; optional fee rebate defaults strictly to **`0%` (`0.00`)** and is explicitly opt-in.

> **Scenario / Simulation / Audit Disclaimer**: Pre-filled funding rates, slippage, and basis inputs are illustrative scenarios — not live quotes, guaranteed yields, or "risk-free arbitrage." Funding rates can invert rapidly and exit basis can widen during volatility. Always verify live orderbook depth and margin rules before sizing capital.

---

## 1-Click Import into Google Sheets or Microsoft Excel

### Google Sheets (Recommended — Full Multi-Tab Workbook)
1. Download `perpspread-7venue-carry-audit.xlsx`.
2. Open Google Sheets (`sheets.new`) and click **File → Import → Upload**.
3. Drop `perpspread-7venue-carry-audit.xlsx`, choose **Replace spreadsheet**, and click **Import data**.
4. Edit the yellow-highlighted input cells on `7Venue_Carry_Audit` (Notional, Leverage, Long/Short Venues, Intervals `1h/4h/8h`, Rates, L2 Slippage, Basis Drag, and optional Opt-In Rebate). All `INDEX/MATCH` fee lookups, breakeven hours, 7D/30D Net ROE, liquidation cushions, and `Basis_Exit_Scenarios` update automatically.

### Microsoft Excel & LibreOffice Calc
- Double-click `perpspread-7venue-carry-audit.xlsx`. Every formula cell includes both standard cross-platform Excel/Sheets formulas (`IF`, `IFERROR`, `INDEX`, `MATCH`, `SUM`, `MAX`, `MIN`, `AVERAGE`) and exact pre-computed cached values.

### Companion CSV Exports (Manual Multi-Tab Import Note)
- **For instant zero-setup linking, always import `perpspread-7venue-carry-audit.xlsx` above.**
- If importing the individual CSV files into Google Sheets manually (**File → Import → Upload**, *Convert text to numbers, dates, and formulas: On*), import all three files into **the same spreadsheet** and rename the tabs to these exact names so cross-sheet `INDEX/MATCH` and `'7Venue_Carry_Audit'!` formulas resolve without `#REF!` / `"N/A"`:
  - `7venue-carry-audit.csv` → rename tab to **`7Venue_Carry_Audit`**
  - `venue-specs-vip0.csv` → rename tab to **`Venue_Specs_VIP0`**
  - `basis-exit-scenarios.csv` → rename tab to **`Basis_Exit_Scenarios`**

---

## Workbook Tabs & Formula Breakdown

### Tab 1: `7Venue_Carry_Audit`
Covers 7 representative scenario pairs (`BTC`, `ETH`, `SOL`, `HYPE`, `ARB`, `DOGE`, `SUI`) spanning all 7 venues and `1h` / `4h` / `8h` settlement intervals:

- **4-Leg VIP 0 Taker Fees (`bps`)**: Dynamically looks up Long and Short venue VIP 0 taker rates from `Venue_Specs_VIP0` via `INDEX/MATCH`:
  ```excel
  =IFERROR(2*(INDEX(Venue_Specs_VIP0!$C$4:$C$10,MATCH(D4,Venue_Specs_VIP0!$A$4:$A$10,0))+INDEX(Venue_Specs_VIP0!$C$4:$C$10,MATCH(E4,Venue_Specs_VIP0!$A$4:$A$10,0)))*(1-M4),"N/A")
  ```
- **Total Round-Trip Friction (`bps` & `$`)**: 4-leg VIP 0 taker fees + Long L2 slippage + Short L2 slippage + Entry/Exit basis drag.
- **Normalized Hourly Funding Rates (`%/hr`)**: Divides each leg's funding rate by its settlement interval (`1`, `4`, or `8` hours) so `1h` DEX venues (`Hyperliquid`, `dYdX`) compare apples-to-apples against `4h`/`8h` CEX venues (`Binance`, `Bybit`, `OKX`, `Bitget`, `Gate`).
- **Net Hourly Carry (`$/hr`)**: `=Notional * (Short_Hourly - Long_Hourly)`.
- **Exact Breakeven Hours**: `=IF(Net_Hourly_USD>0, Total_Friction_USD / Net_Hourly_USD, "N/A")`.
- **7-Day & 30-Day Scenario Net Carry (`$` & Net ROE %)**: Net carry over 168h / 720h divided by total dual-leg isolated margin collateral (`2 * Notional / Leverage`).
- **Isolated-Margin Liquidation Safety Cushion (`%`)**: Binding (tighter) single-leg adverse move cushion:
  ```excel
  =MAX(0, MIN(
    (1/Leverage) - Long_Maint_Margin_Rate - Long_Single_Leg_Fee_Slip_Frac,
    (1/Leverage) - Short_Maint_Margin_Rate - Short_Single_Leg_Fee_Slip_Frac
  ))
  ```

### Tab 2: `Venue_Specs_VIP0`
Neutral Standard VIP 0 reference schedule for all 7 venues (`Binance`, `Bybit`, `OKX`, `Bitget`, `Gate`, `Hyperliquid`, `dYdX`): VIP 0 maker/taker bps, default settlement interval (`8h` for CEXs, `1h` for Hyperliquid & dYdX, `4h` option noted), and baseline maintenance margin rate.

### Tab 3: `Basis_Exit_Scenarios`
Sensitivity matrix linked to Row 4 (`BTC` flagship pair) evaluating `-25`, `-10`, `0`, `+10`, and `+25 bps` exit basis changes on **Exit Basis PnL ($)**, **Effective Friction Hurdle ($)**, **Adjusted Breakeven Hours**, **7D Scenario Net Carry ($)**, and **7D Scenario Net ROE (%)**.
