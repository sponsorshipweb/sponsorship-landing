import { getAllPostsMeta } from "@/utils/mdx";
import { absUrl } from "@/utils/seo";

export const dynamic = "force-static";

const esc = (t: string) => t.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;");

export function GET() {
  const items = getAllPostsMeta()
    .map(
      (p) => `<item><title>${esc(p.title)}</title><link>${absUrl(p.url)}</link><guid>${absUrl(p.url)}</guid>` +
        `<pubDate>${new Date(p.date).toUTCString()}</pubDate><description>${esc(p.excerpt)}</description></item>`
    )
    .join("\n");
  const xml = `<?xml version="1.0" encoding="UTF-8"?>
<rss version="2.0" xmlns:atom="http://www.w3.org/2005/Atom"><channel>
<title>Blog de Sponsorship</title>
<link>${absUrl("/")}</link>
<atom:link href="${absUrl("/rss.xml")}" rel="self" type="application/rss+xml"/>
<description>Guías de publicidad con influencers y creadores UGC en Argentina.</description>
<language>es-ar</language>
${items}
</channel></rss>`;
  return new Response(xml, { headers: { "Content-Type": "application/rss+xml; charset=utf-8" } });
}
