# Prints how Kokoro phonemizes test words in American and British English, and what
# lib/indian_tts.py turns them into. Used to tune the Indian English rules by ear and eye
# (see docs/reports/kokoro-indian-english.md).
#
#   .venv/bin/python tools/voice/phoneme-compare.py hyperframes/lib [word ...]
import sys
sys.path.insert(0, sys.argv[1])
import indian_tts as it
from kokoro_onnx import Kokoro
k = Kokoro(it.MODEL, it.VOICES)
WORDS = sys.argv[2:] or ["time", "doctor", "water", "car", "first", "very", "we", "think", "this", "day", "go", "father", "object", "our"]
for w in WORDS:
    us = k.tokenizer.phonemize(w, "en-us").strip()
    gb = k.tokenizer.phonemize(w, "en-gb").strip()
    mid = it.phonemize(k, w)
    print(f"{w:8} us={us:12} gb={gb:12} -> {it.indianise(mid)}")
