#!/usr/bin/env bash
# Aggressive web optimization for pathogen GLBs.
# Pipeline: decompress → simplify → resize textures → webp → draco
set -euo pipefail

ROOT_DIR="$(cd "$(dirname "${BASH_SOURCE[0]}")/.." && pwd)"
GLTF_TRANSFORM="$ROOT_DIR/app/node_modules/.bin/gltf-transform"
MODELS_DIR="$ROOT_DIR/app/public/assets/models"
OUT_DIR="$ROOT_DIR/app/public/assets/models-optimized"
WORK_DIR="$(mktemp -d)"

cleanup() { rm -rf "$WORK_DIR"; }
trap cleanup EXIT

if [[ ! -x "$GLTF_TRANSFORM" ]]; then
  echo "Missing gltf-transform. Run: npm install --prefix app" >&2
  exit 1
fi

mkdir -p "$OUT_DIR"

for INPUT in "$MODELS_DIR"/*.glb; do
  NAME="$(basename "$INPUT")"
  BASE="${NAME%.glb}"
  W="$WORK_DIR/$BASE"
  OUT="$OUT_DIR/$NAME"
  mkdir -p "$W"

  echo "→ Optimizing $NAME ($(du -h "$INPUT" | cut -f1))"

  "$GLTF_TRANSFORM" dedup "$INPUT" "$W/1.glb" 2>/dev/null || true
  # If dedup failed silently, copy
  [[ -f "$W/1.glb" ]] || cp "$INPUT" "$W/1.glb"

  "$GLTF_TRANSFORM" prune "$W/1.glb" "$W/2.glb"
  "$GLTF_TRANSFORM" weld "$W/2.glb" "$W/3.glb"
  "$GLTF_TRANSFORM" simplify "$W/3.glb" "$W/4.glb" --ratio 0.45 --error 0.001
  "$GLTF_TRANSFORM" resize "$W/4.glb" "$W/5.glb" --width 512 --height 512
  "$GLTF_TRANSFORM" webp "$W/5.glb" "$W/6.glb" --quality 80 --effort 5
  "$GLTF_TRANSFORM" draco "$W/6.glb" "$OUT" \
    --method edgebreaker \
    --encode-speed 5 \
    --decode-speed 5 \
    --quantize-position 14 \
    --quantize-normal 10 \
    --quantize-texcoord 12

  echo "  done → $OUT ($(du -h "$OUT" | cut -f1))"
done

echo
echo "Replacing originals with optimized models…"
for OUT in "$OUT_DIR"/*.glb; do
  NAME="$(basename "$OUT")"
  cp -f "$OUT" "$MODELS_DIR/$NAME"
  echo "  $NAME → $(du -h "$MODELS_DIR/$NAME" | cut -f1)"
done

echo
echo "Models folder size:"
du -sh "$MODELS_DIR"
