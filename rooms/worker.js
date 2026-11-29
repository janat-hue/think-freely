// Initial deployment check. No room creation or student data is accepted.
import { DurableObject } from "cloudflare:workers";

export class CreativeRoom extends DurableObject {
  async fetch(request) {
    if (new URL(request.url).pathname !== "/health" || request.method !== "GET") {
      return new Response("Not found", { status: 404 });
    }
    return Response.json({ durableObject: "ok", mode: "infrastructure-check" }, {
      headers: { "Cache-Control": "no-store" }
    });
  }
}

export default {
  async fetch(request, env) {
    const url = new URL(request.url);
    if (request.method !== "GET" || !["/", "/health"].includes(url.pathname)) {
      return new Response("Not found", { status: 404 });
    }
    try {
      const namespace = env.ROOMS.jurisdiction("eu");
      const stub = namespace.getByName("infrastructure-check");
      const check = await stub.fetch("https://internal.invalid/health");
      if (!check.ok) throw new Error("Binding unavailable");
      return Response.json({
        service: "Think Freely Rooms",
        status: "ready-for-development",
        durableObjects: "ok",
        roomJurisdiction: "eu",
        roomsEnabled: false,
        studentDataAccepted: false
      }, { headers: { "Cache-Control": "no-store", "X-Content-Type-Options": "nosniff" } });
    } catch {
      return Response.json({service:"Think Freely Rooms", status:"binding-check-failed", roomsEnabled:false},
        {status:503,headers:{"Cache-Control":"no-store"}});
    }
  }
};
