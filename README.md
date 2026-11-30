# 会唱歌的丑萌纸偶团

拉一拉就开唱的 3D 互动音乐玩具。四个丑萌小人会美声合唱、流行和 bbox，歌声全部由浏览器实时合成。

![八个剧场之一：红丝绒大剧院](docs/screenshots/velvet.jpg)

**在线试玩**：https://lecasnocu-glitch.github.io/singing-paper-puppets/

## 怎么玩

打开上面的链接，或下载 `index.html` 用浏览器打开（需要联网加载 three.js），先点一下小人开声。

| 动作 | 效果 |
|---|---|
| 抓身体上下拉 | 身体拉长或压扁，音高升降 |
| 左右拉 | 身体弯曲，口形从“乌”到“啊” |
| 拉住停一会儿 | 自动炫技：花腔、泛音、转音或 bbox 大招 |
| 按住大美 | 其他三人自动配和声 |
| 松手保持 | 松手后继续唱，可叠出四部和声；轻点停止 |
| 抓脚或右键拖 | 把小人搬到舞台任何位置 |
| 拖空白处 | 环绕镜头 |

左下角可以切换八个剧场，打开曲库听 16 首曲目。

![拉长身体唱歌](docs/screenshots/pull.jpg)

## 内容

| 路径 | 说明 |
|---|---|
| `index.html` | 游戏本体，单个文件 |
| `media/promo-gameplay-30s.mp4` | 30 秒宣发视频，游戏实录 |
| `media/promo-code-30s.mp4` | 30 秒宣发视频，画面和音乐由代码生成 |
| `video/` | 代码版视频的源码 |
| `docs/singing-paper-puppets.pptx` | 作品介绍 PPT |
| `docs/screenshots/` | 截图 |

## 重新渲染代码版视频

```
node video/server.js
```

打开 `http://localhost:8799/video/`，在浏览器控制台执行 `__render('promo.mp4')`，文件会保存到 `video/out/`。需要支持 WebCodecs 的浏览器（如 Chrome）。

## 技术

- three.js 绘制舞台，人物和场景全部由代码建模
- Web Audio 合成人声（声门脉冲加共振峰）、bbox、掌声，没有录音素材
- 不需要账号、麦克风或服务端

## 已知边界

- 歌声是合成音色，和真人演唱有差距
- 墩叔最低的音在手机外放上不易听到
- 没有在多种手机上系统测试
- 曲库为公有领域旋律和原创内容，按简化记谱改编，没有逐一核对乐谱

## 团队

粥粥（队长）、小雨、叶子
