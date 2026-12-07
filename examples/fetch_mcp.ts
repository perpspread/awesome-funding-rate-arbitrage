/**
 * Minimal zero-dependency TypeScript/Node 22 client for PerpSpread's
 * read-only Streamable HTTP MCP server (https://perpspread.com/api/mcp).
 *
 * Run with Node 22+:
 *   node --experimental-strip-types examples/fetch_mcp.ts
 */

const MCP_ENDPOINT = "https://perpspread.com/api/mcp";

interface JsonRpcRequest {
  jsonrpc: "2.0";
  id: number;
  method: string;
  params?: Record<string, unknown>;
}

async function callMcp(req: JsonRpcRequest): Promise<unknown> {
  const res = await fetch(MCP_ENDPOINT, {
    method: "POST",
    headers: { "content-type": "application/json" },
    body: JSON.stringify(req),
  });
  if (!res.ok) {
    throw new Error(`HTTP ${res.status} calling PerpSpread MCP`);
  }
  return res.json();
}

async function main() {
  const toolsRes = (await callMcp({
    jsonrpc: "2.0",
    id: 1,
    method: "tools/list",
  })) as { result?: { tools?: Array<{ name: string }> } };

  const names = (toolsRes.result?.tools || []).map((t) => t.name);
  console.log("Available PerpSpread MCP tools:", names.join(", "));

  const calendarRes = (await callMcp({
    jsonrpc: "2.0",
    id: 2,
    method: "tools/call",
    params: { name: "get_funding_calendar", arguments: {} },
  })) as {
    result?: {
      structuredContent?: {
        snapshotAt?: string;
        counts?: { clearsVip0Count?: number; totalQualifyingPairs?: number };
      };
    };
  };

  const sc = calendarRes.result?.structuredContent;
  console.log("Snapshot UTC:", sc?.snapshotAt);
  console.log("Qualifying pairs:", sc?.counts?.totalQualifyingPairs, "| Clears VIP 0:", sc?.counts?.clearsVip0Count);
}

main().catch((err) => {
  console.error(err);
  process.exit(1);
});
