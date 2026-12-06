import { jsonResponse } from "../middleware/securityHeaders";

export function handleHealth(): Response {
  return jsonResponse({
    status: "ok",
    service: "cyber-mitra-api",
    timestamp: new Date().toISOString(),
  });
}
