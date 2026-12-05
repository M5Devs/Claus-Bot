# Claus-Bot Assets

Media files hosted on Hugging Face.

## Download
```bash
huggingface-cli download M5-Dev/Claus-Bot-Assets \
  --repo-type dataset \
  --local-dir ./assets
```

## Structure
```
assets/
├── audio/     ← mp3, mp4 files
├── img/       ← jpg, png, webp, gif files
├── fonts/     ← ttf, otf, woff files
└── docs/      ← pdf files
```

## Missing assets
44 audio/media references exist in plugins but were absent
from the original source archives.
