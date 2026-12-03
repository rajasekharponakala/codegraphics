# From Indian English to Telugu TTS: a transfer-learning guide

_Copy of the Claude Docs report at https://claude.ai/artifact/BsTWyAJWf7HW4XbLfnuqSH, exported into the repo on 2026-12-03._

2026-11-25 · rajasekhar

## Summary

**What does not carry over.** The Indian English trick worked because Kokoro already knew English: we only changed which English sounds it was asked to make. Kokoro was not trained on Telugu, so rewriting phonemes cannot make it speak Telugu well. Telugu needs a model that has heard Telugu.

**What does carry over.**

- **Thinking in phonemes.** A good Telugu voice still has a text front-end that turns script into sounds. Our rule-based rewriter is the same kind of component, and Telugu is easier: its script is close to phonemic.
- **The surrounding pipeline.** Caching, caption timing from real pauses, music ducking, loudness and the `{shown|spoken}` markup all work unchanged.
- **The method of improving by ear.** Print the phonemes, listen, fix one rule, re-render.
- **Swecha's own assets.** The Corpus volunteer-compute project has transcribed 50,000 hours of Telugu audio, and Gonthuka is an open Telugu speech recogniser. Both are useful for data and for testing.

**Recommended route: transfer learning by fine-tuning.** Take an open, permissively licensed text-to-speech model that is already trained (ideally on Indian languages), and continue training it on a few hours of clean Telugu speech. This is "transfer learning": the model keeps what it knows about producing speech and learns Telugu sounds and rhythm from far less data than training from zero.

Use an existing Telugu model right away for videos, and fine-tune in parallel so Swecha ends up with a Telugu voice it owns and can release openly.

## Three routes

| Route | What it means | Data needed | Effort | Who owns the voice |
|---|---|---|---|---|
| **A. Use an existing Telugu model** | Run a model that already speaks Telugu | None | Days | The model's maker; you follow its licence |
| **B. Fine-tune a pretrained model** (transfer learning) | Continue training an open model on Telugu speech | 2–20 hours of clean, single-speaker Telugu | Weeks | Swecha, if base model and data allow it |
| **C. Train from scratch** | Train a new model on Telugu only | 20–100+ hours | Months | Swecha |

