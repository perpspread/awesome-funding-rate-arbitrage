#!/usr/bin/env node
/**
 * Daily funding-rate snapshot updater for perpspread/awesome-funding-rate-arbitrage.
 *
 * Fetches public read-only endpoints:
 *   - https://perpspread.com/api/v1/pulse
 *   - https://perpspread.com/api/v1/calendar
 *   - https://perpspread.com/api/v1/spreads?symbol=<MAJOR> (BTC, ETH, SOL, HYPE, XRP, BNB, SUI, DOGE)
 *
 * Outputs:
 *   - data/major-benchmarks.csv          (BTC/ETH/SOL & mega-cap liquid benchmarks)
 *   - data/latest-funding-spreads.csv    (full VIP 0 qualifying spreads, Google Sheets =IMPORTDATA ready)
 *   - data/latest-venue-pulse.csv        (7-venue volume, contract coverage & settlement schedule)
 *   - data/daily-history/YYYY-MM.csv     (rolling daily open history, deduped per UTC day)
 *   - data/latest-snapshot.json          (compact structured metadata)
 *   - README.md                          (refreshes AUTO-SNAPSHOT block)
 *
 * Fee discipline: neutral Standard VIP 0 baseline (0% rebate default).
 * Framing: live pre-screen / scenario audit only (never "risk-free arbitrage").
 */

import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const ROOT = path.resolve(__dirname, "..");
const DATA_DIR = path.join(ROOT, "data");
const HISTORY_DIR = path.join(DATA_DIR, "daily-history");
const README_PATH = path.join(ROOT, "README.md");

const PULSE_URL = "https://perpspread.com/api/v1/pulse";
const CALENDAR_URL = "https://perpspread.com/api/v1/calendar";
const SPREAD_SYMBOL_URL = "https://perpspread.com/api/v1/spreads?symbol=";
const MAJOR_SYMBOLS = ["BTC", "ETH", "SOL", "HYPE", "XRP", "BNB", "SUI", "DOGE"];

const VENUE_DISPLAY = {
  binance: "Binance",
  okx: "OKX",
  bybit: "Bybit",
  bitget: "Bitget",
  gate: "Gate.io",
  hyperliquid: "Hyperliquid",
  aster: "Aster",
};

function venueLabel(slug) {
  return VENUE_DISPLAY[String(slug || "").toLowerCase()] || String(slug || "");
}

function csvEscape(val) {
  if (val === null || val === undefined) return "";
  const s = String(val);
  if (s.includes(",") || s.includes('"') || s.includes("\n")) {
    return `"${s.replace(/"/g, '""')}"`;
  }
  return s;
}

function toCsvRow(cols) {
  return cols.map(csvEscape).join(",");
}

function fmtNum(n, digits = 2) {
  if (typeof n !== "number" || !Number.isFinite(n)) return "N/A";
  return n.toFixed(digits);
}

function fmtUsdCompact(n) {
  if (typeof n !== "number" || !Number.isFinite(n)) return "N/A";
  if (n >= 1e9) return `$${(n / 1e9).toFixed(2)}B`;
  if (n >= 1e6) return `$${(n / 1e6).toFixed(1)}M`;
  if (n >= 1e3) return `$${(n / 1e3).toFixed(0)}K`;
  return `$${n.toFixed(0)}`;
}

async function fetchJson(url) {
  const controller = new AbortController();
  const timer = setTimeout(() => controller.abort(), 25_000);
  try {
    const res = await fetch(url, {
      signal: controller.signal,
      headers: {
        "User-Agent": "perpspread-open-dataset-bot/1.1 (+https://github.com/perpspread/awesome-funding-rate-arbitrage)",
        Accept: "application/json",
      },
    });
    if (!res.ok) {
      throw new Error(`HTTP ${res.status} fetching ${url}`);
    }
    return await res.json();
  } finally {
    clearTimeout(timer);
  }
}

async function fetchMajorBenchmarks() {
  const results = await Promise.all(
    MAJOR_SYMBOLS.map(async (sym) => {
      try {
        const res = await fetchJson(`${SPREAD_SYMBOL_URL}${sym}`);
        const row = res?.data?.[0];
        return row && row.symbol ? row : null;
      } catch {
        return null;
      }
    })
  );
  return results.filter(Boolean);
}

function cleanAuditUrl(symbol) {
  const safe = String(symbol || "").toLowerCase().replace(/[^a-z0-9-]/g, "");
  return safe ? `https://perpspread.com/funding/${safe}` : "https://perpspread.com/funding-rate-calendar";
}

