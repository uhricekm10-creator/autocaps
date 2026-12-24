#!/bin/bash
# builds web/photos.js from photos/*.jpg (gitignored, photos are the user's)
cd "$(dirname "$0")"; out=web/photos.js; echo -n "const PH={};const PHI={};" > $out
for f in photos/*.jpg; do k=$(basename $f .jpg); echo -n "PH.$k='data:image/jpeg;base64,$(base64 -w0 $f)';" >> $out; done
echo "for(const k in PH){const i=new Image();i.src=PH[k];PHI[k]=i;}" >> $out
