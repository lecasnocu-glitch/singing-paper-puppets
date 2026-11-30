# 会唱歌的丑萌纸偶团

拉一拉就开唱的 3D 互动音乐玩具。把四个丑萌小人像软糖一样拉长、压扁、弯曲，他们就会唱美声合唱、流行和 bbox。歌声、鼓点和掌声全部由浏览器实时合成，没有录音素材。

### [点这里在线试玩](https://lecasnocu-glitch.github.io/singing-paper-puppets/)

<img src="docs/screenshots/scenes/velvet-finale.jpg" alt="红丝绒大剧院的谢幕">

## 目录

- [四位团员](#四位团员)
- [怎么玩](#怎么玩)
- [三种唱法](#三种唱法)
- [八个剧场](#八个剧场)
- [台下的观众](#台下的观众)
- [曲库](#曲库)
- [界面](#界面)
- [宣发视频和 PPT](#宣发视频和-ppt)
- [技术实现](#技术实现)
- [运行和文件说明](#运行和文件说明)
- [已知边界](#已知边界)
- [团队](#团队)

## 四位团员

每人 17 个音，约两个半八度，都能单独唱，也能一起唱。

<table>
<tr><td align="center" width="50%"><img src="docs/screenshots/features/solo-uncle.jpg" alt="墩叔独唱"><br><b>墩叔 · 低音 A1–C4</b><br>一字眉、红鼻头、三根头发，平时撇着嘴<br>bbox 负责底鼓、喉音低音、唇颤</td><td align="center" width="50%"><img src="docs/screenshots/features/solo-kid.jpg" alt="眼镜仔独唱"><br><b>眼镜仔 · 次中音 A2–C5</b><br>锅盖头、大圆眼镜、龅牙、雀斑<br>bbox 负责军鼓、吸气 K、舌弹</td></tr>
<tr><td align="center"><img src="docs/screenshots/features/solo-auntie.jpg" alt="卷卷姨独唱"><br><b>卷卷姨 · 中音 F3–A5</b><br>紫灰卷发、发卷、金耳环、嘴边一颗痣<br>bbox 负责踩镲、拉链音、人声搓碟</td><td align="center"><img src="docs/screenshots/features/solo-diva.jpg" alt="大美独唱"><br><b>大美 · 领唱 C4–E6</b><br>高耸的蜂窝头、蓝眼影、红唇，拉长时头发也变高<br>bbox 负责哼唱低音线和搓碟</td></tr>
</table>

## 怎么玩

打开[试玩链接](https://lecasnocu-glitch.github.io/singing-paper-puppets/)，先点一下小人开声。鼠标和手指都能玩，手机上可以多指同时按住几个人。

| 动作 | 效果 |
|---|---|
| 抓身体往上拉 | 身体、脖子、腿一起变长，音高升高，最高拉到屏幕顶 |
| 抓身体往下压 | 身体压扁，音高降低 |
| 左右拉 | 身体弯向手指，口形和听感从“乌”到“啊” |
| 拉住停一会儿 | 自动炫技，头顶冒出提示字 |
| 按住大美 | 其他三人按和弦自动配和声 |
| 打开“松手保持” | 松手后继续唱；再抓住可接着改音，轻点一下停止 |
| 抓脚，或右键拖 | 把小人拎起来，放到舞台任何位置，唱着也能搬 |
| 拖空白处 | 3D 镜头环绕，滚轮拉近拉远 |
| 松手 | 身体 Q 弹回原样；唱得够久，台下会鼓掌 |

<table><tr><td align="center" width="50%"><img src="docs/screenshots/features/squash.jpg" alt="往下压：身体压扁，音变低"><br>往下压：身体压扁，音变低</td><td align="center" width="50%"><img src="docs/screenshots/features/sustain.jpg" alt="松手保持：四个人同时唱"><br>松手保持：四个人同时唱</td></tr></table>
<table><tr><td align="center" width="50%"><img src="docs/screenshots/features/carry.jpg" alt="抓脚搬人：可以站到别人前面"><br>抓脚搬人：可以站到别人前面</td><td align="center" width="50%"><img src="docs/screenshots/features/orbit.jpg" alt="环绕镜头：从侧面看舞台"><br>环绕镜头：从侧面看舞台</td></tr></table>

一个人独唱时，其他人会转向他，随机拍手、跳舞或转圈，表情也跟着变：眯眼笑、张嘴、眉毛抬起。

## 三种唱法

| 唱法 | 声音特点 | 停住不动的炫技 |
|---|---|---|
| 美声合唱 | 长连音、宽颤音，按住领唱自动四部和声 | 高声部花腔跑句加颤音；低声部唱出口哨般的泛音 |
| 流行 | 气声起音，从低处滑进音高，收尾往下滑；换音沿五声音阶转过去 | 一段即兴转音 |
| bbox | 四人各管一件，上下拖换 4 种花样，左右拖换音色，每 4 小节加花 | 唇颤、舌弹、拉链音、搓碟大招 |

<table><tr><td align="center" width="50%"><img src="docs/screenshots/choir.jpg" alt="美声合唱"><br>美声合唱</td><td align="center" width="50%"><img src="docs/screenshots/features/bbox.jpg" alt="bbox"><br>bbox</td></tr></table>

## 八个剧场

点左下角“剧场”按钮循环切换。每个剧场的布景、动画、座椅颜色和谢幕撒的东西都不同，追光会跟着正在唱的人走。

| 剧场 | 会动的东西 | 谢幕撒什么 |
|---|---|---|
| [红丝绒大剧院](#红丝绒大剧院) | 幕布随风起伏，三盏吊灯摇摆、烛火闪烁，脚灯随音量变亮 | 玫瑰花瓣，加金色和红色彩带 |
| [星空露天剧场](#星空露天剧场) | 星星闪烁，彩灯明灭，纸云飘动，偶尔划过流星 | 金色小星星，加银色和紫色彩带 |
| [纸箱木偶剧场](#纸箱木偶剧场) | 遮阳篷抖动，纸太阳转动，纸云飘过，小纸鸟扇着翅膀飞 | 彩色纸屑，加红白彩带 |
| [糖果歌剧院](#糖果歌剧院) | 爱心彩旗摇摆，棒棒糖旋转，糖豆随音量跳动，泡泡上升 | 糖果和粉色爱心 |
| [海底剧场](#海底剧场) | 海草摇摆，七条鱼来回游，光束晃动，气泡不停上升 | 气泡从下往上冒，同时落下海星 |
| [樱花戏台](#樱花戏台) | 灯笼晃动，树枝轻摇，花瓣一直飘落，远处有月亮 | 漫天樱花瓣，加红金彩带 |
| [雪夜音乐盒](#雪夜音乐盒) | 转篷旋转，雪人摇晃，串灯闪烁，雪一直下 | 大雪花，加红绿金三色彩带 |
| [蘑菇森林](#蘑菇森林) | 三朵发光蘑菇一明一暗，蘑菇轻轻呼吸，萤火虫飞舞 | 秋叶飘落，同时飞起一群萤火虫 |

### 红丝绒大剧院

传统歌剧院。金色拱门、两侧收起的红幕布、木地板舞台和一排脚灯，两侧有包厢。

- **会动的东西**：幕布随风起伏，三盏吊灯摇摆、烛火闪烁，脚灯随音量变亮
- **谢幕**：玫瑰花瓣，加金色和红色彩带

<img src="docs/screenshots/scenes/velvet-show.jpg" alt="红丝绒大剧院：演出">

<table><tr><td align="center" width="50%"><img src="docs/screenshots/scenes/velvet-wide.jpg" alt="全景和观众席"><br>全景和观众席</td><td align="center" width="50%"><img src="docs/screenshots/scenes/velvet-finale.jpg" alt="谢幕"><br>谢幕</td></tr></table>

### 星空露天剧场

夜里的露天石柱剧场。石拱廊围住舞台，头顶挂着两串彩灯。

- **会动的东西**：星星闪烁，彩灯明灭，纸云飘动，偶尔划过流星
- **谢幕**：金色小星星，加银色和紫色彩带

<img src="docs/screenshots/scenes/starry-show.jpg" alt="星空露天剧场：演出">

<table><tr><td align="center" width="50%"><img src="docs/screenshots/scenes/starry-wide.jpg" alt="全景和观众席"><br>全景和观众席</td><td align="center" width="50%"><img src="docs/screenshots/scenes/starry-finale.jpg" alt="谢幕"><br>谢幕</td></tr></table>

### 纸箱木偶剧场

瓦楞纸箱搭的木偶台。牛皮纸边框，红白条纹遮阳篷，背后是画出来的山丘。

- **会动的东西**：遮阳篷抖动，纸太阳转动，纸云飘过，小纸鸟扇着翅膀飞
- **谢幕**：彩色纸屑，加红白彩带

<img src="docs/screenshots/scenes/cardboard-show.jpg" alt="纸箱木偶剧场：演出">

<table><tr><td align="center" width="50%"><img src="docs/screenshots/scenes/cardboard-wide.jpg" alt="全景和观众席"><br>全景和观众席</td><td align="center" width="50%"><img src="docs/screenshots/scenes/cardboard-finale.jpg" alt="谢幕"><br>谢幕</td></tr></table>

### 糖果歌剧院

粉色条纹墙、糖果条纹拱门、浅蓝幕布和薄荷色格子地板，两边立着棒棒糖。

- **会动的东西**：爱心彩旗摇摆，棒棒糖旋转，糖豆随音量跳动，泡泡上升
- **谢幕**：糖果和粉色爱心

<img src="docs/screenshots/scenes/candy-show.jpg" alt="糖果歌剧院：演出">

<table><tr><td align="center" width="50%"><img src="docs/screenshots/scenes/candy-wide.jpg" alt="全景和观众席"><br>全景和观众席</td><td align="center" width="50%"><img src="docs/screenshots/scenes/candy-finale.jpg" alt="谢幕"><br>谢幕</td></tr></table>

### 海底剧场

沙地舞台，背后是一只张开的粉色大贝壳，两侧是海草和珊瑚。

- **会动的东西**：海草摇摆，七条鱼来回游，光束晃动，气泡不停上升
- **谢幕**：气泡从下往上冒，同时落下海星

<img src="docs/screenshots/scenes/undersea-show.jpg" alt="海底剧场：演出">

<table><tr><td align="center" width="50%"><img src="docs/screenshots/scenes/undersea-wide.jpg" alt="全景和观众席"><br>全景和观众席</td><td align="center" width="50%"><img src="docs/screenshots/scenes/undersea-finale.jpg" alt="谢幕"><br>谢幕</td></tr></table>

### 樱花戏台

中式戏台。红柱、青瓦屋檐、五盏红灯笼，背后是画着山和樱花的屏风，两旁是樱花树。

- **会动的东西**：灯笼晃动，树枝轻摇，花瓣一直飘落，远处有月亮
- **谢幕**：漫天樱花瓣，加红金彩带

<img src="docs/screenshots/scenes/sakura-show.jpg" alt="樱花戏台：演出">

<table><tr><td align="center" width="50%"><img src="docs/screenshots/scenes/sakura-wide.jpg" alt="全景和观众席"><br>全景和观众席</td><td align="center" width="50%"><img src="docs/screenshots/scenes/sakura-finale.jpg" alt="谢幕"><br>谢幕</td></tr></table>

### 雪夜音乐盒

音乐盒造型的雪地舞台，中间是红白条纹转篷，周围有戴雪帽的松树、雪人和礼物盒。

- **会动的东西**：转篷旋转，雪人摇晃，串灯闪烁，雪一直下
- **谢幕**：大雪花，加红绿金三色彩带

<img src="docs/screenshots/scenes/snow-show.jpg" alt="雪夜音乐盒：演出">

<table><tr><td align="center" width="50%"><img src="docs/screenshots/scenes/snow-wide.jpg" alt="全景和观众席"><br>全景和观众席</td><td align="center" width="50%"><img src="docs/screenshots/scenes/snow-finale.jpg" alt="谢幕"><br>谢幕</td></tr></table>

### 蘑菇森林

苔藓地面，藤叶编成的拱门，四周是大蘑菇和高大的树。

- **会动的东西**：三朵发光蘑菇一明一暗，蘑菇轻轻呼吸，萤火虫飞舞
- **谢幕**：秋叶飘落，同时飞起一群萤火虫

<img src="docs/screenshots/scenes/forest-show.jpg" alt="蘑菇森林：演出">

<table><tr><td align="center" width="50%"><img src="docs/screenshots/scenes/forest-wide.jpg" alt="全景和观众席"><br>全景和观众席</td><td align="center" width="50%"><img src="docs/screenshots/scenes/forest-finale.jpg" alt="谢幕"><br>谢幕</td></tr></table>

## 台下的观众

观众席坐着 Q 版小人，肤色、衣服、头发随机组合，有人扎发髻，有人拿荧光棒。

- **没人唱**：轻轻晃动
- **有人唱**：跟着节拍摇摆，荧光棒举起来
- **唱完**：鼓掌、欢呼、吹口哨，跳起来挥手；台上四人鞠躬

<img src="docs/screenshots/features/audience.jpg" alt="观众举手欢呼，台上演员鞠躬">

## 曲库

16 首，可按风格筛选，也能搜歌名或标签。放歌时四人每 8 拍换一次队形，你可以随时抓住一个人接着唱。

| 风格 | 曲目 | 来源 | 速度 |
|---|---|---|---|
| 美声合唱 | 欢乐颂 | 贝多芬，公有领域 | 100 |
| 美声合唱 | 卡农（合唱版） | 帕赫贝尔，公有领域 | 66 |
| 美声合唱 | 奇异恩典（圣咏） | 传统圣诗 | 72 |
| 美声合唱 | 小星星变奏主题 | 莫扎特变奏曲主题，公有领域 | 96 |
| 美声合唱 | 夜后咏叹调（花腔片段·改编） | 莫扎特《魔笛》风格改编 | 120 |
| 流行 | 茉莉花（流行版） | 江南民歌 | 76 |
| 流行 | 送别（抒情流行版） | 奥德威曲调，公有领域 | 72 |
| 流行 | 友谊地久天长（流行版） | 苏格兰民谣 | 84 |
| 流行 | 纸偶的星期天 | 原创 | 108 |
| 流行 | 舞台灯亮起来 | 原创 | 80 |
| bbox | 经典 Boom Bap | 原创，8 小节 | 96 |
| bbox | Trap 三连踩 | 原创，8 小节 | 70 |
| bbox | Drum & Bass 疾走 | 原创，16 小节 | 172 |
| bbox | 唇颤低音秀 | 原创，8 小节 | 90 |
| bbox | 搓碟大乱斗 | 原创，8 小节 | 100 |
| bbox | 全员 Battle | 原创，12 小节，四人依次加入 | 100 |

<table><tr><td align="center" width="50%"><img src="docs/screenshots/ui/library.jpg" alt="曲库列表"><br>曲库列表</td><td align="center" width="50%"><img src="docs/screenshots/ui/search.jpg" alt="搜索“花腔”"><br>搜索“花腔”</td></tr></table>

## 界面

<table><tr><td align="center" width="50%"><img src="docs/screenshots/ui/main.jpg" alt="主界面：左下曲库、剧场、环绕、松手保持，右下切换唱法"><br>主界面：左下曲库、剧场、环绕、松手保持，右下切换唱法</td><td align="center" width="50%"><img src="docs/screenshots/ui/playing.jpg" alt="放歌时顶部显示歌名和停止按钮"><br>放歌时顶部显示歌名和停止按钮</td></tr></table>

手机竖屏：

<img src="docs/screenshots/ui/mobile.jpg" alt="手机竖屏界面" width="300">

## 宣发视频和 PPT

**实机版视频**（30 秒，1920×1080，游戏实录）：[media/promo-gameplay-30s.mp4](media/promo-gameplay-30s.mp4)

<img src="docs/screenshots/media/gameplay-video-frames.jpg" alt="实机版视频抽帧">

**代码版视频**（30 秒，1920×1080，60 帧，画面和音乐由代码逐帧生成）：[media/promo-code-30s.mp4](media/promo-code-30s.mp4)

<img src="docs/screenshots/media/code-video-frames.jpg" alt="代码版视频抽帧">

**作品介绍 PPT**（11 页）：[docs/singing-paper-puppets.pptx](docs/singing-paper-puppets.pptx)

<img src="docs/screenshots/media/ppt-pages.jpg" alt="PPT 各页">

## 技术实现

- **画面**：three.js，人物和场景全部由代码建模，卡通着色加描边；手脚是每帧重算的弯管，拉伸和晃动用弹簧模拟
- **人声**：声门脉冲波加气声，经过五个共振峰滤波器得到“乌、哦、啊”，再加颤音、滑音和音高抖动；四个声部用不同的共振峰数据
- **和声**：按领唱的音选和弦，再按声部进行选最近的和弦音
- **bbox**：底鼓、军鼓、踩镲、唇颤、喉音、舌弹、拉链音、搓碟全部合成，按 16 步节奏排程
- **掌声**：随机噪声脉冲、共振峰欢呼声和口哨
- **声像**：声音左右位置跟着人物走
- 不需要账号、麦克风或服务端

## 运行和文件说明

在线玩直接打开[试玩链接](https://lecasnocu-glitch.github.io/singing-paper-puppets/)。也可以下载 `index.html` 用浏览器打开，需要联网加载 three.js。

| 路径 | 说明 |
|---|---|
| `index.html` | 游戏本体，单个文件 |
| `media/` | 两支宣发视频 |
| `video/` | 代码版视频的源码 |
| `docs/singing-paper-puppets.pptx` | 作品介绍 PPT |
| `docs/screenshots/` | 全部截图：`scenes` 场景、`features` 人物和玩法、`ui` 界面、`media` 视频和 PPT |

重新渲染代码版视频：

```
node video/server.js
```

打开 `http://localhost:8799/video/`，在浏览器控制台执行 `__render('promo.mp4')`，文件保存到 `video/out/`。需要支持 WebCodecs 的浏览器，如 Chrome。

## 已知边界

- 歌声是合成音色，和真人演唱有差距
- 墩叔最低的音在手机外放上不易听到
- 只模拟过手机尺寸，没有在多种真机上系统测试
- 打开时要从 CDN 加载 three.js，部分网络可能较慢
- 曲库按简化记谱改编，没有逐一核对乐谱

## 团队

粥粥（队长）、小雨、叶子
