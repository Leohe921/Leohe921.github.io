# Guohao He — Academic Homepage

个人学术主页。单栏学术页结构（居中姓名、简介、News、Research、Awards、Service、Teaching），
采用 Trebuchet MS 系统字体与青色系配色，由时间线样式的列表、编号卡片、胶囊徽章和 sticky 顶栏组成，
论文列表带首图缩略图、主题筛选、灯箱与轮播组件。
纯静态站点（HTML + CSS + 原生 JS，无构建步骤），GitHub Pages 可直接从分支根目录发布。

## 界面与动效

- 保留原来的 920px 单栏布局、居中姓名、左图右文简介、青色时间线及论文卡片。
- 首页使用内联 SVG 绘制手写 hello，手写用时 1.75 秒，含主页淡入共约 2.9 秒。点击、滚动、触摸或按键可跳过。直接访问分区锚点或开启系统的“减少动态效果”时自动跳过。
- 导航背景会滑向当前分区。窄屏可左右滑动顶栏。
- News 默认显示最新三条，点击 Show all 或 Show less 展开或收起其余消息。
- 论文视图使用滑动分段按钮。点击主题会筛选全部论文，再点一次取消。点击论文首图可放大查看，支持方向键、手势滑动及 Esc 关闭。
- 字体、基础布局和色值在 `assets/style.css`，按钮、过渡时间及响应式细节在 `assets/motion.css`。入场文字的形状与渐变在 `index.html` 中的 `.welcome` 内。

## 目录

```
.
├── index.html              # 全部内容（单文件）
├── assets/
│   ├── style.css           # 原站基础样式
│   ├── motion.css          # 交互细节与动画
│   ├── valley.svg          # 头像位置的山水插画
│   ├── main.js             # 交互（视图切换 / 主题筛选 / 灯箱 / 轮播）
│   ├── pubs/               # 10 篇论文的首图
│   ├── cv.pdf              # 简历 PDF
│   └── favicon.svg
├── cv/He_Guohao_CV.tex     # 简历 LaTeX 源码
├── .nojekyll               # 关闭 Jekyll
└── README.md
```

## 论文首图来源

| 论文 | 文件 | 来源 |
| --- | --- | --- |
| How to evaluate students' mathematical modeling competencies (Current Psychology, 2026) | `2026-current-psychology-modeling.png` | Springer 页面 Figure 1 |
| What makes Chinese adolescents glued to their smartphones? (CHB, 2025) | `2025-chb-smartphone.jpg` | Elsevier Figure 1（gr1） |
| The effect of school-based group counseling… (JCP, 2025) | `2025-jcp-group-counseling-meta.png` | 从 `JCP.pdf` 第 6 页 300 dpi 提取 |
| The association between initial metacognition… (EPR, 2024) | `2024-epr-metacognition-meta.png` | Springer Figure 1 |
| Longitudinal and reciprocal links… (Metacognition and Learning, 2024) | `2024-metacognition-learning.png` | Springer Figure 1 |
| Can growth mindset always promote students' math achievement? (PITS, 2024) | `2024-pits-growth-mindset.png` | 从 `PITS.pdf` 第 5 页 300 dpi 提取 |
| Reciprocal relationships… moral grandstanding (JYA, 2026) | `2026-jya-moral-grandstanding.png` | Springer Figure 1 |
| When labels matter more (Empirical Studies of the Arts, 2026) | `2026-esa-ai-aesthetics.png` | 从 `EAR.pdf` 第 9 页 300 dpi 提取 |
| The effects of parents' failure beliefs… (EJPE, 2024) | `2024-ejpe-parents-failure.png` | Springer Figure 1 |
| 近二十年国内外中小学数学建模能力研究（数学建模及其应用, 2024） | `2024-jmmia-modeling-cycle.png` | 从中文 PDF 第 2 页 300 dpi 提取 |

图片均已缩到长边 ≤ 1400px，总体积约 3 MB。

## 换图 / 加图

1. 把图片放进 `assets/pubs/`（建议横版，长边 1200–1600px）。
2. 在 `index.html` 对应 `<article class="publication-row pub-card">` 里改两处：

```html
<button type="button" class="publication-image" data-figure="assets/pubs/新文件名.png" aria-label="Enlarge the first figure of this paper">
  <img src="assets/pubs/新文件名.png" alt="Figure 1 from …" width="1400" height="900" loading="lazy" decoding="async">
</button>
```

缩略图卡片 250px 宽、16:9 白底，图片 `object-fit: contain`，宽高比不限。

## 给在研项目加配图（可选）

1. 在对应 `<article class="project-card">` 的 `<strong>` 之前插入媒体：

```html
<img class="ongoing-media" src="assets/projects/a.png" alt="…">
<!-- 或滑块（2 张以上图片会自动生成箭头和圆点）：
<div class="ongoing-slider" data-slider aria-label="Project figures">
  <div class="ongoing-slider-track">
    <div class="ongoing-slide"><img class="ongoing-media" src="assets/projects/a.png" alt="…"></div>
    <div class="ongoing-slide"><img class="ongoing-media" src="assets/projects/b.png" alt="…"></div>
  </div>
  <button type="button" class="slider-arrow slider-previous" aria-label="Previous">‹</button>
  <button type="button" class="slider-arrow slider-next" aria-label="Next">›</button>
  <div class="slider-dots"></div>
</div> -->
```

配图会显示在卡片文字上方，宽度自适应卡片（`.ongoing-media`，16:9 白底）。

## 新增论文

复制任意一个 `<article class="publication-row pub-card">`，修改：

- `data-selected="true|false"`：是否属于 Selected（当前 6 篇）
- `data-topics="…"`：空格分隔的主题 id：`modeling` `metacognition` `mindset` `genai` `wellbeing`（另有只用于标签的 `meta` `assessment` `aesthetics`）
- 期刊行：`<span class="venue-badge">期刊名</span><span class="quartile-tag qN">分区</span>`（分区 `q1`–`q4` 对应绿 / 深青 / 橙 / 灰）
- 其余：缩略图按钮、标题链接、作者、标签

修改后同步 Research 标题里的 `Selected (n) / All by date (m)` 数字。

## 上线

把本目录中的静态文件放在 GitHub Pages 所选分支的发布目录中，保留 `.nojekyll`。无需运行构建命令。

## 头像

压缩包没有附个人照片，原头像位置使用山水插画。要换成照片，可将 3:4 的照片放到 `assets/portrait.jpg`，在 `index.html` 中把 `src="assets/valley.svg" alt=""` 改成 `src="assets/portrait.jpg" alt="Guohao He"`。

## 更新简历 PDF

点击首页 CV 会在当前标签页打开 `cv.html`，下载按钮使用原始 `assets/cv.pdf`。替换 PDF 后，运行 `python cv/build_preview.py` 同步网页预览（仅生成时需要 PyMuPDF）。将新生成的 `cv.html` 和 `assets/cv-*.svg` 与 PDF 一同发布。如果页数变少，移除多余的旧页 SVG。网站运行时无需 Python。

从 LaTeX 重新生成简历和预览可运行以下命令。

```bash
mkdir -p build
xelatex -interaction=nonstopmode -output-directory=build cv/He_Guohao_CV.tex
xelatex -interaction=nonstopmode -output-directory=build cv/He_Guohao_CV.tex
cp build/He_Guohao_CV.pdf assets/cv.pdf
python cv/build_preview.py
```

## 内容说明

文字内容（简介、News、在研项目、论文、奖项、服务、教学）取自 Guohao He 的学术简历。
标注 `*` 为共同第一作者，`#` 为通讯作者。
