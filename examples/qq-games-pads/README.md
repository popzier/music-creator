# 看图编曲 · 五款游戏

[下载单文件试听页](https://github.com/popzier/music-creator/releases/download/qq-games-pads/music-creator-games.html)，保存到本地后用浏览器打开。已下载仓库时，直接打开本目录的 `index.html`，保留旁边的素材目录。GitHub 文件预览会显示 HTML 源码。

每首 15 秒。点通道名称可独听，点小节中的色块可从该处播放。切换「新版 · 按小节」和「上一版 · 自由切分」时，播放进度保持不变。网格显示新版编排。

| 画面 | 曲目 | BPM / 调性 | 听点 | 文件 |
| --- | --- | --- | --- | --- |
| <img src="01/reference.png" width="145" alt="QQ 堂参考图"> | QQ 堂<br>《方格跳步》 | 112 / D# | 先听鼓和钢琴，第 2 小节滑音和贝斯一起加入。 | [MP3](01/take/mix.mp3) · [WAV](01/take/mix.wav) · [配方](01/take/recipe.json) · [旧版](01/previous/mix.mp3) |
| <img src="02/reference.jpg" width="145" alt="QQ 幻想参考图"> | QQ 幻想<br>《云纹小调》 | 128 / G | 全曲没有鼓。钢琴先独奏，第 3 小节吉他进入。 | [MP3](02/take/mix.mp3) · [WAV](02/take/mix.wav) · [配方](02/take/recipe.json) · [旧版](02/previous/mix.mp3) |
| <img src="03/reference.png" width="145" alt="QQ 三国参考图"> | QQ 三国<br>《隔阵应答》 | 128 / Gm | 竖琴和吉他轮流应答，鼓组保持不变。 | [MP3](03/take/mix.mp3) · [WAV](03/take/mix.wav) · [配方](03/take/recipe.json) · [旧版](03/previous/mix.mp3) |
| <img src="04/reference.jpg" width="145" alt="英雄联盟参考图"> | 英雄联盟<br>《对峙》 | 128 / Dm | 第 5 小节轻打击替代琶音，第 7 小节琶音回归。 | [MP3](04/take/mix.mp3) · [WAV](04/take/mix.wav) · [配方](04/take/recipe.json) · [旧版](04/previous/mix.mp3) |
| <img src="05/reference.png" width="145" alt="天天酷跑参考图"> | 天天酷跑<br>《腾空》 | 96 / C | 鼓和主奏贯穿始终，中间用两小节铺底表现腾空。 | [MP3](05/take/mix.mp3) · [WAV](05/take/mix.wav) · [配方](05/take/recipe.json) · [旧版](05/previous/mix.mp3) |

[下载五首新版及配方](https://github.com/popzier/music-creator/raw/refs/heads/main/examples/qq-games-pads/five-pad-mixes.zip)

## 动手复现《腾空》

将 [天天酷跑参考图](05/reference.png) 交给 Codex，试试这句提示。

> 用 $music-creator 给这张图做 15 秒短视频配乐。保持冲刺的鼓点，中间留出腾空感，最后让贝斯回来，表现落地。

要重现当前编排，在仓库根目录运行下面的命令。需要 Node.js 18+ 以及带 rubberband 滤镜和 libmp3lame 编码器的 FFmpeg。

```sh
node scripts/render.cjs ./output/run ./examples/qq-games-pads/05/take/recipe.json
```

试着把配方最后一个场景的 `bar` 从 5 改成 6，再换一个输出目录渲染。此时贝斯晚一小节回来，可以对照画面判断哪一种落地时机更合适。

## 素材出处

两版配乐均由 [Freesound 分轨](../../assets/cc0-loops/licenses/Freesound.md) 编排。各曲的 `take/` 和 `previous/` 中保留了对应的 `recipe.json` 与 `sources.json`，`solo/` 保存新版独听片段。

游戏画面仅作为看图编曲的输入示例，版权归各自权利人所有。音频素材的 CC0 标记不适用于游戏画面。以下为图片来源页。

[QQ堂（i黑马）](https://www.iheima.com/article-329634.html) · [QQ幻想（新浪游戏）](https://games.sina.com.cn/o/i/2005-06-07/153961380.shtml) · [QQ三国（天极下载）](https://www.mydown.com/game/315/726029315.shtml) · [英雄联盟（OpenCritic）](https://opencritic.com/game/9751/league-of-legends) · [天天酷跑（天极网）](https://game.yesky.com/ttkp/)