function buildMajorsCsv(snapshotAt, majors) {
  const header = [
    "snapshot_utc",
    "symbol",
    "long_venue",
    "short_venue",
    "long_apr_pct",
    "short_apr_pct",
    "spread_apr_pct",
    "avg_apr_24h_pct",
    "long_interval_h",
    "short_interval_h",
    "same_interval",
    "entry_basis_pct",
    "est_slippage_bps",
    "breakeven_days",
    "min_vol_24h_usd",
    "quality_tag",
    "audit_url",
  ];
  const rows = [toCsvRow(header)];
  for (const m of majors) {
    rows.push(
      toCsvRow([
        snapshotAt,
        m.symbol,
        venueLabel(m.longExchange),
        venueLabel(m.shortExchange),
        fmtNum(m.longAprPct, 2),
        fmtNum(m.shortAprPct, 2),
        fmtNum(m.spreadAprPct, 2),
        fmtNum(m.avgApr24hPct, 2),
        m.longIntervalHours,
        m.shortIntervalHours,
        Boolean(m.sameInterval),
        fmtNum(m.entryBasisPct, 4),
        fmtNum(m.estSlippageBps, 1),
        fmtNum(m.breakevenDays, 2),
        Math.round(m.minVolume24hUsd || 0),
        m.qualityTag || "",
        cleanAuditUrl(m.symbol),
      ])
    );
  }
  return rows.join("\n") + "\n";
}

function buildSpreadCsvRows(snapshotAt, opportunities) {
  const header = [
    "snapshot_utc",
    "rank",
    "symbol",
    "long_venue",
    "short_venue",
    "long_interval_h",
    "short_interval_h",
    "cross_cadence",
    "spread_apr_pct",
    "spread_8h_bps",
    "vip0_roundtrip_fee_bps_leg",
    "est_slippage_bps_leg",
    "total_friction_bps_leg",
    "breakeven_hours",
    "daily_yield_usd_10k",
    "est_net_7d_usd_10k",
    "min_vol_24h_usd",
    "clears_vip0_friction",
    "next_print_utc",
    "audit_url",
  ];

  const rows = [toCsvRow(header)];
  opportunities.forEach((o, idx) => {
    rows.push(
      toCsvRow([
        snapshotAt,
        idx + 1,
        o.symbol,
        venueLabel(o.longExchange),
        venueLabel(o.shortExchange),
        o.longIntervalHours,
        o.shortIntervalHours,
        Boolean(o.isCrossCadence),
        fmtNum(o.spreadAprPct, 2),
        fmtNum(o.spread8hBps, 2),
        fmtNum(o.roundTripVip0BpsLeg, 2),
        fmtNum(o.estSlippageBpsLeg, 2),
        fmtNum(o.totalFrictionBpsLeg, 2),
        fmtNum(o.breakevenHours, 2),
        fmtNum(o.dailyYieldOn10k, 2),
        fmtNum(o.estNet7dUsd10k, 2),
        Math.round(o.minVolume24hUsd || 0),
        Boolean(o.clearsVip0Friction),
        o.nextPrintUtc || "",
        cleanAuditUrl(o.symbol),
      ])
    );
  });
  return rows.join("\n") + "\n";
}

function buildVenuePulseCsv(snapshotAt, pulseVenues, calendarVenues) {
  const calByEx = new Map((calendarVenues || []).map((v) => [String(v.exchange).toLowerCase(), v]));
  const header = [
    "snapshot_utc",
    "venue",
    "venue_type",
    "active_contracts",
    "median_apr_pct",
    "winsorized_avg_apr_pct",
    "positive_funding_pct",
    "volume_24h_usd",
    "dominant_cadence_h",
    "earliest_next_print_utc",
    "status",
  ];
  const rows = [toCsvRow(header)];
  for (const v of pulseVenues || []) {
    const key = String(v.exchange).toLowerCase();
    const cv = calByEx.get(key) || {};
    rows.push(
      toCsvRow([
        snapshotAt,
        venueLabel(key),
        v.venueType || cv.venueType || "",
        v.contractCount ?? cv.marketCount ?? "",
        fmtNum(v.medianAprPct, 2),
        fmtNum(v.winsorizedAvgAprPct, 2),
        fmtNum(v.positivePct, 1),
        Math.round(v.totalVolume24hUsd || 0),
        cv.dominantCadenceHours ?? "",
        cv.earliestNextPrintUtc || "",
        cv.status || "ok",
      ])
    );
  }
  return rows.join("\n") + "\n";
}

