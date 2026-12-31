# music-creator

给 Codex 一张图片或一句描述，用本地 CC0 分轨编排短视频、口播和特效配乐。默认生成 15 秒纯音乐，保留完整乐句，按小节切换鼓组、贝斯、主奏与铺底等声部。

> 用 $music-creator 给这张跑酷图做 15 秒配乐。开头直接冲刺，中间腾空时抽走贝斯，落地时恢复。保留鼓点，不加人声。

## 五张游戏图，五首 15 秒配乐

[下载独立试听页（HTML，约 52 MB）](https://github.com/popzier/music-creator/releases/download/qq-games-pads/music-creator-games.html) · [浏览图片、配方和音频](examples/qq-games-pads/)

下载 HTML 后直接用浏览器打开，无需安装依赖。选一款游戏，点通道名独听乐器，点方格从该小节播放。切换「按小节」和「自由切分」可在同一时间点比较两个版本。

已克隆仓库时，直接打开 `examples/qq-games-pads/index.html`。例如选《天天酷跑》，听第 5 秒贝斯让位给铺底，再听第 10 秒贝斯回来。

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
