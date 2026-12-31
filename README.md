# music-creator

给 Codex 一张图片或一句描述，用本地 CC0 分轨编排短视频、口播和特效配乐。默认生成 15 秒纯音乐，保留完整乐句，按小节切换鼓组、贝斯、主奏与铺底等声部。

> 用 $music-creator 给这张跑酷图做 15 秒配乐。开头直接冲刺，中间腾空时抽走贝斯，落地时恢复。保留鼓点，不加人声。

## 五张游戏图，五首 15 秒配乐

点击画面中的播放按钮，直接试听每首配乐。画面是创作时使用的参考图。

| 点击画面试听 | 画面与编曲 |
| --- | --- |
| https://github.com/user-attachments/assets/e6b11d59-96a5-4402-b324-3806009ecd9b | **QQ 堂** · 《方格跳步》<br>112 BPM · D#<br><br>鼓和钢琴先走一小节，滑音与贝斯一起加入，表现连续跳格。 |
| https://github.com/user-attachments/assets/bc27a378-2219-4972-bbf8-09881af95322 | **QQ 幻想** · 《云纹小调》<br>128 BPM · G<br><br>画面留白多，全曲不用鼓。钢琴先独奏，吉他从第 3 小节接入。 |
| https://github.com/user-attachments/assets/fde6a898-add2-4a0e-a4f1-23083a3e9018 | **QQ 三国** · 《隔阵应答》<br>128 BPM · Gm<br><br>两边武将对阵，竖琴和吉他轮流应答，鼓组保持不变。 |
| https://github.com/user-attachments/assets/5a6b7f33-cd92-493a-a4d6-10c8acd0fb20 | **英雄联盟** · 《对峙》<br>128 BPM · Dm<br><br>低音贯穿对峙场面。第 5 小节抽走琶音，留出两小节轻打击。 |
| https://github.com/user-attachments/assets/752d1150-ce9b-497a-8a3b-b00023fac186 | **天天酷跑** · 《腾空》<br>96 BPM · C<br><br>第 5 秒抽走贝斯表现腾空，第 10 秒贝斯回归表现落地。 |

在仓库中打开 `examples/qq-games-pads/index.html`，可以独听乐器、按小节跳转。每首的配方保存在对应编号的 `take/recipe.json` 中。图片版权归各自权利人所有。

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