function updateMonthlyHistory(snapshotAt, opportunities) {
  const dateUtc = snapshotAt.slice(0, 10);
  const monthKey = snapshotAt.slice(0, 7);
  const historyFile = path.join(HISTORY_DIR, `${monthKey}.csv`);
  const header = [
    "date_utc",
    "snapshot_utc",
    "rank",
    "symbol",
    "long_venue",
    "short_venue",
    "long_interval_h",
    "short_interval_h",
    "spread_apr_pct",
    "spread_8h_bps",
    "total_friction_bps_leg",
    "breakeven_hours",
    "est_net_7d_usd_10k",
    "min_vol_24h_usd",
  ];

  let existingLines = [];
  if (fs.existsSync(historyFile)) {
    const raw = fs.readFileSync(historyFile, "utf8").trim().split(/\r?\n/);
    existingLines = raw.slice(1).filter((line) => line && !line.startsWith(`${dateUtc},`));
  }

  const todayRows = opportunities.slice(0, 25).map((o, idx) =>
    toCsvRow([
      dateUtc,
      snapshotAt,
      idx + 1,
      o.symbol,
      venueLabel(o.longExchange),
      venueLabel(o.shortExchange),
      o.longIntervalHours,
      o.shortIntervalHours,
      fmtNum(o.spreadAprPct, 2),
      fmtNum(o.spread8hBps, 2),
      fmtNum(o.totalFrictionBpsLeg, 2),
      fmtNum(o.breakevenHours, 2),
      fmtNum(o.estNet7dUsd10k, 2),
      Math.round(o.minVolume24hUsd || 0),
    ])
  );

  const out = [toCsvRow(header), ...existingLines, ...todayRows].join("\n") + "\n";
  fs.writeFileSync(historyFile, out, "utf8");
  return `data/daily-history/${monthKey}.csv`;
}

