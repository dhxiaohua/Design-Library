import type { DesignDraft } from './types'

/**
 * 单色 Monochromatic UI
 * 视觉规则：单一色相的明度阶 + 中性灰，全局无彩度，靠字重、留白与细线分层。
 */
export function monoDrafts(): DesignDraft[] {
  return [
    {
      id: 'ui_mono_page_1',
      name: '单色 · 阅读器',
      description: '单栏长文阅读页，左侧目录、右侧元信息，字号与字重承担全部层级',
      category: 'page',
      subCategoryId: 'sc_p_content',
      tags: ['mono', 'page', 'reading', 'article'],
      files: {
        html: `<!DOCTYPE html>
<html lang="zh-CN">
<head>
<meta charset="UTF-8" />
<meta name="viewport" content="width=device-width, initial-scale=1.0" />
<title>阅读器 · Monochromatic</title>
<link rel="stylesheet" href="./style.css" />
</head>
<body>
<header class="bar">
  <span class="bar__brand">MONO</span>
  <nav class="bar__nav">
    <a href="#">文章</a>
    <a href="#">归档</a>
    <a href="#">关于</a>
  </nav>
  <button class="bar__search" type="button">搜索</button>
</header>

<main class="layout">
  <aside class="toc" aria-label="目录">
    <span class="toc__label">目录</span>
    <ol class="toc__list">
      <li><a class="is-on" href="#s1">为什么单色更好用</a></li>
      <li><a href="#s2">明度阶的用法</a></li>
      <li><a href="#s3">用字重替代颜色</a></li>
      <li><a href="#s4">留白也是结构</a></li>
    </ol>
  </aside>

  <article class="doc">
    <header class="doc__head">
      <span class="doc__eyebrow">设计随笔 · 第 12 期</span>
      <h1 class="doc__title">为什么单色更好用</h1>
      <p class="doc__lead">
        当界面里只剩下明与暗，注意力就不再被颜色切碎，用户会先看见结构，再看见内容。
      </p>
      <div class="doc__meta">
        <span>2026-12-09</span>
        <span>阅读约 6 分钟</span>
        <span>周砚</span>
      </div>
    </header>

    <section class="doc__section" id="s1">
      <h2>颜色的成本</h2>
      <p>
        彩色是高效的提示手段，也是高效的干扰手段。当一个界面同时用红、绿、蓝、黄去表达状态，
        真正重要的那一处反而会被淹没。单色界面把所有颜色预算都省下来，只在需要强调时用一次。
      </p>
      <blockquote class="quote">克制不是少做，而是把力气花在该花的地方。</blockquote>
    </section>

    <section class="doc__section" id="s2">
      <h2>明度阶的用法</h2>
      <p>
        把色相固定在一个窄区间内，剩下的变量只有明度。纸面、卡片、分隔线、正文、次要说明，
        各自占据一档明度，层级自然成立，不需要额外描边或阴影。
      </p>
      <div class="scale" aria-label="明度阶示例">
        <span class="scale__item" style="--v:#ffffff">100</span>
        <span class="scale__item" style="--v:#f4f5f8">90</span>
        <span class="scale__item" style="--v:#e6e8ee">80</span>
        <span class="scale__item" style="--v:#cfd3dd">70</span>
        <span class="scale__item" style="--v:#a9afbe">60</span>
        <span class="scale__item" style="--v:#7c8393">50</span>
        <span class="scale__item" style="--v:#4d5364">40</span>
        <span class="scale__item" style="--v:#272b36">30</span>
        <span class="scale__item" style="--v:#14161d">20</span>
      </div>
    </section>

    <section class="doc__section" id="s3">
      <h2>用字重替代颜色</h2>
      <p>
        当标题与正文同为一种颜色时，层级只能靠字重、字号与行距承担。
        这套方案看起来朴素，却比彩色方案更经得起长时间阅读。
      </p>
    </section>

    <section class="doc__section" id="s4">
      <h2>留白也是结构</h2>
      <p>
        区块之间不需要分割线，只要给出足够的间距，读者自然知道哪里结束、哪里开始。
        分割线是补救手段，不该是默认方案。
      </p>
    </section>
  </article>

  <aside class="meta" aria-label="文章信息">
    <div class="meta__block">
      <span class="meta__label">字数</span>
      <strong class="meta__value">2,480</strong>
    </div>
    <div class="meta__block">
      <span class="meta__label">版本</span>
      <strong class="meta__value">v3</strong>
    </div>
    <button class="meta__action" type="button">收藏</button>
  </aside>
</main>

<script src="./script.js"></script>
</body>
</html>`,
        css: `:root{
  --paper:#f7f8fb;
  --surface:#ffffff;
  --line:#e4e7ee;
  --line-strong:#cbd0db;
  --ink:#16181f;
  --ink-2:#4b515f;
  --ink-3:#8a91a0;
  --accent:#3b47c9;
  --accent-soft:#eceefa;
  --sans:-apple-system,"Segoe UI","PingFang SC","Microsoft YaHei",sans-serif;
  --mono:ui-monospace,"Cascadia Code",Consolas,monospace;
}
*{box-sizing:border-box}
body{
  margin:0;
  background:var(--paper);
  color:var(--ink);
  font-family:var(--sans);
  font-size:15px;
  line-height:1.8;
  -webkit-font-smoothing:antialiased;
}
.bar{
  position:sticky;
  top:0;
  z-index:10;
  display:flex;
  align-items:center;
  gap:28px;
  height:58px;
  padding:0 32px;
  background:rgba(247,248,251,.92);
  backdrop-filter:blur(8px);
  border-bottom:1px solid var(--line);
}
.bar__brand{font-weight:700;letter-spacing:.2em;font-size:14px}
.bar__nav{display:flex;gap:22px;font-size:14px;color:var(--ink-2)}
.bar__nav a{color:inherit;text-decoration:none}
.bar__nav a:hover{color:var(--ink)}
.bar__search{
  margin-left:auto;
  padding:7px 16px;
  font-family:inherit;
  font-size:13px;
  color:var(--ink-2);
  background:transparent;
  border:1px solid var(--line-strong);
  border-radius:3px;
  cursor:pointer;
}
.bar__search:hover{border-color:var(--ink-3);color:var(--ink)}
.layout{
  display:grid;
  grid-template-columns:180px minmax(0,1fr) 150px;
  gap:48px;
  max-width:1120px;
  margin:0 auto;
  padding:56px 32px 96px;
}
.toc{position:sticky;top:90px;align-self:start}
.toc__label{
  display:block;
  margin-bottom:14px;
  font-size:11px;
  letter-spacing:.16em;
  color:var(--ink-3);
  text-transform:uppercase;
}
.toc__list{margin:0;padding:0;list-style:none;counter-reset:toc}
.toc__list li{counter-increment:toc}
.toc__list a{
  display:block;
  padding:7px 0 7px 26px;
  font-size:13px;
  line-height:1.5;
  color:var(--ink-3);
  text-decoration:none;
  border-left:1px solid var(--line);
  transition:color .15s ease,border-color .15s ease;
}
.toc__list a::before{content:"0" counter(toc);margin-right:8px;font-family:var(--mono);font-size:11px;color:var(--line-strong)}
.toc__list a:hover{color:var(--ink)}
.toc__list a.is-on{color:var(--accent);border-left:2px solid var(--accent);font-weight:600}
.toc__list a.is-on::before{color:var(--accent)}
.doc{min-width:0}
.doc__head{padding-bottom:36px;border-bottom:1px solid var(--line)}
.doc__eyebrow{font-size:12px;letter-spacing:.1em;color:var(--ink-3)}
.doc__title{margin:14px 0 18px;font-size:38px;line-height:1.25;font-weight:700;letter-spacing:-.01em}
.doc__lead{margin:0;font-size:17px;line-height:1.75;color:var(--ink-2)}
.doc__meta{
  display:flex;
  flex-wrap:wrap;
  gap:20px;
  margin-top:26px;
  font-size:12px;
  color:var(--ink-3);
}
.doc__section{padding-top:44px}
.doc__section h2{margin:0 0 16px;font-size:22px;font-weight:700;letter-spacing:-.01em}
.doc__section p{margin:0;color:var(--ink-2)}
.quote{
  margin:28px 0 0;
  padding:4px 0 4px 22px;
  border-left:2px solid var(--accent);
  font-size:17px;
  font-weight:600;
  color:var(--ink);
}
.scale{display:flex;margin-top:26px;border:1px solid var(--line);background:var(--surface)}
.scale__item{
  flex:1;
  height:62px;
  display:grid;
  place-items:center;
  font-family:var(--mono);
  font-size:11px;
  color:rgba(0,0,0,.45);
  background:var(--v);
}
.meta{position:sticky;top:90px;align-self:start;display:flex;flex-direction:column;gap:22px}
.meta__block{display:flex;flex-direction:column;gap:4px}
.meta__label{font-size:11px;letter-spacing:.12em;color:var(--ink-3)}
.meta__value{font-family:var(--mono);font-size:19px;font-weight:600}
.meta__action{
  padding:9px 0;
  font-family:inherit;
  font-size:13px;
  color:var(--ink-2);
  background:transparent;
  border:1px solid var(--line-strong);
  border-radius:3px;
  cursor:pointer;
}
.meta__action:hover{border-color:var(--ink);color:var(--ink)}
@media (max-width:980px){
  .layout{grid-template-columns:minmax(0,1fr);gap:32px;padding:36px 20px 64px}
  .toc,.meta{position:static}
  .meta{flex-direction:row;gap:32px;flex-wrap:wrap}
  .doc__title{font-size:30px}
}`,
        js: `/* 目录跟随滚动高亮 */
(function () {
  var links = Array.prototype.slice.call(document.querySelectorAll('.toc__list a'));
  var sections = links
    .map(function (link) { return document.querySelector(link.getAttribute('href')); })
    .filter(Boolean);

  function sync() {
    var current = sections[0];
    sections.forEach(function (section) {
      if (section.getBoundingClientRect().top <= 140) { current = section; }
    });
    links.forEach(function (link) {
      link.classList.toggle('is-on', current && link.getAttribute('href') === '#' + current.id);
    });
  }

  links.forEach(function (link) {
    link.addEventListener('click', function () {
      links.forEach(function (l) { l.classList.remove('is-on'); });
      link.classList.add('is-on');
    });
  });

  window.addEventListener('scroll', sync, { passive: true });
  sync();
})();`
      }
    },
    {
      id: 'ui_mono_page_2',
      name: '单色 · 数据报表',
      description: '统计指标行 + 明度阶表格 + 纯 CSS 柱状对比表',
      category: 'page',
      subCategoryId: 'sc_p_app',
      tags: ['mono', 'page', 'report', 'table'],
      files: {
        html: `<!DOCTYPE html>
<html lang="zh-CN">
<head>
<meta charset="UTF-8" />
<meta name="viewport" content="width=device-width, initial-scale=1.0" />
<title>数据报表 · Monochromatic</title>
<link rel="stylesheet" href="./style.css" />
</head>
<body>
<header class="bar">
  <span class="bar__brand">报表</span>
  <div class="bar__right">
    <span class="bar__period">2026 年 12 月</span>
    <button class="bar__btn" type="button" id="export">导出</button>
  </div>
</header>

<main class="wrap">
  <section class="stats" aria-label="核心指标">
    <article class="stat">
      <span class="stat__label">活跃用户</span>
      <strong class="stat__value">18,240</strong>
      <span class="stat__delta">+6.4%</span>
    </article>
    <article class="stat">
      <span class="stat__label">转化率</span>
      <strong class="stat__value">3.82%</strong>
      <span class="stat__delta">+0.21</span>
    </article>
    <article class="stat">
      <span class="stat__label">平均停留</span>
      <strong class="stat__value">6 m 12 s</strong>
      <span class="stat__delta">-0.4%</span>
    </article>
    <article class="stat">
      <span class="stat__label">退款率</span>
      <strong class="stat__value">1.07%</strong>
      <span class="stat__delta">-0.05</span>
    </article>
  </section>

  <section class="block">
    <header class="block__head">
      <h2>渠道明细</h2>
      <span class="block__hint">共 6 行</span>
    </header>
    <table class="table">
      <thead>
        <tr>
          <th scope="col">渠道</th>
          <th scope="col">访问</th>
          <th scope="col">订单</th>
          <th scope="col">转化</th>
          <th scope="col">占比</th>
        </tr>
      </thead>
      <tbody>
        <tr><th scope="row">自然搜索</th><td>42,810</td><td>1,642</td><td>3.83%</td><td><span class="bar-cell"><i style="width:78%"></i></span></td></tr>
        <tr><th scope="row">直接访问</th><td>28,305</td><td>1,016</td><td>3.59%</td><td><span class="bar-cell"><i style="width:56%"></i></span></td></tr>
        <tr><th scope="row">社群分享</th><td>17,442</td><td>702</td><td>4.02%</td><td><span class="bar-cell"><i style="width:34%"></i></span></td></tr>
        <tr><th scope="row">邮件召回</th><td>9,180</td><td>511</td><td>5.57%</td><td><span class="bar-cell"><i style="width:18%"></i></span></td></tr>
        <tr><th scope="row">合作投放</th><td>7,905</td><td>248</td><td>3.14%</td><td><span class="bar-cell"><i style="width:12%"></i></span></td></tr>
        <tr><th scope="row">其他</th><td>3,214</td><td>96</td><td>2.99%</td><td><span class="bar-cell"><i style="width:6%"></i></span></td></tr>
      </tbody>
    </table>
  </section>

  <section class="block">
    <header class="block__head">
      <h2>周对比</h2>
      <span class="block__hint">单位：千次</span>
    </header>
    <div class="columns" id="columns">
      <div class="column"><span class="column__bar" style="--h:52%"></span><span class="column__label">W1</span></div>
      <div class="column"><span class="column__bar" style="--h:61%"></span><span class="column__label">W2</span></div>
      <div class="column"><span class="column__bar" style="--h:48%"></span><span class="column__label">W3</span></div>
      <div class="column"><span class="column__bar" style="--h:73%"></span><span class="column__label">W4</span></div>
      <div class="column"><span class="column__bar" style="--h:66%"></span><span class="column__label">W5</span></div>
      <div class="column"><span class="column__bar" style="--h:81%"></span><span class="column__label">W6</span></div>
      <div class="column"><span class="column__bar" style="--h:58%"></span><span class="column__label">W7</span></div>
      <div class="column"><span class="column__bar" style="--h:90%"></span><span class="column__label">W8</span></div>
    </div>
  </section>
</main>

<script src="./script.js"></script>
</body>
</html>`,
        css: `:root{
  --paper:#f7f8fb;
  --surface:#ffffff;
  --line:#e4e7ee;
  --line-strong:#cbd0db;
  --ink:#16181f;
  --ink-2:#4b515f;
  --ink-3:#8a91a0;
  --accent:#3b47c9;
  --sans:-apple-system,"Segoe UI","PingFang SC","Microsoft YaHei",sans-serif;
  --mono:ui-monospace,"Cascadia Code",Consolas,monospace;
}
*{box-sizing:border-box}
body{
  margin:0;
  background:var(--paper);
  color:var(--ink);
  font-family:var(--sans);
  font-size:15px;
  line-height:1.7;
  -webkit-font-smoothing:antialiased;
}
.bar{
  display:flex;
  align-items:center;
  justify-content:space-between;
  height:58px;
  padding:0 32px;
  background:var(--surface);
  border-bottom:1px solid var(--line);
}
.bar__brand{font-size:14px;font-weight:700;letter-spacing:.14em}
.bar__right{display:flex;align-items:center;gap:16px}
.bar__period{font-size:13px;color:var(--ink-3)}
.bar__btn{
  padding:7px 16px;
  font-family:inherit;
  font-size:13px;
  color:var(--surface);
  background:var(--ink);
  border:1px solid var(--ink);
  border-radius:3px;
  cursor:pointer;
}
.bar__btn:hover{background:#2a2e3a}
.wrap{max-width:1080px;margin:0 auto;padding:40px 32px 80px}
.stats{
  display:grid;
  grid-template-columns:repeat(auto-fit,minmax(190px,1fr));
  gap:16px;
  margin-bottom:32px;
}
.stat{
  display:flex;
  flex-direction:column;
  gap:8px;
  padding:22px;
  background:var(--surface);
  border:1px solid var(--line);
  border-radius:4px;
}
.stat__label{font-size:12px;color:var(--ink-3);letter-spacing:.04em}
.stat__value{font-family:var(--mono);font-size:26px;font-weight:600;letter-spacing:-.01em}
.stat__delta{font-size:12px;color:var(--ink-3)}
.block{
  margin-bottom:32px;
  background:var(--surface);
  border:1px solid var(--line);
  border-radius:4px;
}
.block__head{
  display:flex;
  align-items:center;
  justify-content:space-between;
  padding:18px 22px;
  border-bottom:1px solid var(--line);
}
.block__head h2{margin:0;font-size:15px;font-weight:700}
.block__hint{font-size:12px;color:var(--ink-3)}
.table{width:100%;border-collapse:collapse;font-size:14px}
.table th,.table td{padding:13px 22px;text-align:left}
.table thead th{
  font-size:11px;
  font-weight:600;
  letter-spacing:.1em;
  color:var(--ink-3);
  background:#f2f4f8;
  border-bottom:1px solid var(--line);
}
.table tbody th{font-weight:600}
.table tbody tr{border-bottom:1px solid var(--line)}
.table tbody tr:last-child{border-bottom:0}
.table tbody tr:hover{background:#fafbfd}
.table td{font-family:var(--mono);color:var(--ink-2)}
.bar-cell{display:block;width:100%;max-width:140px;height:6px;background:#eef0f5;border-radius:3px;overflow:hidden}
.bar-cell i{display:block;height:100%;background:var(--ink);border-radius:3px}
.columns{
  display:flex;
  align-items:flex-end;
  gap:14px;
  height:220px;
  padding:28px 22px 0;
}
.column{flex:1;display:flex;flex-direction:column;align-items:center;gap:10px;height:100%;justify-content:flex-end}
.column__bar{
  width:100%;
  max-width:56px;
  height:var(--h);
  background:linear-gradient(180deg,#3c4256 0%,#22262f 100%);
  border-radius:3px 3px 0 0;
  transition:height .3s ease;
}
.column:hover .column__bar{background:linear-gradient(180deg,var(--accent) 0%,#2a33a8 100%)}
.column__label{font-family:var(--mono);font-size:11px;color:var(--ink-3)}
@media (max-width:720px){
  .bar{padding:0 16px}
  .wrap{padding:24px 16px 56px}
  .table th,.table td{padding:11px 12px;font-size:13px}
  .bar-cell{display:none}
}`,
        js: `/* 导出按钮反馈 */
(function () {
  var btn = document.getElementById('export');
  btn.addEventListener('click', function () {
    btn.textContent = '已导出';
    setTimeout(function () { btn.textContent = '导出'; }, 1600);
  });
})();`
      }
    },
    {
      id: 'ui_mono_page_3',
      name: '单色 · 作品列表',
      description: '目录式作品网格，序号与元信息靠字重和细线分层',
      category: 'page',
      subCategoryId: 'sc_p_catalog',
      tags: ['mono', 'page', 'catalog', 'gallery'],
      files: {
        html: `<!DOCTYPE html>
<html lang="zh-CN">
<head>
<meta charset="UTF-8" />
<meta name="viewport" content="width=device-width, initial-scale=1.0" />
<title>作品列表 · Monochromatic</title>
<link rel="stylesheet" href="./style.css" />
</head>
<body>
<header class="bar">
  <span class="bar__brand">作品集</span>
  <span class="bar__count">共 24 件</span>
</header>

<main class="wrap">
  <div class="filters" id="filters">
    <button class="filter is-on" type="button" data-filter="all">全部</button>
    <button class="filter" type="button" data-filter="brand">品牌</button>
    <button class="filter" type="button" data-filter="print">印刷</button>
    <button class="filter" type="button" data-filter="web">网页</button>
  </div>

  <ol class="works" id="works">
    <li class="work" data-kind="brand">
      <span class="work__no">01</span>
      <span class="work__title">青苔标识系统</span>
      <span class="work__year">2026</span>
      <span class="work__kind">品牌</span>
    </li>
    <li class="work" data-kind="web">
      <span class="work__no">02</span>
      <span class="work__title">展览官网改版</span>
      <span class="work__year">2026</span>
      <span class="work__kind">网页</span>
    </li>
    <li class="work" data-kind="print">
      <span class="work__no">03</span>
      <span class="work__title">诗集排版</span>
      <span class="work__year">2025</span>
      <span class="work__kind">印刷</span>
    </li>
    <li class="work" data-kind="brand">
      <span class="work__no">04</span>
      <span class="work__title">窑厂品牌重塑</span>
      <span class="work__year">2025</span>
      <span class="work__kind">品牌</span>
    </li>
    <li class="work" data-kind="web">
      <span class="work__no">05</span>
      <span class="work__title">工具站界面</span>
      <span class="work__year">2025</span>
      <span class="work__kind">网页</span>
    </li>
    <li class="work" data-kind="print">
      <span class="work__no">06</span>
      <span class="work__title">年报设计</span>
      <span class="work__year">2024</span>
      <span class="work__kind">印刷</span>
    </li>
  </ol>

  <p class="empty" id="empty" hidden>该分类下暂无作品</p>
</main>

<script src="./script.js"></script>
</body>
</html>`,
        css: `:root{
  --paper:#f7f8fb;
  --surface:#ffffff;
  --line:#e4e7ee;
  --line-strong:#cbd0db;
  --ink:#16181f;
  --ink-2:#4b515f;
  --ink-3:#8a91a0;
  --accent:#3b47c9;
  --sans:-apple-system,"Segoe UI","PingFang SC","Microsoft YaHei",sans-serif;
  --mono:ui-monospace,"Cascadia Code",Consolas,monospace;
}
*{box-sizing:border-box}
body{
  margin:0;
  background:var(--paper);
  color:var(--ink);
  font-family:var(--sans);
  font-size:15px;
  -webkit-font-smoothing:antialiased;
}
.bar{
  display:flex;
  align-items:center;
  justify-content:space-between;
  height:58px;
  padding:0 32px;
  background:var(--surface);
  border-bottom:1px solid var(--line);
}
.bar__brand{font-size:14px;font-weight:700;letter-spacing:.14em}
.bar__count{font-family:var(--mono);font-size:13px;color:var(--ink-3)}
.wrap{max-width:960px;margin:0 auto;padding:48px 32px 80px}
.filters{display:flex;gap:4px;margin-bottom:28px}
.filter{
  padding:8px 18px;
  font-family:inherit;
  font-size:13px;
  color:var(--ink-3);
  background:transparent;
  border:1px solid transparent;
  border-radius:3px;
  cursor:pointer;
  transition:color .15s ease,background .15s ease,border-color .15s ease;
}
.filter:hover{color:var(--ink)}
.filter.is-on{
  color:var(--ink);
  background:var(--surface);
  border-color:var(--line-strong);
  font-weight:600;
}
.works{
  list-style:none;
  margin:0;
  padding:0;
  background:var(--surface);
  border:1px solid var(--line);
  border-radius:4px;
}
.work{
  display:grid;
  grid-template-columns:52px minmax(0,1fr) 80px 80px;
  align-items:center;
  gap:16px;
  padding:20px 24px;
  border-bottom:1px solid var(--line);
  transition:background .15s ease;
}
.work:last-child{border-bottom:0}
.work:hover{background:#fafbfd}
.work__no{font-family:var(--mono);font-size:12px;color:var(--ink-3)}
.work__title{font-size:16px;font-weight:600;letter-spacing:-.005em}
.work__year,.work__kind{font-size:13px;color:var(--ink-3)}
.work__kind{text-align:right}
.work.is-hidden{display:none}
.empty{
  margin:0;
  padding:48px;
  text-align:center;
  color:var(--ink-3);
  background:var(--surface);
  border:1px solid var(--line);
  border-radius:4px;
}
@media (max-width:680px){
  .bar{padding:0 16px}
  .wrap{padding:28px 16px 56px}
  .work{grid-template-columns:40px minmax(0,1fr) 64px;padding:16px}
  .work__kind{display:none}
}`,
        js: `/* 分类筛选 */
(function () {
  var filters = document.querySelectorAll('#filters .filter');
  var works = document.querySelectorAll('.work');
  var empty = document.getElementById('empty');

  filters.forEach(function (filter) {
    filter.addEventListener('click', function () {
      filters.forEach(function (f) { f.classList.toggle('is-on', f === filter); });
      var kind = filter.dataset.filter;
      var visible = 0;
      works.forEach(function (work) {
        var show = kind === 'all' || work.dataset.kind === kind;
        work.classList.toggle('is-hidden', !show);
        if (show) { visible += 1; }
      });
      empty.hidden = visible > 0;
    });
  });
})();`
      }
    },
    {
      id: 'ui_mono_page_4',
      name: '单色 · 登录页',
      description: '极简登录表单，仅靠字号层级与留白组织信息',
      category: 'page',
      subCategoryId: 'sc_p_form',
      tags: ['mono', 'page', 'login', 'form'],
      files: {
        html: `<!DOCTYPE html>
<html lang="zh-CN">
<head>
<meta charset="UTF-8" />
<meta name="viewport" content="width=device-width, initial-scale=1.0" />
<title>登录 · Monochromatic</title>
<link rel="stylesheet" href="./style.css" />
</head>
<body>
<main class="wrap">
  <section class="panel">
    <header class="panel__head">
      <span class="panel__brand">MONO</span>
      <h1 class="panel__title">登录</h1>
      <p class="panel__text">使用邮箱与密码继续。</p>
    </header>

    <form class="form" id="form" novalidate>
      <label class="field">
        <span class="field__label">邮箱</span>
        <input class="field__input" type="email" name="email" placeholder="name@example.com" autocomplete="email" />
      </label>

      <label class="field">
        <span class="field__label">密码</span>
        <input class="field__input" type="password" name="password" placeholder="至少 8 位" autocomplete="current-password" />
      </label>

      <div class="row">
        <label class="check">
          <input type="checkbox" name="remember" />
          <span>保持登录</span>
        </label>
        <a class="link" href="#">忘记密码</a>
      </div>

      <p class="error" id="error" hidden>请填写邮箱与密码</p>

      <button class="submit" type="submit">登录</button>
    </form>

    <footer class="panel__foot">
      <span>还没有账号？</span>
      <a class="link" href="#">注册</a>
    </footer>
  </section>
</main>

<script src="./script.js"></script>
</body>
</html>`,
        css: `:root{
  --paper:#f7f8fb;
  --surface:#ffffff;
  --line:#e4e7ee;
  --line-strong:#cbd0db;
  --ink:#16181f;
  --ink-2:#4b515f;
  --ink-3:#8a91a0;
  --accent:#3b47c9;
  --sans:-apple-system,"Segoe UI","PingFang SC","Microsoft YaHei",sans-serif;
}
*{box-sizing:border-box}
body{
  margin:0;
  min-height:100vh;
  display:grid;
  place-items:center;
  padding:40px 16px;
  background:var(--paper);
  color:var(--ink);
  font-family:var(--sans);
  font-size:15px;
  -webkit-font-smoothing:antialiased;
}
.wrap{width:min(400px,100%)}
.panel{
  padding:36px 34px 30px;
  background:var(--surface);
  border:1px solid var(--line);
  border-radius:5px;
}
.panel__brand{display:block;font-size:12px;font-weight:700;letter-spacing:.2em;color:var(--ink-3)}
.panel__title{margin:20px 0 8px;font-size:28px;font-weight:700;letter-spacing:-.01em}
.panel__text{margin:0;font-size:14px;color:var(--ink-3)}
.form{margin-top:32px;display:flex;flex-direction:column;gap:20px}
.field{display:flex;flex-direction:column;gap:8px}
.field__label{font-size:12px;font-weight:600;color:var(--ink-2)}
.field__input{
  height:42px;
  padding:0 13px;
  font-family:inherit;
  font-size:15px;
  color:var(--ink);
  background:var(--paper);
  border:1px solid var(--line-strong);
  border-radius:4px;
  outline:none;
  transition:border-color .15s ease,background .15s ease;
}
.field__input::placeholder{color:#b4bac6}
.field__input:focus{border-color:var(--ink);background:var(--surface)}
.row{display:flex;align-items:center;justify-content:space-between;gap:16px}
.check{display:flex;align-items:center;gap:8px;font-size:13px;color:var(--ink-2);cursor:pointer}
.check input{width:15px;height:15px;accent-color:var(--accent)}
.link{font-size:13px;color:var(--ink-2);text-decoration:none;border-bottom:1px solid var(--line-strong);padding-bottom:1px}
.link:hover{color:var(--ink);border-bottom-color:var(--ink)}
.error{margin:0;font-size:13px;color:#8b1f2d}
.submit{
  height:44px;
  font-family:inherit;
  font-size:15px;
  font-weight:600;
  color:var(--surface);
  background:var(--ink);
  border:1px solid var(--ink);
  border-radius:4px;
  cursor:pointer;
  transition:background .15s ease;
}
.submit:hover{background:#2b2f3c}
.panel__foot{
  display:flex;
  align-items:center;
  gap:6px;
  margin-top:28px;
  padding-top:22px;
  border-top:1px solid var(--line);
  font-size:13px;
  color:var(--ink-3);
}`,
        js: `/* 提交前做基础校验 */
(function () {
  var form = document.getElementById('form');
  var error = document.getElementById('error');

  form.addEventListener('submit', function (event) {
    event.preventDefault();
    var email = form.elements.email.value.trim();
    var password = form.elements.password.value.trim();

    if (!email || !password) {
      error.hidden = false;
      return;
    }

    error.hidden = true;
    var button = form.querySelector('.submit');
    button.textContent = '登录中…';
    button.disabled = true;
    setTimeout(function () {
      button.textContent = '登录';
      button.disabled = false;
    }, 1200);
  });
})();`
      }
    },
    {
      id: 'ui_mono_card_1',
      name: '单色 · 文章卡',
      description: '目录式文章卡，序号、标题、摘要与元信息四段式',
      category: 'card',
      subCategoryId: 'sc_c_display',
      tags: ['mono', 'card', 'article', 'list'],
      files: {
        html: `<!DOCTYPE html>
<html lang="zh-CN">
<head>
<meta charset="UTF-8" />
<meta name="viewport" content="width=device-width, initial-scale=1.0" />
<title>文章卡 · Monochromatic</title>
<link rel="stylesheet" href="./style.css" />
</head>
<body>
<main class="stage">
  <article class="card">
    <span class="card__no">12</span>
    <h2 class="card__title">为什么单色更好用</h2>
    <p class="card__text">
      当界面里只剩下明与暗，注意力就不再被颜色切碎，用户会先看见结构，再看见内容。
    </p>
    <div class="card__meta">
      <span>2026-12-09</span>
      <span>6 分钟</span>
    </div>
    <span class="card__arrow" aria-hidden="true">→</span>
  </article>
</main>

<script src="./script.js"></script>
</body>
</html>`,
        css: `:root{
  --paper:#f7f8fb;
  --surface:#ffffff;
  --line:#e4e7ee;
  --line-strong:#cbd0db;
  --ink:#16181f;
  --ink-2:#4b515f;
  --ink-3:#8a91a0;
  --accent:#3b47c9;
  --sans:-apple-system,"Segoe UI","PingFang SC","Microsoft YaHei",sans-serif;
  --mono:ui-monospace,"Cascadia Code",Consolas,monospace;
}
*{box-sizing:border-box}
body{
  margin:0;
  min-height:100vh;
  display:grid;
  place-items:center;
  padding:40px 16px;
  background:var(--paper);
  color:var(--ink);
  font-family:var(--sans);
  -webkit-font-smoothing:antialiased;
}
.stage{width:min(420px,100%)}
.card{
  position:relative;
  padding:28px 28px 24px;
  background:var(--surface);
  border:1px solid var(--line);
  border-radius:4px;
  transition:border-color .15s ease,transform .15s ease;
}
.card:hover{border-color:var(--line-strong);transform:translateY(-2px)}
.card__no{
  display:block;
  font-family:var(--mono);
  font-size:12px;
  color:var(--ink-3);
  letter-spacing:.08em;
}
.card__title{margin:16px 0 12px;font-size:20px;font-weight:700;line-height:1.4;letter-spacing:-.01em}
.card__text{margin:0;font-size:14px;line-height:1.75;color:var(--ink-2)}
.card__meta{
  display:flex;
  gap:18px;
  margin-top:22px;
  padding-top:16px;
  border-top:1px solid var(--line);
  font-size:12px;
  color:var(--ink-3);
}
.card__arrow{
  position:absolute;
  top:26px;
  right:26px;
  font-size:16px;
  color:var(--ink-3);
  transition:transform .15s ease,color .15s ease;
}
.card:hover .card__arrow{transform:translateX(4px);color:var(--accent)}`,
        js: `/* 键盘可达：回车打开 */
(function () {
  var card = document.querySelector('.card');
  card.setAttribute('tabindex', '0');
  card.setAttribute('role', 'link');
  card.addEventListener('keydown', function (event) {
    if (event.key === 'Enter' || event.key === ' ') {
      event.preventDefault();
      card.style.borderColor = 'var(--accent)';
    }
  });
})();`
      }
    },
    {
      id: 'ui_mono_card_2',
      name: '单色 · 定价卡',
      description: '三档定价卡并列，推荐档以强调色描边区分',
      category: 'card',
      subCategoryId: 'sc_c_display',
      tags: ['mono', 'card', 'pricing', 'plan'],
      files: {
        html: `<!DOCTYPE html>
<html lang="zh-CN">
<head>
<meta charset="UTF-8" />
<meta name="viewport" content="width=device-width, initial-scale=1.0" />
<title>定价卡 · Monochromatic</title>
<link rel="stylesheet" href="./style.css" />
</head>
<body>
<main class="stage">
  <article class="plan">
    <header class="plan__head">
      <span class="plan__name">基础版</span>
      <span class="plan__price">¥0<em>/月</em></span>
      <p class="plan__desc">适合刚开始的个人项目。</p>
    </header>
    <ul class="plan__list">
      <li>1 个项目</li>
      <li>社区支持</li>
      <li>基础统计</li>
    </ul>
    <button class="plan__btn" type="button">开始使用</button>
  </article>

  <article class="plan plan--featured">
    <span class="plan__flag">推荐</span>
    <header class="plan__head">
      <span class="plan__name">专业版</span>
      <span class="plan__price">¥48<em>/月</em></span>
      <p class="plan__desc">面向独立开发者的完整能力。</p>
    </header>
    <ul class="plan__list">
      <li>无限项目</li>
      <li>高级统计与导出</li>
      <li>优先邮件支持</li>
    </ul>
    <button class="plan__btn plan__btn--solid" type="button">选择专业版</button>
  </article>

  <article class="plan">
    <header class="plan__head">
      <span class="plan__name">团队版</span>
      <span class="plan__price">¥128<em>/月</em></span>
      <p class="plan__desc">多人协作与权限管理。</p>
    </header>
    <ul class="plan__list">
      <li>无限成员</li>
      <li>细粒度权限</li>
      <li>专属客户成功</li>
    </ul>
    <button class="plan__btn" type="button">联系销售</button>
  </article>
</main>

<script src="./script.js"></script>
</body>
</html>`,
        css: `:root{
  --paper:#f7f8fb;
  --surface:#ffffff;
  --line:#e4e7ee;
  --line-strong:#cbd0db;
  --ink:#16181f;
  --ink-2:#4b515f;
  --ink-3:#8a91a0;
  --accent:#3b47c9;
  --accent-soft:#eceefa;
  --sans:-apple-system,"Segoe UI","PingFang SC","Microsoft YaHei",sans-serif;
  --mono:ui-monospace,"Cascadia Code",Consolas,monospace;
}
*{box-sizing:border-box}
body{
  margin:0;
  min-height:100vh;
  display:grid;
  grid-template-columns:repeat(3,minmax(0,1fr));
  gap:20px;
  place-content:center;
  padding:48px 24px;
  background:var(--paper);
  color:var(--ink);
  font-family:var(--sans);
  -webkit-font-smoothing:antialiased;
}
.plan{
  position:relative;
  display:flex;
  flex-direction:column;
  padding:28px 26px 24px;
  background:var(--surface);
  border:1px solid var(--line);
  border-radius:5px;
}
.plan--featured{
  border-color:var(--accent);
  box-shadow:0 8px 30px rgba(59,71,201,.10);
}
.plan__flag{
  position:absolute;
  top:-10px;
  left:26px;
  padding:3px 10px;
  font-size:11px;
  letter-spacing:.08em;
  color:var(--surface);
  background:var(--accent);
  border-radius:3px;
}
.plan__head{display:flex;flex-direction:column;gap:10px;padding-bottom:22px;border-bottom:1px solid var(--line)}
.plan__name{font-size:13px;font-weight:600;letter-spacing:.06em;color:var(--ink-3)}
.plan__price{font-family:var(--mono);font-size:32px;font-weight:600;letter-spacing:-.02em}
.plan__price em{font-style:normal;font-size:13px;color:var(--ink-3);margin-left:3px}
.plan__desc{margin:0;font-size:13px;color:var(--ink-3);line-height:1.6}
.plan__list{
  flex:1;
  list-style:none;
  margin:22px 0 24px;
  padding:0;
  display:flex;
  flex-direction:column;
  gap:11px;
}
.plan__list li{
  position:relative;
  padding-left:22px;
  font-size:14px;
  color:var(--ink-2);
}
.plan__list li::before{
  content:"";
  position:absolute;
  left:0;
  top:9px;
  width:10px;
  height:2px;
  background:var(--line-strong);
}
.plan--featured .plan__list li::before{background:var(--accent)}
.plan__btn{
  height:40px;
  font-family:inherit;
  font-size:14px;
  font-weight:600;
  color:var(--ink);
  background:transparent;
  border:1px solid var(--line-strong);
  border-radius:4px;
  cursor:pointer;
  transition:border-color .15s ease,color .15s ease,background .15s ease;
}
.plan__btn:hover{border-color:var(--ink);background:var(--paper)}
.plan__btn--solid{
  color:var(--surface);
  background:var(--ink);
  border-color:var(--ink);
}
.plan__btn--solid:hover{color:var(--surface);background:var(--accent);border-color:var(--accent)}
@media (max-width:900px){
  body{grid-template-columns:minmax(0,1fr);max-width:420px;margin:0 auto}
}`,
        js: `/* 选档按钮反馈 */
(function () {
  document.querySelectorAll('.plan__btn').forEach(function (btn) {
    btn.addEventListener('click', function () {
      document.querySelectorAll('.plan').forEach(function (plan) {
        plan.style.borderColor = '';
      });
      btn.closest('.plan').style.borderColor = 'var(--accent)';
    });
  });
})();`
      }
    },
    {
      id: 'ui_mono_card_3',
      name: '单色 · 用户卡',
      description: '用户资料卡，方形头像位与状态标签，可展开更多操作',
      category: 'card',
      subCategoryId: 'sc_c_action',
      tags: ['mono', 'card', 'profile', 'user'],
      files: {
        html: `<!DOCTYPE html>
<html lang="zh-CN">
<head>
<meta charset="UTF-8" />
<meta name="viewport" content="width=device-width, initial-scale=1.0" />
<title>用户卡 · Monochromatic</title>
<link rel="stylesheet" href="./style.css" />
</head>
<body>
<main class="stage">
  <article class="card">
    <div class="card__avatar" aria-hidden="true">周</div>
    <div class="card__id">
      <span class="card__name">周砚</span>
      <span class="card__role">设计工程师 · 上海</span>
    </div>
    <span class="card__badge">在线</span>

    <dl class="card__stats">
      <div><dt>项目</dt><dd>24</dd></div>
      <div><dt>关注</dt><dd>138</dd></div>
      <div><dt>收藏</dt><dd>76</dd></div>
    </dl>

    <div class="card__actions">
      <button class="btn btn--solid" type="button">关注</button>
      <button class="btn" type="button" id="more">更多</button>
    </div>

    <ul class="card__menu" id="menu" hidden>
      <li><button type="button">发送消息</button></li>
      <li><button type="button">设为负责人</button></li>
      <li><button type="button">屏蔽动态</button></li>
    </ul>
  </article>
</main>

<script src="./script.js"></script>
</body>
</html>`,
        css: `:root{
  --paper:#f7f8fb;
  --surface:#ffffff;
  --line:#e4e7ee;
  --line-strong:#cbd0db;
  --ink:#16181f;
  --ink-2:#4b515f;
  --ink-3:#8a91a0;
  --accent:#3b47c9;
  --sans:-apple-system,"Segoe UI","PingFang SC","Microsoft YaHei",sans-serif;
  --mono:ui-monospace,"Cascadia Code",Consolas,monospace;
}
*{box-sizing:border-box}
body{
  margin:0;
  min-height:100vh;
  display:grid;
  place-items:center;
  padding:40px 16px;
  background:var(--paper);
  color:var(--ink);
  font-family:var(--sans);
  -webkit-font-smoothing:antialiased;
}
.stage{width:min(360px,100%)}
.card{
  padding:28px 26px 24px;
  text-align:center;
  background:var(--surface);
  border:1px solid var(--line);
  border-radius:5px;
}
.card__avatar{
  width:64px;
  height:64px;
  margin:0 auto 16px;
  display:grid;
  place-items:center;
  font-size:24px;
  font-weight:600;
  color:var(--surface);
  background:var(--ink);
  border-radius:50%;
}
.card__id{display:flex;flex-direction:column;gap:5px}
.card__name{font-size:18px;font-weight:700}
.card__role{font-size:13px;color:var(--ink-3)}
.card__badge{
  display:inline-block;
  margin-top:14px;
  padding:3px 11px;
  font-size:11px;
  color:var(--accent);
  background:var(--accent-soft);
  border-radius:20px;
}
.card__stats{
  display:grid;
  grid-template-columns:repeat(3,1fr);
  gap:8px;
  margin:24px 0;
  padding:18px 0;
  border-top:1px solid var(--line);
  border-bottom:1px solid var(--line);
}
.card__stats div{display:flex;flex-direction:column;gap:4px}
.card__stats dt{font-size:11px;color:var(--ink-3)}
.card__stats dd{margin:0;font-family:var(--mono);font-size:18px;font-weight:600}
.card__actions{display:flex;gap:10px}
.btn{
  flex:1;
  height:38px;
  font-family:inherit;
  font-size:14px;
  font-weight:600;
  color:var(--ink);
  background:transparent;
  border:1px solid var(--line-strong);
  border-radius:4px;
  cursor:pointer;
  transition:border-color .15s ease,background .15s ease,color .15s ease;
}
.btn:hover{border-color:var(--ink);background:var(--paper)}
.btn--solid{color:var(--surface);background:var(--ink);border-color:var(--ink)}
.btn--solid:hover{color:var(--surface);background:var(--accent);border-color:var(--accent)}
.card__menu{
  list-style:none;
  margin:14px 0 0;
  padding:6px 0;
  text-align:left;
  border:1px solid var(--line);
  border-radius:4px;
}
.card__menu button{
  width:100%;
  padding:9px 16px;
  font-family:inherit;
  font-size:13px;
  color:var(--ink-2);
  text-align:left;
  background:transparent;
  border:0;
  cursor:pointer;
}
.card__menu button:hover{background:var(--paper);color:var(--ink)}`,
        js: `/* 更多操作展开 */
(function () {
  var more = document.getElementById('more');
  var menu = document.getElementById('menu');

  more.addEventListener('click', function () {
    menu.hidden = !menu.hidden;
    more.textContent = menu.hidden ? '更多' : '收起';
  });
})();`
      }
    },
    {
      id: 'ui_mono_button_1',
      name: '单色 · 明度阶按钮组',
      description: '按明度阶排列的按钮组，展示单色界面的层级表达',
      category: 'button',
      subCategoryId: 'sc_b_primary',
      tags: ['mono', 'button', 'primary', 'scale'],
      files: {
        html: `<!DOCTYPE html>
<html lang="zh-CN">
<head>
<meta charset="UTF-8" />
<meta name="viewport" content="width=device-width, initial-scale=1.0" />
<title>明度阶按钮组 · Monochromatic</title>
<link rel="stylesheet" href="./style.css" />
</head>
<body>
<main class="stage">
  <header class="stage__head">
    <h1>明度阶按钮</h1>
    <p>同一色相下，只改变明度即可表达层级。</p>
  </header>

  <div class="group">
    <button class="btn btn--s1" type="button">明度 10</button>
    <button class="btn btn--s2" type="button">明度 30</button>
    <button class="btn btn--s3" type="button">明度 50</button>
    <button class="btn btn--s4" type="button">明度 70</button>
    <button class="btn btn--s5" type="button">明度 90</button>
  </div>

  <div class="group">
    <button class="btn btn--ghost" type="button">幽灵按钮</button>
    <button class="btn btn--link" type="button">文字按钮</button>
    <button class="btn btn--s5" type="button" disabled>禁用</button>
  </div>

  <p class="tip">点击任意按钮查看反馈状态</p>
</main>

<script src="./script.js"></script>
</body>
</html>`,
        css: `:root{
  --paper:#f7f8fb;
  --surface:#ffffff;
  --line:#e4e7ee;
  --line-strong:#cbd0db;
  --ink:#16181f;
  --ink-2:#4b515f;
  --ink-3:#8a91a0;
  --accent:#3b47c9;
  --sans:-apple-system,"Segoe UI","PingFang SC","Microsoft YaHei",sans-serif;
  --mono:ui-monospace,"Cascadia Code",Consolas,monospace;
}
*{box-sizing:border-box}
body{
  margin:0;
  min-height:100vh;
  display:grid;
  place-items:center;
  padding:48px 16px;
  background:var(--paper);
  color:var(--ink);
  font-family:var(--sans);
  -webkit-font-smoothing:antialiased;
}
.stage{width:min(620px,100%)}
.stage__head{text-align:center;margin-bottom:34px}
.stage__head h1{margin:0 0 10px;font-size:26px;font-weight:700;letter-spacing:-.01em}
.stage__head p{margin:0;font-size:14px;color:var(--ink-3)}
.group{
  display:flex;
  flex-wrap:wrap;
  gap:12px;
  justify-content:center;
  margin-bottom:20px;
}
.btn{
  padding:11px 22px;
  font-family:inherit;
  font-size:14px;
  font-weight:600;
  border:1px solid transparent;
  border-radius:4px;
  cursor:pointer;
  transition:transform .1s ease,filter .15s ease;
}
.btn:active:not(:disabled){transform:translateY(1px)}
.btn--s1{color:#f4f5f8;background:#14161d;border-color:#14161d}
.btn--s2{color:#f4f5f8;background:#272b36;border-color:#272b36}
.btn--s3{color:#f4f5f8;background:#4d5364;border-color:#4d5364}
.btn--s4{color:#14161d;background:#a9afbe;border-color:#a9afbe}
.btn--s5{color:#14161d;background:#e6e8ee;border-color:#cfd3dd}
.btn--s1:hover:not(:disabled){filter:brightness(1.3)}
.btn--s2:hover:not(:disabled){filter:brightness(1.3)}
.btn--s3:hover:not(:disabled){filter:brightness(1.25)}
.btn--s4:hover:not(:disabled){filter:brightness(1.06)}
.btn--s5:hover:not(:disabled){filter:brightness(.97)}
.btn--ghost{
  color:var(--ink);
  background:transparent;
  border-color:var(--line-strong);
}
.btn--ghost:hover:not(:disabled){background:var(--surface);border-color:var(--ink)}
.btn--link{
  padding-inline:8px;
  color:var(--ink-2);
  background:transparent;
  border-bottom:1px solid var(--line-strong);
  border-radius:0;
}
.btn--link:hover:not(:disabled){color:var(--accent);border-bottom-color:var(--accent)}
.btn:disabled{opacity:.42;cursor:not-allowed}
.tip{
  margin:30px 0 0;
  text-align:center;
  font-size:12px;
  color:var(--ink-3);
}`,
        js: `/* 点击反馈：短暂反色 */
(function () {
  document.querySelectorAll('.btn').forEach(function (btn) {
    if (btn.disabled) { return; }
    btn.addEventListener('click', function () {
      var original = btn.style.filter;
      btn.style.filter = 'invert(.88)';
      setTimeout(function () { btn.style.filter = original; }, 160);
    });
  });
})();`
      }
    },
    {
      id: 'ui_mono_button_2',
      name: '单色 · 方形图标按钮',
      description: '统一尺寸的方形线性图标按钮，含选中与禁用状态',
      category: 'button',
      subCategoryId: 'sc_b_icon',
      tags: ['mono', 'button', 'icon', 'toolbar'],
      files: {
        html: `<!DOCTYPE html>
<html lang="zh-CN">
<head>
<meta charset="UTF-8" />
<meta name="viewport" content="width=device-width, initial-scale=1.0" />
<title>方形图标按钮 · Monochromatic</title>
<link rel="stylesheet" href="./style.css" />
</head>
<body>
<main class="stage">
  <header class="stage__head">
    <h1>工具栏</h1>
    <p>44 × 44 的方形图标按钮，选中态以底色区分。</p>
  </header>

  <div class="toolbar">
    <button class="icon is-on" type="button" aria-label="选择">
      <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M5 3 19 12l-6 1.5L10 19z" /></svg>
    </button>
    <button class="icon" type="button" aria-label="移动">
      <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 3v18M3 12h18" /><path d="m9 6 3-3 3 3M9 18l3 3 3-3M6 9l-3 3 3 3M18 9l3 3-3 3" /></svg>
    </button>
    <button class="icon" type="button" aria-label="缩放">
      <svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="10.5" cy="10.5" r="6.5" /><path d="m15.5 15.5 4.5 4.5M8 10.5h5M10.5 8v5" /></svg>
    </button>
    <span class="toolbar__sep" aria-hidden="true"></span>
    <button class="icon" type="button" aria-label="撤销">
      <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M9 7 4 12l5 5" /><path d="M4 12h9a6 6 0 0 1 0 12h-1" /></svg>
    </button>
    <button class="icon" type="button" aria-label="删除">
      <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M4 7h16M9 7V5h6v2M6 7l1 13h10l1-13" /></svg>
    </button>
    <button class="icon" type="button" aria-label="锁定" disabled>
      <svg viewBox="0 0 24 24" aria-hidden="true"><rect x="5" y="10" width="14" height="10" rx="2" /><path d="M8 10V7a4 4 0 0 1 8 0v3" /></svg>
    </button>
  </div>
</main>

<script src="./script.js"></script>
</body>
</html>`,
        css: `:root{
  --paper:#f7f8fb;
  --surface:#ffffff;
  --line:#e4e7ee;
  --line-strong:#cbd0db;
  --ink:#16181f;
  --ink-2:#4b515f;
  --ink-3:#8a91a0;
  --accent:#3b47c9;
  --accent-soft:#eceefa;
  --sans:-apple-system,"Segoe UI","PingFang SC","Microsoft YaHei",sans-serif;
  --mono:ui-monospace,"Cascadia Code",Consolas,monospace;
}
*{box-sizing:border-box}
body{
  margin:0;
  min-height:100vh;
  display:grid;
  place-items:center;
  padding:48px 16px;
  background:var(--paper);
  color:var(--ink);
  font-family:var(--sans);
  -webkit-font-smoothing:antialiased;
}
.stage{width:min(520px,100%)}
.stage__head{text-align:center;margin-bottom:30px}
.stage__head h1{margin:0 0 10px;font-size:24px;font-weight:700}
.stage__head p{margin:0;font-size:14px;color:var(--ink-3)}
.toolbar{
  display:inline-flex;
  align-items:center;
  gap:6px;
  padding:8px;
  background:var(--surface);
  border:1px solid var(--line);
  border-radius:6px;
}
.toolbar__sep{width:1px;height:24px;margin:0 6px;background:var(--line)}
.icon{
  width:44px;
  height:44px;
  display:grid;
  place-items:center;
  color:var(--ink-2);
  background:transparent;
  border:1px solid transparent;
  border-radius:4px;
  cursor:pointer;
  transition:background .15s ease,color .15s ease,border-color .15s ease;
}
.icon svg{width:20px;height:20px;fill:none;stroke:currentColor;stroke-width:1.7;stroke-linecap:round;stroke-linejoin:round}
.icon:hover:not(:disabled){background:var(--paper);color:var(--ink)}
.icon.is-on{
  color:var(--accent);
  background:var(--accent-soft);
  border-color:#d9ddf6;
}
.icon:disabled{color:#c2c7d2;cursor:not-allowed}`,
        js: `/* 单选式图标按钮 */
(function () {
  var buttons = document.querySelectorAll('.icon');
  buttons.forEach(function (btn) {
    if (btn.disabled) { return; }
    btn.addEventListener('click', function () {
      buttons.forEach(function (b) { b.classList.remove('is-on'); });
      btn.classList.add('is-on');
    });
  });
})();`
      }
    },
    {
      id: 'ui_mono_button_3',
      name: '单色 · 分段控件',
      description: '可横向滑动的分段选择器，用于视图切换',
      category: 'button',
      subCategoryId: 'sc_b_control',
      tags: ['mono', 'button', 'segmented', 'control'],
      files: {
        html: `<!DOCTYPE html>
<html lang="zh-CN">
<head>
<meta charset="UTF-8" />
<meta name="viewport" content="width=device-width, initial-scale=1.0" />
<title>分段控件 · Monochromatic</title>
<link rel="stylesheet" href="./style.css" />
</head>
<body>
<main class="stage">
  <header class="stage__head">
    <h1>分段控件</h1>
    <p>滑块跟随选中项移动，键盘左右方向键亦可切换。</p>
  </header>

  <div class="seg" id="seg">
    <span class="seg__thumb" id="thumb" aria-hidden="true"></span>
    <button class="seg__item is-on" type="button" data-index="0">列表</button>
    <button class="seg__item" type="button" data-index="1">网格</button>
    <button class="seg__item" type="button" data-index="2">看板</button>
    <button class="seg__item" type="button" data-index="3">日历</button>
  </div>

  <p class="tip" id="tip">当前视图：列表</p>
</main>

<script src="./script.js"></script>
</body>
</html>`,
        css: `:root{
  --paper:#f7f8fb;
  --surface:#ffffff;
  --line:#e4e7ee;
  --line-strong:#cbd0db;
  --ink:#16181f;
  --ink-2:#4b515f;
  --ink-3:#8a91a0;
  --accent:#3b47c9;
  --sans:-apple-system,"Segoe UI","PingFang SC","Microsoft YaHei",sans-serif;
  --mono:ui-monospace,"Cascadia Code",Consolas,monospace;
}
*{box-sizing:border-box}
body{
  margin:0;
  min-height:100vh;
  display:grid;
  place-items:center;
  padding:48px 16px;
  background:var(--paper);
  color:var(--ink);
  font-family:var(--sans);
  -webkit-font-smoothing:antialiased;
}
.stage{width:min(560px,100%)}
.stage__head{text-align:center;margin-bottom:30px}
.stage__head h1{margin:0 0 10px;font-size:24px;font-weight:700}
.stage__head p{margin:0;font-size:14px;color:var(--ink-3)}
.seg{
  position:relative;
  display:grid;
  grid-template-columns:repeat(4,1fr);
  gap:0;
  padding:4px;
  background:#eef0f5;
  border:1px solid var(--line);
  border-radius:6px;
}
.seg__thumb{
  position:absolute;
  top:4px;
  bottom:4px;
  left:4px;
  width:calc((100% - 8px) / 4);
  background:var(--surface);
  border:1px solid var(--line-strong);
  border-radius:4px;
  box-shadow:0 1px 2px rgba(22,24,31,.06);
  transition:transform .18s ease;
}
.seg__item{
  position:relative;
  z-index:1;
  height:36px;
  font-family:inherit;
  font-size:14px;
  color:var(--ink-3);
  background:transparent;
  border:0;
  cursor:pointer;
  transition:color .15s ease;
}
.seg__item:hover{color:var(--ink-2)}
.seg__item.is-on{color:var(--ink);font-weight:600}
.tip{
  margin:26px 0 0;
  text-align:center;
  font-size:13px;
  color:var(--ink-3);
}`,
        js: `/* 分段切换：滑块位移 + 文字提示 */
(function () {
  var seg = document.getElementById('seg');
  var thumb = document.getElementById('thumb');
  var tip = document.getElementById('tip');
  var items = Array.prototype.slice.call(seg.querySelectorAll('.seg__item'));

  function select(index) {
    items.forEach(function (item, i) {
      item.classList.toggle('is-on', i === index);
    });
    thumb.style.transform = 'translateX(' + index * 100 + '%)';
    tip.textContent = '当前视图：' + items[index].textContent.trim();
  }

  items.forEach(function (item, index) {
    item.addEventListener('click', function () { select(index); });
  });

  seg.addEventListener('keydown', function (event) {
    if (event.key !== 'ArrowRight' && event.key !== 'ArrowLeft') { return; }
    var current = items.findIndex(function (item) { return item.classList.contains('is-on'); });
    var next = event.key === 'ArrowRight'
      ? (current + 1) % items.length
      : (current - 1 + items.length) % items.length;
    event.preventDefault();
    select(next);
  });
})();`
      }
    }
  ]
}
