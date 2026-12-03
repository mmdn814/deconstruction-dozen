# 内容与音频授权 · Content and audio licenses

本仓库的**代码**使用 GNU AGPL-3.0（或更高版本）授权（见 `LICENSE`）。**学习内容和音频**不在代码授权范围内，按下表分别授权。
The **code** in this repository is licensed under the GNU AGPL-3.0 or later (see `LICENSE`). **Learning content and audio** are not covered by the code license; they are licensed as listed below.

## 1. 本项目原创内容 · Original content — CC BY-SA 4.0

以下内容由本项目原创，使用 [知识共享 署名-相同方式共享 4.0（CC BY-SA 4.0）](https://creativecommons.org/licenses/by-sa/4.0/deed.zh-hans) 授权：可以自由使用、修改、再分发（包括商用），但要署名「Deconstruction Dozen」并附上本仓库链接，修改后的版本也要用同样的方式开放。

The following original content is licensed under [CC BY-SA 4.0](https://creativecommons.org/licenses/by-sa/4.0/): you may use, adapt and share it (including commercially) with attribution to "Deconstruction Dozen" and a link to this repository, under the same license.

- `src/data/`：句子、讲解、词表、语言地图、变时态与扩句、常用句子 · sentences, explanations, word lists, language maps, drills, sentence ladder
- `scripts/wordsrc/`：英西中对照词表 · English–Spanish–Chinese word source lists
- 小人图（`src/data/pictures.jsx` 中的 SVG）· the stick-figure illustrations
- 图标（`public/icon.svg` 及生成的 PNG）· the app icon

## 2. 真人录音 · Native-speaker recordings — 各自的原授权 · per-recording licenses

`public/audio/ladder/` 和 `public/audio/drills/` 中标记为真人录音的文件来自 [Tatoeba](https://tatoeba.org) 社区录音者，每条录音保留原作者的授权（多为 CC BY 或 CC BY-NC 系列）。录音者、授权和原始链接逐条列在 `public/audio/CREDITS-real-voices.txt`，并显示在页面上。**其中带 NC 的录音禁止商用**，如需商用请用 `python3 scripts/sentence-audio.py --no-nc` 重新生成。

Files in `public/audio/ladder/` and `public/audio/drills/` that are marked as real recordings come from [Tatoeba](https://tatoeba.org) contributors and keep their original licenses (mostly CC BY or CC BY-NC). Each recording's speaker, license and source link are listed in `public/audio/CREDITS-real-voices.txt` and shown in the app. **Recordings with an NC license may not be used commercially**; regenerate with `--no-nc` for commercial use.

## 3. 合成语音 · Synthesized speech — 不在本仓库授权范围内 · not licensed by this repository

`public/audio/` 下其余的 `.mp3`（`core/`、`map/`、`phonemes/`、`stages/`、`zerotoone/`，以及 `ladder/`、`drills/` 中标记为「合成」的文件）是用微软神经网络语音（edge-tts）生成的。本项目不对这些音频授予任何权利，计划改用 Azure 语音服务正式重新生成。

The remaining `.mp3` files under `public/audio/` (`core/`, `map/`, `phonemes/`, `stages/`, `zerotoone/`, and files marked as synthesized in `ladder/` and `drills/`) were generated with Microsoft neural voices via edge-tts. This repository grants no rights to them; they are planned to be regenerated with the Azure Speech service.

## 4. 英语音标单音 · English IPA phoneme recordings — 授权待确认 · license unclear

`public/audio/ipa/*_isolation.mp3` 来自第三方开源仓库（`scripts/fetch-oxford-ipa.sh` 中的来源），原始授权尚未确认，不在本仓库授权范围内，计划替换为授权明确的录音。

`public/audio/ipa/*_isolation.mp3` were downloaded from a third-party repository (see `scripts/fetch-oxford-ipa.sh`). Their original license is unconfirmed; they are not licensed by this repository and are planned to be replaced.

## 5. 参考的书籍 · Books referenced

本项目参考了 I. A. Richards 与 Christine M. Gibson 的《English Through Pictures》的分级看图教学思路，但**仓库中不包含这本书的任何内容**（扫描图、句子、音频都已从全部历史记录中删除）。本项目的句子和插图均为原创。

The graded picture-based approach of *English Through Pictures* by I. A. Richards and Christine M. Gibson inspired this project, but **no content from the book is included in this repository** (scans, sentences and audio have been removed from the entire history). All sentences and illustrations here are original.

## 6. 外部服务 · External services

单词发音目前直接播放有道词典的在线音频，这些音频不在本仓库中，也不在本仓库授权范围内。
Word pronunciation currently streams audio from Youdao Dictionary online; that audio is not part of, or licensed by, this repository.
