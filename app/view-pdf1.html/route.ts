/** Old static PDF viewer. The file is gone and has no replacement. */
function gone(): Response {
  return new Response("Gone", {
    status: 410,
    headers: {
      "Content-Type": "text/plain; charset=utf-8",
      "X-Robots-Tag": "noindex, nofollow",
      "Cache-Control": "public, max-age=86400",
    },
  });
}

export function GET(): Response {
  return gone();
}

export function HEAD(): Response {
  return gone();
}
