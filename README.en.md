<p align="center">
  <a href="README.md">简体中文</a> · <strong>English</strong>
</p>

<p align="center">
  <img src="docs/music-creator.svg" width="104" height="104" alt="music-creator">
</p>

<h1 align="center">music-creator</h1>

<p align="center">
  <strong>Turn an image or a sentence into a 15-second soundtrack.</strong><br>
  An Agent Skill that arranges local CC0 stems by the bar and exports a mix with an editable recipe.
</p>

<p align="center">
  <img src="docs/specs.svg" width="436" alt="Agent Skill · Node.js 18+ · FFmpeg · 244 audio clips">
</p>

<p align="center">
  <a href="#examples">Listen</a> ·
  <a href="#installation">Install</a> ·
  <a href="#first-track">Create</a> ·
  <a href="#replay-and-edit">Edit</a> ·
  <a href="#repository-map">Files</a> ·
  <a href="#sources-and-licensing">Credits</a>
</p>

<p align="center">
  <strong>Cool Run · Airborne</strong>　96 BPM · C major<br>
  <sub>Click to play, then use the speaker icon to unmute.</sub>
</p>

https://github.com/user-attachments/assets/752d1150-ce9b-497a-8a3b-b00023fac186

<p align="center">
  <sub>The drums keep running. At 0:05 a pad replaces the bass for the jump. At 0:10 the bass returns for the landing.</sub>
</p>

<details>
<summary>View all five reference images</summary>

<p align="center">
  <img src="examples/qq-games-pads/01/reference.png" width="19%" alt="QQ Tang">
  <img src="examples/qq-games-pads/02/reference.jpg" width="19%" alt="QQ Fantasy">
  <img src="examples/qq-games-pads/03/reference.png" width="19%" alt="QQ Three Kingdoms">
  <img src="examples/qq-games-pads/04/reference.jpg" width="19%" alt="League of Legends">
  <img src="examples/qq-games-pads/05/reference.png" width="19%" alt="Cool Run">
</p>

</details>

## Examples

Each piece lasts 15 seconds. Listen for the guitar entrance in Cloud Patterns, then hear how the guitar picks up the harp’s phrase in Across the Lines.

| Play in place | What to listen for |
| --- | --- |
| https://github.com/user-attachments/assets/e6b11d59-96a5-4402-b324-3806009ecd9b | **QQ Tang · Grid Hop**<br>112 BPM · D# major<br><br>Drums and piano start alone. A sliding lead and bass enter together in bar 2 as the character hops between tiles. |
| https://github.com/user-attachments/assets/bc27a378-2219-4972-bbf8-09881af95322 | **QQ Fantasy · Cloud Patterns**<br>128 BPM · G major<br><br>Solo piano leaves space in the frame. Guitar enters in bar 3. There are no drums. |
| https://github.com/user-attachments/assets/fde6a898-add2-4a0e-a4f1-23083a3e9018 | **QQ Three Kingdoms · Across the Lines**<br>128 BPM · G minor<br><br>Harp and guitar trade phrases over a steady drum pattern as two warriors face off. |
| https://github.com/user-attachments/assets/5a6b7f33-cd92-493a-a4d6-10c8acd0fb20 | **League of Legends · Standoff**<br>128 BPM · D minor<br><br>The bass holds steady as light percussion replaces the arpeggio in bar 5. The arpeggio returns two bars later. |

## Installation

