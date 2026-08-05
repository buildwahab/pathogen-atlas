#!/usr/bin/env bash

set -euo pipefail

ROOT_DIR="$(cd "$(dirname "${BASH_SOURCE[0]}")/.." && pwd)"
GLTF_TRANSFORM="$ROOT_DIR/app/node_modules/.bin/gltf-transform"
INPUT="$ROOT_DIR/app/public/assets/models/sars-cov-2.glb"
OUTPUT_DIR="$ROOT_DIR/app/public/assets/models-optimized"
OUTPUT="$OUTPUT_DIR/sars-cov-2.glb"
TEXTURE_INPUT=""
WORK_DIR="$(mktemp -d)"

cleanup() {
  rm -rf "$WORK_DIR"
}
trap cleanup EXIT

if [[ ! -x "$GLTF_TRANSFORM" ]]; then
  echo "glTF-Transform CLI is not installed. Run: npm install --prefix app" >&2
  exit 1
fi

case "${1:-}" in
  "")
    ;;
  --2048)
    OUTPUT="$OUTPUT_DIR/sars-cov-2-2048.glb"
    ;;
  *)
    echo "Usage: $0 [--2048]" >&2
    exit 1
    ;;
esac

mkdir -p "$OUTPUT_DIR"

# Lossless document cleanup and geometry sharing.
"$GLTF_TRANSFORM" dedup "$INPUT" "$WORK_DIR/01-dedup.glb"
"$GLTF_TRANSFORM" prune "$WORK_DIR/01-dedup.glb" "$WORK_DIR/02-prune.glb"
"$GLTF_TRANSFORM" weld "$WORK_DIR/02-prune.glb" "$WORK_DIR/03-weld.glb"

# Meshoptimizer vertex/index reordering, optimized for transmission size.
# Draco is used for final geometry encoding; EXT_meshopt_compression cannot encode
# the same primitive simultaneously with KHR_draco_mesh_compression.
"$GLTF_TRANSFORM" reorder "$WORK_DIR/03-weld.glb" "$WORK_DIR/04-reorder.glb" --target size

# The optional proof-of-concept variant downsamples all source textures with
# Lanczos3 while preserving their aspect ratio, material slots, and UVs.
TEXTURE_INPUT="$WORK_DIR/04-reorder.glb"
if [[ "${1:-}" == "--2048" ]]; then
  "$GLTF_TRANSFORM" resize "$TEXTURE_INPUT" "$WORK_DIR/05-resize.glb" \
    --width 2048 --height 2048 --filter lanczos3
  TEXTURE_INPUT="$WORK_DIR/05-resize.glb"
fi

# Replace PNG payloads with WebP while retaining the selected dimensions.
"$GLTF_TRANSFORM" webp "$TEXTURE_INPUT" "$WORK_DIR/06-webp.glb" \
  --formats png --quality 85 --effort 6

# Final lossy geometry quantization and Draco compression.
"$GLTF_TRANSFORM" draco "$WORK_DIR/06-webp.glb" "$OUTPUT" \
  --method edgebreaker --encode-speed 5 --decode-speed 5 \
  --quantize-position 14 --quantize-normal 10 --quantize-texcoord 12

echo "Optimized model written to: $OUTPUT"
