import type { Env } from "./types";
import { corsHeaders, jsonResponse } from "./middleware/securityHeaders";
import { checkRateLimit } from "./middleware/rateLimit";
import { handleHealth } from "./routes/health";
import { handleScan } from "./routes/scan";
import { handleEmergencyCreate } from "./routes/emergency";
import { handleChat } from "./routes/chat";

export default {
  async fetch(request: Request, env: Env): Promise<Response> {
    if (request.method === "OPTIONS") {
      return new Response(null, { headers: corsHeaders });
    }

    const ip = request.headers.get("CF-Connecting-IP") || "unknown";
    if (!checkRateLimit(ip, 60, 60_000)) {
      return jsonResponse({ error: "Rate limit exceeded. Please try again shortly." }, 429);
    }

    const url = new URL(request.url);
    const path = url.pathname;

    if (path === "/api/health" && request.method === "GET") {
      return handleHealth();
    }
    if (path === "/api/scan" && request.method === "POST") {
      return handleScan(request, env);
    }
    if (path === "/api/emergency" && request.method === "POST") {
      return handleEmergencyCreate(request, env);
    }
    if (path === "/api/chat" && request.method === "POST") {
      return handleChat(request, env);
    }

    return jsonResponse({ error: "Not Found", path }, 404);
  },
};