function renderAutoSnapshotMarkdown(snapshotAt, pulse, calendar, majors, liquidTop15, minVolFloorLabel) {
  const mp = pulse.marketPulse || {};
  const ls = pulse.liquidSummary || {};
  const calByEx = new Map((calendar.venues || []).map((v) => [String(v.exchange).toLowerCase(), v]));

  const lines = [];
  lines.push(
    `> **Last Automated Snapshot (UTC)**: \`${snapshotAt}\` · **Fee Baseline**: Standard VIP 0 (0% rebate default) · **Reference Size**: $10,000 total ($5,000/leg)`
  );
  lines.push(
    `> **Market Pulse**: ${mp.totalSymbolsMatched ?? "N/A"} cross-venue symbols (${mp.totalLegs ?? "N/A"} legs) · ${fmtNum(mp.positivePct, 1)}% positive funding · BTC avg \`${fmtNum(mp.btcAvgAprPct, 2)}%\` · ETH avg \`${fmtNum(mp.ethAvgAprPct, 2)}%\` · SOL avg \`${fmtNum(mp.solAvgAprPct, 2)}%\` · Liquid executable pairs: **${ls.executablePairs ?? "N/A"}** (median APR \`${fmtNum(ls.medianExecutableAprPct, 2)}%\`, median breakeven \`${fmtNum(ls.medianExecutableBreakevenDays, 1)}d\`)`
  );
  lines.push("");

  // Section 1: Major Liquid Benchmarks FIRST (institutional, anti-hype)
  lines.push("### 1. Major Liquid Benchmarks (BTC, ETH, SOL & Mega-Cap Perpetuals)");
  lines.push("");
  lines.push(
    "_Deep-book benchmark pairs evaluated on neutral Standard VIP 0 taker fees + estimated L2 slippage. Live spread APRs on mega-caps are typically modest (`10%–30%`) and serve as the institutional baseline before evaluating mid-cap opportunities. Full CSV: [`data/major-benchmarks.csv`](data/major-benchmarks.csv)._"
  );
  lines.push("");
  lines.push("| Symbol | Long → Short | Cadence | Spread APR | 24h Avg APR | Entry Basis | Est. Slippage | VIP 0 Breakeven | Min 24h Leg Vol | Quality |");
  lines.push("|---|---|---|---:|---:|---:|---:|---:|---:|---|");

  for (const m of majors) {
    const url = cleanAuditUrl(m.symbol);
    const cadence = m.sameInterval
      ? `${m.longIntervalHours}h / ${m.shortIntervalHours}h`
      : `${m.longIntervalHours}h / ${m.shortIntervalHours}h*`;
    lines.push(
      `| [**${m.symbol}**](${url}) | ${venueLabel(m.longExchange)} → ${venueLabel(m.shortExchange)} | ${cadence} | ${fmtNum(m.spreadAprPct, 1)}% | ${fmtNum(m.avgApr24hPct, 1)}% | ${fmtNum(m.entryBasisPct, 3)}% | ${fmtNum(m.estSlippageBps, 0)} bps | ${fmtNum(m.breakevenDays, 1)}d | ${fmtUsdCompact(m.minVolume24hUsd)} | \`${m.qualityTag || "solid"}\` |`
    );
  }

  lines.push("");
  lines.push(`### 2. Top 15 Executable Liquid Spreads (${minVolFloorLabel}, Sorted by Liquidity Depth)`);
  lines.push("");
  lines.push(
    "_Filtered to pairs clearing Standard VIP 0 taker + estimated L2 slippage friction (`yieldWithheld = false`) and ranked by **minimum 24h leg volume** first so deep-liquidity pairs appear ahead of thin tail spikes. Live funding rates and depth change continuously — verify L2 orderbook capacity & isolated margin cushion on PerpSpread before sizing capital._"
  );
  lines.push("");
  lines.push("| # | Symbol | Long → Short | Cadence | Min 24h Leg Vol | Spread APR | Friction (Leg) | Est. Breakeven | 7D Scenario ($10k) |");
  lines.push("|---:|---|---|---|---:|---:|---:|---:|---:|");

  liquidTop15.forEach((o, idx) => {
    const url = cleanAuditUrl(o.symbol);
    const cadence =
      o.longIntervalHours === o.shortIntervalHours
        ? `${o.longIntervalHours}h / ${o.shortIntervalHours}h`
        : `${o.longIntervalHours}h / ${o.shortIntervalHours}h*`;
    lines.push(
      `| ${idx + 1} | [**${o.symbol}**](${url}) | ${venueLabel(o.longExchange)} → ${venueLabel(o.shortExchange)} | ${cadence} | **${fmtUsdCompact(o.minVolume24hUsd)}** | ${fmtNum(o.spreadAprPct, 1)}% | ${fmtNum(o.totalFrictionBpsLeg, 0)} bps | ${fmtNum(o.breakevenHours, 1)}h | $${fmtNum(o.estNet7dUsd10k, 2)} |`
    );
  });

  lines.push("");
  lines.push(
    "_`*` Cross-cadence pair (long and short legs settle on different funding intervals). Full qualifying dataset (`>= $1M` leg volume): [`data/latest-funding-spreads.csv`](data/latest-funding-spreads.csv)._"
  );
  lines.push("");
  lines.push("### 3. 7-Venue Settlement Schedule & Live Market Pulse");
  lines.push("");
  lines.push("| Venue | Type | Active Contracts | Median APR | Positive Legs | 24h Volume | Dominant Cadence | Major 8h Cliffs (UTC) |");
  lines.push("|---|---|---:|---:|---:|---:|---|---|");

  for (const v of pulse.venues || []) {
    const key = String(v.exchange).toLowerCase();
    const cv = calByEx.get(key) || {};
    const dom = cv.dominantCadenceHours ? `${cv.dominantCadenceHours}h` : key === "hyperliquid" ? "1h" : "8h";
    const cliffs = key === "hyperliquid" ? "Hourly (every :00 UTC)" : "00:00 / 08:00 / 16:00 (plus 4h/1h contracts)";
    lines.push(
      `| **${venueLabel(key)}** | ${v.venueType || ""} | ${v.contractCount ?? "N/A"} | ${fmtNum(v.medianAprPct, 2)}% | ${fmtNum(v.positivePct, 1)}% | ${fmtUsdCompact(v.totalVolume24hUsd)} | ${dom} | ${cliffs} |`
    );
  }

  return lines.join("\n");
}

