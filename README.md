<p align="center">
  <strong>简体中文</strong> · <a href="README.en.md">English</a>
</p>

<p align="center">
  <img src="docs/music-creator.svg" width="104" height="104" alt="music-creator">
</p>

<h1 align="center">music-creator</h1>

<p align="center">
  <strong>用一张图或一句话，编一段 15 秒的配乐。</strong><br>
  这款 Agent Skill 用本地 CC0 分轨按小节编曲，导出音频和可修改的配方。
</p>

<p align="center">
  <img src="docs/specs.svg" width="436" alt="Agent Skill · Node.js 18+ · FFmpeg · 244 条音频素材">
</p>

<p align="center">
  <a href="#配乐示例">试听</a> ·
  <a href="#安装">安装</a> ·
  <a href="#开始创作">创作</a> ·
  <a href="#复现与修改">改编</a> ·
  <a href="#仓库导航">目录</a> ·
  <a href="#素材与授权">授权</a>
</p>

<p align="center">
  <strong>天天酷跑 · 《腾空》</strong>　96 BPM · C 大调<br>
  <sub>点击画面播放，点扬声器图标取消静音。</sub>
</p>

https://github.com/user-attachments/assets/b35bc33e-3a68-4b41-9186-cbe56534ca39

<p align="center">
  <sub>鼓点始终向前。第 5 秒，贝斯让位给铺底，角色腾空。第 10 秒，贝斯回来，角色落地。</sub>
</p>

<details>
<summary>查看五款游戏的参考图</summary>

<p align="center">
  <img src="examples/qq-games-pads/01/reference.png" width="19%" alt="QQ 堂">
  <img src="examples/qq-games-pads/02/reference.jpg" width="19%" alt="QQ 幻想">
  <img src="examples/qq-games-pads/03/reference.png" width="19%" alt="QQ 三国">
  <img src="examples/qq-games-pads/04/reference.jpg" width="19%" alt="英雄联盟">
  <img src="examples/qq-games-pads/05/reference.png" width="19%" alt="天天酷跑">
</p>

</details>

## 配乐示例

### 入夜之后

四张夜景照片，各配 15 秒音乐。《地火》的主奏在第 3 秒冲出来，《蓝幕下的灯》则把旋律留给极光最亮的 5 秒。

