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

例外：`src/data/kanaStrokes.js` 里的假名笔顺路径来自 [KanjiVG](https://kanjivg.tagaini.net)，Copyright (C) 2009-2011 Ulrich Apel，按 [CC BY-SA 3.0](https://creativecommons.org/licenses/by-sa/3.0/) 授权（该授权允许改编作品按更高版本的 CC BY-SA 发布）。

Exception: the kana stroke paths in `src/data/kanaStrokes.js` come from [KanjiVG](https://kanjivg.tagaini.net), Copyright (C) 2009-2011 Ulrich Apel, licensed under [CC BY-SA 3.0](https://creativecommons.org/licenses/by-sa/3.0/) (which allows adaptations under later versions of CC BY-SA).

## 2. 真人录音 · Native-speaker recordings — 各自的原授权 · per-recording licenses

`public/audio/ladder/` 和 `public/audio/drills/` 中标记为真人录音的文件来自 [Tatoeba](https://tatoeba.org) 社区录音者，每条录音保留原作者的授权（多为 CC BY 或 CC BY-NC 系列）。录音者、授权和原始链接逐条列在 `public/audio/CREDITS-real-voices.txt`，并显示在页面上。**其中带 NC 的录音禁止商用**，如需商用请用 `python3 scripts/sentence-audio.py --no-nc` 重新生成。

Files in `public/audio/ladder/` and `public/audio/drills/` that are marked as real recordings come from [Tatoeba](https://tatoeba.org) contributors and keep their original licenses (mostly CC BY or CC BY-NC). Each recording's speaker, license and source link are listed in `public/audio/CREDITS-real-voices.txt` and shown in the app. **Recordings with an NC license may not be used commercially**; regenerate with `--no-nc` for commercial use.

德语发音模块（发音页的单音按钮、例词、音组和最小对立词，共 101 个词）用的是[维基共享资源](https://commons.wikimedia.org)上维基词典的真人录音（`De-<词>.ogg`），授权是 CC BY-SA 3.0 / 4.0、CC BY 3.0 或 CC0，由十几位德语志愿者录制。文件在 `public/audio/phonemes/de/` 和 `public/audio/words/de/`，转成了 mp3、统一了音量、裁掉了首尾静音（改编后按 CC BY-SA 同样授权）。每条的录音者、授权和原始链接也列在 `public/audio/CREDITS-real-voices.txt`（`pronunciation` 开头的行），脚本是 `scripts/real-audio.py`。

英语发音页的例词、音组和最小对立词（86 个词）用的是 [Lingua Libre](https://lingualibre.org) 美国母语者的真人录音（文件在维基共享资源，`LL-Q1860 (eng)-<录音人>-<词>.wav`，CC BY-SA 4.0），其中 85 个由同一位录音人 Grendelkhan 录制。文件替换了 `public/audio/words/en/` 里对应的单词录音，同样转成 mp3、统一音量、裁掉首尾静音，逐条署名也在 `CREDITS-real-voices.txt`。音标单音 `public/audio/ipa/` 仍是合成语音。

The German pronunciation module (sound buttons, sample words, sound groups and minimal pairs; 101 words) uses real Wiktionary recordings from [Wikimedia Commons](https://commons.wikimedia.org) (`De-<word>.ogg`), licensed CC BY-SA 3.0 / 4.0, CC BY 3.0 or CC0, recorded by about a dozen German volunteers. They are in `public/audio/phonemes/de/` and `public/audio/words/de/`, converted to mp3, loudness-normalized and trimmed (adaptations are shared under the same CC BY-SA terms). Each recording's speaker, license and source link is listed in `public/audio/CREDITS-real-voices.txt` (lines starting with `pronunciation`); the script is `scripts/real-audio.py`.

The sample words, sound groups and minimal pairs on the English pronunciation page (86 words) use real recordings by native US speakers from [Lingua Libre](https://lingualibre.org) (files on Wikimedia Commons, `LL-Q1860 (eng)-<speaker>-<word>.wav`, CC BY-SA 4.0); 85 of them are by one speaker, Grendelkhan. They replace the matching word recordings in `public/audio/words/en/`, converted, loudness-normalized and trimmed the same way, and are credited one by one in `CREDITS-real-voices.txt`. The IPA isolations in `public/audio/ipa/` are still synthesized.

## 3. 合成语音 · Synthesized speech — 不在本仓库授权范围内 · not licensed by this repository

`public/audio/` 下其余的 `.mp3`（`core/`、`map/`、`phonemes/`、`stages/`、`zerotoone/`，以及 `ladder/`、`drills/` 中标记为「合成」的文件）是用微软神经网络语音（edge-tts）生成的。本项目不对这些音频授予任何权利，计划改用 Azure 语音服务正式重新生成。

The remaining `.mp3` files under `public/audio/` (`core/`, `map/`, `phonemes/`, `stages/`, `zerotoone/`, and files marked as synthesized in `ladder/` and `drills/`) were generated with Microsoft neural voices via edge-tts. This repository grants no rights to them; they are planned to be regenerated with the Azure Speech service.

巴西葡语的单词录音（`public/audio/words/pt/`）也属于这一组：和其他语言的单词不同，它们不是 Azure 生成的，而是用 edge-tts 的 `pt-BR-FranciscaNeural` 生成，脚本是 `scripts/pt-audio.py`。葡语的其他录音也一样，包括 `ladder/pt/` 和飞行棋骨架句 `skeletons/pt/`。
The Brazilian Portuguese word recordings (`public/audio/words/pt/`) also belong to this group: unlike the other languages' words, they were not made with Azure but with the `pt-BR-FranciscaNeural` voice via edge-tts, using `scripts/pt-audio.py`. The same goes for every other Portuguese recording, including `ladder/pt/` and the skeleton sentences in `skeletons/pt/`.

德语的全部录音（`public/audio/` 下各个 `de/` 文件夹）同样不是 Azure 生成的：用 edge-tts 生成，脚本是 `scripts/de-audio.py`；单词、单音和拼读用 `de-DE-KatjaNeural`，句子用 `de-DE-SeraphinaMultilingualNeural`。日语棋盘骨架句（`public/audio/skeletons/ja/`）用 edge-tts 的 `ja-JP-NanamiNeural` 生成，脚本是 `scripts/ja-skeleton-audio.py`；隐藏题对话（`public/audio/hidden/ja/`）用 `ja-JP-KeitaNeural` 和 `ja-JP-NanamiNeural` 生成，主题格的句子（`public/audio/lines/ja/`）用 `ja-JP-NanamiNeural` 生成，脚本都是 `scripts/hidden-audio.py`。英语飞行棋（中文母语版）的主题格句子（`public/audio/lines/en/`）和隐藏题对话（`public/audio/hidden/en/`）也用这个脚本，声音是 `en-US-AvaMultilingualNeural` 和 `en-US-AndrewMultilingualNeural`。西语飞行棋（中文母语版）的主题格句子（`public/audio/lines/es/`）和隐藏题对话（`public/audio/hidden/es/`）同样用这个脚本，声音是西班牙口音的 `es-ES-ElviraNeural` 和 `es-ES-AlvaroNeural`。葡语飞行棋（中文母语版）的主题格句子（`public/audio/lines/pt/`）和隐藏题对话（`public/audio/hidden/pt/`）也用这个脚本，声音是巴西口音的 `pt-BR-FranciscaNeural` 和 `pt-BR-AntonioNeural`。德语飞行棋（中文母语版）的主题格句子（`public/audio/lines/de/`）和隐藏题对话（`public/audio/hidden/de/`）同样用这个脚本，声音是 `de-DE-SeraphinaMultilingualNeural` 和 `de-DE-FlorianMultilingualNeural`。
All German recordings (the `de/` folders under `public/audio/`) were likewise not made with Azure: they are generated with edge-tts by `scripts/de-audio.py`, using `de-DE-KatjaNeural` for words, single sounds and spelling and `de-DE-SeraphinaMultilingualNeural` for sentences. The Japanese board skeleton sentences (`public/audio/skeletons/ja/`) use `ja-JP-NanamiNeural` via edge-tts, generated with `scripts/ja-skeleton-audio.py`; the hidden-challenge dialogues (`public/audio/hidden/ja/`) use `ja-JP-KeitaNeural` and `ja-JP-NanamiNeural` and the theme-square sentences (`public/audio/lines/ja/`) use `ja-JP-NanamiNeural`, all generated with `scripts/hidden-audio.py`. The same script makes the English board's theme sentences (`public/audio/lines/en/`) and hidden-challenge dialogues (`public/audio/hidden/en/`) with `en-US-AvaMultilingualNeural` and `en-US-AndrewMultilingualNeural`.

单词卡拼读用的分音节录音（`public/audio/spell/`）也用 edge-tts 生成，脚本是 `scripts/spell-audio.py`：英语 `en-US-AvaMultilingualNeural`、西语 `es-ES-ElviraNeural`、葡语 `pt-BR-FranciscaNeural`、德语 `de-DE-KatjaNeural`。
The syllable-by-syllable recordings used for spelling on word cards (`public/audio/spell/`) are also generated with edge-tts, using `scripts/spell-audio.py`: English `en-US-AvaMultilingualNeural`, Spanish `es-ES-ElviraNeural`, Portuguese `pt-BR-FranciscaNeural`, German `de-DE-KatjaNeural`.

短文页示例短文的录音（`public/audio/reading/`）同样用 edge-tts 生成，脚本是 `scripts/reading-audio.py`，声音和各语言其他录音一致。
The recordings of the sample short texts (`public/audio/reading/`) are likewise generated with edge-tts using `scripts/reading-audio.py`, in the same voice as each language's other recordings.

单词发音（`public/audio/words/`）和音标单音（`public/audio/ipa/*_isolation.mp3`）不在本组，见第 4 节。
Word files in `public/audio/words/` and the isolations in `public/audio/ipa/*_isolation.mp3` are not part of this group; see section 4.

西语的全部合成录音统一成西班牙口音：`public/audio/skeletons/es/`（西语棋盘的骨架句），以及 `ladder/es/`、`drills/es/` 里标记为「合成」的句子，还有 `core/es/`、`map/es/`、`stages/es/`、`zerotoone/es/`、`phonemes/es/`、`reading/es/`，都用 edge-tts 的 `es-ES-ElviraNeural`（和西语单词录音同一个声音）重新生成，脚本是 `scripts/es-voice.py`、`scripts/generate_audio.py` 和 `scripts/reading-audio.py`。以前骨架句用的是开源模型 Qwen3-TTS 合成的声音，句子用的是墨西哥口音的 `es-MX-DaliaNeural`。Tatoeba 的西语真人录音保留不变。英语骨架句 `public/audio/skeletons/en/` 已改用微软语音 `en-US-AvaMultilingualNeural` 生成（`scripts/en-audio.py`）。
All synthesized Spanish recordings now use one Castilian (Spain) voice: `public/audio/skeletons/es/` (skeleton sentences on the Spanish board), the files marked as synthesized in `ladder/es/` and `drills/es/`, and `core/es/`, `map/es/`, `stages/es/`, `zerotoone/es/`, `phonemes/es/` and `reading/es/` were regenerated with the edge-tts voice `es-ES-ElviraNeural` (the same voice as the Spanish words), using `scripts/es-voice.py`, `scripts/generate_audio.py` and `scripts/reading-audio.py`. The skeleton sentences used to be synthesized with the open Qwen3-TTS model and the sentences with the Mexican voice `es-MX-DaliaNeural`. Real Spanish recordings from Tatoeba are kept as they were. The English skeleton sentences in `public/audio/skeletons/en/` are now generated with the Microsoft voice `en-US-AvaMultilingualNeural` (`scripts/en-audio.py`).

这些骨架句录音和本仓库其他内容一样，按 CC BY-SA 4.0 提供。
Like the rest of this repository's content, these skeleton-sentence recordings are provided under CC BY-SA 4.0.

## 4. 单词发音与音标单音 · Word pronunciation and IPA isolations — Azure AI Speech 合成语音 · synthetic

`public/audio/words/en/`、`public/audio/words/ja/`、`public/audio/words/es/` 里的单词录音，以及 `public/audio/ipa/*_isolation.mp3`（44 个英语音标单音和西语 `rr_isolation.mp3`），是用 Microsoft Azure AI Speech 的预置神经网络语音预先生成的静态文件。网站直接播放这些文件，不再从有道词典在线拉单词发音。

The word recordings in `public/audio/words/en/`, `public/audio/words/ja/` and `public/audio/words/es/`, and the files `public/audio/ipa/*_isolation.mp3` (44 English IPA isolations plus Spanish `rr_isolation.mp3`), were pre-generated with Microsoft Azure AI Speech prebuilt neural voices. The site serves those static files. Word pronunciation is no longer streamed from Youdao Dictionary.

使用的语音 · Voices used:

- 英语单词 · English words: `en-US-AvaMultilingualNeural`（`scripts/en-audio.py`；英语的句子合成录音也用这个声音 · also used for all synthetic English sentences）
- 日语单词 · Japanese words: `ja-JP-NanamiNeural`
- 西语单词和 `rr_isolation.mp3` · Spanish words and `rr_isolation.mp3`: `es-ES-ElviraNeural`

日语单词里写法带汉字的 2330 个（比如 車、人、今）后来改为按词表里的假名读音（くるま、ひと、いま）用 edge-tts 的 `ja-JP-NanamiNeural` 重新生成，文件名不变：只给汉字时，合成引擎常常选错读音（車 读成 しゃ）。这些文件和第 3 节的合成语音一样，本项目不对它们授予任何权利。

The 2,330 Japanese words written with kanji (such as 車, 人, 今) were later regenerated from their kana reading in the word lists (くるま, ひと, いま) with the `ja-JP-NanamiNeural` voice via edge-tts, keeping the same file names: given only the kanji, the synthesizer often picked the wrong reading (車 read as しゃ). Eight words that have two or three readings in the word lists (開く あく / ひらく, 空く, 十分, 十, 人, 時, 方, 君) also have one recording per reading, named `<word>__<reading>.mp3` and made the same way by `scripts/ja-reading-audio.py`. Like the speech in section 3, this repository grants no rights to these files.
- 44 个英语音标单音 · 44 English IPA isolations: `en-GB-SoniaNeural`

这些文件是在 Azure Speech 的免费层（F0）生成的。[微软产品条款](https://www.microsoft.com/licensing/terms/productoffering/MicrosoftAzure/MCA)（Microsoft Azure → Foundry Tools and Content Safety → Text-to-Speech (TTS) Services → TTS Service output use rights）写明：“For Customers of the paid tier TTS Service only, Customer may use the audio output of prebuilt neural voices generated using the TTS Service, including for commercial purposes.” 该条款把预置神经网络语音输出的使用权（包括商用）限定在付费层 TTS 客户，没有写明免费层（F0）享有同样的权利。本仓库不把这些录音纳入 AGPL-3.0 或 CC BY-SA 4.0，也不声称上述付费层条款适用于这些 F0 文件。

These files were generated on the Azure Speech Free (F0) tier. The [Microsoft Product Terms](https://www.microsoft.com/licensing/terms/productoffering/MicrosoftAzure/MCA) (Microsoft Azure → Foundry Tools and Content Safety → Text-to-Speech (TTS) Services → TTS Service output use rights) state: “For Customers of the paid tier TTS Service only, Customer may use the audio output of prebuilt neural voices generated using the TTS Service, including for commercial purposes.” That grant is limited to customers of the paid TTS tier and does not state an equivalent grant for the Free (F0) tier. This repository does not license these recordings under AGPL-3.0 or CC BY-SA 4.0, and does not claim that the paid-tier grant applies to these F0 files.

微软的 [文字转语音透明度说明](https://learn.microsoft.com/en-us/azure/foundry/responsible-ai/speech-service/text-to-speech/transparency-note) 要求向使用者说明这些声音是合成的。应用内「关于」页已如此说明。
Microsoft’s [text to speech transparency note](https://learn.microsoft.com/en-us/azure/foundry/responsible-ai/speech-service/text-to-speech/transparency-note) requires telling users that these voices are synthetic. The in-app About page says so.

原先的 44 个英语单音来自第三方仓库 `xiaozhah/phoneme_audio`（由已删除的 `scripts/fetch-oxford-ipa.sh` 下载），原始授权没有确认，现已替换。`rr_isolation.mp3` 原先没有记载来源，一并替换。
The previous 44 English isolations came from the third-party repository `xiaozhah/phoneme_audio` (downloaded by `scripts/fetch-oxford-ipa.sh`, which has been removed). Their original license was unconfirmed; those files have been replaced. `rr_isolation.mp3` had no documented source and was replaced as well.

日语词表里有 16 个假名/助词没有单独生成单词录音，因为发音表里已经有本地文件：`ああ`、`か`、`が`、`だ`、`で`、`と`、`に`、`ね`、`の`、`は`、`ば`、`へ`、`も`、`や`、`よ`、`を`。它们仍通过 `KANA_AUDIO_MAP` 播放 `public/audio/phonemes/ja/` 中的原有录音。没有预生成文件、也不在这张表里的词（例如使用者或 AI 后来加上的词）不播放，也不会再去请求有道。
Sixteen Japanese kana and particles in the word lists were not given a separate word recording, because the sound chart already has a local file: `ああ`, `か`, `が`, `だ`, `で`, `と`, `に`, `ね`, `の`, `は`, `ば`, `へ`, `も`, `や`, `よ`, `を`. They still play through `KANA_AUDIO_MAP` from the existing files in `public/audio/phonemes/ja/`. A word with no pre-generated file and no entry in that map (for example a word added later by a person or by AI) does not play, and the app does not request it from Youdao.

## 5. 参考的书籍 · Books referenced

本项目参考了 I. A. Richards 与 Christine M. Gibson 的《English Through Pictures》的分级看图教学思路，但**仓库中不包含这本书的任何内容**（扫描图、句子、音频都已从全部历史记录中删除）。本项目的句子和插图均为原创。

The graded picture-based approach of *English Through Pictures* by I. A. Richards and Christine M. Gibson inspired this project, but **no content from the book is included in this repository** (scans, sentences and audio have been removed from the entire history). All sentences and illustrations here are original.

## 6. 外部服务 · External services

单词发音不再使用有道词典或其他在线词典。没有配套录音的词不会播放。见第 4 节。
Word pronunciation no longer uses Youdao Dictionary or any other online dictionary. A word with no bundled recording does not play. See section 4.
