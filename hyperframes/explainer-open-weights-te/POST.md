# మాన్యువల్ లేని ఇంజన్: open-weights models, explained in Telugu

Video: `renders/open-weights-no-manual-te.mp4` (3:46, 1080×1920, Telugu narration by Piper
`te_IN-padmavathi`, low ambient music, -15 LUFS, no captions). Built from `script.json`.

Narration follows the Telugu brief supplied for this video (engine-without-a-manual analogy:
weights, tokenizer, test drives, LoRA). Telugu token-budget figures come from Arimbur, Ghosh and
Sam, *The Indic Token Tax in 2026: Measuring Tokenizer Disparity and Its Cost for the Languages of
India*, arXiv:2611.13058v2 (15 Nov 2026). Every figure from the paper carries its source line on screen.

## Every number from the paper

| On screen / spoken | Value | Where in the paper |
|---|---|---|
| Tokens Telugu needs vs English, same content (FLORES-200, own English baseline) | GPT-4 8.32×, Qwen2.5 7.02×, DeepSeek-V3 3.77×, Mistral-Nemo 2.27×, GPT-4o 1.94×, Sarvam-30B/105B 1.46× | Table III, Telugu row |
| Spoken "about eight times", "about two times", "less than one and a half times" | 8.32, 1.94, 1.46 | Table III |
| Share of a context window Telugu fills vs English | GPT-4o 52% (1 ÷ 1.94), GPT-4 12% (1 ÷ 8.32) | Section III: "a context window holds 1/P_L as much text" |
| Average sentence: English ≈ 26 tokens on GPT-4o | 26.09 tokens per FLORES sentence | Table II caption |
| Telugu ≈ 51 tokens (GPT-4o), ≈ 38 (Sarvam-30B) | 26.09 × 1.94; 26.09 × 1.01 × 1.46 | Our arithmetic from Tables II and III; labelled "≈" and "calculated from the paper's ratios" |
| Support bot, 100,000 chats a month, 800 input + 400 output tokens, prices of 5 Nov 2026 | GPT-4o: ₹56,600 English vs ₹1,09,800 Telugu; Sarvam 105B: ₹3,600 vs ₹5,200 | Table VII (thousands of INR), Section IV-F; the paper calls these illustrative estimates, and the video says so |

Illustrative, not from the paper (labelled "ఉదాహరణ" on screen): the safetensors file names and
`config.json` values, the token ids (402 for "ఆపిల్" is from the brief; 7181 and 935 are made up),
the prompt-template and base-vs-chat answers. The advice to count tokens on your own Telugu text
before choosing a model is ours, drawn from the paper's findings.

## Title / caption

```
ఓపెన్-వెయిట్స్ AI: మాన్యువల్ లేని ఇంజన్ 🔧 తెలుగుకు టోకెన్లు ఎందుకు ఎక్కువ? #AI #Telugu
```

## Description

```
ఒక ఓపెన్-వెయిట్స్ AI మోడల్ = యూజర్ మాన్యువల్ లేని కారు ఇంజన్.
1️⃣ వెయిట్స్ (ఇంజన్) + టోకెనైజర్ (అనువాదకుడు)
2️⃣ టెస్ట్ డ్రైవ్: ప్రాంప్ట్ పద్ధతి, బేస్ మోడలా చాట్ మోడలా
3️⃣ LoRA: ఇంజన్ ఫ్రీజ్ చేసి, చిన్న చిప్‌కు మాత్రమే ట్రైనింగ్

తెలుగు టోకెన్ పన్ను (FLORES-200, ఇంగ్లీష్‌తో పోలిస్తే):
GPT-4 8.32× · GPT-4o 1.94× · Sarvam-30B/105B 1.46×
నెలకు 1 లక్ష చాట్‌ల సపోర్ట్ బాట్ (GPT-4o, అంచనా): ఇంగ్లీష్ ₹56,600 · తెలుగు ₹1,09,800

మూలం: Arimbur, Ghosh & Sam, "The Indic Token Tax in 2026", arXiv:2611.13058
https://arxiv.org/abs/2611.13058
వాయిస్: AI (Piper, te_IN padmavathi, CC-BY-4.0, AI4Bharat IndicVoices-R).

#AI #Telugu #OpenSource #LLM #LoRA #Tokenizer
```

## Pinned comment

```
మీ లక్ష్యం ఏమిటి? మీ దగ్గర ల్యాప్‌టాప్, గేమింగ్ పీసీ, లేక క్లౌడ్? కామెంట్‌లో చెప్పండి 👇
```
