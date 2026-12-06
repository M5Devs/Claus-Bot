# Claus-Bot Assets

Media files hosted on Hugging Face:
https://huggingface.co/datasets/M5-Dev/Claus-Bot-Assets

## Download
```bash
huggingface-cli download M5-Dev/Claus-Bot-Assets \
  --repo-type dataset \
  --local-dir ./assets
```

## Structure
```
assets/
├── *.mp3, *.mp4   ← media files, flat at assets root
├── img/           ← jpg, png, webp, gif files
├── fonts/         ← ttf, otf, woff files
└── docs/          ← pdf files
```

## Missing assets
44 audio/media references exist in plugins but were absent
from the original source archives.
