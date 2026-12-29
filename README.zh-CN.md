# Deconstruction Dozen

[English](README.md) | **简体中文** | [日本語](README.ja.md) | [Español](README.es.md)

给**所有零基础学外语的同学**的免费、开源学习工具：从发音开始，到 3000 个常用词、12 个金句，再到短文练习。目标是听得懂、看得懂、说得出，不是应试。

| 你的母语 | 可以学的语言 |
|---|---|
| 中文 | 英语、日语、西班牙语、巴西葡萄牙语、德语 |
| English | 日语、西班牙语、巴西葡萄牙语 |
| 日本語 | 英语、西班牙语、巴西葡萄牙语（Beta） |
| Español | 英语、日语、巴西葡萄牙语（Beta） |

标 Beta 的母语内容已经齐全，但还没有经过母语者审核，欢迎指正。巴西葡萄牙语是最新加入的语言，内容也还没有经过母语者审核。德语的页面已经齐全（语言地图、发音、3011 个单词、12 金句、400 句常用句子、场景实战、短文和 30 格飞行棋），但讲解目前只有中文，所以暂时只对中文母语开放。

- 在线使用：<https://mmdn814.github.io/deconstruction-dozen/>（手机上可以「添加到主屏幕」，像 App 一样使用）
- 任何人都可以把这个仓库改造成自己想要的样子，**唯一的要求是署名，并且用同样的方式开源**，详见下面的「授权」。

## 学习路径

📅 **今日**（首页）：每天自动安排 5–20 分钟的一课：间隔复习（FSRS 算法）学过的内容 → 新单词 → 新句子 → 小游戏（🎧 听音快打或 🧩 拼句竞速）→ 跟读一句金句。另外有连续天数（每周一张请假卡）、每学完一天点亮一站的旅行地图和明信片、全世界同一组题的每日挑战（可以分享）、日历提醒，以及学习记录的导出 / 导入。所有数据只存在你的浏览器里。学日语、英语、西语和葡语时，「今日」是一张 30 格的飞行棋（日语：假名、第一批词和骨架句；英语、西语和葡语：发音、单词、骨架句和 12 金句的时态）：每天一格（讲 → 练 → 复习 → 考试），答对 80% 前进，否则退回上一格。内容包括全部假名、第一批单词、人称代词、4 个骨架句（每个骨架至少换词造对 5 句）和毕业考试；每学完一章（一个区）可以做章节复习，以前答错的题先出。

0. 🗺️ 概览（语言地图）：五张挂图看清一门语言的全貌（发音、句子怎么搭、时态、小零件、助词或介词），看完按顺序进入下面四步
1. 🗣️ 发音：全景发音表、混淆音对决、词组串串烧；学日语时还有「✍️ 五十音」页（平假名和片假名一起学：笔顺动画、描红和手写检查、练习，以及 ⌨️ 输入法打字：从罗马字打到汉字转换）
2. 🧱 单词：3000 个常用词；每张词卡带拼读过程（日语按拍、英语按音素、西语按音节）
3. 🔑 句子
   - **12 金句**（Tim Ferriss 12 句解构法，本项目的初衷）：用色块显示每个意群和它的角色（同一种角色在三种语言里颜色相同，鼠标放上去或点一下看讲解），也可以切回连线图；每句可以继续练「变时态」「扩句」「造句」，跟读满 20 遍算掌握
   - 常用句子：40 课 400 句原创分级短句，部分课开头有小人图热身
   - 场景实战：和 AI 角色对话
4. 📝 短文：贴一篇短文（或上传 .txt），逐句跟读、录音纠音、AI 出题一问一答

贯穿全程的工具（页面顶部）：

- 🔤 **注音**：句子按词空开；日语汉字标假名、每个词标罗马音，英语标音标，西语拆音节并标出重音
- 🎧 **磨耳朵电台**：选好内容（发音、单词、12 金句、变时态和扩句、常用句子）连续播放，可设置每句重复次数、是否加读母语释义
- ℹ️ **关于**：音频来源、授权和隐私说明

不填 API Key 也能从头学到尾；AI 只用于额外的生成和批改（场景对话、造句批改、短文问答、纠音建议等）。

