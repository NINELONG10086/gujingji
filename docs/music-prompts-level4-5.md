# 第四回 / 第五回 · AI 背景音乐提示词

> 目标：两首 **15–30 秒、纯音乐、可循环** 的关卡 BGM。  
> 第四回「鹦鹉旧事」：旧梦、倦意、怜惜，不是恐怖。  
> 第五回「庐山别镜」：空山、告别、释然与怅惘，不是胜利或惊悚。  
> 现行文件：第四回 `public/assets/audio/yingwu-house.mp3`；第五回 `public/assets/audio/lushan-cottage.mp3`；卷首与第一回共用 `public/assets/audio/songshan-hall.mp3`。

## 使用说明

- 如果工具支持时长设置，直接设为 **25 秒左右**；如果只能生成一整首，取其中最稳的 20–30 秒，保留首尾少量混响尾巴再做循环。
- 如果工具有「Instrumental / 纯音乐」开关，务必打开；提示词也已写明不要人声。
- 建议每首生成 3–4 个版本，挑一个没有突然重击、没有明显人声、没有强烈转场的版本。
- 建议最终文件名（供后续接入）：
  - 第四回：`public/assets/audio/yingwu-bgm.mp3`
  - 第五回：`public/assets/audio/lushan-bgm.mp3`

---

## 一、第四回「鹦鹉旧事」

### 推荐气质

安静、近耳、旧梦感。主体是古琴的拨弦与箫的气声，夹着二胡或中胡的长音。它应该有情意、有疲惫，像一只活了很多年的老狸在灯下把最后的故事说完；不要做成“鬼狐害人”的配乐。

### 中文提示词

```text
生成一段 20 到 30 秒的中国水墨志怪风格纯音乐背景，用于第四回「鹦鹉旧事」：一只千岁老狸在旧宅灯下的回忆，情绪是安静、怜惜、倦怠、将行的怅惘，不是恐怖和惊悚。

乐器：古琴拨弦作为主线，吹箫的气声轻轻缠绕，二胡或中胡拉出很慢的长音，底下有一层很轻的暖色低弦铺底；打击乐极少或没有，最多有一下很远的木质轻响。

速度约每分钟 52–56 拍，五声音阶，旋律像一首残缺的旧日摇篮曲：温柔、清澈，却带着岁月和离别。开头的旋律不必解决，结尾留一个未完成的悬停，方便循环回开头。

整体音色偏近、偏暗，像旧屋里隔着一盏灯听；有极轻的旧梦雾感和若有若无的“不真实”，但不要惊悚、不要突然变响、不要西式恐怖片音效。纯器乐，无人声、无歌词、无合唱、无吟唱，无现代鼓、无电子舞曲、无吉他、无钢琴、无大声转场。15 到 30 秒，可无缝循环，结尾不要突然收死。
```

### English Prompt

```text
A 20–30 second instrumental background cue for chapter four, "Yingwu," of a Chinese ink-wash supernatural folk tale. It is the memory of a thousand-year-old fox spirit in an old house: intimate, weary, tender, bittersweet, like a final storytelling at night, NOT horror.

Instrumentation: intimate plucked guqin carrying a fragile pentatonic lullaby-like motif, breathy xiao bamboo flute, sparse erhu/zhonghu long tones, and a very soft warm low string pad. Minimal percussion — at most one distant wooden click. Slow tempo around 52–56 BPM, minor pentatonic, close warm-cold tone.

The melody begins and ends unresolved, like an old memory that cannot fully close, so it can loop naturally. Subtle old-dream haze, gentle and human, no jump scares, no sudden loud hits. Pure instrumental: no vocals, no choir, no humming, no lyrics, no modern drums, no EDM, no rock guitar, no piano, no big orchestral swell. 15–30 seconds, loop-friendly, no hard final cadence.
```

### 负面提示词 / Exclude

