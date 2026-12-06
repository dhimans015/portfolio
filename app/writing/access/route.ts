import { POST as privatePost } from "../private/[access]/route";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

export async function POST(request: Request) {
  // This public endpoint only unlocks Writing. Its response never discloses the
  // private address until the shared server-side password check succeeds.
  const headers = { "Cache-Control": "private, no-store", "X-Robots-Tag": "noindex, nofollow" };
  if (!request.headers.get("content-type")?.startsWith("application/x-www-form-urlencoded")) {
    return new Response(null, {status:415,headers});
  }
  let path: string | undefined;
  try { path = JSON.parse(process.env.WRITING_PRIVATE_CONFIG ?? "null")?.path; } catch {}
  if (typeof path !== "string" || !/^[a-f0-9]{48}$/.test(path)) {
    return new Response("Writing is not available here.", {status:404,headers});
  }
  const result = await privatePost(request, {params:Promise.resolve({access:path})});
  if (result.status === 401) {
    return new Response(null,{status:303,headers:{...headers,Location:"/writing?invalid=1"}});
  }
  // A valid authentication response always has a nonempty, 12-hour cookie.
  // Don't disclose the private URL on a malformed or unauthenticated lock request.
  if (result.status === 303 && !result.headers.get("set-cookie")?.includes("Max-Age=43200")) {
    return new Response(null,{status:303,headers:{...headers,Location:"/writing"}});
  }
  return result;
}
