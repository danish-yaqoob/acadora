[![Acadora，安排好每一天的学习](docs/media/cover.png)](https://danish-yaqoob.github.io/acadora/)

**[打开 Acadora](https://danish-yaqoob.github.io/acadora/)** · [English](README.md) · [在本机运行](#在本机运行) · [下载 40 秒介绍短片（MP4）](https://github.com/danish-yaqoob/acadora/raw/refs/heads/main/public/media/acadora.mp4) · [简体中文字幕](public/media/acadora.zh-CN.vtt)

**Acadora 是一款免费、开源的学习规划工具。** 你可以按课程整理作业和笔记，在日历中安排学习时间，再用专注计时器记录实际用时。无需注册，没有广告或订阅费。学习记录保存在当前浏览器中。

## 一份下午六点要交的报告

周五，Maya 有两项作业到期。她先处理下午六点要交的海洋生态学报告，在日历上留出四点到五点，开启 25 分钟专注计时，把珊瑚礁考察笔记整理成初稿。到了周末，她可以在「学习统计」里对比各门课程的学习用时。

![Maya 的学习概览，显示今日任务、学习时长和本周进度](docs/dashboard-chinese.png)

在「概览」中选择 **快速导览 → 观看短片**，即可观看带简体中文或英文字幕的介绍短片。你也可以逐步浏览全部九个页面，随时退出。示例使用虚构数据，新建的学习空间为空，导览不会改动已有记录。

## 在本机运行

直接在浏览器中[打开网页版](https://danish-yaqoob.github.io/acadora/)即可使用，无需安装。网页版和本机运行的版本各自保存数据。如需迁移记录，请先在原来的学习空间下载完整的 JSON 备份。

安装 [Node.js](https://nodejs.org/) 22.12 或更高版本和 [Git](https://git-scm.com/)。在 Windows 中打开 PowerShell，在 macOS 或 Linux 中打开终端，依次运行以下命令。

```sh
git clone https://github.com/danish-yaqoob/acadora.git
cd acadora
npm install
npm run dev
```

打开 [http://127.0.0.1:5173](http://127.0.0.1:5173/)。如果端口被占用，请打开终端显示的网址。使用时保持终端开启，按 **Ctrl+C** 停止服务。下次进入同一目录运行 `npm run dev` 即可。

也可以直接[下载源代码 ZIP](https://github.com/danish-yaqoob/acadora/archive/refs/heads/main.zip)，解压后在包含 `package.json` 的目录中执行 `npm install` 和 `npm run dev`。这种方式无需安装 Git。

- **切换语言**　首次使用时可选择「简体中文」。已有用户可选择 **Settings → Language → 简体中文 → Save preferences**。切换界面语言不会翻译你的课程、作业和笔记。
- **离线使用**　运行 `npm run build` 和 `npm run preview`，联网打开预览网址并等待离线就绪提示。开发模式不提供离线缓存，介绍短片按需加载。
- **备份和迁移**　记录与当前浏览器配置和网站地址（包括端口）绑定，不会自动同步。清除浏览器数据或换设备前，请在 **设置 → 下载完整 JSON 备份** 中保存备份。恢复备份会**替换目标学习空间的全部记录**。本机数据和备份均未加密，请妥善保管。

[详细安装说明（英文）](QUICKSTART.md) · [更新记录](CHANGELOG.md) · [参与贡献](CONTRIBUTING.md) · [AGPL-3.0-only 许可证](LICENSE)