[下载离线试听页](https://github.com/popzier/music-creator/raw/refs/heads/main/examples/after-dark/after-dark-player.zip) · [查看四首作品和照片出处](examples/after-dark/)

解压后打开 `index.html`，可连听四首。点声部名称单独试听，点色块从对应小节开始播放。

| 点击画面试听 | 画面与编曲 |
| --- | --- |
| https://github.com/user-attachments/assets/67b5e149-2749-46ec-90b4-9ef631fcfb37 | **新宿街头 · 《末班电车》**<br>City Dreams · 96 BPM · B 小调<br><br>鼓和电钢琴跟着车流向前。第 5 秒吉他进来，第 10 秒贝斯接替电钢琴。<br><br>[原图](examples/after-dark/01-shinjuku/reference.jpg) · [配方](examples/after-dark/01-shinjuku/recipe.json) |
| https://github.com/user-attachments/assets/a9369b8d-ba7d-4d21-afe3-1c2dcfe8adec | **摩天轮 · 《倒转一圈》**<br>Krampus · 128 BPM · D 小调<br><br>同一条旋律转两圈。第二圈让贝斯替下打击乐，再撤去贝斯，听鼓点带完最后两小节。<br><br>[原图](examples/after-dark/02-orbit/reference.jpg) · [配方](examples/after-dark/02-orbit/recipe.json) |
| https://github.com/user-attachments/assets/5f4256e9-5a91-4d10-b1cd-bdbe82263830 | **基拉韦厄火山 · 《地火》**<br>Menace · 80 BPM · F 小调<br><br>鼓和低音先走一小节。第 3 秒主奏随熔岩喷起，第 12 秒退去，留下地面的震动。<br><br>[原图](examples/after-dark/03-lava/reference.jpg) · [配方](examples/after-dark/03-lava/recipe.json) |
| https://github.com/user-attachments/assets/2b4a0ca8-0e8a-4a17-ad96-bef46133e6b1 | **雪地极光 · 《蓝幕下的灯》**<br>Oneness · 96 BPM · D 小调<br><br>和弦的回声衬着雪地。合成器只在中间 5 秒亮起，整首没有鼓。<br><br>[原图](examples/after-dark/04-kirkenes/reference.jpg) · [配方](examples/after-dark/04-kirkenes/recipe.json) |

### 游戏画面

每首 15 秒。试着在《云纹小调》里听吉他什么时候进来，再听《隔阵应答》里吉他怎样接过竖琴的乐句。

| 点击画面试听 | 画面与编曲 |
| --- | --- |
| https://github.com/user-attachments/assets/74e1c3a5-b85d-4c40-8d79-5c0bb94c3892 | **QQ 堂 · 《方格跳步》**<br>112 BPM · D# 大调<br><br>鼓和钢琴先走一小节，滑音与贝斯一起加入，表现连续跳格。 |
| https://github.com/user-attachments/assets/3a10f066-37ea-45c9-bfe3-230afc5e5bc1 | **QQ 幻想 · 《云纹小调》**<br>128 BPM · G 大调<br><br>画面留白多，全曲不用鼓。钢琴先独奏，吉他从第 3 小节接入。 |
| https://github.com/user-attachments/assets/645dd7a2-f585-40aa-8158-aa973b4214f7 | **QQ 三国 · 《隔阵应答》**<br>128 BPM · G 小调<br><br>两边武将对阵，竖琴和吉他轮流应答，鼓组保持不变。 |
| https://github.com/user-attachments/assets/05d033de-d3f1-4039-aae9-d4f4f1fe293e | **英雄联盟 · 《对峙》**<br>128 BPM · D 小调<br><br>低音贯穿全曲。第 5 小节抽走琶音，改用轻打击，两个小节后琶音回归。 |

## 安装

`music-creator` 采用 [Agent Skills](https://agentskills.io/specification) 格式。助手根据图片或描述选择分轨、编写配方，Node.js 和 FFmpeg 在本地渲染。看图需要助手具备图像理解能力，自动导出需要它能读取素材并执行本地命令。

| 使用方式 | 安装目录 | 如何开始 |
| --- | --- | --- |
| Codex | `~/.agents/skills/music-creator` | 在新会话中输入 `$music-creator` |
| [Gemini CLI](https://geminicli.com/docs/cli/skills/) | `~/.agents/skills/music-creator` | 用 `/skills list` 确认已识别，再描述配乐需求 |
| [Claude Code](https://code.claude.com/docs/en/skills) | `~/.claude/skills/music-creator` | 输入 `/music-creator` 和配乐需求 |
| 其他支持 Agent Skills 的助手 | 客户端的技能目录下的 `music-creator/` | 按客户端的方式加载根目录中的 `SKILL.md` |

**安装到助手**　需要 Git、Node.js 18+ 和 FFmpeg。按上表选择目录，保留完整仓库。Codex 和 Gemini CLI 可共用一份。已安装在 `~/.codex/skills/` 的用户可继续使用原路径。

```sh
SKILL="$HOME/.agents/skills/music-creator"
# 仅安装到 Claude Code 时，改用下一行
# SKILL="$HOME/.claude/skills/music-creator"
git clone --depth 1 https://github.com/popzier/music-creator.git "$SKILL"
cd "$SKILL"
node scripts/pads.cjs
```

最后一行列出九套素材及可用声部。导出 MP3 需要 FFmpeg 的 `libmp3lame` 编码器，变速或移调需要 `rubberband` 滤镜。

**只用命令行**　将仓库下载到任意目录，按[复现与修改](#复现与修改)运行脚本，无需安装 AI 助手。仓库内含音频素材，已有配方可以离线渲染。

## 开始创作

**用图片配乐**　把图片附在消息里，告诉助手画面中最重要的动作。

> 用 music-creator 给这张跑酷图配 15 秒音乐。开头直接冲刺，中间腾空时抽走贝斯，落地时恢复。保留鼓点，不加人声。

**用一句话配乐**　写出场景和希望听到的变化。

> 用 music-creator 为一段夜景口播做 15 秒配乐。先用电钢琴，后半段加入轻鼓，给说话声留出空间。

助手先选择一套分轨，再用 `pads` 指定乐器，用 `scenes` 安排各声部在哪一小节进入或退出。默认使用三到四轨，保留完整乐句。拿到第一版后，可以继续说「只让贝斯晚一小节回来，其他声部不动」。

## 复现与修改

在仓库根目录运行以下命令，用首页的[《腾空》配方](examples/qq-games-pads/05/take/recipe.json)渲染同一段音乐。

```sh
node scripts/render.cjs ./output/run ./examples/qq-games-pads/05/take/recipe.json
```

| 输出文件 | 用途 |
| --- | --- |
| `mix.wav`、`mix.mp3` | WAV 用于剪辑，MP3 用于试听。 |
| `recipe.json` | 保存速度、调性、声部和切换小节。 |
| `sources.json` | 核对每条素材的作者、来源、许可和校验值。 |

试着编辑输出的 `output/run/recipe.json`，把 `scenes` 最后一项的 `bar` 从 `5` 改成 `6`。在 96 BPM 的四四拍里，一小节是 2.5 秒。贝斯会在第 12.5 秒回归，鼓点和主奏保持不变。每次渲染使用新目录。

```sh
node scripts/render.cjs ./output/run-late ./output/run/recipe.json
```

## 检查与测试

```sh
node tests/pads.cjs
node tests/arrangement.cjs
node tests/loops.cjs --all
```

安装 Playwright 和 Google Chrome 后，还可运行 `node tests/loops-browser.cjs`，检查素材试听、筛选和移动端布局。

## 仓库导航

| 路径 | 内容 |
| --- | --- |
| [SKILL.md](SKILL.md) | 助手读图、选择声部和交付配乐的流程 |
| [references/](references/) | [八通道规则](references/pads.md)、[九套分轨索引](references/stems.md)和[自由时间线](references/arrangement.md) |
| [assets/cc0-loops/](assets/cc0-loops/) | 音频和素材清单。下载后打开其中的 `index.html`，按风格、速度、调性和声部筛选。 |
| [examples/](examples/) | [四张夜景照片](examples/after-dark/)与[五款游戏](examples/qq-games-pads/)的配图、配乐、分轨试听页和配方，包括[《对峙》配方](examples/showdown.json) |
| [scripts/](scripts/) · [tests/](tests/) | 编曲、渲染和自动化测试 |

## 参与贡献

欢迎在 [Issues](https://github.com/popzier/music-creator/issues) 提交问题或建议。遇到渲染问题时，请附上配方、Node.js 和 FFmpeg 版本，以及复现步骤。

## 素材与授权

- **默认素材**　[deadrobotmusic 在 Freesound 发布的九套素材](assets/cc0-loops/licenses/Freesound.md)包含 73 条分轨及备选轨。编曲使用独立分轨，作者混音仅供试听。
- **补充素材**　兼容模式提供 171 条来自 sample.cloud 的 Loop，覆盖 Lo-Fi、UK Garage、Afrobeats 和 Trap。发布方标注为 AI 生成。
- **许可范围**　[素材清单](assets/cc0-loops/catalog.csv)记录来源和 SHA-256。[CC0 说明](assets/cc0-loops/licenses/来源与授权.md)适用于对应音频素材。夜景照片的作者和许可见[照片出处](examples/after-dark/#照片出处)。游戏图片版权归各自权利人所有，出处见[示例说明](examples/qq-games-pads/README.md#素材出处)。仓库不含 Launchpad 官方音频。
