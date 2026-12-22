#!/bin/bash
# usage: sheet.sh out.jpg t1 t2 ... (up to 8) -> 4x2 sheet
out=$1; shift; args=""; n=0; for x in "$@"; do args="$args -i stills/s_$x.jpg"; n=$((n+1)); done
lay="0_0|w0_0|w0+w0_0|w0+w0+w0_0|0_h0|w0_h0|w0+w0_h0|w0+w0+w0_h0"; lay=$(echo $lay | cut -d'|' -f1-$n)
ffmpeg -y -loglevel error $args -filter_complex "xstack=inputs=$n:layout=$lay,scale=1800:-1" $out
