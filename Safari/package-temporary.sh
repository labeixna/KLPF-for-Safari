#!/bin/sh
# Export only the web extension files tracked in the current commit.
set -eu
cd "$(dirname "$0")/.."
out=KLPF-for-Safari-Temporary.zip
git archive --format=zip -o "$out" HEAD -- \
    LICENSE manifest.json background.html background.js scripts.config.js \
    background features gas icon offscreen setting vendor
unzip -tq "$out"
shasum -a 256 "$out"
