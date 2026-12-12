import type { DesignDraft } from './types'

/**
 * 高对比 High Contrast
 * 视觉规则：纯黑纯白打底，正文对比度不低于 7:1，字号放大、线条加粗、方角硬边，只留一枚亮黄强调色专供关键动作与焦点环。
 */
export function highContrastDrafts(): DesignDraft[] {
  return [
    {
      id: 'ui_high-contrast_page_1',
      name: '高对比 · 无障碍长文',
      description: '收窄行宽的无障碍长文页，巨大标题与 18px 以上正文，顶部可调字号与高亮模式，左侧目录跟随滚动定位。',
      category: 'page',
      subCategoryId: 'sc_p_content',
      tags: ['high-contrast', 'page', 'reading', 'accessible'],
      files: {
        html: `<!DOCTYPE html>
<html lang="zh-CN">
<head>
<meta charset="UTF-8" />
<meta name="viewport" content="width=device-width, initial-scale=1.0" />
<title>无障碍长文 · High Contrast</title>
<link rel="stylesheet" href="./style.css" />
</head>
<body>
<a class="skip" href="#main">跳到正文</a>

<header class="bar">
  <span class="bar__brand">ACCESSIBLE</span>
  <nav class="bar__nav" aria-label="站点导航">
    <a href="#">文章</a>
    <a href="#">规范</a>
    <a href="#">索引</a>
  </nav>
  <div class="bar__tools">
    <span class="bar__size">
      <button class="bar__sizebtn" type="button" id="fontDown" aria-label="减小字号">A−</button>
      <button class="bar__sizebtn" type="button" id="fontUp" aria-label="增大字号">A+</button>
    </span>
    <button class="bar__toggle" type="button" id="mode" aria-pressed="false">高亮模式</button>
  </div>
</header>

<main class="layout" id="main">
  <aside class="toc" aria-label="目录">
    <span class="toc__label">目录</span>
    <ol class="toc__list" id="tocList">
      <li><a class="is-on" href="#s1">对比度是第一位的</a></li>
      <li><a href="#s2">字号决定可读性</a></li>
      <li><a href="#s3">结构靠线条表达</a></li>
      <li><a href="#s4">焦点必须看得见</a></li>
    </ol>
  </aside>

  <article class="doc">
    <header class="doc__head">
      <span class="doc__eyebrow">无障碍笔记 · 第 04 期</span>
      <h1 class="doc__title">看得清，才谈得上好用</h1>
      <p class="doc__lead">
        把界面压到最简的黑与白，剩下的一切交给字号、字重与线条。这是可达性优先的设计顺序，
        也是所有视觉决策之前的底线。
      </p>
      <div class="doc__meta">
        <span>2026-12-10</span>
        <span>阅读约 5 分钟</span>
        <span>周砚</span>
      </div>
    </header>

    <section class="doc__section" id="s1">
      <h2>对比度是第一位的</h2>
      <p>
        正文与背景的比值必须达到 7:1 以上，低于这个数字，视力正常的读者已经开始眯眼。
        纯黑配纯白是 21:1，是这条规则的最优解，也是最省心的解法。
      </p>
      <div class="ratio" aria-label="常见配色对比度对比">
        <div class="ratio__row">
          <span class="ratio__k">黑字白底</span>
          <span class="ratio__v">21:1</span>
          <span class="ratio__bar"><i style="width:100%"></i></span>
        </div>
        <div class="ratio__row">
          <span class="ratio__k">白字黑底</span>
          <span class="ratio__v">21:1</span>
          <span class="ratio__bar"><i style="width:100%"></i></span>
        </div>
        <div class="ratio__row">
          <span class="ratio__k">深灰字白底</span>
          <span class="ratio__v">5.3:1</span>
          <span class="ratio__bar ratio__bar--bad"><i style="width:25%"></i></span>
        </div>
      </div>
    </section>

    <section class="doc__section" id="s2">
      <h2>字号决定可读性</h2>
      <p>
        正文至少 18px，行高不低于 1.8，行宽控制在 30 到 40 个字符之间。
        字号一旦确定，标题与正文之间的层级就不再需要额外的颜色来区分。
      </p>
      <p>
        顶部的 A− 与 A+ 按钮可以实时缩放全文，你可以用它检验自己的设计在不同视力条件下是否依然成立。
      </p>
    </section>

    <section class="doc__section" id="s3">
      <h2>结构靠线条表达</h2>
      <p>
        不使用浅灰辅助文字，也不需要卡片阴影。次要信息同样是黑字，只是字重更轻、字号更小；
        区块之间用 2px 以上的实线切开，边界清楚，层级自然成立。
      </p>
      <blockquote class="quote">如果一段文字读起来费劲，那不是读者的问题。</blockquote>
    </section>

    <section class="doc__section" id="s4">
      <h2>焦点必须看得见</h2>
      <p>
        用 Tab 键在页面里走一圈，每个获得焦点的元素都应该出现 3px 的亮黄实色外框并带偏移。
        焦点环不是装饰，它是键盘用户唯一的定位线索。
      </p>
      <p>
        右上角的高亮模式开关会把整页切换为纯黑底纯白字，用来模拟强光下的环境与电子墨水屏的阅读体验。
      </p>
    </section>
  </article>
</main>

<script src="./script.js"></script>
</body>
</html>`,
        css: `:root{
  --bg:#ffffff;
  --fg:#000000;
  --surface:#ffffff;
  --line:#000000;
  --accent:#ffd400;
  --on-accent:#000000;
  --sans:-apple-system,"Segoe UI","PingFang SC","Microsoft YaHei",sans-serif;
  --mono:ui-monospace,"Cascadia Code",Consolas,monospace;
  --step:0;
}
body.is-dark{
  --bg:#000000;
  --fg:#ffffff;
  --surface:#000000;
  --line:#ffffff;
}
*{box-sizing:border-box}
body{
  margin:0;
  background:var(--bg);
  color:var(--fg);
  font-family:var(--sans);
  font-size:calc(18px + var(--step) * 2px);
  line-height:1.85;
  -webkit-font-smoothing:antialiased;
}
:focus-visible{outline:3px solid var(--accent);outline-offset:3px}
.skip{
  position:absolute;
  left:-9999px;
  top:0;
  padding:12px 18px;
  background:var(--accent);
  color:var(--on-accent);
  font-weight:700;
  border:3px solid var(--on-accent);
}
.skip:focus{left:12px;top:12px}
.bar{
  position:sticky;
  top:0;
  z-index:10;
  display:flex;
  align-items:center;
  gap:28px;
  padding:14px 32px;
  background:var(--bg);
  border-bottom:3px solid var(--line);
}
.bar__brand{font-weight:700;letter-spacing:.22em;font-size:15px}
.bar__nav{display:flex;gap:24px;font-size:17px}
.bar__nav a{
  color:inherit;
  text-decoration:underline;
  text-decoration-thickness:3px;
  text-underline-offset:5px;
}
.bar__nav a:hover{background:var(--accent);color:var(--on-accent)}
.bar__tools{margin-left:auto;display:flex;align-items:center;gap:14px}
.bar__size{display:flex;border:3px solid var(--line)}
.bar__sizebtn{
  width:46px;
  height:42px;
  font-family:inherit;
  font-size:17px;
  font-weight:700;
  color:var(--fg);
  background:var(--bg);
  border:0;
  cursor:pointer;
}
.bar__sizebtn + .bar__sizebtn{border-left:3px solid var(--line)}
.bar__sizebtn:hover{background:var(--accent);color:var(--on-accent)}
.bar__toggle{
  height:42px;
  padding:0 18px;
  font-family:inherit;
  font-size:16px;
  font-weight:700;
  color:var(--bg);
  background:var(--fg);
  border:3px solid var(--line);
  border-radius:0;
  cursor:pointer;
}
.bar__toggle[aria-pressed="true"]{background:var(--accent);color:var(--on-accent)}
.layout{
  display:grid;
  grid-template-columns:230px minmax(0,1fr);
  gap:56px;
  max-width:1160px;
  margin:0 auto;
  padding:56px 32px 100px;
}
.toc{position:sticky;top:96px;align-self:start}
.toc__label{
  display:block;
  margin-bottom:12px;
  font-size:13px;
  font-weight:700;
  letter-spacing:.18em;
  border-bottom:3px solid var(--line);
  padding-bottom:6px;
}
.toc__list{margin:0;padding:0;list-style:none;counter-reset:toc}
.toc__list li{counter-increment:toc}
.toc__list a{
  display:block;
  padding:9px 0 9px 34px;
  position:relative;
  font-size:16px;
  line-height:1.5;
  color:var(--fg);
  text-decoration:none;
  border-bottom:2px solid var(--line);
}
.toc__list a::before{
  content:counter(toc);
  position:absolute;
  left:0;
  top:11px;
  font-family:var(--mono);
  font-size:13px;
  font-weight:700;
}
.toc__list a.is-on{
  font-weight:700;
  background:var(--accent);
  color:var(--on-accent);
}
.toc__list a.is-on::before{color:var(--on-accent)}
.doc{max-width:36em}
.doc__head{padding-bottom:32px;border-bottom:3px solid var(--line)}
.doc__eyebrow{font-size:14px;font-weight:700;letter-spacing:.12em}
.doc__title{
  margin:16px 0 20px;
  font-size:clamp(34px,5vw,52px);
  line-height:1.2;
  font-weight:700;
  letter-spacing:-.01em;
}
.doc__lead{margin:0;font-size:21px;line-height:1.75;font-weight:500}
.doc__meta{
  display:flex;
  flex-wrap:wrap;
  gap:22px;
  margin-top:26px;
  font-size:15px;
  font-weight:500;
}
.doc__section{padding-top:44px}
.doc__section h2{
  margin:0 0 18px;
  font-size:26px;
  font-weight:700;
  line-height:1.35;
  border-left:8px solid var(--accent);
  padding-left:14px;
}
.doc__section p{margin:0 0 20px}
.quote{
  margin:28px 0 0;
  padding:18px 22px;
  font-size:20px;
  font-weight:700;
  background:var(--accent);
  color:var(--on-accent);
  border:3px solid var(--on-accent);
}
.ratio{margin-top:28px;border:3px solid var(--line)}
.ratio__row{
  display:grid;
  grid-template-columns:11em 5em minmax(0,1fr);
  align-items:center;
  gap:16px;
  padding:14px 18px;
  border-bottom:3px solid var(--line);
}
.ratio__row:last-child{border-bottom:0}
.ratio__k{font-size:16px}
.ratio__v{font-family:var(--mono);font-size:16px;font-weight:700}
.ratio__bar{display:block;height:16px;background:var(--bg);border:2px solid var(--line)}
.ratio__bar i{display:block;height:100%;background:var(--fg)}
.ratio__bar--bad i{background:repeating-linear-gradient(45deg,var(--fg) 0 6px,var(--bg) 6px 12px)}
@media (max-width:900px){
  .bar{flex-wrap:wrap;gap:14px;padding:12px 16px}
  .bar__tools{width:100%;margin-left:0}
  .layout{grid-template-columns:minmax(0,1fr);gap:32px;padding:36px 16px 72px}
  .toc{position:static}
  .ratio__row{grid-template-columns:1fr;gap:8px}
}`,
        js: `/* 长文页：字号缩放、高亮模式与目录跟随 */
(function () {
  var root = document.documentElement;
  var up = document.getElementById('fontUp');
  var down = document.getElementById('fontDown');
  var mode = document.getElementById('mode');
  var links = Array.prototype.slice.call(document.querySelectorAll('#tocList a'));
  var sections = links
    .map(function (link) { return document.querySelector(link.getAttribute('href')); })
    .filter(Boolean);
  var step = 0;

  function renderSize() {
    var size = 18 + step * 2;
    up.setAttribute('aria-label', '增大字号，当前 ' + size + ' 像素');
    down.setAttribute('aria-label', '减小字号，当前 ' + size + ' 像素');
  }

  up.addEventListener('click', function () {
    step = Math.min(6, step + 1);
    root.style.setProperty('--step', step);
    renderSize();
  });

  down.addEventListener('click', function () {
    step = Math.max(0, step - 1);
    root.style.setProperty('--step', step);
    renderSize();
  });

  mode.addEventListener('click', function () {
    var on = document.body.classList.toggle('is-dark');
    mode.setAttribute('aria-pressed', on ? 'true' : 'false');
    mode.textContent = on ? '常规模式' : '高亮模式';
  });

  function sync() {
    var current = sections[0];
    sections.forEach(function (section) {
      if (section.getBoundingClientRect().top <= 160) { current = section; }
    });
    links.forEach(function (link) {
      link.classList.toggle('is-on', current && link.getAttribute('href') === '#' + current.id);
    });
  }

  links.forEach(function (link) {
    link.addEventListener('click', function () {
      links.forEach(function (item) { item.classList.remove('is-on'); });
      link.classList.add('is-on');
    });
  });

  window.addEventListener('scroll', sync, { passive: true });
  renderSize();
  sync();
})();`
      }
    },
    {
      id: 'ui_high-contrast_page_2',
      name: '高对比 · 数据仪表',
      description: '纯黑白运维仪表页，指标卡、SVG 柱状图与明细表共用 3px 分隔线，切换统计周期时图表与表格同步重绘。',
      category: 'page',
      subCategoryId: 'sc_p_app',
      tags: ['high-contrast', 'page', 'dashboard', 'chart'],
      files: {
        html: `<!DOCTYPE html>
<html lang="zh-CN">
<head>
<meta charset="UTF-8" />
<meta name="viewport" content="width=device-width, initial-scale=1.0" />
<title>数据仪表 · High Contrast</title>
<link rel="stylesheet" href="./style.css" />
</head>
<body>
<header class="bar">
  <span class="bar__brand">OPS</span>
  <div class="bar__range" id="range" role="group" aria-label="统计周期">
    <button class="range__btn is-on" type="button" data-range="day">日</button>
    <button class="range__btn" type="button" data-range="week">周</button>
    <button class="range__btn" type="button" data-range="month">月</button>
  </div>
  <button class="bar__toggle" type="button" id="mode" aria-pressed="false">高亮模式</button>
</header>

<main class="wrap">
  <section class="stats" aria-label="核心指标">
    <article class="stat">
      <span class="stat__label">请求总量</span>
      <strong class="stat__value" id="v0">48,210</strong>
      <span class="stat__note" id="n0">峰值 3,120 / 秒</span>
    </article>
    <article class="stat">
      <span class="stat__label">服务可用性</span>
      <strong class="stat__value" id="v1">99.31%</strong>
      <span class="stat__note" id="n1">SLA 99.9%</span>
    </article>
    <article class="stat">
      <span class="stat__label">P95 延迟</span>
      <strong class="stat__value" id="v2">186 ms</strong>
      <span class="stat__note" id="n2">目标 200 ms</span>
    </article>
    <article class="stat">
      <span class="stat__label">未结告警</span>
      <strong class="stat__value" id="v3">1</strong>
      <span class="stat__note" id="n3">billing-core</span>
    </article>
  </section>

  <section class="block">
    <header class="block__head">
      <h2>流量分布</h2>
      <span class="block__hint" id="hint">近 8 小时</span>
    </header>
    <div class="chart-wrap">
      <svg class="chart" id="chart" viewBox="0 0 640 220" role="img" aria-label="流量柱状图"></svg>
    </div>
  </section>

  <section class="block">
    <header class="block__head">
      <h2>服务明细</h2>
      <span class="block__hint">共 6 行</span>
    </header>
    <table class="table">
      <thead>
        <tr>
          <th scope="col">服务</th>
          <th scope="col">请求</th>
          <th scope="col">错误率</th>
          <th scope="col">P95</th>
          <th scope="col">状态</th>
        </tr>
      </thead>
      <tbody id="tbody"></tbody>
    </table>
  </section>

  <section class="block">
    <header class="block__head">
      <h2>请求量趋势</h2>
      <span class="block__hint">近 12 个采样点</span>
    </header>
    <svg class="spark" viewBox="0 0 640 160" preserveAspectRatio="none" role="img" aria-label="请求量趋势折线">
      <polyline id="sparkLine" fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="square" stroke-linejoin="miter" points="" />
    </svg>
  </section>
</main>

<script src="./script.js"></script>
</body>
</html>`,
        css: `:root{
  --bg:#ffffff;
  --fg:#000000;
  --surface:#ffffff;
  --line:#000000;
  --accent:#ffd400;
  --on-accent:#000000;
  --sans:-apple-system,"Segoe UI","PingFang SC","Microsoft YaHei",sans-serif;
  --mono:ui-monospace,"Cascadia Code",Consolas,monospace;
}
body.is-dark{
  --bg:#000000;
  --fg:#ffffff;
  --surface:#000000;
  --line:#ffffff;
}
*{box-sizing:border-box}
body{
  margin:0;
  min-height:100vh;
  background:var(--bg);
  color:var(--fg);
  font-family:var(--sans);
  font-size:18px;
  line-height:1.6;
  -webkit-font-smoothing:antialiased;
}
:focus-visible{outline:3px solid var(--accent);outline-offset:3px}
.bar{
  display:flex;
  align-items:center;
  gap:20px;
  padding:14px 32px;
  background:var(--bg);
  border-bottom:3px solid var(--line);
}
.bar__brand{font-weight:700;letter-spacing:.2em;font-size:15px}
.bar__range{display:flex;border:3px solid var(--line)}
.range__btn{
  min-width:56px;
  height:42px;
  padding:0 14px;
  font-family:inherit;
  font-size:17px;
  font-weight:700;
  color:var(--fg);
  background:var(--bg);
  border:0;
  cursor:pointer;
}
.range__btn + .range__btn{border-left:3px solid var(--line)}
.range__btn.is-on{background:var(--fg);color:var(--bg)}
.bar__toggle{
  margin-left:auto;
  height:42px;
  padding:0 18px;
  font-family:inherit;
  font-size:16px;
  font-weight:700;
  color:var(--bg);
  background:var(--fg);
  border:3px solid var(--line);
  border-radius:0;
  cursor:pointer;
}
.bar__toggle[aria-pressed="true"]{background:var(--accent);color:var(--on-accent)}
.wrap{max-width:1120px;margin:0 auto;padding:36px 32px 80px}
.stats{
  display:grid;
  grid-template-columns:repeat(auto-fit,minmax(200px,1fr));
  gap:0;
  margin-bottom:36px;
  border:3px solid var(--line);
}
.stat{
  display:flex;
  flex-direction:column;
  gap:8px;
  padding:20px 22px;
  border-right:3px solid var(--line);
}
.stat:last-child{border-right:0}
.stat__label{font-size:14px;font-weight:700;letter-spacing:.06em}
.stat__value{
  font-family:var(--mono);
  font-size:38px;
  font-weight:700;
  line-height:1.1;
  letter-spacing:-.02em;
}
.stat__note{font-size:14px;font-weight:500}
.block{margin-bottom:36px;border:3px solid var(--line)}
.block__head{
  display:flex;
  align-items:center;
  justify-content:space-between;
  gap:16px;
  padding:14px 20px;
  border-bottom:3px solid var(--line);
}
.block__head h2{margin:0;font-size:19px;font-weight:700}
.block__hint{font-family:var(--mono);font-size:14px;font-weight:700}
.chart-wrap{padding:20px;color:var(--fg)}
.chart{display:block;width:100%;height:auto;color:var(--fg)}
.table{width:100%;border-collapse:collapse;font-size:16px}
.table th,.table td{padding:14px 20px;text-align:left;border-bottom:2px solid var(--line)}
.table thead th{
  font-size:13px;
  font-weight:700;
  letter-spacing:.1em;
  background:var(--fg);
  color:var(--bg);
}
.table tbody th{font-weight:700}
.table tbody tr:last-child th,.table tbody tr:last-child td{border-bottom:0}
.table tbody tr:hover{background:var(--accent);color:var(--on-accent)}
.table td{font-family:var(--mono)}
.state{
  display:inline-block;
  padding:2px 12px;
  font-family:var(--sans);
  font-weight:700;
  border:2px solid currentColor;
}
.state--ok{background:var(--bg);color:var(--fg)}
.state--warn{background:var(--bg);color:var(--fg);text-decoration:underline;text-decoration-thickness:3px}
.state--bad{background:var(--accent);color:var(--on-accent);border-color:var(--on-accent)}
.spark{display:block;width:100%;height:160px;color:var(--fg)}
@media (max-width:760px){
  .bar{flex-wrap:wrap;padding:12px 16px}
  .wrap{padding:24px 16px 56px}
  .stat{border-right:0;border-bottom:3px solid var(--line)}
  .stat:last-child{border-bottom:0}
  .table th,.table td{padding:12px 12px;font-size:14px}
}`,
        js: `/* 仪表页：切换周期后重绘柱状图、折线与明细表 */
(function () {
  var NS = 'http://www.w3.org/2000/svg';
  var data = {
    day: {
      hint: '近 8 小时',
      values: ['48,210', '99.31%', '186 ms', '1'],
      notes: ['峰值 3,120 / 秒', 'SLA 99.9%', '目标 200 ms', 'billing-core'],
      bars: [38, 52, 44, 71, 63, 86, 74, 92],
      labels: ['00', '02', '04', '06', '08', '10', '12', '14'],
      line: '0,124 60,100 120,112 180,66 240,80 300,42 360,54 420,28 480,36 540,20 600,32 640,24',
      rows: [
        ['api-gateway', '18,204', '0.04%', '142 ms', 'ok'],
        ['auth-service', '9,611', '0.02%', '88 ms', 'ok'],
        ['search-index', '7,430', '0.31%', '410 ms', 'warn'],
        ['media-worker', '5,882', '0.09%', '236 ms', 'ok'],
        ['billing-core', '4,108', '1.24%', '760 ms', 'bad'],
        ['notify-queue', '2,975', '0.00%', '51 ms', 'ok']
      ]
    },
    week: {
      hint: '近 7 天',
      values: ['332,780', '99.08%', '214 ms', '3'],
      notes: ['峰值 28,940 / 分', 'SLA 99.9%', '目标 200 ms', 'search-index'],
      bars: [62, 48, 71, 55, 83, 69, 91],
      labels: ['周一', '周二', '周三', '周四', '周五', '周六', '周日'],
      line: '0,110 60,92 120,128 180,84 240,70 300,58 360,96 420,74 480,44 540,66 600,32 640,40',
      rows: [
        ['api-gateway', '126,900', '0.06%', '151 ms', 'ok'],
        ['auth-service', '64,310', '0.03%', '94 ms', 'ok'],
        ['search-index', '58,420', '0.88%', '528 ms', 'bad'],
        ['media-worker', '43,110', '0.11%', '302 ms', 'warn'],
        ['billing-core', '25,740', '1.62%', '904 ms', 'bad'],
        ['notify-queue', '14,300', '0.01%', '63 ms', 'ok']
      ]
    },
    month: {
      hint: '近 30 天',
      values: ['1,284,900', '98.86%', '246 ms', '7'],
      notes: ['峰值 91,300 / 分', 'SLA 99.9%', '目标 200 ms', '3 个服务超阈值'],
      bars: [28, 34, 41, 38, 52, 47, 61, 58, 66, 72, 64, 79],
      labels: ['1', '3', '5', '7', '9', '11', '13', '15', '17', '19', '21', '23'],
      line: '0,136 60,120 120,128 180,96 240,104 300,72 360,84 420,58 480,66 540,40 600,48 640,24',
      rows: [
        ['api-gateway', '482,100', '0.07%', '168 ms', 'ok'],
        ['auth-service', '251,640', '0.04%', '102 ms', 'ok'],
        ['search-index', '214,880', '1.02%', '612 ms', 'bad'],
        ['media-worker', '176,300', '0.14%', '338 ms', 'warn'],
        ['billing-core', '96,470', '2.04%', '1.02 s', 'bad'],
        ['notify-queue', '63,510', '0.02%', '77 ms', 'ok']
      ]
    }
  };
  var labels = { ok: '正常', warn: '关注', bad: '告警' };
  var buttons = Array.prototype.slice.call(document.querySelectorAll('#range .range__btn'));
  var chart = document.getElementById('chart');
  var tbody = document.getElementById('tbody');
  var line = document.getElementById('sparkLine');
  var hint = document.getElementById('hint');
  var mode = document.getElementById('mode');

  function drawBars(item) {
    while (chart.firstChild) { chart.removeChild(chart.firstChild); }
    var w = 640;
    var h = 220;
    var pad = 30;
    var base = h - pad;
    var max = Math.max.apply(null, item.bars);
    var step = (w - pad * 2) / item.bars.length;
    var width = step * 0.52;
    var axis = document.createElementNS(NS, 'line');
    axis.setAttribute('x1', pad);
    axis.setAttribute('y1', base);
    axis.setAttribute('x2', w - pad);
    axis.setAttribute('y2', base);
    axis.setAttribute('stroke', 'currentColor');
    axis.setAttribute('stroke-width', '3');
    chart.appendChild(axis);

    item.bars.forEach(function (value, index) {
      var barHeight = Math.max(6, (value / max) * (base - pad - 20));
      var x = pad + step * index + (step - width) / 2;
      var rect = document.createElementNS(NS, 'rect');
      rect.setAttribute('x', x.toFixed(1));
      rect.setAttribute('y', (base - barHeight).toFixed(1));
      rect.setAttribute('width', width.toFixed(1));
      rect.setAttribute('height', barHeight.toFixed(1));
      rect.setAttribute('fill', 'currentColor');
      chart.appendChild(rect);

      var caption = document.createElementNS(NS, 'text');
      caption.setAttribute('x', (x + width / 2).toFixed(1));
      caption.setAttribute('y', base + 24);
      caption.setAttribute('text-anchor', 'middle');
      caption.setAttribute('font-size', '13');
      caption.setAttribute('font-family', 'ui-monospace, Consolas, monospace');
      caption.setAttribute('fill', 'currentColor');
      caption.textContent = item.labels[index];
      chart.appendChild(caption);
    });
  }

  function drawRows(rows) {
    tbody.innerHTML = '';
    rows.forEach(function (row) {
      var tr = document.createElement('tr');
      tr.innerHTML =
        '<th scope="row">' + row[0] + '</th>' +
        '<td>' + row[1] + '</td>' +
        '<td>' + row[2] + '</td>' +
        '<td>' + row[3] + '</td>' +
        '<td><span class="state state--' + row[4] + '">' + labels[row[4]] + '</span></td>';
      tbody.appendChild(tr);
    });
  }

  function apply(item) {
    hint.textContent = item.hint;
    item.values.forEach(function (value, index) {
      document.getElementById('v' + index).textContent = value;
      document.getElementById('n' + index).textContent = item.notes[index];
    });
    drawBars(item);
    drawRows(item.rows);
    line.setAttribute('points', item.line);
  }

  buttons.forEach(function (button) {
    button.addEventListener('click', function () {
      buttons.forEach(function (other) { other.classList.toggle('is-on', other === button); });
      apply(data[button.dataset.range]);
    });
  });

  mode.addEventListener('click', function () {
    var on = document.body.classList.toggle('is-dark');
    mode.setAttribute('aria-pressed', on ? 'true' : 'false');
    mode.textContent = on ? '常规模式' : '高亮模式';
  });

  apply(data.day);
})();`
      }
    },
    {
      id: 'ui_high-contrast_page_3',
      name: '高对比 · 产品目录',
      description: '粗边框产品目录网格，价格用等宽大字居中，CTA 为亮黄实心块，分类筛选即时过滤并显示结果计数。',
      category: 'page',
      subCategoryId: 'sc_p_catalog',
      tags: ['high-contrast', 'page', 'catalog', 'pricing'],
      files: {
        html: `<!DOCTYPE html>
<html lang="zh-CN">
<head>
<meta charset="UTF-8" />
<meta name="viewport" content="width=device-width, initial-scale=1.0" />
<title>产品目录 · High Contrast</title>
<link rel="stylesheet" href="./style.css" />
</head>
<body>
<header class="bar">
  <span class="bar__brand">STORE</span>
  <span class="bar__count" id="count">共 6 件商品</span>
  <button class="bar__toggle" type="button" id="mode" aria-pressed="false">高亮模式</button>
</header>

<main class="wrap">
  <nav class="filters" id="filters" aria-label="商品分类">
    <button class="filter is-on" type="button" data-filter="all">全部</button>
    <button class="filter" type="button" data-filter="audio">音频</button>
    <button class="filter" type="button" data-filter="input">输入</button>
    <button class="filter" type="button" data-filter="display">显示</button>
  </nav>

  <ul class="grid" id="grid">
    <li class="good" data-kind="audio">
      <span class="good__tag">音频</span>
      <h2 class="good__name">HC-900 监听耳机</h2>
      <p class="good__desc">40mm 动圈单元，封闭式结构，线材可换。</p>
      <strong class="good__price">¥ 1,299</strong>
      <button class="good__cta" type="button">立即购买</button>
    </li>
    <li class="good" data-kind="audio">
      <span class="good__tag">音频</span>
      <h2 class="good__name">HC-200 便携音箱</h2>
      <p class="good__desc">一体成型铝壳，单键极简操作，续航 18 小时。</p>
      <strong class="good__price">¥ 469</strong>
      <button class="good__cta" type="button">立即购买</button>
    </li>
    <li class="good" data-kind="input">
      <span class="good__tag">输入</span>
      <h2 class="good__name">HC-77 机械键盘</h2>
      <p class="good__desc">75% 配列，全键热插拔，双色键帽。</p>
      <strong class="good__price">¥ 899</strong>
      <button class="good__cta" type="button">立即购买</button>
    </li>
    <li class="good" data-kind="input">
      <span class="good__tag">输入</span>
      <h2 class="good__name">HC-05 大键鼠标</h2>
      <p class="good__desc">高对比度刻度，定位清晰，按键寿命三千万次。</p>
      <strong class="good__price">¥ 219</strong>
      <button class="good__cta" type="button">立即购买</button>
    </li>
    <li class="good good--hot" data-kind="display">
      <span class="good__tag good__tag--hot">新品</span>
      <h2 class="good__name">HC-27 电子纸屏</h2>
      <p class="good__desc">27 英寸黑白墨水面板，零背光，强光下依然可读。</p>
      <strong class="good__price">¥ 4,580</strong>
      <button class="good__cta" type="button">立即购买</button>
    </li>
    <li class="good" data-kind="display">
      <span class="good__tag">显示</span>
      <h2 class="good__name">HC-14 便携显示器</h2>
      <p class="good__desc">14 英寸 IPS，全接口 Type-C，即插即用。</p>
      <strong class="good__price">¥ 1,780</strong>
      <button class="good__cta" type="button">立即购买</button>
    </li>
  </ul>

  <p class="empty" id="empty" hidden>该分类下暂无商品</p>
</main>

<script src="./script.js"></script>
</body>
</html>`,
        css: `:root{
  --bg:#ffffff;
  --fg:#000000;
  --surface:#ffffff;
  --line:#000000;
  --accent:#ffd400;
  --on-accent:#000000;
  --sans:-apple-system,"Segoe UI","PingFang SC","Microsoft YaHei",sans-serif;
  --mono:ui-monospace,"Cascadia Code",Consolas,monospace;
}
body.is-dark{
  --bg:#000000;
  --fg:#ffffff;
  --surface:#000000;
  --line:#ffffff;
}
*{box-sizing:border-box}
body{
  margin:0;
  min-height:100vh;
  background:var(--bg);
  color:var(--fg);
  font-family:var(--sans);
  font-size:18px;
  line-height:1.6;
  -webkit-font-smoothing:antialiased;
}
:focus-visible{outline:3px solid var(--accent);outline-offset:3px}
.bar{
  display:flex;
  align-items:center;
  gap:24px;
  padding:16px 32px;
  background:var(--bg);
  border-bottom:3px solid var(--line);
}
.bar__brand{font-weight:700;letter-spacing:.22em;font-size:15px}
.bar__count{font-family:var(--mono);font-size:16px;font-weight:700}
.bar__toggle{
  margin-left:auto;
  height:42px;
  padding:0 18px;
  font-family:inherit;
  font-size:16px;
  font-weight:700;
  color:var(--bg);
  background:var(--fg);
  border:3px solid var(--line);
  border-radius:0;
  cursor:pointer;
}
.bar__toggle[aria-pressed="true"]{background:var(--accent);color:var(--on-accent)}
.wrap{max-width:1180px;margin:0 auto;padding:40px 32px 88px}
.filters{display:flex;flex-wrap:wrap;gap:0;margin-bottom:36px;border:3px solid var(--line)}
.filter{
  min-width:104px;
  height:48px;
  padding:0 20px;
  font-family:inherit;
  font-size:18px;
  font-weight:700;
  color:var(--fg);
  background:var(--bg);
  border:0;
  cursor:pointer;
}
.filter + .filter{border-left:3px solid var(--line)}
.filter.is-on{background:var(--fg);color:var(--bg)}
.grid{
  list-style:none;
  margin:0;
  padding:0;
  display:grid;
  grid-template-columns:repeat(auto-fill,minmax(300px,1fr));
  gap:24px;
}
.good{
  display:flex;
  flex-direction:column;
  padding:0;
  border:3px solid var(--line);
  background:var(--bg);
}
.good.is-hidden{display:none}
.good__tag{
  align-self:flex-start;
  padding:5px 14px;
  font-size:14px;
  font-weight:700;
  letter-spacing:.1em;
  background:var(--fg);
  color:var(--bg);
}
.good__tag--hot{background:var(--accent);color:var(--on-accent)}
.good__name{margin:0;padding:22px 22px 0;font-size:23px;font-weight:700;line-height:1.35}
.good__desc{margin:12px 22px 0;font-size:17px;flex:1}
.good__price{
  display:block;
  padding:20px 22px 0;
  font-family:var(--mono);
  font-size:34px;
  font-weight:700;
  letter-spacing:-.02em;
}
.good__cta{
  margin:22px;
  height:54px;
  font-family:inherit;
  font-size:19px;
  font-weight:700;
  color:var(--on-accent);
  background:var(--accent);
  border:3px solid var(--line);
  border-radius:0;
  cursor:pointer;
}
.good__cta:hover{background:var(--fg);color:var(--bg)}
.good__cta.is-bought{
  color:var(--bg);
  background:var(--fg);
  border-color:var(--fg);
}
.good--hot{border-width:5px}
.empty{
  margin:0;
  padding:60px 20px;
  text-align:center;
  font-size:20px;
  font-weight:700;
  border:3px dashed var(--line);
}
@media (max-width:700px){
  .bar{flex-wrap:wrap;padding:12px 16px}
  .wrap{padding:28px 16px 60px}
  .filter{flex:1;min-width:0}
}`,
        js: `/* 目录页：分类筛选、结果计数与购买反馈 */
(function () {
  var filters = Array.prototype.slice.call(document.querySelectorAll('#filters .filter'));
  var goods = Array.prototype.slice.call(document.querySelectorAll('#grid .good'));
  var count = document.getElementById('count');
  var empty = document.getElementById('empty');
  var mode = document.getElementById('mode');

  filters.forEach(function (filter) {
    filter.addEventListener('click', function () {
      filters.forEach(function (other) { other.classList.toggle('is-on', other === filter); });
      var kind = filter.dataset.filter;
      var visible = 0;
      goods.forEach(function (good) {
        var show = kind === 'all' || good.dataset.kind === kind;
        good.classList.toggle('is-hidden', !show);
        if (show) { visible += 1; }
      });
      count.textContent = '共 ' + visible + ' 件商品';
      empty.hidden = visible > 0;
    });
  });

  goods.forEach(function (good) {
    var cta = good.querySelector('.good__cta');
    cta.addEventListener('click', function () {
      if (cta.classList.contains('is-bought')) { return; }
      cta.classList.add('is-bought');
      cta.textContent = '已加入购物车';
      var picked = goods.filter(function (item) {
        return item.querySelector('.good__cta').classList.contains('is-bought');
      }).length;
      count.textContent = '共 ' + goods.length + ' 件商品 · 已选 ' + picked + ' 件';
    });
  });

  mode.addEventListener('click', function () {
    var on = document.body.classList.toggle('is-dark');
    mode.setAttribute('aria-pressed', on ? 'true' : 'false');
    mode.textContent = on ? '常规模式' : '高亮模式';
  });
})();`
      }
    },
    {
      id: 'ui_high-contrast_page_4',
      name: '高对比 · 报名表单',
      description: '标签在上的粗描边表单，输入框 3px 边框并自带必填标记，校验失败时以亮黄底黑字强提示整条错误原因。',
      category: 'page',
      subCategoryId: 'sc_p_form',
      tags: ['high-contrast', 'page', 'form', 'signup'],
      files: {
        html: `<!DOCTYPE html>
<html lang="zh-CN">
<head>
<meta charset="UTF-8" />
<meta name="viewport" content="width=device-width, initial-scale=1.0" />
<title>报名表单 · High Contrast</title>
<link rel="stylesheet" href="./style.css" />
</head>
<body>
<header class="bar">
  <span class="bar__brand">报名</span>
  <button class="bar__toggle" type="button" id="mode" aria-pressed="false">高亮模式</button>
</header>

<main class="wrap">
  <section class="panel">
    <header class="panel__head">
      <h1 class="panel__title">无障碍设计工作坊</h1>
      <p class="panel__lead">填完以下三项即可报名，提交后我们会用邮件回复确认席位。</p>
    </header>

    <form class="form" id="form" novalidate>
      <label class="field">
        <span class="field__label">姓名 <em class="field__req">必填</em></span>
        <input class="field__input" type="text" name="name" placeholder="你的称呼" autocomplete="name" />
        <span class="field__hint">用于制作现场胸牌</span>
      </label>

      <label class="field">
        <span class="field__label">电子邮箱 <em class="field__req">必填</em></span>
        <input class="field__input" type="email" name="mail" placeholder="name@example.com" autocomplete="email" />
        <span class="field__hint">确认信会发到这个地址</span>
      </label>

      <label class="field">
        <span class="field__label">工作年限</span>
        <input class="field__input" type="number" name="years" placeholder="0" min="0" max="40" />
        <span class="field__hint">用于安排分组难度</span>
      </label>

      <fieldset class="field">
        <legend class="field__label">参加场次 <em class="field__req">必填</em></legend>
        <div class="choices" id="sessions">
          <label class="choice"><input type="radio" name="session" value="上海场" /><span>上海场 · 3 月 14 日</span></label>
          <label class="choice"><input type="radio" name="session" value="北京场" /><span>北京场 · 3 月 21 日</span></label>
          <label class="choice"><input type="radio" name="session" value="线上场" /><span>线上场 · 3 月 28 日</span></label>
        </div>
      </fieldset>

      <p class="error" id="error" hidden role="alert"></p>
      <p class="ok" id="ok" hidden role="status"></p>

      <button class="submit" type="submit">提交报名</button>
      <p class="form__note">提交即表示同意《报名须知》。演示数据仅保存在本地页面中。</p>
    </form>
  </section>
</main>

<script src="./script.js"></script>
</body>
</html>`,
        css: `:root{
  --bg:#ffffff;
  --fg:#000000;
  --surface:#ffffff;
  --line:#000000;
  --accent:#ffd400;
  --on-accent:#000000;
  --sans:-apple-system,"Segoe UI","PingFang SC","Microsoft YaHei",sans-serif;
  --mono:ui-monospace,"Cascadia Code",Consolas,monospace;
}
body.is-dark{
  --bg:#000000;
  --fg:#ffffff;
  --surface:#000000;
  --line:#ffffff;
}
*{box-sizing:border-box}
body{
  margin:0;
  min-height:100vh;
  background:var(--bg);
  color:var(--fg);
  font-family:var(--sans);
  font-size:18px;
  line-height:1.6;
  -webkit-font-smoothing:antialiased;
}
:focus-visible{outline:3px solid var(--accent);outline-offset:3px}
.bar{
  display:flex;
  align-items:center;
  gap:20px;
  padding:16px 32px;
  background:var(--bg);
  border-bottom:3px solid var(--line);
}
.bar__brand{font-weight:700;letter-spacing:.22em;font-size:15px}
.bar__toggle{
  margin-left:auto;
  height:42px;
  padding:0 18px;
  font-family:inherit;
  font-size:16px;
  font-weight:700;
  color:var(--bg);
  background:var(--fg);
  border:3px solid var(--line);
  border-radius:0;
  cursor:pointer;
}
.bar__toggle[aria-pressed="true"]{background:var(--accent);color:var(--on-accent)}
.wrap{width:min(640px,100%);margin:0 auto;padding:48px 20px 88px}
.panel{border:3px solid var(--line)}
.panel__head{padding:28px 28px 24px;border-bottom:3px solid var(--line)}
.panel__title{margin:0 0 12px;font-size:30px;font-weight:700;line-height:1.3}
.panel__lead{margin:0;font-size:18px;font-weight:500}
.form{display:flex;flex-direction:column;gap:26px;padding:28px}
.field{display:flex;flex-direction:column;gap:8px;border:0;padding:0;margin:0}
.field__label{
  padding:0;
  font-size:17px;
  font-weight:700;
}
.field__req{
  margin-left:8px;
  padding:2px 8px;
  font-style:normal;
  font-size:13px;
  letter-spacing:.06em;
  background:var(--accent);
  color:var(--on-accent);
  border:2px solid var(--on-accent);
}
.field__hint{font-size:15px;font-weight:500}
.field__input{
  height:56px;
  padding:0 16px;
  font-family:inherit;
  font-size:19px;
  color:var(--fg);
  background:var(--bg);
  border:3px solid var(--line);
  border-radius:0;
  outline:none;
}
.field__input::placeholder{color:var(--fg);opacity:.55}
.field__input:focus{background:var(--accent);color:var(--on-accent)}
.field__input.is-bad{border-width:5px}
.choices{display:flex;flex-direction:column;gap:10px}
.choice{display:flex;align-items:center;gap:12px;font-size:18px;font-weight:500;cursor:pointer}
.choice input{
  width:26px;
  height:26px;
  accent-color:var(--fg);
  border:3px solid var(--line);
}
.choice span{padding:6px 0}
.choice input:checked + span{font-weight:700;text-decoration:underline;text-decoration-thickness:3px}
.error,.ok{margin:0;padding:16px 18px;font-size:17px;font-weight:700;border:3px solid var(--on-accent)}
.error{background:var(--accent);color:var(--on-accent)}
.ok{background:var(--fg);color:var(--bg);border-color:var(--fg)}
.submit{
  height:64px;
  font-family:inherit;
  font-size:21px;
  font-weight:700;
  color:var(--on-accent);
  background:var(--accent);
  border:3px solid var(--line);
  border-radius:0;
  cursor:pointer;
}
.submit:hover{background:var(--fg);color:var(--bg)}
.submit[disabled]{opacity:.5;cursor:wait}
.form__note{margin:0;font-size:14px;font-weight:500;text-align:center}
@media (max-width:560px){
  .bar{padding:12px 16px}
  .wrap{padding:28px 14px 60px}
  .panel__head,.form{padding:20px 18px}
  .panel__title{font-size:24px}
}`,
        js: `/* 表单页：逐项校验、错误强提示与提交反馈 */
(function () {
  var form = document.getElementById('form');
  var errorEl = document.getElementById('error');
  var okEl = document.getElementById('ok');
  var submit = form.querySelector('.submit');
  var mode = document.getElementById('mode');

  function mark(input, bad) {
    input.classList.toggle('is-bad', bad);
    input.setAttribute('aria-invalid', bad ? 'true' : 'false');
  }

  form.addEventListener('submit', function (event) {
    event.preventDefault();
    var name = form.elements.name;
    var mail = form.elements.mail;
    var session = form.querySelector('input[name="session"]:checked');
    var problems = [];

    mark(name, !name.value.trim());
    mark(mail, !mail.value.trim() || mail.value.indexOf('@') < 0);

    if (!name.value.trim()) { problems.push('姓名不能为空'); }
    if (!mail.value.trim()) { problems.push('电子邮箱不能为空'); }
    else if (mail.value.indexOf('@') < 0) { problems.push('电子邮箱格式不正确'); }
    if (!session) { problems.push('请选择参加场次'); }

    if (problems.length) {
      errorEl.textContent = '无法提交：' + problems.join('；') + '。请修正标红的字段后重试。';
      errorEl.hidden = false;
      okEl.hidden = true;
      return;
    }

    errorEl.hidden = true;
    okEl.textContent = '报名成功：' + name.value.trim() + ' · ' + session.value + '。确认信已发送至 ' + mail.value.trim() + '。';
    okEl.hidden = false;
    submit.disabled = true;
    submit.textContent = '已提交';
    setTimeout(function () {
      submit.disabled = false;
      submit.textContent = '提交报名';
    }, 1800);
  });

  mode.addEventListener('click', function () {
    var on = document.body.classList.toggle('is-dark');
    mode.setAttribute('aria-pressed', on ? 'true' : 'false');
    mode.textContent = on ? '常规模式' : '高亮模式';
  });
})();`
      }
    },
    {
      id: 'ui_high-contrast_card_1',
      name: '高对比 · 公告展示卡',
      description: '黑底白字的粗框公告卡，顶部一道亮黄色条压住标题，可一键翻转为白底黑字并展开完整说明。',
      category: 'card',
      subCategoryId: 'sc_c_display',
      tags: ['high-contrast', 'card', 'notice', 'announcement'],
      files: {
        html: `<!DOCTYPE html>
<html lang="zh-CN">
<head>
<meta charset="UTF-8" />
<meta name="viewport" content="width=device-width, initial-scale=1.0" />
<title>公告展示卡 · High Contrast</title>
<link rel="stylesheet" href="./style.css" />
</head>
<body>
<main class="stage">
  <article class="card" id="card">
    <span class="card__band">重要通知</span>
    <h2 class="card__title">12 月 20 日凌晨系统维护</h2>
    <p class="card__text">
      维护窗口为 02:00 至 04:00，期间控制台与数据导出将暂停使用，已保存的内容不受影响。
    </p>

    <ul class="card__list" id="detail" hidden>
      <li>02:00 — 关闭写入通道</li>
      <li>03:10 — 迁移归档数据</li>
      <li>04:00 — 恢复服务并复核</li>
    </ul>

    <footer class="card__foot">
      <span class="card__date">2026-12-18 · 运维组</span>
      <button class="card__btn" type="button" id="more">展开详情</button>
      <button class="card__btn card__btn--flip" type="button" id="flip">翻转为白底</button>
    </footer>
  </article>
</main>

<script src="./script.js"></script>
</body>
</html>`,
        css: `:root{
  --bg:#ffffff;
  --fg:#000000;
  --surface:#000000;
  --surface-fg:#ffffff;
  --accent:#ffd400;
  --on-accent:#000000;
  --sans:-apple-system,"Segoe UI","PingFang SC","Microsoft YaHei",sans-serif;
  --mono:ui-monospace,"Cascadia Code",Consolas,monospace;
}
*{box-sizing:border-box}
body{
  margin:0;
  min-height:100vh;
  display:grid;
  place-items:center;
  padding:48px 18px;
  background:var(--bg);
  color:var(--fg);
  font-family:var(--sans);
  font-size:18px;
  line-height:1.7;
  -webkit-font-smoothing:antialiased;
}
:focus-visible{outline:3px solid var(--accent);outline-offset:3px}
.stage{width:min(520px,100%)}
.card{
  background:var(--surface);
  color:var(--surface-fg);
  border:4px solid var(--surface-fg);
  border-radius:0;
}
.card.is-flipped{
  background:var(--surface-fg);
  color:var(--surface);
  border-color:var(--surface);
}
.card__band{
  display:block;
  padding:8px 24px;
  font-size:15px;
  font-weight:700;
  letter-spacing:.18em;
  background:var(--accent);
  color:var(--on-accent);
}
.card__title{margin:0;padding:26px 24px 0;font-size:27px;font-weight:700;line-height:1.35}
.card__text{margin:16px 0 0;padding:0 24px;font-size:18px;font-weight:500}
.card__list{
  list-style:none;
  margin:20px 0 0;
  padding:0 24px;
  border-top:3px solid currentColor;
}
.card__list li{
  padding:12px 0 12px 30px;
  position:relative;
  font-family:var(--mono);
  font-size:16px;
  border-bottom:2px solid currentColor;
}
.card__list li::before{
  content:"■";
  position:absolute;
  left:0;
  top:12px;
  font-size:13px;
}
.card__foot{
  display:flex;
  flex-wrap:wrap;
  align-items:center;
  gap:12px;
  margin-top:24px;
  padding:20px 24px 22px;
  border-top:3px solid currentColor;
}
.card__date{flex:1;font-family:var(--mono);font-size:14px;font-weight:700}
.card__btn{
  height:46px;
  padding:0 18px;
  font-family:inherit;
  font-size:16px;
  font-weight:700;
  color:inherit;
  background:transparent;
  border:3px solid currentColor;
  border-radius:0;
  cursor:pointer;
}
.card__btn:hover{background:var(--accent);color:var(--on-accent);border-color:var(--on-accent)}
.card__btn--flip{background:var(--accent);color:var(--on-accent);border-color:var(--on-accent)}
.card.is-flipped .card__btn--flip{background:transparent;color:var(--surface);border-color:var(--surface)}
.card.is-flipped .card__btn--flip:hover{background:var(--accent);color:var(--on-accent)}`,
        js: `/* 展示卡：展开详情与黑白翻转 */
(function () {
  var card = document.getElementById('card');
  var more = document.getElementById('more');
  var detail = document.getElementById('detail');
  var flip = document.getElementById('flip');

  more.addEventListener('click', function () {
    var open = detail.hidden;
    detail.hidden = !open;
    more.textContent = open ? '收起详情' : '展开详情';
  });

  flip.addEventListener('click', function () {
    var on = card.classList.toggle('is-flipped');
    flip.textContent = on ? '翻转为黑底' : '翻转为白底';
  });
})();`
      }
    },
    {
      id: 'ui_high-contrast_card_2',
      name: '高对比 · 关键指标卡',
      description: '巨型等宽数字配纯黑粗柱条形图，涨跌用正负号与填充样式区分，切换周期时数字与柱高同步刷新。',
      category: 'card',
      subCategoryId: 'sc_c_data',
      tags: ['high-contrast', 'card', 'metric', 'bar'],
      files: {
        html: `<!DOCTYPE html>
<html lang="zh-CN">
<head>
<meta charset="UTF-8" />
<meta name="viewport" content="width=device-width, initial-scale=1.0" />
<title>关键指标卡 · High Contrast</title>
<link rel="stylesheet" href="./style.css" />
</head>
<body>
<main class="stage">
  <article class="card">
    <header class="card__head">
      <span class="card__label">本月活跃用户</span>
      <span class="card__delta" id="delta">+12.4%</span>
    </header>

    <strong class="card__value" id="value">128,460</strong>

    <div class="bars" id="bars" aria-label="近 12 期活跃用户柱状图"></div>

    <div class="tabs" id="tabs">
      <button class="tab is-on" type="button" data-range="month">月</button>
      <button class="tab" type="button" data-range="quarter">季</button>
      <button class="tab" type="button" data-range="year">年</button>
    </div>

    <ul class="card__stats">
      <li><span>新增</span><strong id="s0">9,180</strong></li>
      <li><span>流失</span><strong id="s1">2,640</strong></li>
      <li><span>留存</span><strong id="s2">78.2%</strong></li>
    </ul>
  </article>
</main>

<script src="./script.js"></script>
</body>
</html>`,
        css: `:root{
  --bg:#ffffff;
  --fg:#000000;
  --surface:#ffffff;
  --line:#000000;
  --accent:#ffd400;
  --on-accent:#000000;
  --sans:-apple-system,"Segoe UI","PingFang SC","Microsoft YaHei",sans-serif;
  --mono:ui-monospace,"Cascadia Code",Consolas,monospace;
}
*{box-sizing:border-box}
body{
  margin:0;
  min-height:100vh;
  display:grid;
  place-items:center;
  padding:44px 18px;
  background:var(--bg);
  color:var(--fg);
  font-family:var(--sans);
  font-size:18px;
  line-height:1.6;
  -webkit-font-smoothing:antialiased;
}
:focus-visible{outline:3px solid var(--accent);outline-offset:3px}
.stage{width:min(460px,100%)}
.card{padding:26px 24px 22px;border:3px solid var(--line);background:var(--surface)}
.card__head{display:flex;align-items:flex-start;justify-content:space-between;gap:14px}
.card__label{font-size:16px;font-weight:700;letter-spacing:.06em}
.card__delta{
  padding:3px 12px;
  font-family:var(--mono);
  font-size:15px;
  font-weight:700;
  background:var(--accent);
  color:var(--on-accent);
  border:2px solid var(--on-accent);
}
.card__delta.is-down{background:var(--surface);color:var(--fg);border-color:var(--line)}
.card__value{
  display:block;
  margin:16px 0 22px;
  font-family:var(--mono);
  font-size:clamp(46px,9vw,64px);
  font-weight:700;
  line-height:1;
  letter-spacing:-.03em;
}
.bars{
  display:flex;
  align-items:flex-end;
  gap:6px;
  height:140px;
  padding-bottom:10px;
  border-bottom:3px solid var(--line);
}
.bars i{
  flex:1;
  height:var(--h);
  background:var(--fg);
  border:0;
}
.bars i.is-peak{background:var(--accent);border:3px solid var(--line)}
.tabs{display:flex;border:3px solid var(--line);margin-top:22px}
.tab{
  flex:1;
  height:44px;
  font-family:inherit;
  font-size:17px;
  font-weight:700;
  color:var(--fg);
  background:var(--surface);
  border:0;
  cursor:pointer;
}
.tab + .tab{border-left:3px solid var(--line)}
.tab.is-on{background:var(--fg);color:var(--surface)}
.card__stats{
  list-style:none;
  margin:22px 0 0;
  padding:18px 0 0;
  border-top:3px solid var(--line);
  display:grid;
  grid-template-columns:repeat(3,1fr);
  gap:12px;
}
.card__stats li{display:flex;flex-direction:column;gap:4px}
.card__stats span{font-size:14px;font-weight:700}
.card__stats strong{font-family:var(--mono);font-size:20px;font-weight:700}`,
        js: `/* 指标卡：切换周期后刷新数字、涨跌与柱状图 */
(function () {
  var data = {
    month: {
      value: '128,460',
      delta: '+12.4%',
      down: false,
      stats: ['9,180', '2,640', '78.2%'],
      bars: [38, 44, 41, 56, 52, 63, 58, 71, 66, 79, 74, 92]
    },
    quarter: {
      value: '366,920',
      delta: '+8.1%',
      down: false,
      stats: ['26,540', '7,910', '81.5%'],
      bars: [45, 52, 49, 58, 55, 66, 61, 70, 74, 69, 81, 88]
    },
    year: {
      value: '1,286,400',
      delta: '-3.2%',
      down: true,
      stats: ['92,700', '41,300', '70.4%'],
      bars: [72, 68, 75, 61, 58, 64, 52, 49, 55, 47, 43, 38]
    }
  };
  var tabs = Array.prototype.slice.call(document.querySelectorAll('#tabs .tab'));
  var bars = document.getElementById('bars');
  var valueEl = document.getElementById('value');
  var deltaEl = document.getElementById('delta');
  var statEls = document.querySelectorAll('.card__stats strong');

  function drawBars(values) {
    bars.innerHTML = '';
    var max = Math.max.apply(null, values);
    values.forEach(function (value) {
      var bar = document.createElement('i');
      bar.style.setProperty('--h', Math.round(value / max * 100) + '%');
      if (value === max) { bar.classList.add('is-peak'); }
      bars.appendChild(bar);
    });
  }

  tabs.forEach(function (tab) {
    tab.addEventListener('click', function () {
      tabs.forEach(function (other) { other.classList.toggle('is-on', other === tab); });
      var item = data[tab.dataset.range];
      valueEl.textContent = item.value;
      deltaEl.textContent = item.delta;
      deltaEl.classList.toggle('is-down', item.down);
      item.stats.forEach(function (text, index) { statEls[index].textContent = text; });
      drawBars(item.bars);
    });
  });

  drawBars(data.month.bars);
})();`
      }
    },
    {
      id: 'ui_high-contrast_card_3',
      name: '高对比 · 操作步骤卡',
      description: '带粗边大按钮的操作卡，三步流程逐条加粗标记，点击主按钮推进步骤并更新右上角状态徽标。',
      category: 'card',
      subCategoryId: 'sc_c_action',
      tags: ['high-contrast', 'card', 'steps', 'action'],
      files: {
        html: `<!DOCTYPE html>
<html lang="zh-CN">
<head>
<meta charset="UTF-8" />
<meta name="viewport" content="width=device-width, initial-scale=1.0" />
<title>操作步骤卡 · High Contrast</title>
<link rel="stylesheet" href="./style.css" />
</head>
<body>
<main class="stage">
  <article class="card">
    <header class="card__head">
      <h2 class="card__title">开通无障碍配色方案</h2>
      <span class="card__state" id="state">未开始</span>
    </header>

    <ol class="steps" id="steps">
      <li class="step">
        <span class="step__no">1</span>
        <div class="step__body">
          <strong class="step__title">导入配色方案</strong>
          <p class="step__text">选择高对比主题文件，系统会校验对比度是否达标。</p>
        </div>
      </li>
      <li class="step">
        <span class="step__no">2</span>
        <div class="step__body">
          <strong class="step__title">绑定快捷键</strong>
          <p class="step__text">为高亮模式指定一个全局快捷键，一键切换黑白底。</p>
        </div>
      </li>
      <li class="step">
        <span class="step__no">3</span>
        <div class="step__body">
          <strong class="step__title">在沙箱中预览</strong>
          <p class="step__text">用 Tab 键走查一遍，确认每个焦点环都清晰可见。</p>
        </div>
      </li>
    </ol>

    <div class="card__actions">
      <button class="btn btn--primary" type="button" id="next">开始执行</button>
      <button class="btn" type="button" id="reset">重置</button>
    </div>

    <p class="card__log" id="log" aria-live="polite">当前进度：0 / 3</p>
  </article>
</main>

<script src="./script.js"></script>
</body>
</html>`,
        css: `:root{
  --bg:#ffffff;
  --fg:#000000;
  --surface:#ffffff;
  --line:#000000;
  --accent:#ffd400;
  --on-accent:#000000;
  --sans:-apple-system,"Segoe UI","PingFang SC","Microsoft YaHei",sans-serif;
  --mono:ui-monospace,"Cascadia Code",Consolas,monospace;
}
*{box-sizing:border-box}
body{
  margin:0;
  min-height:100vh;
  display:grid;
  place-items:center;
  padding:44px 18px;
  background:var(--bg);
  color:var(--fg);
  font-family:var(--sans);
  font-size:18px;
  line-height:1.65;
  -webkit-font-smoothing:antialiased;
}
:focus-visible{outline:3px solid var(--accent);outline-offset:3px}
.stage{width:min(520px,100%)}
.card{padding:28px 26px 24px;border:4px solid var(--line);background:var(--surface)}
.card__head{
  display:flex;
  align-items:flex-start;
  justify-content:space-between;
  gap:16px;
  padding-bottom:20px;
  border-bottom:3px solid var(--line);
}
.card__title{margin:0;font-size:24px;font-weight:700;line-height:1.35}
.card__state{
  flex:none;
  padding:4px 12px;
  font-size:14px;
  font-weight:700;
  letter-spacing:.08em;
  background:var(--fg);
  color:var(--surface);
  border:2px solid var(--line);
}
.card__state.is-doing{background:var(--accent);color:var(--on-accent);border-color:var(--on-accent)}
.card__state.is-done{background:var(--surface);color:var(--fg)}
.steps{list-style:none;margin:24px 0 0;padding:0;counter-reset:step}
.step{
  display:flex;
  gap:16px;
  padding:16px 0;
  border-bottom:2px solid var(--line);
}
.step:last-child{border-bottom:0}
.step__no{
  flex:none;
  width:38px;height:38px;
  display:grid;
  place-items:center;
  font-family:var(--mono);
  font-size:19px;
  font-weight:700;
  border:3px solid var(--line);
}
.step__body{min-width:0}
.step__title{display:block;font-size:19px;font-weight:700}
.step__text{margin:6px 0 0;font-size:16px;font-weight:500}
.step.is-done .step__no{background:var(--accent);color:var(--on-accent);border-color:var(--on-accent)}
.step.is-done .step__title{text-decoration:line-through;text-decoration-thickness:3px}
.step.is-active .step__no{background:var(--fg);color:var(--surface)}
.card__actions{display:flex;gap:12px;margin-top:26px}
.btn{
  flex:1;
  height:60px;
  font-family:inherit;
  font-size:19px;
  font-weight:700;
  color:var(--fg);
  background:var(--surface);
  border:3px solid var(--line);
  border-radius:0;
  cursor:pointer;
}
.btn:hover{background:var(--fg);color:var(--surface)}
.btn--primary{
  flex:2;
  color:var(--on-accent);
  background:var(--accent);
  border-color:var(--on-accent);
}
.btn--primary:hover{background:var(--fg);color:var(--surface);border-color:var(--fg)}
.card__log{
  margin:18px 0 0;
  padding:12px 14px;
  font-family:var(--mono);
  font-size:15px;
  font-weight:700;
  background:var(--fg);
  color:var(--surface);
}`,
        js: `/* 操作卡：推进步骤、切换状态徽标 */
(function () {
  var steps = Array.prototype.slice.call(document.querySelectorAll('#steps .step'));
  var state = document.getElementById('state');
  var next = document.getElementById('next');
  var reset = document.getElementById('reset');
  var log = document.getElementById('log');
  var index = 0;
  var labels = ['未开始', '进行中', '已完成'];

  function render() {
    steps.forEach(function (step, position) {
      step.classList.toggle('is-done', position < index);
      step.classList.toggle('is-active', position === index);
    });
    state.textContent = labels[index === 0 ? 0 : (index === steps.length ? 2 : 1)];
    state.classList.toggle('is-doing', index > 0 && index < steps.length);
    state.classList.toggle('is-done', index === steps.length);
    next.textContent = index >= steps.length ? '全部完成' : (index === 0 ? '开始执行' : '执行下一步');
    log.textContent = '当前进度：' + index + ' / ' + steps.length;
  }

  next.addEventListener('click', function () {
    if (index >= steps.length) { return; }
    index += 1;
    render();
  });

  reset.addEventListener('click', function () {
    index = 0;
    render();
  });

  render();
})();`
      }
    },
    {
      id: 'ui_high-contrast_button_1',
      name: '高对比 · 反转主按钮组',
      description: '纯黑纯白反转的主按钮组，含亮黄强调、描边与禁用四态，焦点环为 3px 亮黄外框加偏移，点击即切换选中态。',
      category: 'button',
      subCategoryId: 'sc_b_primary',
      tags: ['high-contrast', 'button', 'primary', 'focus'],
      files: {
        html: `<!DOCTYPE html>
<html lang="zh-CN">
<head>
<meta charset="UTF-8" />
<meta name="viewport" content="width=device-width, initial-scale=1.0" />
<title>反转主按钮组 · High Contrast</title>
<link rel="stylesheet" href="./style.css" />
</head>
<body>
<main class="stage">
  <header class="stage__head">
    <h1>主按钮组</h1>
    <p>用 Tab 键走一遍，每个按钮都会出现 3px 亮黄焦点外框。</p>
  </header>

  <div class="group">
    <button class="btn btn--solid" type="button">主要操作</button>
    <button class="btn btn--invert" type="button">反转按钮</button>
    <button class="btn btn--accent" type="button">强调按钮</button>
    <button class="btn btn--outline" type="button">描边按钮</button>
    <button class="btn" type="button" disabled>禁用按钮</button>
  </div>

  <div class="group">
    <button class="btn btn--solid" type="button" id="mode" aria-pressed="false">高亮模式</button>
  </div>

  <p class="tip" id="tip" aria-live="polite">尚未选择任何按钮</p>
</main>

<script src="./script.js"></script>
</body>
</html>`,
        css: `:root{
  --bg:#ffffff;
  --fg:#000000;
  --surface:#ffffff;
  --line:#000000;
  --accent:#ffd400;
  --on-accent:#000000;
  --sans:-apple-system,"Segoe UI","PingFang SC","Microsoft YaHei",sans-serif;
  --mono:ui-monospace,"Cascadia Code",Consolas,monospace;
}
body.is-dark{
  --bg:#000000;
  --fg:#ffffff;
  --surface:#000000;
  --line:#ffffff;
}
*{box-sizing:border-box}
body{
  margin:0;
  min-height:100vh;
  display:grid;
  place-items:center;
  padding:48px 18px;
  background:var(--bg);
  color:var(--fg);
  font-family:var(--sans);
  font-size:18px;
  line-height:1.6;
  -webkit-font-smoothing:antialiased;
}
:focus-visible{outline:3px solid var(--accent);outline-offset:3px}
.stage{width:min(680px,100%)}
.stage__head{text-align:center;margin-bottom:34px}
.stage__head h1{margin:0 0 12px;font-size:30px;font-weight:700;letter-spacing:-.01em}
.stage__head p{margin:0;font-size:17px;font-weight:500}
.group{display:flex;flex-wrap:wrap;justify-content:center;gap:16px;margin-bottom:20px}
.btn{
  min-height:58px;
  padding:0 28px;
  font-family:inherit;
  font-size:19px;
  font-weight:700;
  color:var(--fg);
  background:var(--surface);
  border:3px solid var(--line);
  border-radius:0;
  cursor:pointer;
  transition:transform .1s ease,background .15s ease,color .15s ease;
}
.btn:active:not(:disabled){transform:translateY(3px)}
.btn:disabled{
  color:var(--fg);
  background:var(--surface);
  border-style:dashed;
  cursor:not-allowed;
  opacity:.45;
}
.btn--solid{color:var(--surface);background:var(--fg);border-color:var(--fg)}
.btn--solid:hover:not(:disabled){background:var(--accent);color:var(--on-accent);border-color:var(--on-accent)}
.btn--invert{color:var(--fg);background:var(--surface);border-color:var(--fg)}
.btn--invert:hover:not(:disabled){color:var(--surface);background:var(--fg)}
.btn--accent{color:var(--on-accent);background:var(--accent);border-color:var(--on-accent)}
.btn--accent:hover:not(:disabled){color:var(--surface);background:var(--fg);border-color:var(--fg)}
.btn--outline{color:var(--fg);background:transparent;border-color:var(--fg)}
.btn--outline:hover:not(:disabled){color:var(--on-accent);background:var(--accent);border-color:var(--on-accent)}
.btn.is-on{box-shadow:inset 0 0 0 3px var(--accent)}
.tip{
  margin:28px 0 0;
  padding:14px 18px;
  text-align:center;
  font-family:var(--mono);
  font-size:16px;
  font-weight:700;
  border:3px solid var(--line);
}`,
        js: `/* 主按钮组：选中态切换与状态提示 */
(function () {
  var buttons = Array.prototype.slice.call(document.querySelectorAll('.group .btn'));
  var tip = document.getElementById('tip');
  var mode = document.getElementById('mode');

  buttons.forEach(function (btn) {
    if (btn.disabled) { return; }
    btn.addEventListener('click', function () {
      var on = btn.classList.toggle('is-on');
      tip.textContent = on ? '已选中：' + btn.textContent : '已取消：' + btn.textContent;
    });
  });

  mode.addEventListener('click', function () {
    var on = document.body.classList.toggle('is-dark');
    mode.setAttribute('aria-pressed', on ? 'true' : 'false');
    mode.textContent = on ? '常规模式' : '高亮模式';
  });
})();`
      }
    },
    {
      id: 'ui_high-contrast_button_2',
      name: '高对比 · 粗描边图标钮',
      description: '48px 方形图标按钮组，图标描边 2.4px 且带外框，按下即反色，选中项用实心方块标记。',
      category: 'button',
      subCategoryId: 'sc_b_icon',
      tags: ['high-contrast', 'button', 'icon', 'toolbar'],
      files: {
        html: `<!DOCTYPE html>
<html lang="zh-CN">
<head>
<meta charset="UTF-8" />
<meta name="viewport" content="width=device-width, initial-scale=1.0" />
<title>粗描边图标钮 · High Contrast</title>
<link rel="stylesheet" href="./style.css" />
</head>
<body>
<main class="stage">
  <header class="stage__head">
    <h1>工具栏</h1>
    <p>48 × 48 的方形按钮，图标描边不小于 2.4px，单选互斥。</p>
  </header>

  <div class="toolbar" id="toolbar">
    <button class="icon is-on" type="button" aria-label="选择" aria-pressed="true">
      <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M5 3 19 12l-6 1.5L10 19z" /></svg>
    </button>
    <button class="icon" type="button" aria-label="移动" aria-pressed="false">
      <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 3v18M3 12h18" /><path d="m9 6 3-3 3 3M9 18l3 3 3-3M6 9l-3 3 3 3M18 9l3 3-3 3" /></svg>
    </button>
    <button class="icon" type="button" aria-label="缩放" aria-pressed="false">
      <svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="10.5" cy="10.5" r="6.5" /><path d="m15.5 15.5 4.5 4.5M8 10.5h5M10.5 8v5" /></svg>
    </button>
    <span class="toolbar__sep" aria-hidden="true"></span>
    <button class="icon" type="button" aria-label="撤销" aria-pressed="false">
      <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M9 7 4 12l5 5" /><path d="M4 12h9a6 6 0 0 1 0 12h-1" /></svg>
    </button>
    <button class="icon" type="button" aria-label="重做" aria-pressed="false">
      <svg viewBox="0 0 24 24" aria-hidden="true"><path d="m15 7 5 5-5 5" /><path d="M20 12h-9a6 6 0 0 0 0 12h1" /></svg>
    </button>
    <button class="icon" type="button" aria-label="删除" aria-pressed="false">
      <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M4 7h16M9 7V5h6v2M6 7l1 13h10l1-13" /></svg>
    </button>
    <button class="icon" type="button" aria-label="锁定" aria-pressed="false" disabled>
      <svg viewBox="0 0 24 24" aria-hidden="true"><rect x="5" y="10" width="14" height="10" /><path d="M8 10V7a4 4 0 0 1 8 0v3" /></svg>
    </button>
  </div>

  <p class="tip" id="tip" aria-live="polite">当前工具：选择</p>
</main>

<script src="./script.js"></script>
</body>
</html>`,
        css: `:root{
  --bg:#ffffff;
  --fg:#000000;
  --surface:#ffffff;
  --line:#000000;
  --accent:#ffd400;
  --on-accent:#000000;
  --sans:-apple-system,"Segoe UI","PingFang SC","Microsoft YaHei",sans-serif;
  --mono:ui-monospace,"Cascadia Code",Consolas,monospace;
}
body.is-dark{
  --bg:#000000;
  --fg:#ffffff;
  --surface:#000000;
  --line:#ffffff;
}
*{box-sizing:border-box}
body{
  margin:0;
  min-height:100vh;
  display:grid;
  place-items:center;
  padding:48px 18px;
  background:var(--bg);
  color:var(--fg);
  font-family:var(--sans);
  font-size:18px;
  line-height:1.6;
  -webkit-font-smoothing:antialiased;
}
:focus-visible{outline:3px solid var(--accent);outline-offset:3px}
.stage{width:min(600px,100%)}
.stage__head{text-align:center;margin-bottom:34px}
.stage__head h1{margin:0 0 12px;font-size:28px;font-weight:700}
.stage__head p{margin:0;font-size:17px;font-weight:500}
.toolbar{
  display:flex;
  flex-wrap:wrap;
  align-items:center;
  justify-content:center;
  gap:10px;
  padding:14px;
  border:3px solid var(--line);
  background:var(--surface);
}
.icon{
  width:48px;
  height:48px;
  display:grid;
  place-items:center;
  color:var(--fg);
  background:var(--surface);
  border:3px solid var(--line);
  border-radius:0;
  cursor:pointer;
}
.icon svg{
  width:24px;
  height:24px;
  fill:none;
  stroke:currentColor;
  stroke-width:2.4;
  stroke-linecap:round;
  stroke-linejoin:round;
}
.icon:hover:not(:disabled){background:var(--accent);color:var(--on-accent);border-color:var(--on-accent)}
.icon:active:not(:disabled){background:var(--fg);color:var(--surface)}
.icon.is-on{background:var(--fg);color:var(--surface)}
.icon.is-on svg{stroke:var(--accent)}
.icon:disabled{
  opacity:.4;
  cursor:not-allowed;
  border-style:dashed;
}
.toolbar__sep{width:3px;height:40px;background:var(--line)}
.tip{
  margin:26px 0 0;
  padding:12px 18px;
  text-align:center;
  font-family:var(--mono);
  font-size:16px;
  font-weight:700;
  border:3px solid var(--line);
}`,
        js: `/* 图标按钮组：单选互斥与状态提示 */
(function () {
  var buttons = Array.prototype.slice.call(document.querySelectorAll('#toolbar .icon'));
  var tip = document.getElementById('tip');

  buttons.forEach(function (btn) {
    if (btn.disabled) { return; }
    btn.addEventListener('click', function () {
      buttons.forEach(function (other) {
        other.classList.remove('is-on');
        other.setAttribute('aria-pressed', 'false');
      });
      btn.classList.add('is-on');
      btn.setAttribute('aria-pressed', 'true');
      tip.textContent = '当前工具：' + btn.getAttribute('aria-label');
    });
  });
})();`
      }
    },
    {
      id: 'ui_high-contrast_button_3',
      name: '高对比 · 粗控件组',
      description: '粗轨道滑块、大号方块开关与步进器三件套，全部使用 3px 以上描边，滑块支持拖拽与方向键调节。',
      category: 'button',
      subCategoryId: 'sc_b_control',
      tags: ['high-contrast', 'button', 'control', 'slider'],
      files: {
        html: `<!DOCTYPE html>
<html lang="zh-CN">
<head>
<meta charset="UTF-8" />
<meta name="viewport" content="width=device-width, initial-scale=1.0" />
<title>粗控件组 · High Contrast</title>
<link rel="stylesheet" href="./style.css" />
</head>
<body>
<main class="stage">
  <header class="stage__head">
    <h1>控制器件</h1>
    <p>滑块可拖拽，也可用方向键微调；开关与步进器均为大点击区。</p>
  </header>

  <section class="block">
    <h2 class="block__title">对比度强度</h2>
    <div class="slider" id="slider">
      <span class="slider__track" id="track">
        <span class="slider__fill" id="fill"></span>
        <span class="slider__thumb" id="thumb" tabindex="0" role="slider" aria-valuemin="0" aria-valuemax="100" aria-valuenow="60" aria-label="对比度强度"></span>
      </span>
      <span class="slider__value" id="sliderValue">60%</span>
    </div>
  </section>

  <section class="block">
    <h2 class="block__title">高亮模式</h2>
    <button class="switch" id="switch" type="button" role="switch" aria-checked="false">
      <span class="switch__track"><span class="switch__knob"></span></span>
      <span class="switch__text" id="switchText">已关闭</span>
    </button>
  </section>

  <section class="block">
    <h2 class="block__title">字号倍率</h2>
    <div class="stepper">
      <button class="stepper__btn" type="button" id="minus" aria-label="减小">−</button>
      <span class="stepper__value" id="stepValue">100%</span>
      <button class="stepper__btn" type="button" id="plus" aria-label="增大">+</button>
    </div>
  </section>
</main>

<script src="./script.js"></script>
</body>
</html>`,
        css: `:root{
  --bg:#ffffff;
  --fg:#000000;
  --surface:#ffffff;
  --line:#000000;
  --accent:#ffd400;
  --on-accent:#000000;
  --sans:-apple-system,"Segoe UI","PingFang SC","Microsoft YaHei",sans-serif;
  --mono:ui-monospace,"Cascadia Code",Consolas,monospace;
}
body.is-dark{
  --bg:#000000;
  --fg:#ffffff;
  --surface:#000000;
  --line:#ffffff;
}
*{box-sizing:border-box}
body{
  margin:0;
  min-height:100vh;
  display:grid;
  place-items:center;
  padding:48px 18px;
  background:var(--bg);
  color:var(--fg);
  font-family:var(--sans);
  font-size:18px;
  line-height:1.6;
  -webkit-font-smoothing:antialiased;
}
:focus-visible{outline:3px solid var(--accent);outline-offset:3px}
.stage{width:min(560px,100%)}
.stage__head{text-align:center;margin-bottom:32px}
.stage__head h1{margin:0 0 12px;font-size:28px;font-weight:700}
.stage__head p{margin:0;font-size:17px;font-weight:500}
.block{margin-bottom:26px;padding:22px;border:3px solid var(--line);background:var(--surface)}
.block__title{margin:0 0 18px;font-size:19px;font-weight:700}
.slider{display:flex;align-items:center;gap:18px}
.slider__track{
  position:relative;
  flex:1;
  height:20px;
  background:var(--bg);
  border:3px solid var(--line);
}
.slider__fill{position:absolute;left:0;top:0;bottom:0;width:60%;background:var(--fg)}
.slider__thumb{
  position:absolute;
  top:50%;
  left:60%;
  width:30px;
  height:38px;
  transform:translate(-50%,-50%);
  background:var(--accent);
  border:3px solid var(--on-accent);
  cursor:grab;
}
.slider__thumb:active{cursor:grabbing}
.slider__value{
  min-width:74px;
  font-family:var(--mono);
  font-size:20px;
  font-weight:700;
  text-align:right;
}
.switch{
  display:flex;
  align-items:center;
  gap:16px;
  padding:0;
  font-family:inherit;
  font-size:18px;
  font-weight:700;
  color:var(--fg);
  background:transparent;
  border:0;
  cursor:pointer;
}
.switch__track{
  position:relative;
  width:100px;
  height:52px;
  background:var(--bg);
  border:3px solid var(--line);
}
.switch__knob{
  position:absolute;
  top:3px;
  left:3px;
  width:40px;
  height:40px;
  background:var(--fg);
  transition:transform .15s ease,background .15s ease;
}
.switch[aria-checked="true"] .switch__knob{
  transform:translateX(48px);
  background:var(--accent);
}
.switch[aria-checked="true"] .switch__track{border-color:var(--on-accent)}
.switch__text{min-width:72px;text-align:left}
.stepper{display:flex;align-items:stretch;gap:0;width:max-content;border:3px solid var(--line)}
.stepper__btn{
  width:60px;
  font-family:inherit;
  font-size:26px;
  font-weight:700;
  color:var(--fg);
  background:var(--surface);
  border:0;
  cursor:pointer;
}
.stepper__btn:hover{background:var(--accent);color:var(--on-accent)}
.stepper__btn:active{background:var(--fg);color:var(--surface)}
.stepper__value{
  min-width:120px;
  display:grid;
  place-items:center;
  font-family:var(--mono);
  font-size:20px;
  font-weight:700;
  border-left:3px solid var(--line);
  border-right:3px solid var(--line);
}`,
        js: `/* 控制器件：滑块拖拽、开关切换与步进器 */
(function () {
  var track = document.getElementById('track');
  var fill = document.getElementById('fill');
  var thumb = document.getElementById('thumb');
  var valueEl = document.getElementById('sliderValue');
  var sw = document.getElementById('switch');
  var swText = document.getElementById('switchText');
  var stepValue = document.getElementById('stepValue');
  var ratio = 100;
  var dragging = false;

  function setSlider(value) {
    var next = Math.max(0, Math.min(100, Math.round(value)));
    thumb.style.left = next + '%';
    fill.style.width = next + '%';
    valueEl.textContent = next + '%';
    thumb.setAttribute('aria-valuenow', String(next));
  }

  function fromPointer(event) {
    var box = track.getBoundingClientRect();
    setSlider((event.clientX - box.left) / box.width * 100);
  }

  track.addEventListener('mousedown', function (event) {
    dragging = true;
    fromPointer(event);
    event.preventDefault();
  });

  document.addEventListener('mousemove', function (event) {
    if (dragging) { fromPointer(event); }
  });

  document.addEventListener('mouseup', function () {
    dragging = false;
  });

  thumb.addEventListener('keydown', function (event) {
    if (event.key !== 'ArrowRight' && event.key !== 'ArrowLeft') { return; }
    var current = Number(thumb.getAttribute('aria-valuenow'));
    event.preventDefault();
    setSlider(event.key === 'ArrowRight' ? current + 5 : current - 5);
  });

  sw.addEventListener('click', function () {
    var on = sw.getAttribute('aria-checked') !== 'true';
    sw.setAttribute('aria-checked', on ? 'true' : 'false');
    swText.textContent = on ? '已开启' : '已关闭';
  });

  document.getElementById('plus').addEventListener('click', function () {
    ratio = Math.min(200, ratio + 10);
    stepValue.textContent = ratio + '%';
  });

  document.getElementById('minus').addEventListener('click', function () {
    ratio = Math.max(50, ratio - 10);
    stepValue.textContent = ratio + '%';
  });

  setSlider(60);
})();`
      }
    }
  ]
}
