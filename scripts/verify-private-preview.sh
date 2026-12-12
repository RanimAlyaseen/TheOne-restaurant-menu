#!/usr/bin/env bash
# Run AFTER an approved deployment, from a machine that is NOT signed in to
# Cloudflare Access. Proves an anonymous visitor cannot read the site.
#   scripts/verify-private-preview.sh https://menu-demo-preview.pages.dev https://<hash>.menu-demo-preview.pages.dev
set -u
fail=0
for base in "$@"; do
  for path in / /tr /en/menu/breakfast /ar/item/karisik-izgara /assets/ /robots.txt /404.html; do
    url="${base%/}${path}"
    out=$(curl -s -o /tmp/vpp.body -w '%{http_code} %{redirect_url}' --max-redirs 0 "$url")
    code=${out%% *}; loc=${out#* }
    if [[ "$code" =~ ^(302|303|401|403)$ ]] && { [[ "$loc" == *cloudflareaccess.com* ]] || [[ "$code" =~ ^(401|403)$ ]]; }; then
      if grep -qiE 'Menemen|Lokanta Sofra|₺' /tmp/vpp.body; then
        echo "FAIL $url: blocked status but menu content in body"; fail=1
      else
        echo "ok   $url -> $code ${loc:0:60}"
      fi
    else
      echo "FAIL $url -> $code (expected a redirect to Cloudflare Access or 401/403)"; fail=1
    fi
  done
done
exit $fail
