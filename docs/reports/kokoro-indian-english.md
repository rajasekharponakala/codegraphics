# Adapting Kokoro TTS to Indian English

_Copy of the Claude Docs report at https://claude.ai/artifact/3WM2pEY13LpDRKnqajyh7t, exported into the repo on 2026-12-03._

2026-11-25 · rajasekhar

## Summary

**The problem.** Our videos use Kokoro, a small open text-to-speech model (Apache-2.0), through HyperFrames' `tts` command. Kokoro has Indian voices (`hf_alpha`, `hf_beta`, `hm_omega`, `hm_psi`), but HyperFrames only lets them read English through American (`en-us`) or British (`en-gb`) pronunciation rules. The result was an Indian voice with a Western accent: in your words, "not Indianised".

**The approach.** We did not retrain anything. Kokoro does not read letters; it reads phonemes (a symbol for every sound). So we wrote a short script, `hyperframes/lib/indian_tts.py` (85 lines), that:

1. converts the text to phonemes,
2. **rewrites those phonemes** with nine well-known features of Indian English (retroflex t and d, a tapped r that is always pronounced, one sound for v and w, and so on),
3. hands the rewritten phonemes to Kokoro with the Indian female voice `hf_alpha`.

**The result.** "Doctor" goes from the American `dˈɑːktɚ` to `ɖˈɔkʈəɾ`, and "water" from `wˈɔːɾɚ` to `ʋˈɔːʈəɾ`. It now voices the G.S.R. 864(E) campaign, India poverty, Masala Lab Atlas, Swecha medical-camp (both versions), Volunteer Compute and both Telugudanam videos, switched on with one line in a script: `"accent": "indian"`.

The method is cheap, fast (CPU only, a few seconds per sentence), deterministic and easy to extend: each accent feature is one line of code.

## Background: where the accent lives

Kokoro speaks in two stages:

1. **Text to phonemes.** A phonemizer (espeak-ng, built into `kokoro-onnx`) turns spelling into International Phonetic Alphabet (IPA) symbols, using the rules of one language variety. "Water" becomes `wˈɔːɾɚ` in American English and `wˈɔːtə` in British English.
2. **Phonemes to sound.** The neural model turns those symbols into audio, in the timbre of the chosen voice.

The **voice** decides who is speaking: pitch, timbre, rhythm. The **phonemes** decide how each word is pronounced, and so most of what we hear as an accent. An Indian voice given American phonemes still pronounces the American way.

Kokoro accepts phonemes directly (`is_phonemes=True`). That is the opening we used: if we change the symbols between the two stages, the same model and voice pronounce the words differently. No retraining is needed.

## How we got there

| Step | What we did | Outcome |
|---|---|---|
| 1 | Indian voice (`hf_alpha`) through HyperFrames' `tts` with `en-gb` | Clear, but you heard a British accent: "not Indianised" |
| 2 | Compared Kokoro's other Indian voices (`hf_beta`, `hm_omega`, `hm_psi`) | Same issue: the voice changes, the pronunciation rules do not |
| 3 | Discussed AI4Bharat's Indic Parler-TTS | A separate, larger model; you chose to try an adjusted Kokoro first |
| 4 | Wrote `indian_tts.py`: phoneme rewriting before synthesis | Accepted as the Indian English voice |
| 5 | Fixed words you flagged by ear (see "Fixes from listening") | "Object" no longer "aaabject" |
| 6 | You chose the female voice `hf_alpha` | Used in all Indian English videos since |

Why Kokoro with rewriting suited this pipeline: it was already installed, it runs on a CPU in seconds, the same text always gives the same audio (so renders are reproducible), and it is Apache-2.0 licensed, so the videos can be monetised.

## The pipeline

For every sentence of narration, `lib/shorts.mjs` calls `indian_tts.py` when a script sets `"accent": "indian"`. The script then:

1. **Phonemizes word by word in American English (****`en-us`****).** American rules keep the r after vowels ("car" = `kˈɑːɹ`), as Indian English does; British rules drop it (`kˈɑː`). Punctuation is kept so pauses survive.
2. **Checks each word against British English too.** Where British has the short o of "lot" (`ɒ`) and American has the long `ɑː`, it uses a short `ɔ`. This is the "object" fix, explained below.
3. **Rewrites the phonemes** with the Indian English rules in the next section (the `indianise` function, 13 lines).
4. **Synthesises** the rewritten phonemes with Kokoro and the chosen voice and speed, and writes a WAV file.

The rest of the pipeline is unchanged: the WAV is cached by a hash of its text, voice, speed and accent, measured for pauses to time the captions, mixed with music and normalised to -14 LUFS.

To see the phonemes for any text:

```
.venv/bin/python hyperframes/lib/indian_tts.py --text "Doctor" --out /tmp/t.wav --print-phonemes
```

## The rewrite rules

Each rule is a widely described feature of Indian English. The examples are the script's actual output (American input on the left).

