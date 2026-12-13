#!/bin/bash
# Télécharge les modèles de données utilisés par le montage (non versionnés dans le dépôt).
# - RNNoise « somnolent-hogwash » : débruitage de la voix (filtre ffmpeg arnndn)
set -e
cd "$(dirname "$0")/.."
mkdir -p models
[ -s models/sh.rnnn ] || curl -sSL -o models/sh.rnnn \
  https://raw.githubusercontent.com/GregorR/rnnoise-models/master/somnolent-hogwash-2018-09-01/sh.rnnn
echo "modèles prêts : $(ls models | tr '\n' ' ')"
