# music-creator

给 Codex 一张图片或一句描述，用本地 CC0 分轨编排短视频、口播和特效配乐。默认生成 15 秒纯音乐，保留完整乐句，按小节切换鼓组、贝斯、主奏与铺底等声部。

> 用 $music-creator 给这张跑酷图做 15 秒配乐。开头直接冲刺，中间腾空时抽走贝斯，落地时恢复。保留鼓点，不加人声。

## 五张游戏图，五首 15 秒配乐

[下载独立试听页（HTML，约 52 MB）](https://github.com/popzier/music-creator/releases/download/qq-games-pads/music-creator-games.html) · [下载五首新版及配方（ZIP）](https://github.com/popzier/music-creator/raw/refs/heads/main/examples/qq-games-pads/five-pad-mixes.zip) · [查看示例目录](examples/qq-games-pads/)

下载 HTML 后用浏览器打开，所有图片和音频已内置。点通道名可独听乐器，点方格可从该小节播放。切换「按小节」与「自由切分」可比较同一时间点的两个版本。

| 输入图片 | 作品 | 画面如何变成音乐 | 试听与复现 |
| --- | --- | --- | --- |
| [<img src="examples/qq-games-pads/01/reference.png" alt="QQ 堂参考图" width="180">](examples/qq-games-pads/01/reference.png) | **QQ 堂**<br>《方格跳步》<br>112 BPM · D# | 鼓和钢琴先走一小节，滑音与贝斯一起加入，表现连续跳格。 | [新版 MP3](https://github.com/popzier/music-creator/raw/refs/heads/main/examples/qq-games-pads/01/take/mix.mp3) · [旧版 MP3](https://github.com/popzier/music-creator/raw/refs/heads/main/examples/qq-games-pads/01/previous/mix.mp3)<br>[WAV](https://github.com/popzier/music-creator/raw/refs/heads/main/examples/qq-games-pads/01/take/mix.wav) · [配方](examples/qq-games-pads/01/take/recipe.json) |
| [<img src="examples/qq-games-pads/02/reference.jpg" alt="QQ 幻想参考图" width="180">](examples/qq-games-pads/02/reference.jpg) | **QQ 幻想**<br>《云纹小调》<br>128 BPM · G | 画面留白多，全曲不用鼓。钢琴先独奏，吉他从第 3 小节接入。 | [新版 MP3](https://github.com/popzier/music-creator/raw/refs/heads/main/examples/qq-games-pads/02/take/mix.mp3) · [旧版 MP3](https://github.com/popzier/music-creator/raw/refs/heads/main/examples/qq-games-pads/02/previous/mix.mp3)<br>[WAV](https://github.com/popzier/music-creator/raw/refs/heads/main/examples/qq-games-pads/02/take/mix.wav) · [配方](examples/qq-games-pads/02/take/recipe.json) |
| [<img src="examples/qq-games-pads/03/reference.png" alt="QQ 三国参考图" width="180">](examples/qq-games-pads/03/reference.png) | **QQ 三国**<br>《隔阵应答》<br>128 BPM · Gm | 两边武将对阵，竖琴和吉他轮流应答，鼓组保持不变。 | [新版 MP3](https://github.com/popzier/music-creator/raw/refs/heads/main/examples/qq-games-pads/03/take/mix.mp3) · [旧版 MP3](https://github.com/popzier/music-creator/raw/refs/heads/main/examples/qq-games-pads/03/previous/mix.mp3)<br>[WAV](https://github.com/popzier/music-creator/raw/refs/heads/main/examples/qq-games-pads/03/take/mix.wav) · [配方](examples/qq-games-pads/03/take/recipe.json) |
| [<img src="examples/qq-games-pads/04/reference.jpg" alt="英雄联盟参考图" width="180">](examples/qq-games-pads/04/reference.jpg) | **英雄联盟**<br>《对峙》<br>128 BPM · Dm | 低音贯穿对峙场面。第 5 小节抽走琶音，留出两小节轻打击。 | [新版 MP3](https://github.com/popzier/music-creator/raw/refs/heads/main/examples/qq-games-pads/04/take/mix.mp3) · [旧版 MP3](https://github.com/popzier/music-creator/raw/refs/heads/main/examples/qq-games-pads/04/previous/mix.mp3)<br>[WAV](https://github.com/popzier/music-creator/raw/refs/heads/main/examples/qq-games-pads/04/take/mix.wav) · [配方](examples/qq-games-pads/04/take/recipe.json) |
| [<img src="examples/qq-games-pads/05/reference.png" alt="天天酷跑参考图" width="180">](examples/qq-games-pads/05/reference.png) | **天天酷跑**<br>《腾空》<br>96 BPM · C | 第 5 秒抽走贝斯表现腾空，第 10 秒贝斯回归表现落地。 | [新版 MP3](https://github.com/popzier/music-creator/raw/refs/heads/main/examples/qq-games-pads/05/take/mix.mp3) · [旧版 MP3](https://github.com/popzier/music-creator/raw/refs/heads/main/examples/qq-games-pads/05/previous/mix.mp3)<br>[WAV](https://github.com/popzier/music-creator/raw/refs/heads/main/examples/qq-games-pads/05/take/mix.wav) · [配方](examples/qq-games-pads/05/take/recipe.json) |

已克隆仓库时，打开 `examples/qq-games-pads/index.html` 即可离线试听。游戏图片仅作输入示例，版权归各自权利人所有。查看[图片出处及复现步骤](examples/qq-games-pads/README.md)。

## 安装

需要 Git、Node.js 18+ 和 FFmpeg。导出 MP3 需要 FFmpeg 的 `libmp3lame` 编码器，变速或移调需要 `rubberband` 滤镜。素材已包含在仓库中，渲染可离线完成。

```sh
SKILL="${CODEX_HOME:-$HOME/.codex}/skills/music-creator"
git clone --depth 1 https://github.com/popzier/music-creator.git "$SKILL"
node "$SKILL/scripts/pads.cjs"
```

在新的 Codex 会话中输入 `$music-creator`，附上图片或描述。由 Codex 理解画面并写出编曲配方，Node.js 脚本负责渲染。

## 试听与复现

下载后，用浏览器打开 [本地试听页](assets/cc0-loops/index.html)，可按风格、速度、调性和声部筛选。查看 [九套分轨](references/stems.md) 或 [八通道编排规则](references/pads.md) 了解可选乐器与进出时机。

在仓库根目录运行下列命令，可直接渲染 [对峙示例](examples/showdown.json)。低音贯穿八小节，重鼓在第三小节进入，第五小节轻打击替换琶音，第七小节琶音回归。

```sh
cd "${CODEX_HOME:-$HOME/.codex}/skills/music-creator"
node scripts/render.cjs ./output/showdown ./examples/showdown.json
```

输出包含 `mix.wav`、`mix.mp3`、`recipe.json` 和 `sources.json`。调整配方中的 `pads` 或 `scenes` 后，再指定一个新目录渲染，保留原版本。

## 素材与来源

- 默认使用 deadrobotmusic 在 Freesound 发布的 9 套素材，共 73 条独立分轨及备选轨。作者混音仅供试听。详见 [Freesound 清单](assets/cc0-loops/licenses/Freesound.md)。
- 兼容模式提供 171 条来自 sample.cloud 的 Loop，覆盖 Lo-Fi、UK Garage、Afrobeats 和 Trap。发布方标注为 AI 生成。
- [素材清单](assets/cc0-loops/catalog.csv) 记录原始链接、许可和 SHA-256。[来源说明](assets/cc0-loops/licenses/来源与授权.md) 中的 CC0 标记适用于对应音频素材。仓库不含 Launchpad 官方音频。

## 测试

```sh
node tests/pads.cjs
node tests/arrangement.cjs
node tests/loops.cjs --all
```

另有可选的试听页测试 `node tests/loops-browser.cjs`，需要 Playwright 与 Google Chrome。
