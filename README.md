# Deconstruction Dozen

给完全零基础的人用的语言学习应用：从发音开始，一路学到能对话。目标是听得懂、看得懂、说得出，不是应试。支持英语、日语、西班牙语。

## 学习路径

0. 🗺️ 概览（语言地图）：五张挂图看清一门语言的全貌（发音、句子怎么搭、时态、小零件、助词或介词），看完按顺序进入下面四步
1. 🗣️ 发音：全景发音表、混淆音对决、词组串串烧
2. 🧱 单词：3000 个常用词；每张词卡带拼读过程（日语按拍、英语按音素、西语按音节）
3. 🔑 句子
   - **12 金句**（Tim Ferriss 12 句解构法，本项目的初衷）：彩色连线拆解每一句；每句可以继续练「变时态」「扩句」「造句」，跟读满 20 遍算掌握
   - 常用句子：40 课 400 句原创分级短句，部分课开头有小人图热身
   - 场景实战：和 AI 角色对话
4. 📝 短文：贴一篇短文（或上传 .txt），逐句跟读、录音纠音、AI 出题一问一答

贯穿全程的两个工具（页面顶部）：

- 🔤 **注音**：句子按词空开；日语汉字标假名、每个词标罗马音，英语标音标，西语拆音节并标出重音
- 🎧 **磨耳朵电台**：选好内容（发音、单词、12 金句、变时态和扩句、常用句子）连续播放，可设置每句重复次数、是否加读中文

## 词库进度

| 语言 | 内置词数 | 拼读方式 |
|---|---|---|
| 日语 | 3112 | 假名一拍一拍 |
| 英语 | 3011 | 音标一个音素一个音素 |
| 西班牙语 | 3011 | 音节，标出重音 |

词表在 `src/data/words/<语言>/<主题>.txt`，每行 `词|读音|中文`。改完后运行：

```bash
node scripts/build-word-index.mjs
```

它会重新统计各主题舱词数，并检查重复和格式。

英语和西语共用一份对照表 `scripts/wordsrc/<主题>.txt`（每行 `英语|西语|中文`），改完后先运行 `node scripts/split-enes.mjs` 拆成两种语言的词表。英语音标由 `scripts/en-lookup.swift` 查 macOS 自带词典、再由 `scripts/en-ipa.mjs` 换算成国际音标，结果存在 `scripts/en-ipa.json`；只有新增英语词时才需要在 Mac 上重跑。

## 句子与真人录音

- 常用句子：`src/data/ladder/part1.json`、`part2.json`，每句 `[英语, 中文, 日语, 假名读音, 西语, (日语合成读音)]`
- 12 金句的变时态和扩句：`src/data/drills.js`，按每种语言自己的 12 句来写

全部为本项目原创。音频规则：**优先用真人录音，找不到再用合成音**。在能访问 tatoeba.org 的电脑上运行：

```bash
pip install edge-tts faster-whisper
```

```bash
python3 scripts/sentence-audio.py --verify
```

脚本会：

1. 到 [Tatoeba](https://tatoeba.org) 开源句库里找和句子完全一致、带开放授权（CC 系列）的母语者录音；
2. 找不到的用 edge-tts 合成，并在页面上标为「合成」；
3. 加 `--verify` 时，用语音识别把合成音转写回来和原文比对，可疑的列在 `scripts/audio-check-report.csv`，需要人工听一下。

只会写入 `public/audio/ladder/`、`public/audio/drills/` 和对应的 `audio.json`，不会改动其他音频。以后 Tatoeba 新增了录音，重跑一次就会自动把合成音换成真人录音。加 `--no-nc` 可以排除“禁止商用”授权的录音，`--set ladder` / `--set drills` 只处理一组。

## 授权

- 代码：MIT（`LICENSE`）
- 本项目原创的句子、讲解、词表、插图：CC BY-SA 4.0
- 第三方和合成音频各自的授权：见 `LICENSE-CONTENT.md`

## 手机上使用

网站支持「添加到主屏幕」（PWA）：iPhone 用 Safari 打开网站，点分享按钮 →「添加到主屏幕」；Android 用 Chrome 打开后选「安装应用」。之后可以像 App 一样从桌面打开。

## 素材来源

- 真人录音（常用句子、变时态和扩句）：Tatoeba 社区录音者，每条录音的录音者和授权显示在页面上，并汇总在 `public/audio/CREDITS-real-voices.txt`
- 英语 44 个音标单独发音：`public/audio/ipa/*_isolation.mp3`（真人录音，授权待确认）
- 其余发音：edge-tts 合成（微软神经网络语音）

## 在线预览

推送到 `main` 后由 GitHub Actions 自动构建并发布到 GitHub Pages：<https://mmdn814.github.io/deconstruction-dozen/>

## 多母语（开发中）

目标是让不同母语的人都能用：中文母语的人学英、日、西；日语母语的人学英、西；以此类推。页面顶部的「我的母语」决定界面文字和释义用哪种语言，要学的语言会自动排除母语。目前只开放了中文，其他母语显示「即将推出」。

**已经按母语设计好的部分**

- 界面文字：`src/i18n/zh.js`，组件里用 `t('键')` 取。页面框架、句子步骤、常用句子、金句练习页、磨耳朵电台、短文、关于、连读控制条、跟读评测、API 设置已经接入；概览、发音、单词、造句、场景实战这几页还没有接入（它们的讲解本身是针对中文母语者写的，和内容一起改）。
- 常用句子：本身就是英、中、日、西四语对照，释义直接用学习者母语那一列。
- 内容字段：可以写成字符串（= 中文），也可以写成 `{ zh, en, ja, es }`，用 `localized(值, 母语)` 取（见 `src/i18n/index.js`）。
- 12 金句：每句可以加 `byNative.<母语> = { lit, nat, mapping, trap, workplaceCn, cn }`，写这个母语的逐字直译、连线和易错点。
- AI：提示词用英文写，并要求用学习者的母语回答。

**新增一种母语（以英语为例）**

1. 复制 `src/i18n/zh.js` 为 `en.js`，翻译所有值；在 `src/i18n/index.js` 的 `MESSAGES` 里登记，把 `NATIVE_LANGS` 里 `en` 的 `ready` 改成 `true`。
2. `src/data/drills.js`：把每行的中文释义、`note`、`TENSE_LABELS`、`EXPAND_NOTE` 改成 `{ zh, en }` 对象。
3. `src/data/sentences.js`：给 12 金句加 `byNative.en`。
4. 单词释义、语言地图、发音步骤的混淆音要按新母语重新挑选和编写（待做）。
5. 请母语者审核讲解。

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

AI 功能（纠音反馈、换一批句子、AI 解锁更多词）需要在页面右上角「API 设置」里填入自己的 Gemini API Key，Key 只保存在本机浏览器。

## 方法来源

- Tim Ferriss 的 12 句解构法
- Gabriel Wyner《Fluent Forever》的发音先行与最小对立体
- 分级看图直接教学法（Graded Direct Method）：本项目的图和句子均为原创
- Michel Thomas 的积木式拼句
