#!/bin/sh
# docs/vendor に実行時に読み込む部品をコピーする（npm install の後に1回）
cd "$(dirname "$0")" && mkdir -p docs/vendor/ffmpeg docs/vendor/core docs/vendor/pdfjs &&
cp node_modules/@ffmpeg/ffmpeg/dist/esm/*.js docs/vendor/ffmpeg/ &&
cp node_modules/@ffmpeg/core/dist/esm/ffmpeg-core.js node_modules/@ffmpeg/core/dist/esm/ffmpeg-core.wasm docs/vendor/core/ &&
cp node_modules/pdfjs-dist/build/pdf.min.mjs node_modules/pdfjs-dist/build/pdf.worker.min.mjs docs/vendor/pdfjs/
