#!/usr/bin/env bash
# Regenerates every GLB in pilots/shared/models with Blender 5.3+ (headless).
# Usage: tools/blender/build_all.sh   (override the binary with BLENDER=/path/to/blender)
set -euo pipefail
ROOT="$(cd "$(dirname "$0")/../.." && pwd)"
BLENDER="${BLENDER:-blender}"
cd "$ROOT"
export GD_PREVIEW="${GD_PREVIEW:-0}"
for script in build_trailer.py build_golfer.py build_partner_kit.py build_trees.py build_venue_city.py build_venue_estate.py build_venue_airport.py build_venue_festival.py build_people.py; do
  echo "== $script"
  "$BLENDER" -b --factory-startup --python "tools/blender/$script"
done
