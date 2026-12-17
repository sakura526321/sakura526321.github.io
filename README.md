# 🌸 Sakura

> 写字、拍照，以及一些日常。

[逛逛我的博客](https://sakura526321.github.io/) · [文章归档](https://sakura526321.github.io/archive/) · [Bilibili](https://space.bilibili.com/632649086)

这里是我的个人博客，也是存放这个小站源码的地方。第一篇文章叫《开始写点什么》，短短几行，算是给这里开了个头。

有些日常适合写成文章，有些时候，收藏一张喜欢的图就够了。于是我把文章和画廊放在了同一页。读完最近的更新，再往下翻一翻，就能看到我最近收集的美图。

## 在这里看看

### 首页 · 从一段视频开始

打开首页，先看到的是一小块竖向画面。往下滚动，画面会从中间向两侧展开，四周轻轻摇晃的角色逐渐退场。等视频铺成横幅，导航栏就会从上方滑下来。

视频默认静音。右下角可以打开声音，点一下画面就能暂停，再点一下继续播放。滚过横幅或切换到其他标签页时，声音会渐渐淡出，视频也会跟着暂停。

### 日常 · 开始写点什么

首页按时间展示最近的文章。想翻以前的记录，可以去[归档](https://sakura526321.github.io/archive/)按时间找，也可以从分类和标签进去，看看同一个话题下还写过什么。

### ARTWORKS · 美图收藏(≧∇≦)

画廊在首页底部，打开时会先展示最近收藏的三张图。最新的一张放在左边，右边是另外两张小图。把鼠标移到小图上，它就会和大图交换位置，放大时保持原来的比例。

点开「更多美图(♡>𖥦<)/♥」，就能进入整面照片墙。

- **随手逛逛**　按住鼠标拖动画墙，靠近中心的图片会逐渐放大，移向边缘时再慢慢缩小。
- **按系列看**　从右上角的菜单切换「赛马娘」和「终末地」照片集。目前先收录了六张赛马娘插画。
- **找一张图**　打开顶部搜索，试试输入「ライスシャワー」，就能找到米浴坐在长椅上、手里拿着奶茶的那张秋日插画。

## 本地预览

本站基于 [Astro](https://astro.build/) 和 [Mizuki](https://github.com/LyraVoid/Mizuki) 主题搭建。想在本地看看页面或调整动效，可以使用与部署环境一致的 Node.js 22，配合项目指定的 pnpm 11.5.3。

~~~bash
git clone https://github.com/sakura526321/sakura526321.github.io.git
cd sakura526321.github.io
pnpm install
pnpm dev
~~~

启动后打开终端里显示的本地地址，通常是 [http://localhost:4321/](http://localhost:4321/)。如果只想改一篇文章，可以从 [hello.md](src/content/posts/hello.md) 看看标题、日期、分类和正文的写法。

## 内容与目录

| 想修改的内容 | 对应位置 |
| --- | --- |
| 文章和日常记录 | [src/content/posts/](src/content/posts/) |
| 站点名称与基础设置 | [siteConfig.ts](src/config/siteConfig.ts) |
| 个人简介与社交链接 | [profileConfig.ts](src/config/profileConfig.ts) |
| 顶部导航与下拉菜单 | [navBarConfig.ts](src/config/navBarConfig.ts) |
| 首页视频、横幅展开与播放控制 | [hero.js](public/sakura-intro/hero.js) |
| 画廊布局、图片交换与照片墙交互 | [blog-gallery.js](public/artworks/blog-gallery.js) |
| 美图收藏的图片素材 | [public/artworks/assets/](public/artworks/assets/) |

## 构建与发布

运行 `pnpm build` 可以在本地生成静态站点。构建过程中会准备横幅资源、生成页面，并用 Pagefind 建立站内搜索索引。生成的文件位于 `dist/`。

推送到 `master` 分支后，[GitHub Actions](.github/workflows/deploy.yml) 会自动构建网站，将生成的文件发布到 `pages` 分支，再由 GitHub Pages 托管。日常更新只需要修改源码和内容，无需手动维护发布分支。

## 关于本站与致谢

感谢 [Mizuki](https://github.com/LyraVoid/Mizuki) 主题作者和贡献者。首页横幅的展开动效参考了 [Decathlon Yestalgia](https://decathlonyestalgia.com/fr/)，美图收藏的排版灵感来自 [Sheepkinn 的个人网站](https://sheepkinn.github.io/)，照片墙的拖动和缩放则参考了 Folia 播放器。

仓库保留了 [Apache-2.0](LICENSE) 和 [MIT](LICENSE.MIT) 许可文件。收藏的插画、视频等素材版权归各自的权利人所有，代码许可不涵盖这些素材。