function updateReadme(markdownBlock) {
  const startTag = "<!-- AUTO-SNAPSHOT:START -->";
  const endTag = "<!-- AUTO-SNAPSHOT:END -->";
  const current = fs.readFileSync(README_PATH, "utf8");
  const startIdx = current.indexOf(startTag);
  const endIdx = current.indexOf(endTag);
  if (startIdx === -1 || endIdx === -1 || endIdx <= startIdx) {
    throw new Error("README.md is missing AUTO-SNAPSHOT markers");
  }
  const updated =
    current.slice(0, startIdx + startTag.length) + "\n" + markdownBlock + "\n" + current.slice(endIdx);
  fs.writeFileSync(README_PATH, updated, "utf8");
}

async function main() {
  fs.mkdirSync(HISTORY_DIR, { recursive: true });

  const [pulse, calendar, majors] = await Promise.all([
    fetchJson(PULSE_URL),
    fetchJson(CALENDAR_URL),
    fetchMajorBenchmarks(),
  ]);
  if (!pulse?.ok) throw new Error("Pulse API did not return ok=true");
  if (!calendar?.ok) throw new Error("Calendar API did not return ok=true");

  const snapshotAt = calendar.snapshotAt || pulse.updatedAt || new Date().toISOString();

  // Full qualifying pool (>= $1M min 24h leg volume, clears VIP 0 friction, not withheld)
  // Ordered by liquidity depth (minVolume24hUsd desc) for clean institutional ranking
  const qualifying = (calendar.opportunities || [])
    .filter(
      (o) =>
        o &&
        o.clearsVip0Friction === true &&
        o.yieldWithheld !== true &&
        typeof o.minVolume24hUsd === "number" &&
        o.minVolume24hUsd >= 1_000_000 &&
        typeof o.estNet7dUsd10k === "number" &&
        o.estNet7dUsd10k > 0
    )
    .sort((a, b) => b.minVolume24hUsd - a.minVolume24hUsd);

  if (qualifying.length === 0) {
    throw new Error("No qualifying pairs returned from calendar API; refusing to overwrite CSV with empty data");
  }

  // README Top 15: strictly prefer >= $5M min 24h leg volume; gracefully fall back to >= $2M only if < 8 pairs qualify
  const ge5m = qualifying.filter((o) => o.minVolume24hUsd >= 5_000_000);
  const use5m = ge5m.length >= 8;
  const liquidTop15 = (use5m ? ge5m : qualifying.filter((o) => o.minVolume24hUsd >= 2_000_000)).slice(0, 15);
  const minVolFloorLabel = use5m ? "Min 24h Leg Vol >= $5M" : "Min 24h Leg Vol >= $2M";

  const majorsCsv = buildMajorsCsv(snapshotAt, majors);
  fs.writeFileSync(path.join(DATA_DIR, "major-benchmarks.csv"), majorsCsv, "utf8");

  const spreadsCsv = buildSpreadCsvRows(snapshotAt, qualifying);
  fs.writeFileSync(path.join(DATA_DIR, "latest-funding-spreads.csv"), spreadsCsv, "utf8");

  const venueCsv = buildVenuePulseCsv(snapshotAt, pulse.venues, calendar.venues);
  fs.writeFileSync(path.join(DATA_DIR, "latest-venue-pulse.csv"), venueCsv, "utf8");

  const historyRelPath = updateMonthlyHistory(snapshotAt, qualifying);

  const summaryJson = {
    snapshotAt,
    feeTier: calendar.feeTier || "standard_vip_0",
    referenceCapitalUsd: calendar.referenceCapitalUsd || 10000,
    majorBenchmarksSaved: majors.length,
    qualifyingPairsSaved: qualifying.length,
    liquidGe5mCount: ge5m.length,
    historyFile: historyRelPath,
    marketPulse: pulse.marketPulse,
    liquidSummary: pulse.liquidSummary,
    sourceEndpoints: [PULSE_URL, CALENDAR_URL],
    methodologyUrl: "https://perpspread.com/methodology",
    calendarUrl: "https://perpspread.com/funding-rate-calendar",
  };
  fs.writeFileSync(path.join(DATA_DIR, "latest-snapshot.json"), JSON.stringify(summaryJson, null, 2) + "\n", "utf8");

  const mdBlock = renderAutoSnapshotMarkdown(snapshotAt, pulse, calendar, majors, liquidTop15, minVolFloorLabel);
  updateReadme(mdBlock);

  console.log(
    `Updated ${majors.length} major benchmarks & ${qualifying.length} qualifying spreads (${ge5m.length} >=$5M) at ${snapshotAt}`
  );
}

main().catch((err) => {
  console.error("Update failed:", err);
  process.exit(1);
});
