/**
 * Cloudflare Pages Function for the release files that were taken down.
 *
 * Pages keeps the files of an older deploy for up to a week and still serves them after they are
 * gone from the repo. A Function runs before those copies, so every address in this folder answers
 * 404 at once. The bare folder goes to /download/, the same as in public/_redirects, because
 * _redirects does not apply where a Function answers.
 *
 * Delete this file when 0.1.0-alpha should be served again.
 */
export function onRequest({ params }: { params: { path?: string | string[] } }): Response {
  if (!params.path || params.path.length === 0) {
    return new Response(null, { status: 301, headers: { Location: '/download/' } })
  }
  return new Response('This file is down for now. See https://pistonsim.com/download/\n', {
    status: 404,
    headers: {
      'Cache-Control': 'no-store',
      'Content-Type': 'text/plain; charset=utf-8',
      'X-Content-Type-Options': 'nosniff',
      'X-Robots-Tag': 'noindex',
    },
  })
}