```text
vocals, choir, humming, wordless singing, lyrics, spoken word, horror, scary, jump scare, loud hits, heavy drums, EDM, rock, electric guitar, piano, epic trailer, aggressive brass, dark terrifying drone, sudden tempo change, abrupt cut
```

---

## 二、第五回「庐山别镜」

### 推荐气质

高、空、远。这一关是终章，不是胜利的音乐，而是送别。它要有“山雾散开”的空间感：古琴和箫的句子之间有大量留白，远处偶尔有一声钟或碰铃，低音弦乐或空气感铺底轻轻托住。旋律最后要像放下一样，缓慢落定，接近安静，但不绝望。

### 中文提示词

```text
生成一段 20 到 30 秒的中国古典志怪风格纯音乐背景，用于终章「庐山别镜」：雾气深重的庐山草堂，神物将别，紫珍前来道别。情绪是空山、开阔、克制的悲伤、释然和放下，不是恐怖，也不是战斗胜利的史诗。

乐器：古琴的泛音和慢拨，箫的气声长句，很远的轻铜钟或碰铃，低弦乐与空气感合成铺底，少量山风般的环境混响。速度约每分钟 46–52 拍，五声音阶，旋律比第四回更疏、更空、更慢；开头的主题只露出一半，后段在空旷的五度音程中慢慢落定，像送一个人走远。

音箱要有宽阔的山间回响，句与句之间留出呼吸和沉默；结尾渐渐接近无声，但能自然接回开头。不要突然大合奏、不要激烈鼓点、不要西式恐怖片悬疑重音、不要人声或合唱。纯器乐，15 到 30 秒，可循环，不要明确的胜利终止式。
```

### English Prompt

```text
A 20–30 second instrumental background cue for the final chapter, "Lushan," of a Chinese ink-wash supernatural folk tale. Scene: a misty Lushan cottage at dusk; a divine mirror spirit is about to leave the human world and comes to say farewell. Mood: vast empty mountain, spaciousness, restrained grief, quiet release, letting go — NOT horror, NOT battle triumph, NOT epic trailer music.

Instrumentation: sparse guqin harmonics and slow plucked notes, breathy xiao bamboo flute phrases, a very distant soft bronze bell or small chime, soft low strings and airy ambient pad, subtle mountain wind-like reverb. Slow tempo around 46–52 BPM, pentatonic, more empty and slower than chapter four, with long silences between phrases. A simple theme is only half-stated at first, then settles gently into an open fifth, like watching someone walk away into the mist.

Wide mountain-space reverb, gentle fade toward near-silence at the end, but loop-friendly. No big climax, no drums, no horror stingers, no vocals or choir. Pure instrumental, 15–30 seconds, no triumphant final cadence, no modern instruments.
```

### 负面提示词 / Exclude

```text
vocals, choir, humming, lyrics, spoken word, horror, suspense sting, jump scare, epic trailer, heroic fanfare, triumphant ending, heavy drums, EDM, rock, electric guitar, piano, loud orchestral climax, busy melody, modern pop production, abrupt cut
```

---

## 两首之间的区分

| 维度 | 第四回「鹦鹉旧事」 | 第五回「庐山别镜」 |
| --- | --- | --- |
| 距离 | 近、室内、像在旧屋灯下 | 远、空山、像隔着雾气 |
| 主要音色 | 古琴拨弦、箫、二胡 | 古琴泛音、箫、远钟、低弦与空气铺底 |
| 速度 | 52–56 BPM | 46–52 BPM |
| 旋律 | 残缺的旧日摇篮曲，悬而未决 | 只露一半的主题，最终在空五度中落定 |
| 情绪 | 怜惜、倦意、将行的安静 | 告别、释然、怅惘 |
| 循环 | 温柔的未完成感 | 渐入留白与寂静 |

如果试听后觉得两首太像，优先拉开这三点：第四回保留二胡的人声感长音与更近的空间，第五回减少二胡、增加远钟与更宽的混响和更长的空白。
