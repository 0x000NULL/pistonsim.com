#!/usr/bin/env bash
# check-live.sh: production still serves what the build gate assumes. It covers what no build can
# see: Cloudflare dashboard settings (redirects, HSTS, Email Address Obfuscation) and the headers
# the edge sends. The site workflow runs it every day; run it by hand from anywhere in the repo:
#   bash scripts/check-live.sh
# Every check runs; each failure prints an ::error:: line, and the script exits 1 if any failed.
set -u
cd "$(dirname "$0")/.."
SITE=https://pistonsim.com
T=$(mktemp -d)
trap 'rm -rf "$T"' EXIT
failed=0
pass() { echo "ok: $1"; }
fail() {
  echo "::error::FAIL: $1"
  failed=1
}

# get URL [curl options]: status in $code, headers in $T/h, body in $T/b. Fails on a 403 or a
# Cloudflare challenge: that means Bot Fight Mode blocked the runner, not that a setting changed.
get() {
  : > "$T/h"
  : > "$T/b"
  code=$(curl -sS --max-time 30 -o "$T/b" -D "$T/h" -w '%{http_code}' "$@") || code=000
  if [ "$code" = 403 ] || grep -qi '^cf-mitigated: *challenge' "$T/h"; then
    fail "runner blocked: $1 answered $code or a challenge (not a settings failure)"
    return 1
  fi
}
get200() {
  get "$@" || return 1
  [ "$code" = 200 ] || { fail "$1 answered $code, expected 200"; return 1; }
}
# header NAME: the value of a response header from the last get
header() { grep -i "^$1:" "$T/h" | head -n 1 | cut -d: -f2- | tr -d '\r' | sed 's/^ *//'; }

# pages.dev and www redirect to the apex, keeping the path and query (the Bulk Redirect)
for host in pistonsim-com.pages.dev www.pistonsim.com; do
  path='/faq/?utm_source=check-live&x=1'
  get "https://$host$path" || continue
  location=$(header location)
  if [ "$code" = 301 ] && [ "$location" = "$SITE$path" ]; then
    pass "$host 301-redirects to $SITE, keeping the path and query"
  else
    fail "https://$host$path answered $code ${location:-without a Location}; expected 301 to $SITE$path"
  fi
done

if get200 "$SITE/"; then
  hsts=$(header strict-transport-security)
  case "$hsts" in
    '') fail '/ has no Strict-Transport-Security header' ;;
    *[Pp]reload*) fail "HSTS has preload: $hsts" ;;
    *) pass "HSTS without preload: $hsts" ;;
  esac
  [ -n "$(header etag)" ] && pass "/ has an ETag" || fail '/ has no ETag'
  # the Web Analytics beacon needs script-src (or default-src, when there is none) to allow it
  directives=$(header content-security-policy | tr ';' '\n' | sed 's/^ *//')
  src=$(grep '^script-src ' <<< "$directives" || grep '^default-src ' <<< "$directives")
  case " $src " in
    *' https://static.cloudflareinsights.com '*) pass 'the CSP allows https://static.cloudflareinsights.com' ;;
    *) fail "the CSP blocks the Web Analytics beacon: ${src:-no script-src or default-src}" ;;
  esac
fi

if get200 "$SITE/robots.txt"; then
  grep -qi '^Content-Signal:' "$T/b" && pass 'robots.txt has a Content-Signal line' ||
    fail 'robots.txt has no Content-Signal line'
  # A group is one or more User-agent lines and the rules after them; find "Disallow: /" in the * group
  if awk '{ sub(/#.*/, ""); gsub(/^[ \t]+|[ \t\r]+$/, "") }
      $0 == "" { next }
      { key = tolower($0); sub(/[ \t]*:.*/, "", key); value = $0; sub(/^[^:]*:[ \t]*/, "", value) }
      key == "user-agent" { if (rules) { star = 0; rules = 0 } if (value == "*") star = 1; next }
      key == "allow" || key == "disallow" { rules = 1; if (star && key == "disallow" && value == "/") found = 1 }
      END { exit !found }' "$T/b"; then
    fail 'robots.txt disallows / for User-agent: *'
  else
    pass 'robots.txt does not disallow / for User-agent: *'
  fi
fi

# the release files lib/release.ts names, which must carry X-Robots-Tag: noindex
version=$(sed -n "s/^  version: '\(.*\)',$/\1/p" lib/release.ts)
files=$(sed -n "s/^    name: '\(.*\)',$/\1/p" lib/release.ts)
[ -n "$version" ] && [ -n "$files" ] || fail 'cannot read the release version and file names from lib/release.ts'
for f in $files; do
  get200 "$SITE/downloads/$version/$f" -I || continue
  header x-robots-tag | grep -qi noindex && pass "/downloads/$version/$f is sent X-Robots-Tag: noindex" ||
    fail "/downloads/$version/$f is sent no X-Robots-Tag: noindex"
done

if get200 "$SITE/.well-known/security.txt"; then
  expires=$(sed -n 's/^Expires: *//p' "$T/b" | tr -d '\r')
  if [ "$(date -u -d "$expires" +%s 2> /dev/null || echo 0)" -gt "$(date -u -d '+30 days' +%s)" ]; then
    pass "security.txt Expires $expires is more than 30 days ahead"
  else
    fail "security.txt Expires '${expires}' is not more than 30 days ahead"
  fi
fi

if get200 "$SITE/og-image-v1.png"; then
  type=$(header content-type)
  [ "${type%%;*}" = image/png ] && pass '/og-image-v1.png is 200 image/png' ||
    fail "/og-image-v1.png is 200 but $type"
fi

if get200 "$SITE/contact/"; then
  grep -q 'mailto:support@pistonsim.com' "$T/b" && pass '/contact/ links mailto:support@pistonsim.com' ||
    fail '/contact/ has no mailto:support@pistonsim.com link'
  grep -q '/cdn-cgi/l/email-protection' "$T/b" &&
    fail '/contact/ has /cdn-cgi/l/email-protection: Email Address Obfuscation is on' ||
    pass '/contact/ has no /cdn-cgi/l/email-protection'
fi

if [ "$failed" = 0 ]; then echo 'check-live: all checks passed'; else
  echo 'check-live: FAILED'
  exit 1
fi
