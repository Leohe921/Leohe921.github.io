# Guohao He — Academic Homepage

个人学术主页。版式结构沿用单栏学术页（居中姓名、简介、News、Research、Awards、Service、Teaching），
视觉体系借鉴 [xiaoxueleng00.github.io](https://xiaoxueleng00.github.io)（Trebuchet MS 字体、青色系配色、
时间线样式的列表、编号卡片、胶囊徽章、sticky 顶栏），交互沿用 [hongyilin6.github.io](https://hongyilin6.github.io) 风格的
论文首图 / 主题筛选，并叠加灯箱与轮播组件。
纯静态站点（HTML + CSS + 原生 JS，无构建步骤），GitHub Pages 可直接从分支根目录发布。

## 设计参数

| 项目 | 取值 |
| --- | --- |
| 字体栈 | `"Trebuchet MS", Helvetica, sans-serif`（系统字体，不加载任何网络字体） |
| 基准字号 / 行高 | `html` 15px，正文 15px / 1.55，颜色 `#494e52` |
| 配色 | 主青 `#219ebc`、浅青 `#8ecae6`、深青 `#1f7a99`、石板蓝 `#3f5b7a`、深石板 `#2f445c`、浅底 `#f6fafc`、细线 `#f2f3f3` |
| 页面宽度 | 920px，两侧留白 20px；`section` 间距 36px |
| 顶栏 | sticky 白底，下边框 `#f2f3f3`，左侧站点名，右侧 7 个锚点导航（窄屏可横向滑动） |
| 姓名 h1 | 2.05em / 700，居中，`#2f445c`；联系方式行 0.93em 居中，以 ` · ` 分隔 |
| 头像 + 简介 | 230px 头像列（3:4，圆角 10px，青色投影）+ 渐变引言卡片（左侧 4px 青条，圆角 6px），两列等高，卡片内文字垂直居中 |
| 区块标题 h2 | flex + 底部 2px 浅青线 + emoji，1.72em / 700，`#2f445c`；h3 1.22em / 700，`#1f7a99` |
| News / Awards / Teaching | 时间线列表：左 2px `#8ecae6` 竖线、8px `#219ebc` 圆点，日期（`<em>`）加粗非斜体；News 共 6 条，固定高度只显示最新 3 条，其余在列表内向下滚动（断点 820/760/500 各有对应高度） |
| Research 切换 | 标题行为 `Research ( Show Selected (6) / Show All by Date (10) )`，激活项加粗并下划线 |
| 主题标签 | 胶囊按钮（圆角 999px），左侧色点；激活时实心主题色 + 白字 |
| 在研项目 | 展示 2 项，编号卡片（左侧 3px 青条、26px 圆形序号徽章，hover 阴影 + 左条变石板蓝） |
| Selected Awards | 格式与 hongyilin6 一致：`年份 奖项, 授予机构 (top x%)`，共 10 条 |
| 论文卡片 | 浅底 `#f6fafc` + 左 3px 青条 + 24px 圆形序号；两列网格 250px + 1fr，间距 18px，padding 14/18/14/46 |
| 论文首图 | 250px 卡片（16:9 白底、圆角 5px），图片 `object-fit: contain`；hover 上浮 2px + 图片放大 1.05× + 右下角放大镜提示 |
| 论文标题 | 1.08em / 600，`#3f5b7a`，hover 变深青并加下划线 |
| 作者 | 0.93em `#5c6f7d`，本人加粗 `#2f445c` |
| 期刊行 | 胶囊行：期刊名青底白字胶囊 + 分区胶囊（Q1 绿 `#2f9e44` / Q2 深青 `#1f7a99` / Q3 橙 `#e8a33d` / Q4 灰 `#9aa0a6`），不显示卷期页码；获奖论文附绿色 `Top 10 cited article in 2024` 胶囊 |
| 主题小标签 | 0.8em `#5f6f7a` + 7px 色点，末尾是深青色 DOI 链接 |
| 页脚 | flex 两端对齐：Last updated（左） / Back to top（右） |
| 响应式 | 断点 820px / 760px / 500px：论文卡片 205px → 单列，头像居中堆叠，卡片内边距收紧 |
| 兼容回退 | 关键尺寸写有 `width` + `max-width`、固定高度回退；间距改用 margin（旧内核不支持 flex `gap` / `aspect-ratio` / `min()` 时仍可读） |

## 交互功能

| 功能 | 说明 |
| --- | --- |
| 论文首图 | 每篇论文左侧 16:9 缩略图卡片，显示该文 Figure 1 |
| 悬停交互 | 缩略图上浮 + 图片放大 1.05×，右下角出现放大镜提示 |
| 图集灯箱 | 点击缩略图打开大图：标题、期刊胶囊行、`n / 总数`；`←` / `→` 切换，`Esc` 或点遮罩关闭；键盘焦点循环并回到触发按钮 |
| 主题筛选 | 点击主题标签筛选论文列表（显示该主题全部论文），再点一次取消；无结果时显示空态 `No publications under this topic yet.` |
| 视图切换 | Show Selected (6) / Show All by Date (10)，默认显示 Selected Publications（6 篇） |
| 在研项目轮播 | `.ongoing-slider[data-slider]` 组件（左右箭头 + 圆点 + 循环），放入 2 张以上配图时自动启用；当前在研项目无配图，以编号卡片显示 |
| 顶栏锚点 | About / News / Research / Publications / Awards / Service / Teaching，平滑滚动并留出顶栏高度 |

## 目录

```
.
├── index.html              # 全部内容（单文件）
├── assets/
│   ├── style.css           # 样式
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

修改后同步 Research 标题里的 `Show Selected (n) / Show All by Date (m)` 数字。

## 上线

```bash
cd guohao-he-homepage
git init -b main
git add .
git commit -m "Academic homepage"
git remote add origin https://github.com/Leohe921/Leohe921.github.io.git
git push -u origin main
```

推送后到 **Settings → Pages → Build and deployment → Source** 选
**Deploy from a branch**，分支选 `main`、目录选 `/ (root)`。约 1 分钟后访问 <https://leohe921.github.io/>。

## 头像

页头头像位 230px（3:4）。放一张图到 `assets/portrait.jpg`（建议 741 × 988 px 或更大）即可自动替换占位框。

## 更新简历 PDF

```bash
xelatex -interaction=nonstopmode -output-directory=build cv/He_Guohao_CV.tex
xelatex -interaction=nonstopmode -output-directory=build cv/He_Guohao_CV.tex
cp build/He_Guohao_CV.pdf assets/cv.pdf
git add . && git commit -m "Update CV" && git push
```

## 内容说明

文字内容（简介、News、在研项目、论文、奖项、服务、教学）取自 Guohao He 的学术简历。
标注 `*` 为共同第一作者，`#` 为通讯作者。