`music-creator` follows the [Agent Skills specification](https://agentskills.io/specification). The agent selects stems and writes a recipe from your image or prompt. Node.js and FFmpeg render it locally. Image input requires a vision-capable agent. To export audio automatically, the agent needs to read local files and run commands.

| Client | Install directory | How to start |
| --- | --- | --- |
| Codex | `~/.agents/skills/music-creator` | Type `$music-creator` in a new session |
| [Gemini CLI](https://geminicli.com/docs/cli/skills/) | `~/.agents/skills/music-creator` | Check `/skills list`, then describe the track |
| [Claude Code](https://code.claude.com/docs/en/skills) | `~/.claude/skills/music-creator` | Type `/music-creator` followed by your prompt |
| Other Agent Skills clients | A `music-creator/` folder in the client’s skills directory | Load the root `SKILL.md` using the client’s skill workflow |

**Install for an agent.** You need Git, Node.js 18+ and FFmpeg. Choose a directory above and keep the whole repository together. Codex and Gemini CLI can share one copy. Existing installations under `~/.codex/skills/` still work.

```sh
SKILL="$HOME/.agents/skills/music-creator"
# For Claude Code only, uncomment the next line.
# SKILL="$HOME/.claude/skills/music-creator"
git clone --depth 1 https://github.com/popzier/music-creator.git "$SKILL"
cd "$SKILL"
node scripts/pads.cjs
```

The last command lists the nine kits and their parts. MP3 export uses the FFmpeg `libmp3lame` encoder. Tempo or pitch changes require the `rubberband` filter.

**Command line only.** Download the repository to any directory and follow [Replay and edit](#replay-and-edit). All audio assets are included. You can render existing recipes offline without an AI agent.

## First track

**Start with an image.** Attach a still and describe the action you want to hear.

> Use music-creator to score this running scene for 15 seconds. Start at a sprint, drop the bass for the jump, and bring it back on landing. Keep the drums going. No vocals.

**Start with a sentence.** Describe the scene and one change in the music.

> Use music-creator to make a 15-second backing track for a voiceover about the city at night. Start with electric piano and add soft drums halfway through. Leave room for speech.

The agent selects a kit, assigns instruments to `pads` and uses `scenes` to specify which parts play at each change. The default arrangement uses three or four stems and preserves whole phrases. Try a follow-up such as “Bring the bass back one bar later. Keep the other parts unchanged.”

## Replay and edit

From the repository root, render the [Airborne recipe](examples/qq-games-pads/05/take/recipe.json) used in the opening demo.

```sh
node scripts/render.cjs ./output/run ./examples/qq-games-pads/05/take/recipe.json
```

| Output | Purpose |
| --- | --- |
| `mix.wav` and `mix.mp3` | Edit the WAV or audition the MP3. |
| `recipe.json` | Review tempo, key, instruments and scene changes. |
| `sources.json` | Check the creator, source, license and checksum for each clip. |

In `output/run/recipe.json`, change `bar` from `5` to `6` in the final entry of `scenes`. At 96 BPM in 4/4, a bar lasts 2.5 seconds. The bass now returns at 12.5 seconds while the drums and lead stay in place. Render to a fresh directory each time.

```sh
node scripts/render.cjs ./output/run-late ./output/run/recipe.json
```

## Checks and tests

```sh
node tests/pads.cjs
node tests/arrangement.cjs
node tests/loops.cjs --all
```

With Playwright and Google Chrome installed, run `node tests/loops-browser.cjs` to check playback, filters and mobile layout in the sample browser.

## Repository map

| Path | Contents |
| --- | --- |
| [SKILL.md](SKILL.md) | How the agent interprets images, chooses parts and delivers a mix |
| [references/](references/) | [Eight-channel grid](references/pads.md), [stem index](references/stems.md) and [free timeline](references/arrangement.md) |
| [assets/cc0-loops/](assets/cc0-loops/) | Audio and catalog. Open the local `index.html` to filter by genre, tempo, key and part. |
| [examples/](examples/) | Five game scenes, mixes, recipes, solo tracks and the [Standoff recipe](examples/showdown.json) |
| [scripts/](scripts/) · [tests/](tests/) | Arrangement, rendering and automated checks |

## Contributing

Share suggestions or report a bug in [Issues](https://github.com/popzier/music-creator/issues). For rendering problems, include the recipe, Node.js and FFmpeg versions, and steps to reproduce the issue.

## Sources and licensing

- **Default kits.** [Nine Freesound kits by deadrobotmusic](assets/cc0-loops/licenses/Freesound.md) provide 73 stems including alternate takes. The arranger uses individual stems. The creator’s mixes are for reference.
- **Additional loops.** Compatibility mode includes 171 loops from sample.cloud across lo-fi, UK garage, Afrobeats and trap. The publisher labels these as AI-generated.
- **License scope.** The [catalog](assets/cc0-loops/catalog.csv) lists sources and SHA-256 checksums. The [CC0 designation](assets/cc0-loops/licenses/来源与授权.md) applies to the corresponding audio assets. Game images belong to their respective rights holders. See [image credits](examples/qq-games-pads/README.md#素材出处). The repository contains no official Launchpad audio.
