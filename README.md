# Deconstruction Dozen

**English** | [简体中文](README.zh-CN.md) | [日本語](README.ja.md) | [Español](README.es.md)

A free, open-source tool for **anyone learning a foreign language from zero**: start with the sounds, then 3,000 common words and 12 key sentences, and finish with short texts. The goal is to understand, read and speak, not to pass exams.

| Your native language | Languages you can learn |
|---|---|
| 中文 (Chinese) | English, Japanese, Spanish, Brazilian Portuguese, German |
| English | Japanese, Spanish, Brazilian Portuguese |
| 日本語 (Japanese) | English, Spanish, Brazilian Portuguese (Beta) |
| Español (Spanish) | English, Japanese, Brazilian Portuguese (Beta) |

Beta languages are complete but have not yet been reviewed by native speakers; corrections are very welcome. Brazilian Portuguese is the newest target language; its content has not yet been reviewed by native speakers either. German has every page (language map, sounds, 3,011 words, 12 key sentences, 400 everyday sentences, scenarios, short texts and the 30-square board game), but its explanations are only in Chinese so far, so it is offered to Chinese speakers only.

- Use it online: <https://mmdn814.github.io/deconstruction-dozen/> (on a phone, “Add to Home Screen” to use it like an app)
- Anyone may adapt this repository into whatever they like. **The only requirements are credit and sharing it the same way**; see “License” below.

## Learning path

📅 **Today** (the home page): a 5–20 minute lesson picked for you every day: spaced review (FSRS) of what you learned → new words → new sentences → a mini-game (🎧 Quick ears or 🧩 Sentence race) → shadow one key sentence. Plus a streak with one rest day per week, a travel map that lights up one stop per day (with a postcard), a daily challenge that is the same for everyone and can be shared, a calendar reminder, and export/import of your progress. Everything stays in your browser. For Japanese, English, Spanish and Brazilian Portuguese, Today is a 30-square board game instead (Japanese: kana, first words and sentence skeletons; English, Spanish and Portuguese: sounds, words, sentence skeletons and the tenses of the 12 key sentences): one lesson a day (explain → practice → review → test), 80% to move forward or you go back one square. It covers all kana, first words, pronouns, four sentence skeletons (build at least 5 different sentences each) and a final test, with a chapter review after each zone that brings back the questions you got wrong.

0. 🗺️ Overview (language map): five charts showing the whole language at a glance (sounds, how sentences are built, tenses, small building blocks, particles or prepositions), then on to the four steps below
1. 🗣️ Sounds: full sound chart, look-alike sound duels, word family chains; for Japanese also a ✍️ Kana page (hiragana and katakana together: stroke order, tracing and handwriting checks, practice, and ⌨️ typing with a Japanese IME, from romaji to kanji conversion)
2. 🧱 Words: 3,000 common words; every card shows how the word is sounded out (Japanese by mora, English by phoneme, Spanish by syllable)
3. 🔑 Sentences
   - **12 key sentences** (Tim Ferriss’s Deconstruction Dozen, the reason this project exists): colour blocks show each phrase and its role (same colour = same job in every language; hover or tap a block for details), with the old line view one tap away; every sentence can be practiced further with “Tenses”, “Expand” and “Build”, and counts as mastered after 20 shadowing reps
   - Everyday sentences: 40 lessons, 400 original graded sentences; some lessons start with a stick-figure warm-up
   - Role-play: talk with an AI character
4. 📝 Reading: paste a short text (or upload a .txt) and shadow it sentence by sentence, record yourself for feedback, and answer AI questions

Tools available throughout (top of the page):

- 🔤 **Reading aid**: sentences are split into words; Japanese kanji get kana, every word gets romaji; English gets IPA; Spanish is split into syllables with the stress marked
- 🎧 **Listening radio**: pick content (sounds, words, 12 key sentences, tenses and expansions, everyday sentences) and play it continuously, with repeats and an optional translation read after each item
- ℹ️ **About**: where the audio comes from, licenses and privacy

You can learn from start to finish without an API key; AI is only used for extra generation and feedback (role-play, sentence checks, reading Q&A, pronunciation tips).

## Methods and thanks

The learning approach draws on these people and books:

- **Tim Ferriss’s Deconstruction Dozen**: 12 carefully chosen sentences that quickly reveal the grammar skeleton of a language. This is where the project started; the “12 key sentences” step follows this method.
- **I. A. Richards and Christine M. Gibson, *English Through Pictures***: graded, picture-based direct teaching without translation. The step-by-step progression and stick-figure warm-ups of “Everyday sentences” follow this idea. **This repository contains no content from the book**: scans, sentences and audio used by early versions were removed from the entire history, and all current sentences and pictures are original. If you want to study the method properly, buy the book.
- **Gabriel Wyner, *Fluent Forever***: sounds first, minimal pairs (look-alike sound duels).
- **The Michel Thomas method**: building sentences from blocks (the word blocks in “Build”).

## Open content and tools used

**Content and audio**

