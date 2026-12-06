import { put, del, list } from "@vercel/blob";
import { createHmac, randomBytes, timingSafeEqual } from "node:crypto";
import { gunzipSync } from "node:zlib";
import { css, browserScript } from "./view";

export const dynamic = "force-dynamic";
export const runtime = "nodejs";
type Context = { params: Promise<{ access: string }> };
type Settings = { path: string; signing: string; passwordMac: string; content: string };
type Roadmap = { article: string; ids: string[]; hero: [string, string] };
const maxAge = 12 * 60 * 60;
const cookieName = "__Secure-writing-session";
const prefix = "writing-progress/v1/";
const baseHeaders = {
  "Cache-Control": "private, no-store, max-age=0",
  "CDN-Cache-Control": "no-store",
  "Vercel-CDN-Cache-Control": "no-store",
  "X-Robots-Tag": "noindex, nofollow, noarchive",
  "X-Content-Type-Options": "nosniff",
  "Referrer-Policy": "same-origin",
};
function settings(): Settings | null {
  try {
    const v = JSON.parse(process.env.WRITING_PRIVATE_CONFIG ?? "null");
    if (v && /^[a-f0-9]{48}$/.test(v.path) && /^[a-f0-9]{64}$/.test(v.signing) &&
        /^[a-f0-9]{64}$/.test(v.passwordMac) && typeof v.content === "string") return v;
  } catch {}
  return null;
}
function safeEqual(a: string,b: string) {
  const x = Buffer.from(a), y = Buffer.from(b);
  return x.length === y.length && timingSafeEqual(x,y);
}
function mac(s: Settings, purpose: string, value: string) {
  return createHmac("sha256",Buffer.from(s.signing,"hex")).update(purpose).update("\0").update(value).digest("hex");
}
function session(s: Settings) {
  const v = String(Math.floor(Date.now()/1000) + maxAge) + "." + randomBytes(16).toString("hex");
  return v + "." + mac(s,"session",v);
}
function authenticated(req: Request,s: Settings) {
  const cookie = (req.headers.get("cookie") || "").split(/;\s*/).find(v=>v.startsWith(cookieName+"="));
  if (!cookie) return false;
  const v = cookie.slice(cookieName.length+1);
  const m = /^(\d{10}\.[0-9a-f]{32})\.([0-9a-f]{64})$/.exec(v);
  return !!m && Number(m[1].split(".")[0]) >= Math.floor(Date.now()/1000) && safeEqual(m[2],mac(s,"session",m[1]));
}
function shell(content: string,status = 200, interactive = false) {
  const nonce = randomBytes(18).toString("base64");
  return new Response('<!doctype html><html lang="en"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>Writing</title><style nonce="'+nonce+'">'+css+'</style></head><body>'+content+
    (interactive ? '<script nonce="'+nonce+'">'+browserScript+'</script>' : '')+'</body></html>', {
    status, headers:{...baseHeaders,"Content-Type":"text/html; charset=utf-8","Content-Security-Policy":
      "default-src 'none'; style-src 'nonce-"+nonce+"'; script-src 'nonce-"+nonce+"'; form-action 'self'; connect-src 'self'; frame-ancestors 'none'; base-uri 'none'"},
  });
}
function unlock(error = false) {
  return shell('<main class="lock"><p class="eyebrow">Portfolio / Private</p><h1>Writing</h1><p class="lede">Enter your password to open this space.</p><form method="post"><input type="hidden" name="intent" value="unlock"><label for="password">Password</label><input id="password" name="password" type="password" required maxlength="256" autocomplete="current-password">'+
    (error ? '<p class="error" role="alert">That password didn’t match.</p>' : '')+'<button>Unlock Writing</button></form><a href="/">Back to portfolio</a></main>', error ? 401 : 200);
}
const gone = () => new Response("Not found", {status:404,headers:baseHeaders});
const json = (body: unknown,status = 200) => Response.json(body,{status,headers:baseHeaders});
function routePath(s: Settings) { return "/writing/private/"+s.path; }
function redirect(s: Settings,value: string,age: number) {
  return new Response(null,{status:303,headers:{...baseHeaders,Location:routePath(s),
    "Set-Cookie":cookieName+"="+value+"; Path="+routePath(s)+"; HttpOnly; Secure; SameSite=Strict; Max-Age="+age}});
}
function roadmap(s: Settings): Roadmap {
  return JSON.parse(gunzipSync(Buffer.from(s.content,"base64")).toString("utf8"));
}
const encode = (s: string) => s.replace(/[&<>"']/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]??c));
async function progress() {
  // Listing object names reads the authoritative set, independent of Blob CDN caching.
  const saved = await list({prefix,limit:100});
  return new Set(saved.blobs.map(b=>b.pathname.slice(prefix.length)));
}
export async function GET(req:Request,ctx:Context) {
  const s = settings();
  if (!s || !safeEqual((await ctx.params).access,s.path)) return gone();
  if (!authenticated(req,s)) return unlock();
  const data = roadmap(s);
  let done: Set<string>;
  try { done = await progress(); }
  catch { return shell('<main class="lock"><h1>Progress unavailable</h1><p>Nothing has been reset. Try reloading in a moment.</p></main>',503); }
  const count = data.ids.filter(id=>done.has(id)).length;
  const article = data.article.replace(/data-task="([^"]+)"/g,(all,id)=>done.has(id)?all+" checked":all);
  const toc = [["first","This week"],["overview","Overview"],["gates","Quarterly gates"],["months","Monthly plan"],["project","Project"],["market","Market check"],["ready","Readiness"]].map(([id,label])=>'<a href="#'+id+'">'+label+'</a>').join("");
  return shell('<a class="skip" href="#reading">Skip to roadmap</a><header class="top"><a href="/" class="brand">Portfolio <span>/</span> Writing</a><form method="post"><input type="hidden" name="intent" value="lock"><button class="secondary">Lock page</button></form></header><main class="layout" id="reading"><header class="hero"><div class="hero-copy"><p class="eyebrow"><span class="dot"></span> Private roadmap · Dec 2026 – Nov 2027</p><h1>'+encode(data.hero[0])+'</h1><p class="lede">'+encode(data.hero[1])+'</p></div><div class="metrics"><div><span class="overline">Roadmap progress</span><strong id="count">'+count+' / '+data.ids.length+' complete</strong></div><progress aria-label="Roadmap progress" id="meter" value="'+count+'" max="'+data.ids.length+'"></progress><small id="save" aria-live="polite">Progress syncs across devices.</small><button id="retry" class="secondary" type="button" hidden>Retry save</button></div></header><div class="reading-grid"><nav aria-label="On this page" class="toc"><p class="overline">On this page</p>'+toc+'</nav><div class="sections">'+article+'<footer>Writing · Private roadmap</footer></div></div></main>',200,true);
}
export async function POST(req:Request,ctx:Context) {
  const s = settings();
  if (!s || !safeEqual((await ctx.params).access,s.path)) return gone();
  const origin = req.headers.get("origin");
  if (!origin || origin !== "https://"+req.headers.get("host")) return json({error:"Invalid request"},403);
  const length = Number(req.headers.get("content-length") || 0);
  if (length > 4096) return json({error:"Request too large"},413);
  if (req.headers.get("content-type")?.startsWith("application/json")) {
    if (!authenticated(req,s)) return json({error:"Unlock Writing to save progress"},401);
    let change: { id?: unknown; checked?: unknown } | null;
    try { change = await req.json(); } catch { return json({error:"Invalid request"},400); }
    if (!change || typeof change.id !== "string" || typeof change.checked !== "boolean" ||
      !roadmap(s).ids.includes(change.id)) return json({error:"Invalid checklist item"},400);
    const path = prefix + change.id;
    try {
      if (change.checked) await put(path,"1",{access:"private",allowOverwrite:true,addRandomSuffix:false});
      else await del(path);
      return json({saved:true});
    } catch { return json({error:"Progress could not be saved"},503); }
  }
  let fields: FormData;
  try { fields = await req.formData(); } catch { return json({error:"Invalid request"},400); }
  if (fields.get("intent") === "lock") return redirect(s,"",0);
  const password = fields.get("password");
  if (fields.get("intent") !== "unlock" || typeof password !== "string" || password.length > 256 ||
    !safeEqual(mac(s,"password",password),s.passwordMac)) return unlock(true);
  return redirect(s,session(s),maxAge);
}
