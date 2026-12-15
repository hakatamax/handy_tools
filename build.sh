#!/bin/sh
cd "$(dirname "$0")" && rm -f docs/app.js docs/c-*.js && npx esbuild src/main.js --bundle --format=esm --splitting --outdir=docs --entry-names=app --chunk-names=c-[hash] --platform=browser --target=chrome110 --minify --legal-comments=none --external:fs --external:path --external:crypto --log-level=warning