**Route A candidates** (check each model card's licence on the day you start; they change):

- **AI4Bharat Indic Parler-TTS**: a Parler-TTS model trained on Indian languages including Telugu; you describe the voice in a sentence. Released under a permissive licence according to its model card.
- **IndicF5** (AI4Bharat): a voice-prompted Indic model; check its licence and the licence of any reference voice you use.
- **Cloud**: Google Cloud and Azure both offer te-IN voices; paid, and commercial use is allowed under their terms.
- **espeak-ng** has Telugu rules, but sounds robotic. Useful only as a phoneme generator, not as a voice.

**Route B base models**, by how well they fit:

| Base model | Why it fits | Licence caution |
|---|---|---|
| VITS / Piper | Small, fast on CPU, well-documented fine-tuning recipes, phoneme input | Code MIT; check each starting checkpoint |
| Indic Parler-TTS | Already knows Indian languages, so needs least data | Check model card |
| Kokoro (StyleTTS2-based) | Our current engine | No official training recipe; community scripts only |
| XTTS-v2, F5-TTS | Strong quality | Weights are **non-commercial**; not for a monetised channel |

**Recommendation:** start with Route A (Indic Parler-TTS) for real videos this month, and run Route B with **VITS/Piper** on Swecha-owned data, because it gives a small, open, CPU-friendly Telugu voice Swecha can publish.

## Step 1 · Data

Text-to-speech needs different data from speech recognition: **one speaker, studio-clean, consistent**. Many hours of noisy, many-speaker audio train a good recogniser but a bad voice.

**Open Telugu speech sets to look at** (read each dataset card's licence before use):

| Dataset | What it is | Use for |
|---|---|---|
| IIT Madras Indic TTS (Telugu) | Studio recordings of a male and a female speaker, made for TTS | Fine-tuning a first voice, if the licence fits your use |
| AI4Bharat Rasa | Expressive TTS recordings in Indian languages, including Telugu | Emotion and style |
| AI4Bharat IndicVoices-R | A TTS-quality subset of the IndicVoices speech collection | More speakers, more variety |
| OpenSLR 66 | Crowd-sourced Telugu recordings with transcripts | Extra data; check quality per speaker |

**Swecha's own route (best for ownership).** Record a new voice for Swecha:

1. One consenting speaker, a quiet room, a decent USB microphone, 44.1 or 48 kHz.
2. A recording script of 2,000–3,000 sentences (about 3–5 hours), chosen to cover every Telugu akshara, conjunct and common English loanword. Swecha's own corpus text and the Telugudanam museum's vocabulary are good sources.
3. Record in short sessions; keep distance and tone steady.
4. Clean with the Clean Voice steps (DeepFilterNet, loudness), trim silences, split per sentence.

**What about the 50,000 hours from volunteer compute?** That audio is valuable for finding candidates (clear single speakers) and for pretraining, but it is not TTS-ready as it is: many speakers, varied rooms, and transcripts from a recogniser. Filter it hard (one speaker per clip, high signal-to-noise, Gonthuka confidence high) and treat it as extra, not the core.

**Format most recipes expect:** a folder of WAV files plus `metadata.csv` with `file|text` per line, text in Telugu script, numbers written out as words.

## Step 2 · The Telugu text front-end

This is where the Indian English work transfers most directly. Our `indian_tts.py` is a rule-based phoneme rewriter; a Telugu front-end is a rule-based script-to-phoneme converter. Telugu makes it easier, because its spelling follows its sounds closely (the Telugudanam Script module calls it an abugida: each character is a consonant plus a vowel).

**Core rules to implement** (each is a few lines, like our accent rules):

| Rule | Example |
|---|---|
| Each consonant carries an inherent *a* | క → *ka* |
| A vowel sign replaces the inherent vowel | కి → *ki*, కూ → *kū* |
| Pollu (్) removes the vowel; stacked letters form clusters | క్ష → *kṣa* |
| Sunna (ం) takes the place of the next consonant (the museum's "chameleon") | వంక → *vaŋka*, కంప → *kampa*, దంత → *danta* |
| Visarga (ః) is a breath after the vowel | దుఃఖం → *duḥkhaṁ* |
| Dental vs retroflex kept distinct | కల *kala* (dream) vs కళ *kaḷa* (art) |

**Normalisation before the rules** (most bad TTS comes from here, not from the model):

- **Numbers and dates** written out in Telugu words: 1,500 → వెయ్యి ఐదు వందలు. Currency, percentages, years and phone numbers each need a rule.
- **Abbreviations and English words**: decide per word whether to read in English or Telugu, kept in a pronunciation dictionary, as our `{shown|spoken}` markup does today.
- **Tenglish input** ("chala bagundi"): transliterate to Telugu script first, for example with AI4Bharat's IndicXlit, then apply the rules.
- **Telugu numerals** (౧ ౨ ౩): map to digits, then to words.

Write tests for every rule: a CSV of word → expected phonemes, run on every change. That is the Telugu equivalent of the `--print-phonemes` checks we used for Indian English.

## Step 3 · Fine-tuning

**Why fine-tuning works.** A pretrained model has already learned the hard, language-independent part: how to turn a sequence of sounds into a natural waveform, with breath, pitch and timing. Fine-tuning keeps those weights and adjusts them to Telugu sounds and rhythm, so a few hours of data can give a usable voice instead of the dozens needed from scratch.

**Recipe with VITS / Piper** (the route recommended above; Piper's training tools are open source and documented):

1. **Phonemes.** Run your Telugu front-end (Step 2) over `metadata.csv`, or start with espeak-ng's Telugu rules and replace them with yours later.
2. **Pick a starting checkpoint.** A good-quality single-speaker checkpoint at the same sample rate. Piper's documentation describes fine-tuning from an existing voice; a multilingual or Indian-language checkpoint transfers better than an English-only one.
3. **Preprocess.** Resample to the model's rate, normalise loudness, drop clips with bad alignment or noise.
4. **Train.** Fine-tune with a lower learning rate than from-scratch training. Listen to samples every few thousand steps; stop when they stop improving, because over-training on a small set makes the voice brittle.
5. **Export** to ONNX. Piper voices then run on a CPU, as Kokoro does today.

**Alternative: fine-tune Indic Parler-TTS** on your own speaker for a closer match to one voice. Larger and slower, but it already knows Telugu, so it needs the least data.

**Hardware and time (rough guide).** One GPU with 20–24 GB is enough to fine-tune VITS/Piper; expect hours to a day or two of training for a first usable voice, plus the time to record and clean the data, which is usually the larger part. Keep every run's settings, data version and samples in Git so results are reproducible.

## Step 4 · Evaluation

Use two checks, one by machine and one by people.

**1. ASR round-trip with Gonthuka (machine).** Synthesise a fixed test set of about 200 sentences that the model never trained on, transcribe the audio with Swecha's Gonthuka recogniser, and compare with the original text. A lower character error rate means clearer speech. It catches mumbled conjuncts, wrong numbers and skipped words. Run it after every training run and on Route A models, so all voices are compared on the same set.

**2. Listening test (people).** Ten or more native Telugu speakers, from different regions, rate short clips from 1 to 5 for naturalness, and mark any word that sounds wrong. Mix in real recordings and other voices without labels, so ratings are fair. Collect the wrongly-said words into the pronunciation dictionary.

**Test set contents:** everyday sentences, numbers and dates, English loanwords, names, Sanskrit-heavy words, a Tenglish line or two, and the words that went wrong before.

**Decision rule:** a new voice replaces the current one only when it is at least as clear in the round-trip and rated at least as natural by listeners.

## Step 5 · Into the video pipeline

The pipeline already has a hook for this. `lib/shorts.mjs` sends a sentence to `indian_tts.py` when a script says `"accent": "indian"`. A Telugu voice plugs in the same way:

1. **A new script, ****`lib/telugu_tts.py`****,** with the same command line as `indian_tts.py` (`--text`, `--voice`, `--speed`, `--out`), wrapping whichever model you chose (Route A or your fine-tuned voice).
2. **One new branch in ****`shorts.mjs`****:** `"lang": "te"` routes narration to `telugu_tts.py`. Caching, loudness and music stay as they are.
3. **Captions need two small changes:**
   - *Syllable counting.* Caption words are timed by syllables, and today's counter looks for Latin vowels, so it would count every Telugu word as one syllable. Count aksharas instead (one per consonant cluster plus vowel).
   - *Line length.* Telugu vowel signs and conjuncts are extra characters in the computer but not extra width on screen, so measure caption lines in grapheme clusters, not characters.
4. **Fonts:** captions and cards in Noto Sans Telugu or another open Telugu font (already used in the Telugudanam videos).
5. **Markup:** scripts are written in Telugu; the `{shown|spoken}` markup still covers numbers, English names and abbreviations.

Once this exists, a project switches to Telugu narration with one line in `script.json`, as the Indian English voice does today.

## Consent, licences and ethics

- **Written consent from the voice speaker**, stating that the recordings will train a synthetic voice, how it will be used (videos, open release), and that it may be released under an open licence. Agree on credit and on whether the speaker can withdraw.
- **Never train on a real person's voice without consent**, including film actors, politicians or other creators, even if their audio is public.
- **Check every licence in the chain:** base model, each dataset, and the reference voice for prompted models. One non-commercial piece makes the whole voice non-commercial.
- **Release the result openly** (for example AGPL-3.0, matching Swecha's corpus, or a permissive licence), with a model card listing data sources, consent and known weaknesses.
- **Disclose AI narration** in video descriptions, as we already do, and tick YouTube's altered-content box if a voice imitates a real person.
- **Dialects:** a single speaker gives one accent. Say which (for example Coastal Andhra, Telangana or Rayalaseema) in the model card, and plan more speakers later so no region is treated as the default.

## Plan

| Phase | Time (rough) | Work | Done when |
|---|---|---|---|
| **0 · Telugu now** | 1 week | Wrap Indic Parler-TTS as `telugu_tts.py`; Telugu caption counting; one test video | A Telugu-narrated Short renders end to end |
| **1 · Front-end and tests** | 2 weeks | Script-to-phoneme rules, number normalisation, pronunciation dictionary, 200-sentence test set, Gonthuka round-trip script | Rules pass their tests; baseline scores for Route A voices |
| **2 · Data** | 2–4 weeks | Consent form, recording script, 3–5 hours from one speaker, cleaning | Clean `metadata.csv` and WAVs in a versioned folder |
| **3 · Fine-tune** | 1–2 weeks | VITS/Piper fine-tune from a pretrained checkpoint, listening checks, ONNX export | Round-trip and listening scores at least match Route A |
| **4 · Release** | 1 week | Model card, open licence, switch the pipeline default | Swecha's own Telugu voice used in videos and published |

### OpenCode prompts to start each phase

**Phase 0**

> In `hyperframes/lib`, add `telugu_tts.py` with the same arguments as `indian_tts.py`, using AI4Bharat Indic Parler-TTS. Add a `"lang": "te"` branch in `shorts.mjs` that calls it. Change caption syllable counting to count Telugu aksharas when the text is Telugu. Build one 30-second test from a Telugu `script.json` and show me three frames.

**Phase 1**

> Write `telugu_g2p.py`: Telugu script to phonemes, with rules for inherent vowels, pollu, conjuncts, sunna assimilation and visarga, plus number-to-words. Add `tests/g2p.csv` with 100 word → phoneme cases and a test runner. Then write `eval/roundtrip.py`: synthesise `eval/sentences_te.txt`, transcribe with Gonthuka, report character error rate.

**Phase 3**

> Set up Piper training in `tts-train/`. Preprocess `data/te_speaker1/metadata.csv` with our Telugu phonemes, fine-tune from the checkpoint in `checkpoints/base`, save samples every 5,000 steps, and export the best checkpoint to ONNX. Log every setting to `runs/<date>/config.json`.

Verify current versions and licences of every tool named here on the day you start; this guide reflects them as of November 2026.
