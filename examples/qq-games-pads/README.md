# 看图编曲 · 五款游戏

点击画面播放，再点播放器里的扬声器图标取消静音。下载仓库后，用浏览器打开本目录的 `index.html`，点击通道名独听乐器，点击色块从该小节开始播放。

| 点击画面试听 | 画面与编曲 |
| --- | --- |
| https://github.com/user-attachments/assets/74e1c3a5-b85d-4c40-8d79-5c0bb94c3892 | **QQ 堂** · 《方格跳步》<br>112 BPM · D#<br><br>鼓和钢琴先走一小节，滑音与贝斯一起加入，表现连续跳格。 |
| https://github.com/user-attachments/assets/3a10f066-37ea-45c9-bfe3-230afc5e5bc1 | **QQ 幻想** · 《云纹小调》<br>128 BPM · G<br><br>画面留白多，全曲不用鼓。钢琴先独奏，吉他从第 3 小节接入。 |
| https://github.com/user-attachments/assets/645dd7a2-f585-40aa-8158-aa973b4214f7 | **QQ 三国** · 《隔阵应答》<br>128 BPM · Gm<br><br>两边武将对阵，竖琴和吉他轮流应答，鼓组保持不变。 |
| https://github.com/user-attachments/assets/05d033de-d3f1-4039-aae9-d4f4f1fe293e | **英雄联盟** · 《对峙》<br>128 BPM · Dm<br><br>低音贯穿对峙场面。第 5 小节抽走琶音，留出两小节轻打击。 |
| https://github.com/user-attachments/assets/b35bc33e-3a68-4b41-9186-cbe56534ca39 | **天天酷跑** · 《腾空》<br>96 BPM · C<br><br>第 5 秒抽走贝斯表现腾空，第 10 秒贝斯回归表现落地。 |

每个示例的 `take/preview.mp4` 与[《入夜之后》](../after-dark/)采用相同规格，均为 1280 × 720（16:9）、15 fps、15 秒，配有 44.1 kHz 双声道 AAC 音频。

## 动手复现《腾空》

将 [天天酷跑参考图](05/reference.png) 交给支持图片输入的 AI 助手，试试这句提示。

> 用 music-creator 给这张图做 15 秒短视频配乐。保持冲刺的鼓点，中间留出腾空感，最后让贝斯回来，表现落地。

要重现当前编排，在仓库根目录运行下面的命令。需要 Node.js 18+ 以及带 rubberband 滤镜和 libmp3lame 编码器的 FFmpeg。

```sh
node scripts/render.cjs ./output/run ./examples/qq-games-pads/05/take/recipe.json
```

试着把配方最后一个场景的 `bar` 从 5 改成 6，再换一个输出目录渲染。此时贝斯晚一小节回来，可以对照画面判断哪一种落地时机更合适。

## 素材出处

五首配乐均由 [Freesound 分轨](../../assets/cc0-loops/licenses/Freesound.md) 编排。各曲的 `take/` 中保留了对应的 `recipe.json` 与 `sources.json`，`solo/` 保存新版独听片段。

游戏画面仅作为看图编曲的输入示例，版权归各自权利人所有。音频素材的 CC0 标记不适用于游戏画面。以下为图片来源页。

[QQ堂（i黑马）](https://www.iheima.com/article-329634.html) · [QQ幻想（新浪游戏）](https://games.sina.com.cn/o/i/2005-06-07/153961380.shtml) · [QQ三国（天极下载）](https://www.mydown.com/game/315/726029315.shtml) · [英雄联盟（OpenCritic）](https://opencritic.com/game/9751/league-of-legends) · [天天酷跑（天极网）](https://game.yesky.com/ttkp/)