| Name | Where it is used | License |
|---|---|---|
| [Tatoeba](https://tatoeba.org) community recordings | Recordings marked “🎙️ Human” in everyday sentences, tenses and expansions | Each recording keeps its author’s license (CC BY, CC BY-NC, etc.); speakers and licenses are listed one by one in `public/audio/CREDITS-real-voices.txt` and shown on the page |
| Tatoeba sentence data | Only used to find recordings that match a sentence exactly; not included in the repository | CC BY 2.0 FR |
| [KanjiVG](https://kanjivg.tagaini.net) by Ulrich Apel | Kana stroke order, tracing and handwriting checks (`src/data/kanaStrokes.js`, path data only) | CC BY-SA 3.0 |
| Azure AI Speech neural voices | Word pronunciation (`public/audio/words/`) and the 45 IPA isolations (`public/audio/ipa/*_isolation.mp3`) | Pre-generated synthetic speech on the Free (F0) tier: en-US-AvaMultilingualNeural (English words and all synthetic English sentences), ja-JP-NanamiNeural (Japanese words; the 2,330 words written with kanji were regenerated from their kana reading with the same voice via edge-tts, because the kanji alone was sometimes read wrongly), es-ES-ElviraNeural (Spanish words and `rr`), en-GB-SoniaNeural (44 English IPA isolations). This repository does not license these files; see `LICENSE-CONTENT.md` |
| Microsoft neural voice via edge-tts | All Brazilian Portuguese audio: words, sounds, the 12 key sentences, drills, map, everyday sentences, picture scenes and board skeleton sentences (the `pt/` folders under `public/audio/`) | Synthetic speech, pt-BR-FranciscaNeural, generated with `scripts/pt-audio.py`. This repository does not license these files; see `LICENSE-CONTENT.md` |
| Microsoft neural voices via edge-tts | Syllable-by-syllable spelling recordings on word cards (`public/audio/spell/`) | Synthetic speech in the same voice as each language's words, generated with `scripts/spell-audio.py`. See `LICENSE-CONTENT.md` |
| Microsoft neural voices via edge-tts | All German audio (the `de/` folders under `public/audio/`) and the Japanese board skeleton sentences (`public/audio/skeletons/ja/`) | Synthetic speech: German words in de-DE-KatjaNeural and sentences in de-DE-SeraphinaMultilingualNeural (`scripts/de-audio.py`); Japanese in ja-JP-NanamiNeural (`scripts/ja-skeleton-audio.py`), and the hidden-challenge dialogues (`public/audio/hidden/ja/`) in ja-JP-KeitaNeural and ja-JP-NanamiNeural (`scripts/hidden-audio.py`). This repository does not license these files; see `LICENSE-CONTENT.md` |
| [Qwen3-TTS](https://github.com/QwenLM/Qwen3-TTS) 1.7B, run locally with [mlx-audio](https://github.com/Blaizzy/mlx-audio) | Skeleton sentences on the Spanish board (`public/audio/skeletons/`) | Synthetic speech, generated with `scripts/skeleton-audio.py`; the model is Apache-2.0. See `LICENSE-CONTENT.md` |
| Microsoft neural voices (generated with edge-tts) | Sentences without a human recording | Not open content; this repository does not license these files. Planned to be regenerated through Azure Speech |

Word recordings play from files in the repository. Sixteen Japanese particles and kana that already have a local clip keep using `KANA_AUDIO_MAP`. A word with no bundled recording does not play, and Youdao is not used.

**Software**

| Name | Purpose | License |
|---|---|---|
| [React](https://react.dev) | UI | MIT |
| [Vite](https://vite.dev) and @vitejs/plugin-react | Development and build | MIT |
| [Tailwind CSS](https://tailwindcss.com) | Styling | MIT |
| [Lucide](https://lucide.dev) (lucide-react) | Icons | ISC |
| [ts-fsrs](https://github.com/open-spaced-repetition/ts-fsrs) | Spaced review scheduling (FSRS) | MIT |
| [oxlint](https://oxc.rs) | Linting | MIT |
| [edge-tts](https://github.com/rany2/edge-tts) | Generating synthetic speech (scripts) | LGPL-3.0 |
| [faster-whisper](https://github.com/SYSTRAN/faster-whisper) | Checking synthetic speech (scripts) | MIT |

More details in `LICENSE-CONTENT.md`.

## License: make it your own

Anyone may use, modify and republish this project, including adapting it to other languages, replacing the content, or deploying it as their own site. **The only requirements are credit and sharing it the same way**:

| Part | License | What you need to do |
|---|---|---|
| Code | [GNU AGPL-3.0](https://www.gnu.org/licenses/agpl-3.0.html) (or later), see `LICENSE` | Keep the copyright and license notices; if you publish modified code, or run it as a website for others, release the full source under AGPL-3.0 |
| Original sentences, explanations, word lists, illustrations and icons of this project | [CC BY-SA 4.0](https://creativecommons.org/licenses/by-sa/4.0/) | Give credit and share modified content under CC BY-SA 4.0 too |
| Third-party recordings and synthetic speech | Their own licenses, see the table above and `LICENSE-CONTENT.md` | Credit the authors as they require; recordings marked NC may not be used commercially |

You can credit it like this (in your README or your site’s “About”):

> Based on [Deconstruction Dozen](https://github.com/mmdn814/deconstruction-dozen) (code: AGPL-3.0; content: CC BY-SA 4.0).

## On your phone

The site can be added to your home screen (PWA): on iPhone, open it in Safari, tap Share → “Add to Home Screen”; on Android, open it in Chrome and choose “Install app”. It then opens from your home screen like an app.

## Development

```bash
npm install
```

```bash
npm run dev
```

```bash
npm run build
```

Pushing to `main` builds and publishes the site to GitHub Pages through GitHub Actions.

AI features need your own key in “API settings” (top right). OpenAI-compatible APIs (DeepSeek, OpenAI, etc.) and Google Gemini are supported. The key is stored only in your browser and sent directly to the service you choose.

## Maintaining content

### Native languages (one folder each)

Everything for one native language lives in **one folder**, `src/locales/<code>/`. Folders are discovered automatically: no registration anywhere else.

```
src/locales/en/
  index.js                    meta: name, speech language, language name for AI prompts, order, beta
  ui.js                       UI text, same keys as src/locales/zh/ui.js (missing keys fall back to Chinese)
  content/                    explanations rewritten for this native language
    zeroToOne.js              Sounds step: tips, sample word glosses
    langMap.js                Overview charts
    sentences.js              12 key sentences: literal gloss, translation, linking lines, traps; Build scenarios
    misc.js                   tense / expansion glosses, role-play personas, word theme names
    ladder.js                 titles and tips of the 40 everyday-sentence lessons
  glosses/<target>/<theme>.txt  word glosses, one `word|gloss` per line, in the same order as the word list
```

Chinese is the base: the Chinese explanations are written directly in `src/data/`, so `src/locales/zh/` only holds UI text. Other languages overlay the base with `applyOverlay` (arrays by position, objects by key, `null` keeps the base); see `src/i18n/content.js`. AI prompts are written in English and ask the AI to reply in the learner’s native language. Everyday sentences are already parallel in English, Chinese, Japanese and Spanish, so they use the learner’s column directly.

**Adding a native language (e.g. French)**

1. Copy `src/locales/en/` to `src/locales/fr/`, change `meta` in `index.js`, and translate `ui.js`.
2. Rewrite the files in `content/` for French speakers. The languages a French speaker can learn need their explanations (for example, the English pack has no content for learning English, because English speakers don’t learn English here).
3. Write `glosses/<target>/` for each language they can learn, then run `node scripts/build-glosses.mjs` to check coverage and line order.
4. Ask native speakers to review. Set `beta: true` in `meta` until then.

**Adding a language to learn (e.g. Korean)** is a much bigger job: sound chart, 3,000-word list with readings, 12 key sentences with breakdowns, tenses and expansions, 400 everyday sentences, language map, and audio (human recordings first). Every existing native language then also needs explanations and glosses for it.

### Word lists

| Language | Built-in words | Sounded out by |
|---|---|---|
| Japanese | 3112 | mora |
| English | 3011 | syllable (IPA), stress marked |
| Spanish | 3011 | syllable, stress marked |
| Brazilian Portuguese | 3011 | syllable, stress marked |
| German | 3011 | syllable, stress marked |

Word lists live in `src/data/words/<language>/<theme>.txt`, one `word|reading|Chinese` per line. After editing, run:

```bash
node scripts/build-word-index.mjs
```

It recounts the words per theme and checks for duplicates and formatting.

English and Spanish share one table, `scripts/wordsrc/<theme>.txt` (one `English|Spanish|Chinese` per line); after editing, run `node scripts/split-enes.mjs` to split it into the two word lists. English IPA comes from the macOS dictionary via `scripts/en-lookup.swift`, converted by `scripts/en-ipa.mjs` and stored in `scripts/en-ipa.json`; you only need to rerun it on a Mac when adding English words. IPA for English words used in sentences but missing from the word list goes in `src/data/enIpaExtra.json`.

### Sentences and human recordings

- Everyday sentences: `src/data/ladder/part1.json`, `part2.json`, each `[English, Chinese, Japanese, kana reading, Spanish, (Japanese TTS reading)]`
- Tenses and expansions of the 12 key sentences: `src/data/drills.js`, written for each language’s own 12 sentences

Audio rule: **human recordings first, synthetic speech only when none is found**. On a computer that can reach tatoeba.org, run:

```bash
pip install edge-tts faster-whisper
```

```bash
python3 scripts/sentence-audio.py --verify
```

The script:

1. looks in the Tatoeba corpus for native-speaker recordings that match the sentence exactly and have an open (CC) license;
2. synthesizes the rest with edge-tts and marks them “Synthetic” on the page;
3. with `--verify`, transcribes synthetic audio back with speech recognition and compares it with the text; suspicious items are listed in `scripts/audio-check-report.csv` for a human to listen to.

It only writes to `public/audio/ladder/`, `public/audio/drills/` and their `audio.json`; no other audio is touched. When Tatoeba adds recordings later, rerun it and synthetic audio is replaced with human recordings automatically. `--no-nc` excludes non-commercial recordings; `--set ladder` / `--set drills` processes one set only.

Issues and pull requests are welcome.
