#!/bin/sh
# Refait les deux CV et les deux images de partage à partir de ce dossier.
# Demande Google Chrome, et `sips`, fourni avec macOS. À lancer après toute
# modification d'un fichier d'ici, puis relire le résultat à l'œil.
set -e
cd "$(dirname "$0")"
ICI="file://$(pwd | sed 's/ /%20/g')"
CHROME="/Applications/Google Chrome.app/Contents/MacOS/Google Chrome"
OPTIONS="--headless=new --disable-gpu --allow-file-access-from-files --virtual-time-budget=3000"
DOCS=../public/assets/documents
IMAGES=../public/assets/images

"$CHROME" $OPTIONS --no-pdf-header-footer --print-to-pdf="$DOCS/CV_Benjamin_Balayre_FR.pdf" "$ICI/cv-fr.html"
"$CHROME" $OPTIONS --no-pdf-header-footer --print-to-pdf="$DOCS/CV_Benjamin_Balayre_EN.pdf" "$ICI/cv-en.html"

for langue in fr en; do
  "$CHROME" $OPTIONS --hide-scrollbars --window-size=1200,630 --screenshot="$IMAGES/og-$langue.png" "$ICI/og.html#$langue"
  sips -s format jpeg -s formatOptions 88 "$IMAGES/og-$langue.png" --out "$IMAGES/og-$langue.jpg" >/dev/null
  rm "$IMAGES/og-$langue.png"
done
mv "$IMAGES/og-fr.jpg" "$IMAGES/og.jpg"