| Feature | Phoneme change | Example: American → Indian |
|---|---|---|
| Retroflex t and d (tongue curled back) | `t → ʈ`, `d → ɖ` (not in the `tʃ` of "church" or `dʒ` of "judge") | time `tˈaɪm` → `ʈˈaɪm`; day `dˈeɪ` → `ɖˈeː` |
| A hard t between vowels | the American flap `ɾ` → `t` (then retroflex) | water `wˈɔːɾɚ` → `ʋˈɔːʈəɾ` |
| r always pronounced, and tapped | `ɹ → ɾ`; `ɚ`, `ɝ → əɾ` | car `kˈɑːɹ` → `kˈaːɾ`; our `aʊɚ` → `aʊəɾ` |
| Spelled r kept after the vowel | adds `ɹ` where a spelled r has no r sound | first `fˈɜːst` → `fˈɜːɾsʈ` |
| One sound for v and w | `v`, `w → ʋ` | very `vˈɛɹi` → `ʋˈɛɾi`; we `wiː` → `ʋiː` |
| th as t and d | `θ → tʰ`, `ð → d` (dental, not retroflex) | think `θˈɪŋk` → `tʰˈɪŋk`; this `ðˈɪs` → `dˈɪs` |
| Pure long vowels, not glides | `eɪ → eː`, `oʊ → oː` | go `ɡˈoʊ` → `ɡˈoː` |
| Open a | `ɑː → aː` | father `fˈɑːðɚ` → `fˈaːdəɾ` |
| Short o in "lot" words | American `ɑː` → `ɔ` where British has `ɒ` | doctor `dˈɑːktɚ` → `ɖˈɔkʈəɾ` |

The order matters. Retroflexion runs before `ð → d`, so "this" gets a soft dental d rather than the curled ɖ. Doubled r's are merged, so "our" does not end in two taps.

## Fixes from listening

The first fix came from your feedback on the campaign video; the other two were found while testing the phonemes.

**"Object" sounded like "aaabject".** American English says "lot" words with a long, open `ɑː` (`ˈɑːbdʒɛkt`). Indian English, like British English, uses a short rounded o. But switching everything to British rules would lose the pronounced r. The fix asks both phonemizers for every word: if British has `ɒ` and American has `ɑː`, the American vowel is replaced with a short `ɔ`. Now "object" is `ˈɔbdʒɛkʈ` and "doctor" `ɖˈɔkʈəɾ`. This is done per word, so "car" and "father" keep their long a.

**"Water" ****kept the**** American**** flap****.** American English flaps the t between vowels ("wadder", `ɾ`). That flap is the same symbol as the Indian tap r, so the script first turns flaps back into a hard t, and only then turns r into the tap.

**"Bird" and "first" lost their r.** The American phonemizer sometimes writes these as `ɜː` with no r. If the spelling has an r and the phonemes do not, the script adds it back.

Each fix was checked by printing the phonemes (`--print-phonemes`) and listening to a sample before re-rendering.

## Names, numbers and captions

Phoneme rules cannot know how to say every name or abbreviation, so scripts carry a small markup: `{shown|spoken}`. The video shows the first part and the voice reads the second.

| In the script | On screen | Spoken |
|---|---|---|
| `{G.S.R. 864(E)|G S R eight sixty-four E}` | G.S.R. 864(E) | "G S R eight sixty-four E" |
| `{BCE|B C E}` | BCE | "B C E" |
| `{1.2 million|one point two million}` | 1.2 million | "one point two million" |
| `{DNA|D N A}` | DNA | "D N A" |

Captions stay in sync without manual timing: the script measures the silences in each generated sentence (ffmpeg `silencedetect`), pins each clause of the caption to a real pause, and spreads the words inside a clause by their syllables. The accent rewrite changes sounds but not pauses, so captions work the same in every accent.

Telugu words in English narration (Nannayya, kattumaram, chala bagundi) are written in Latin letters in the spoken text and go through the same rules. That works for most of them, but they are the words most worth checking by ear.

## Limitations and next steps

**Limitations**

- **One Indian English, not many.** The rules describe a common, broadly pan-Indian pronunciation. Indian English varies by region (a Telugu speaker and a Bengali speaker sound different), and the rules do not model that.
- **Sounds, not rhythm.** Indian English is often syllable-timed, with its own stress and intonation. The rewrite changes sounds only; rhythm and melody still come from Kokoro's English training.
- **Rules apply everywhere.** Every t becomes retroflex and every v and w become one sound, even in words where a particular speaker would not do so.
- **Unknown words.** Names and Telugu words are guessed from spelling; some need the `{shown|spoken}` markup.
- **Not checked by a listening panel.** The voice was accepted by ear in this project; it has not been rated by a group of listeners.

**Next steps**

1. A pronunciation dictionary (`pronounce.csv`) for names and Telugu words, applied before the rules.
2. Regional presets (for example a Telugu-English preset) as small rule sets on top of the common one.
3. A short listening test: the same sentences in American, British and Indian rules, rated by five to ten listeners.
4. For narration in Telugu itself, a Telugu speech model such as Indic Parler-TTS; this method only adapts English.

**Where it lives:** `hyperframes/lib/indian_tts.py` (rules), `hyperframes/lib/shorts.mjs` (how scripts call it). Turn it on with `"accent": "indian"` and an Indian voice in a project's `script.json`.
