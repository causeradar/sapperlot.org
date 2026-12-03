import html from "./index.html";

export default {
  async fetch(request) {
    const url = new URL(request.url);
    const headers = {
      "X-Content-Type-Options": "nosniff",
      "Referrer-Policy": "strict-origin-when-cross-origin",
      "X-Frame-Options": "DENY",
      "Content-Security-Policy": "frame-ancestors 'none'; object-src 'none'; base-uri 'self'",
      "Permissions-Policy": "camera=(), microphone=(), geolocation=()",
      "Cache-Control": "no-cache",
      "X-Sapperlot-Version": "2.0"
    };
    if (request.method !== "GET" && request.method !== "HEAD") {
      return new Response("Method Not Allowed", {status:405,headers:{...headers,Allow:"GET, HEAD"}});
    }
    const head = request.method === "HEAD";
    if (url.pathname === "/" || url.pathname === "/index.html") {
      return new Response(head ? null : html, {headers:{...headers,"Content-Type":"text/html; charset=utf-8"}});
    }
    if (url.pathname === "/robots.txt") {
      return new Response(head ? null : "User-agent: *\nAllow: /\n", {headers:{...headers,"Content-Type":"text/plain; charset=utf-8"}});
    }
    return new Response(head ? null : "Sapperlot! Diese Seite gibt es nicht.", {status:404,headers:{...headers,"Content-Type":"text/plain; charset=utf-8"}});
  }
};
