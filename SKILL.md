---
name: music-creator
description: 根据图片或一句话，用本地九套 CC0 分轨按 Launchpad 风格的通道和小节编排短视频、口播和特效配乐。支持保持完整乐句、切换声部、编辑和回放已有配方。
---

# music-creator · 按小节编曲

## 看图或按描述创作

默认使用[八通道网格](references/pads.md)，15 秒、无人声。只使用本地九套 Freesound 的独立分轨，不使用作者原混音、试听文件、Launchpad 音频或外部服务。

1. 查看原图。抓住一个整体动势和一次主要变化，把画面依据写进 `text`。不对每个细节逐个配短音。
2. 查[分轨索引](references/stems.md)，按主体选择一个主套组、一种速度和一条能记住的音乐线。沿用其和声与低音。用 `kit`、`pads`、`scenes` 填充需要的通道，允许空列。默认 3 至 4 轨，先听完整乐句，轻场景可无鼓。
3. 以整小节开关声部，通常每两或四小节只动一列，基底持续。保留原乐句相位，不把鼓声、旋律切碎重排。默认不用双速度、叠主奏或快速左右声像。
4. 用下面的脚本渲染，听完整段，检查声部切换和收尾。若听感拥挤，先去掉次要声部。核对来源只含分轨，交付音频、配方与来源，简述主要变化。

## 渲染

Node.js 18+ 和 FFmpeg，变速或移调需 rubberband。将 `SKILL` 设为本目录绝对路径。输入配方 JSON 文件或单个 JSON 参数，使用新输出目录。

```sh
node "$SKILL/scripts/render.cjs" ./music/take-01 ./arrangement.json
```

保存 `mix.wav`、`mix.mp3`、`recipe.json` 和 `sources.json`。修改作品时沿用 recipe.json，保留未请求变更的部分。

## 兼容已有配方

只在回放、编辑旧作或明确需要精细切分、复杂节奏和指定秒点时使用[自由时间线](references/arrangement.md)的 arrangement 或 layers。

指定旧配方、单独试听指定轨道或明确要求常规风格 Loop 时，可按[分轨清单](assets/cc0-loops/catalog.json)和[预设](assets/cc0-loops/presets.json)使用旧格式。例 `{"preset":"window","mode":"voice","seconds":12,"parts":{"melody":null}}`。同风格同调，鼓不限调。常规声部为 drums、bass、chords、melody。Freesound 预设按同包分轨组重混，可另设 vox 和 fx。null 静音。旧格式支持 video、voice、reveal 加 hit 秒数、loop 完整乐句。现有试听页保留作者原版作为素材参考，渲染只读分轨。

[来源与授权](assets/cc0-loops/licenses/来源与授权.md)中 sample.cloud 素材标为 AI 生成，Freesound 未注明。用户排除 AI 时说明限制。
