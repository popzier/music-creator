# 八通道网格

参考本机 Launchpad 目录的鼓组、打击乐、贝斯、旋律、人声、效果六类。13 套目录的列分配会变化，第一列均为鼓组，第三列均为贝斯。本项目将旋律类细分为和声、主奏和铺底。下面的列布局、同时发声上限和切换规则是为了减少拥挤而设的本地编曲约定。

列 | pads 字段 | 选择依据
---|---|---
1 | drums | 主鼓组，确定统一律动
2 | percussion | Percussion 或 Hats，必要时才加入
3 | bass | 和主奏同包的贝斯，鼓与贝斯不必同时进
4 | chords | 钢琴、和弦或伴奏型
5 | lead | 唯一主奏，保留完整旋律
6 | texture | Pad 或 Drone，替代和弦留出空间
7 | vocal | 仅在用户要求人声时启用
8 | fx | 可选的单次效果，最多一小节

以主套组 `kit` 开始。可用 city-dreams、detached、in-the-clouds、incarnation、kthnxbye、krampus、menace、on-the-run、oneness。读取[分轨索引](stems.md)时注意 percussion 归在 drums 下，texture 属于 chords，lead 属于 melody。可运行以下命令查准确的可用槽位和默认分轨，工作目录为 Skill 目录。

```sh
node scripts/pads.cjs
```

## 输入脚本的 JSON

```json
{
  "kit": "city-dreams",
  "bpm": 96,
  "seconds": 15,
  "pads": {
    "drums": true,
    "bass": true,
    "chords": "fs-699039",
    "lead": {"id":"fs-699041","db":-4}
  },
  "scenes": [
    {"bar":1,"on":["drums","chords"]},
    {"bar":3,"on":["drums","chords","bass","lead"]},
    {"bar":5,"on":["drums","chords","lead"]}
  ]
}
```

- `pads` 为整曲可用的 2 至 6 列，不要求填满。true 自动选本套该列第一条非备选轨，字符串指定 ID，对象可单独设置 db（−24 至 +4）。主套没有相应声部就留空。仅无调鼓和打击乐可借其他套组，所有素材原速除以目标 BPM 应在 0.875 至 1.125 之间。
- `scenes` 从第 1 小节起按顺序列出，每项 `on` 是当前发声的全部列，保持到下一项。每次开启 1 至 4 列，相邻场景保留共同声部，合计增减最多两列。和声与铺底互斥，主奏与人声互斥。FX 只在一项中触发。整段至少三小节时需要一次变化，场景总数不超过小节数除二向上取整。避免把全曲切成很多小段。
- 调性沿用主套，速度默认原速。乐句从第一小节对齐，持续的列不重复触发。为让 15 秒结束在小节边界，可在速度容许范围内选 80、96、112 或 128 BPM，分别为 5、6、7、8 小节。其他时长的小节数为秒数乘 BPM 除以 240。不要在残缺的末小节引入新的声部。
- 模式 `mode` 为 video 或 voice，口播下主奏自动压低。需要修改时编辑 recipe.json 的 pads 和 scenes，交给同一脚本重渲染。