## 设计来源与致谢

这个项目的学习方法参考了下面这些人和书，在此致谢：

- **Tim Ferriss 的 12 句解构法（Deconstruction Dozen）**：用 12 个精心挑选的句子快速看清一门语言的语法骨架。这是本项目的出发点，「12 金句」一步就是按这个方法设计的。
- **I. A. Richards 与 Christine M. Gibson《English Through Pictures》**：分级、看图、不靠翻译的直接教学法。「常用句子」的由浅入深和小人图热身参考了这种思路。**本仓库不包含这本书的任何内容**：早期版本用过的扫描图、句子和音频已从全部历史记录中删除，现在的句子和插图都是本项目原创。想系统学习这套方法，推荐购买原书。
- **Gabriel Wyner《Fluent Forever》**：发音先行、最小对立体（混淆音对决）。
- **Michel Thomas 教学法**：积木式拼句（造句里的拼词块）。

## 用到的开源内容和工具

**内容与音频**

| 名称 | 用在哪里 | 授权 |
|---|---|---|
| [Tatoeba](https://tatoeba.org) 社区录音 | 常用句子、变时态和扩句中标「🎙️ 真人」的录音 | 每条录音保留原作者的授权（CC BY、CC BY-NC 等），录音者和授权逐条列在 `public/audio/CREDITS-real-voices.txt`，页面上也会显示 |
| Tatoeba 句库数据 | 只用于查找和句子完全一致的录音，不包含在仓库里 | CC BY 2.0 FR |
| [KanjiVG](https://kanjivg.tagaini.net)（Ulrich Apel） | 五十音的笔顺动画、描红和手写检查（`src/data/kanaStrokes.js`，只取了路径数据） | CC BY-SA 3.0 |
| Azure AI Speech 神经网络语音 | 单词发音（`public/audio/words/`）和 45 个音标单音（`public/audio/ipa/*_isolation.mp3`） | 在免费层 F0 预先生成的合成语音：英语单词和所有英语合成句子 en-US-AvaMultilingualNeural，日语单词 ja-JP-NanamiNeural（其中带汉字的 2330 个词按假名读音用同一个声音经 edge-tts 重新生成，因为只给汉字时常常读错），西语单词和 `rr` 为 es-ES-ElviraNeural，44 个英语音标为 en-GB-SoniaNeural。本仓库不对这些文件授权，详见 `LICENSE-CONTENT.md` |
| 微软神经网络语音（经 edge-tts） | 巴西葡语的全部录音：单词、单音、12 金句、变时态 / 扩句、语言地图、常用句子、小人图和飞行棋骨架句（`public/audio/` 下各个 `pt/` 文件夹） | 合成语音，声音为 pt-BR-FranciscaNeural，用 `scripts/pt-audio.py` 生成。本仓库不对这些文件授权，详见 `LICENSE-CONTENT.md` |
| 微软神经网络语音（经 edge-tts） | 单词卡拼读用的分音节录音（`public/audio/spell/`） | 合成语音，和各语言单词录音是同一个声音，用 `scripts/spell-audio.py` 生成，详见 `LICENSE-CONTENT.md` |
| 微软神经网络语音（经 edge-tts） | 德语的全部录音（`public/audio/` 下各个 `de/` 文件夹）和日语棋盘骨架句（`public/audio/skeletons/ja/`） | 合成语音：德语单词用 de-DE-KatjaNeural、句子用 de-DE-SeraphinaMultilingualNeural（`scripts/de-audio.py`）；日语用 ja-JP-NanamiNeural（`scripts/ja-skeleton-audio.py`）；隐藏题对话（`public/audio/hidden/ja/`）用 ja-JP-KeitaNeural 和 ja-JP-NanamiNeural（`scripts/hidden-audio.py`）。本仓库不对这些文件授权，详见 `LICENSE-CONTENT.md` |
| [Qwen3-TTS](https://github.com/QwenLM/Qwen3-TTS) 1.7B，用 [mlx-audio](https://github.com/Blaizzy/mlx-audio) 在本机运行 | 西语棋盘的骨架句（`public/audio/skeletons/`） | 合成语音，由 `scripts/skeleton-audio.py` 生成；模型为 Apache-2.0，见 `LICENSE-CONTENT.md` |
| 微软神经网络语音（通过 edge-tts 生成） | 没有真人录音的句子 | 不属于开源内容，本仓库不对这些音频授权，计划改用 Azure 语音服务正式生成 |

单词录音放在仓库里直接播放。日语有 16 个助词和假名本来就有本地录音，仍用 `KANA_AUDIO_MAP`。没有配套录音的词不会播放，也不再使用有道。

**软件**

| 名称 | 用途 | 授权 |
|---|---|---|
| [React](https://react.dev) | 界面 | MIT |
| [Vite](https://vite.dev) 与 @vitejs/plugin-react | 开发与构建 | MIT |
| [Tailwind CSS](https://tailwindcss.com) | 样式 | MIT |
| [Lucide](https://lucide.dev)（lucide-react） | 图标 | ISC |
| [ts-fsrs](https://github.com/open-spaced-repetition/ts-fsrs) | 间隔复习排程（FSRS 算法） | MIT |
| [oxlint](https://oxc.rs) | 代码检查 | MIT |
| [edge-tts](https://github.com/rany2/edge-tts) | 生成合成语音（脚本） | LGPL-3.0 |
| [faster-whisper](https://github.com/SYSTRAN/faster-whisper) | 校验合成语音（脚本） | MIT |

更细的说明见 `LICENSE-CONTENT.md`。

## 授权：欢迎改造成你自己的版本

任何人都可以使用、修改、再发布这个项目，包括改成其他语言、换成自己的内容、部署成自己的网站。**唯一的要求是署名，并且用同样的方式开源**：

| 部分 | 授权 | 你需要做的 |
|---|---|---|
| 代码 | [GNU AGPL-3.0](https://www.gnu.org/licenses/agpl-3.0.html)（或更高版本），见 `LICENSE` | 保留版权和授权声明；修改后的代码只要发布，或者做成网站给别人用，就要用 AGPL-3.0 公开完整源码 |
| 本项目原创的句子、讲解、词表、插图、图标 | [CC BY-SA 4.0](https://creativecommons.org/licenses/by-sa/4.0/deed.zh-hans) | 署名，并且修改后的内容也用 CC BY-SA 4.0 开放 |
| 第三方录音和合成语音 | 各自的授权，见上表和 `LICENSE-CONTENT.md` | 按原作者的要求署名；带 NC 的录音不能商用 |

署名可以这样写（放在你的 README 或网站的「关于」里）：

> 本项目基于 [Deconstruction Dozen](https://github.com/mmdn814/deconstruction-dozen)（代码：AGPL-3.0；内容：CC BY-SA 4.0）。

## 手机上使用

网站支持「添加到主屏幕」（PWA）：iPhone 用 Safari 打开网站，点分享按钮 →「添加到主屏幕」；Android 用 Chrome 打开后选「安装应用」。之后可以像 App 一样从桌面打开。

## 开发

```bash
npm install
```

```bash
npm run dev
```

```bash
npm run build
```

推送到 `main` 后由 GitHub Actions 自动构建并发布到 GitHub Pages。

AI 功能需要在页面右上角「API 设置」里填入自己的 Key，支持 OpenAI 兼容接口（DeepSeek、OpenAI 等）和 Google Gemini。Key 只保存在本机浏览器，由浏览器直接发给你选的服务。

## 内容维护

### 母语（一种母语一个文件夹）

一种母语的所有东西都在**一个文件夹** `src/locales/<代码>/` 里，放进去就会被自动发现，不用在别处登记：

```
src/locales/en/
  index.js                    meta：名字、朗读语言、给 AI 的语言名、排序、是否 Beta
  ui.js                       界面文字，键和 src/locales/zh/ui.js 一一对应（缺的键回退到中文）
  content/                    按这个母语改写的讲解
    zeroToOne.js              发音步骤：要领、示例词释义
    langMap.js                概览挂图
    sentences.js              12 金句：逐字直译、意译、连线、易错点；造句场景
    misc.js                   变时态 / 扩句释义、场景人设、单词主题名
    ladder.js                 常用句子 40 课的课名和提示
  glosses/<要学的语言>/<主题>.txt  单词释义，每行 `单词|释义`，和词表逐行对应
```

中文是底稿：中文讲解直接写在 `src/data/` 里，所以 `src/locales/zh/` 只有界面文字。其他母语用 `applyOverlay` 叠加在底稿上（数组按位置、对象按键对应，`null` 表示沿用底稿），见 `src/i18n/content.js`。AI 提示词用英文写，并要求用学习者的母语回答。常用句子本身就是英、中、日、西四语对照，直接用学习者母语那一列。

**新增一种母语（以法语为例）**

1. 把 `src/locales/en/` 复制为 `src/locales/fr/`，改 `index.js` 里的 `meta`，翻译 `ui.js`。
2. 按法语母语者的角度改写 `content/` 里的文件。法语母语者能学的每门语言都要有讲解（比如英语包里没有「学英语」的内容，因为英语母语者在这里不学英语）。
3. 为每门能学的语言写 `glosses/<要学的语言>/`，然后运行 `node scripts/build-glosses.mjs` 检查覆盖率和行号是否对齐。
4. 请母语者审核。审核前在 `meta` 里设 `beta: true`。

**新增一门要学的语言（比如韩语）**工作量大得多：发音表、带读音的 3000 词表、12 金句和拆解、变时态和扩句、400 句常用句子、语言地图，以及音频（优先真人录音）。而且每一种已有的母语都要为它补上讲解和单词释义。

### 词库

| 语言 | 内置词数 | 拼读方式 |
|---|---|---|
| 日语 | 3112 | 假名一拍一拍 |
| 英语 | 3011 | 音标按音节，标出重音 |
| 西班牙语 | 3011 | 音节，标出重音 |
| 巴西葡萄牙语 | 3011 | 音节，标出重音 |
| 德语 | 3011 | 音节，标出重音 |

词表在 `src/data/words/<语言>/<主题>.txt`，每行 `词|读音|中文`。改完后运行：

```bash
node scripts/build-word-index.mjs
```

它会重新统计各主题舱词数，并检查重复和格式。

英语和西语共用一份对照表 `scripts/wordsrc/<主题>.txt`（每行 `英语|西语|中文`），改完后先运行 `node scripts/split-enes.mjs` 拆成两种语言的词表。英语音标由 `scripts/en-lookup.swift` 查 macOS 自带词典、再由 `scripts/en-ipa.mjs` 换算成国际音标，结果存在 `scripts/en-ipa.json`；只有新增英语词时才需要在 Mac 上重跑。句子里用到、词表里没有的英语词，音标写在 `src/data/enIpaExtra.json`。

### 句子与真人录音

- 常用句子：`src/data/ladder/part1.json`、`part2.json`，每句 `[英语, 中文, 日语, 假名读音, 西语, (日语合成读音)]`
- 12 金句的变时态和扩句：`src/data/drills.js`，按每种语言自己的 12 句来写

音频规则：**优先用真人录音，找不到再用合成音**。在能访问 tatoeba.org 的电脑上运行：

```bash
pip install edge-tts faster-whisper
```

```bash
python3 scripts/sentence-audio.py --verify
```

脚本会：

1. 到 Tatoeba 开源句库里找和句子完全一致、带开放授权（CC 系列）的母语者录音；
2. 找不到的用 edge-tts 合成，并在页面上标为「合成」；
3. 加 `--verify` 时，用语音识别把合成音转写回来和原文比对，可疑的列在 `scripts/audio-check-report.csv`，需要人工听一下。

只会写入 `public/audio/ladder/`、`public/audio/drills/` 和对应的 `audio.json`，不会改动其他音频。以后 Tatoeba 新增了录音，重跑一次就会自动把合成音换成真人录音。加 `--no-nc` 可以排除“禁止商用”授权的录音，`--set ladder` / `--set drills` 只处理一组。

欢迎提 Issue 或 Pull Request 一起完善。
