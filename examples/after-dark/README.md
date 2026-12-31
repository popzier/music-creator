# 入夜之后 · After Dark

[下载离线试听页](https://github.com/popzier/music-creator/raw/refs/heads/main/examples/after-dark/after-dark-player.zip)，解压后用浏览器打开 `index.html`。四张照片、四首配乐和独听分轨都在这个文件中。点声部名称单独试听，点「恢复合奏」切回完整配乐。

| 点击画面试听 | 画面与编曲 |
| --- | --- |
| https://github.com/user-attachments/assets/67b5e149-2749-46ec-90b4-9ef631fcfb37 | **新宿街头 · 《末班电车》**<br>City Dreams · 96 BPM · B 小调<br><br>鼓和电钢琴跟着车流向前。第 5 秒吉他进来，第 10 秒贝斯接替电钢琴。<br><br>[原图](01-shinjuku/reference.jpg) · [配方](01-shinjuku/recipe.json) |
| https://github.com/user-attachments/assets/a9369b8d-ba7d-4d21-afe3-1c2dcfe8adec | **摩天轮 · 《倒转一圈》**<br>Krampus · 128 BPM · D 小调<br><br>同一条旋律转两圈。第二圈让贝斯替下打击乐，再撤去贝斯，听鼓点带完最后两小节。<br><br>[原图](02-orbit/reference.jpg) · [配方](02-orbit/recipe.json) |
| https://github.com/user-attachments/assets/5f4256e9-5a91-4d10-b1cd-bdbe82263830 | **基拉韦厄火山 · 《地火》**<br>Menace · 80 BPM · F 小调<br><br>鼓和低音先走一小节。第 3 秒主奏随熔岩喷起，第 12 秒退去，留下地面的震动。<br><br>[原图](03-lava/reference.jpg) · [配方](03-lava/recipe.json) |
| https://github.com/user-attachments/assets/2b4a0ca8-0e8a-4a17-ad96-bef46133e6b1 | **雪地极光 · 《蓝幕下的灯》**<br>Oneness · 96 BPM · D 小调<br><br>和弦的回声衬着雪地。合成器只在中间 5 秒亮起，整首没有鼓。<br><br>[原图](04-kirkenes/reference.jpg) · [配方](04-kirkenes/recipe.json) |

## 用极光照片试一次

把[极光原图](04-kirkenes/reference.jpg)附在消息中，给支持图片输入的助手一句提示。

> 用 music-creator 为这张照片配 15 秒音乐。保留木屋和雪地的安静，让极光在中间 5 秒亮起来。不用鼓，不加人声。

要复现示例，从仓库根目录运行下面的命令。

```sh
node scripts/render.cjs ./output/aurora ./examples/after-dark/04-kirkenes/recipe.json
```

[配方](04-kirkenes/recipe.json)选用 Oneness 分轨。96 BPM 下每小节 2.5 秒，主奏在第 3 小节进入，第 5 小节退出。把第二个场景的 `bar` 从 `3` 改成 `4`，再渲染到新目录，就能听到极光晚 2.5 秒出现的效果。

## 文件与格式

每首保留原图 `reference.jpg`、剪辑用的 `mix.wav`、试听用的 `mix.mp3`、编曲配方 `recipe.json` 和分轨来源 `sources.json`。[after-dark.mp3](after-dark.mp3) 是依次播放四首的 60 秒合辑。

`preview.mp4` 和[游戏示例](../qq-games-pads/)使用相同规格。每段 15 秒，画面为 1280 × 720（16:9）、15 fps、H.264，音频为 44.1 kHz 双声道 AAC，目标码率为 256 kbps。照片按原比例居中，空白区域用虚化背景填充。

## 照片出处

| 原图 | 摄影与来源 | 许可 |
| --- | --- | --- |
| [新宿街头](01-shinjuku/reference.jpg) | [lumoplank](https://commons.wikimedia.org/wiki/File:Shinjuku_-_Shinjuku255.jpg) | CC0 1.0 |
| [摩天轮](02-orbit/reference.jpg) | [Marmare37](https://commons.wikimedia.org/wiki/File:Ferris_Wheel_at_Night.jpg) | CC0 1.0 |
| [基拉韦厄火山](03-lava/reference.jpg) | [M. Patrick / USGS](https://www.usgs.gov/media/images/february-15-2026-kilauea-night-time-lava-fountains-during-episode-42) | Public Domain |
| [雪地极光](04-kirkenes/reference.jpg) | [Stefan Stefancik](https://commons.wikimedia.org/wiki/File:Aurora_Borealis_over_Kirkenes,_Norway.jpg) | CC0 1.0 |

音频来自 [deadrobotmusic 的 CC0 分轨](../../assets/cc0-loops/licenses/Freesound.md)。各曲的作者、素材链接和所用声部另见[来源清单](credits.txt)。
