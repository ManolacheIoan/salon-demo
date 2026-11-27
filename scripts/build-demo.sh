#!/usr/bin/env bash
# Construiește demo-ul publicat: tema implicită la rădăcină + cealaltă temă în /barber/ (sau /salon/).
# Variabile: BASE_PATH (ex. /salon-demo), SITE_URL (ex. https://user.github.io/salon-demo)
set -euo pipefail
BASE="${BASE_PATH:-}"
SITE="${SITE_URL:-}"
PRINCIPALA="$(node -e "const s=require('fs').readFileSync('content/site.ts','utf8');console.log(s.match(/export const tema: NumeTema = \"(\w+)\"/)[1])")"
ALTA=$([ "$PRINCIPALA" = salon ] && echo barber || echo salon)

rm -rf out out-alt
THEME=$ALTA BASE_PATH="$BASE/$ALTA" SITE_URL="${SITE:+$SITE/$ALTA}" ALT_THEME_URL="$BASE/" npx next build
mv out out-alt
THEME=$PRINCIPALA BASE_PATH="$BASE" SITE_URL="$SITE" ALT_THEME_URL="$BASE/$ALTA/" npx next build
mv out-alt "out/$ALTA"
rm -f "out/$ALTA/robots.txt" "out/$ALTA/sitemap.xml"
echo "Gata: tema $PRINCIPALA la $BASE/, tema $ALTA la $BASE/$ALTA/"
