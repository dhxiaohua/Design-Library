import type { DesignDraft } from './types'

/**
 * 有机 Organic
 * 视觉规则：不规则 blob 轮廓、多值圆角与泥土植物色系，把颗粒纹理、手绘曲线与缓慢留白当作排版的一部分。
 */
export function organicDrafts(): DesignDraft[] {
  return [
    {
      id: 'ui_organic_page_1',
      name: '有机 · 苔野农场',
      description: '自然农场品牌落地页，hero 区用 CSS blob 形状做有机分割，下方是圆润的作物清单与三条品牌主张。',
      category: 'page',
      subCategoryId: 'sc_p_landing',
      tags: ['organic', 'page', 'farm', 'landing'],
      files: {
        html: `<!DOCTYPE html>
<html lang="zh-CN">
<head>
<meta charset="UTF-8" />
<meta name="viewport" content="width=device-width, initial-scale=1.0" />
<title>苔野农场 · 有机</title>
<link rel="stylesheet" href="./style.css" />
</head>
<body>
<div class="grain" aria-hidden="true"></div>

<header class="nav">
  <span class="nav__brand">苔野农场</span>
  <nav class="nav__links">
    <a class="nav__link is-on" href="#">农场</a>
    <a class="nav__link" href="#">时令箱</a>
    <a class="nav__link" href="#">关于我们</a>
  </nav>
  <button class="nav__cta" id="visit" type="button">预约参观</button>
</header>

<main>
  <section class="hero">
    <div class="hero__copy">
      <span class="hero__eyebrow">第 7 季 · 土壤休耕轮作</span>
      <h1 class="hero__title">把土地<br />还给土地</h1>
      <p class="hero__text">
        苔野是一座建在溪谷边的小农场。我们不用除草剂，不催熟果子，
        只做一件事：让土壤慢慢恢复它该有的样子，再把收成分给你。
      </p>
      <div class="hero__actions">
        <button class="btn btn--solid" id="box" type="button">订一箱本季蔬菜</button>
        <button class="btn btn--ghost" id="tour" type="button">看看农场</button>
      </div>
      <p class="hero__note">本周已有 <strong id="count">128</strong> 户人家订走蔬菜箱</p>
    </div>

    <div class="hero__shape" aria-hidden="true">
      <span class="hero__blob"></span>
      <span class="hero__leaf"></span>
      <svg class="hero__vein" viewBox="0 0 200 200">
        <path d="M34 178 C68 136 88 92 96 26" />
        <path d="M60 142 C86 138 106 128 120 110" />
        <path d="M78 104 C100 102 118 92 130 76" />
      </svg>
    </div>
  </section>

  <section class="crops">
    <header class="crops__head">
      <h2 class="crops__title">这一垄种了什么</h2>
      <span class="crops__hint">晨间记录 · 12 月 12 日</span>
    </header>
    <ul class="crops__list">
      <li class="crop">
        <span class="crop__mark crop__mark--a" aria-hidden="true"></span>
        <span class="crop__name">羽衣甘蓝</span>
        <span class="crop__desc">霜打过才甜，采下来两小时内装箱</span>
      </li>
      <li class="crop">
        <span class="crop__mark crop__mark--b" aria-hidden="true"></span>
        <span class="crop__name">粉番茄</span>
        <span class="crop__desc">藤上自然红，不用乙烯催熟</span>
      </li>
      <li class="crop">
        <span class="crop__mark crop__mark--c" aria-hidden="true"></span>
        <span class="crop__name">贝贝南瓜</span>
        <span class="crop__desc">单株只留两颗，糖分攒得足</span>
      </li>
      <li class="crop">
        <span class="crop__mark crop__mark--d" aria-hidden="true"></span>
        <span class="crop__name">紫甘蓝</span>
        <span class="crop__desc">与芥蓝轮作，根部留给了下一茬</span>
      </li>
    </ul>
  </section>

  <section class="values">
    <article class="value value--moss">
      <h3 class="value__title">不催熟</h3>
      <p class="value__text">果子什么时候红，就什么时候摘。装箱那天会告诉你它是在第几天熟的。</p>
    </article>
    <article class="value value--clay">
      <h3 class="value__title">不精算</h3>
      <p class="value__text">一周的收成装满多少算多少，多出来的部分留给下一户，不做凑数。</p>
    </article>
    <article class="value value--mist">
      <h3 class="value__title">不快递</h3>
      <p class="value__text">周三清晨我们自己送到镇上驿站，来不及的下一周再送，不扔、不补。</p>
    </article>
  </section>
</main>

<footer class="foot">
  <span>苔野农场 · 溪谷路 12 号</span>
  <span>每周三发货 · 雨雪顺延</span>
</footer>

<script src="./script.js"></script>
</body>
</html>`,
        css: `:root{
  --paper:#f3ecdd;
  --paper-2:#e8dfc9;
  --surface:#fbf7ec;
  --ink:#2f3a2c;
  --ink-2:#58634f;
  --ink-3:#8b9180;
  --moss:#5d7a4d;
  --moss-deep:#3d5734;
  --clay:#c0764f;
  --oat:#e3d6b8;
  --ochre:#c9983f;
  --mist:#8aa5ae;
  --line:#d9cfb6;
  --sans:-apple-system,"Segoe UI","PingFang SC","Microsoft YaHei",sans-serif;
  --mono:ui-monospace,"Cascadia Code",Consolas,monospace;
}
*{box-sizing:border-box}
body{
  margin:0;
  background:var(--paper);
  color:var(--ink);
  font-family:var(--sans);
  font-size:16px;
  line-height:1.8;
  -webkit-font-smoothing:antialiased;
}
.grain{
  position:fixed;
  inset:0;
  z-index:9;
  pointer-events:none;
  opacity:.55;
  background-image:radial-gradient(rgba(47,58,44,.10) 1px,transparent 1px);
  background-size:5px 5px;
  mix-blend-mode:multiply;
}
.nav{
  display:flex;
  align-items:center;
  gap:28px;
  padding:20px 40px;
}
.nav__brand{font-size:17px;font-weight:700;letter-spacing:.1em}
.nav__links{display:flex;gap:22px;font-size:14px}
.nav__link{color:var(--ink-2);text-decoration:none}
.nav__link:hover{color:var(--ink)}
.nav__link.is-on{color:var(--moss-deep);font-weight:600}
.nav__cta{
  margin-left:auto;
  padding:9px 20px;
  font-family:inherit;
  font-size:13px;
  color:var(--surface);
  background:var(--moss-deep);
  border:0;
  border-radius:999px;
  cursor:pointer;
  transition:background .18s ease;
}
.nav__cta.is-on{background:var(--clay)}
.hero{
  display:grid;
  grid-template-columns:minmax(0,1fr) minmax(0,.9fr);
  align-items:center;
  gap:60px;
  max-width:1120px;
  margin:0 auto;
  padding:54px 40px 96px;
}
.hero__eyebrow{
  display:inline-block;
  padding:5px 16px;
  font-size:12px;
  letter-spacing:.14em;
  color:var(--moss-deep);
  background:var(--oat);
  border-radius:60% 40% 55% 45% / 45% 55% 45% 55%;
}
.hero__title{margin:26px 0 20px;font-size:clamp(44px,6vw,76px);line-height:1.08;font-weight:700;letter-spacing:-.02em}
.hero__text{max-width:30em;margin:0;font-size:17px;line-height:1.9;color:var(--ink-2)}
.hero__actions{display:flex;flex-wrap:wrap;gap:14px;margin-top:34px}
.btn{
  padding:13px 26px;
  font-family:inherit;
  font-size:15px;
  font-weight:600;
  border:1px solid transparent;
  border-radius:999px;
  cursor:pointer;
  transition:transform .12s ease,background .18s ease,color .18s ease;
}
.btn:active{transform:translateY(1px)}
.btn--solid{color:var(--surface);background:var(--moss-deep)}
.btn--solid:hover{background:var(--moss)}
.btn--ghost{color:var(--moss-deep);background:transparent;border-color:var(--moss)}
.btn--ghost:hover{background:rgba(93,122,77,.12)}
.hero__note{margin:26px 0 0;font-size:14px;color:var(--ink-3)}
.hero__note strong{font-family:var(--mono);font-size:16px;color:var(--clay)}
.hero__shape{position:relative;aspect-ratio:1/1;min-height:340px}
.hero__blob{
  position:absolute;
  inset:0;
  background:
    radial-gradient(86% 74% at 26% 16%,rgba(228,236,206,.55),transparent 62%),
    linear-gradient(152deg,var(--moss) 0%,var(--moss-deep) 78%);
  border-radius:62% 38% 47% 53% / 45% 56% 44% 55%;
}
.hero__leaf{
  position:absolute;
  right:-12px;
  bottom:4%;
  width:42%;
  aspect-ratio:1;
  background:linear-gradient(158deg,var(--ochre),var(--clay));
  border-radius:72% 28% 60% 40% / 38% 62% 40% 60%;
}
.hero__vein{position:absolute;inset:6%;fill:none;stroke:rgba(251,247,236,.5);stroke-width:1.4;stroke-linecap:round}
.crops{max-width:1120px;margin:0 auto;padding:0 40px 84px}
.crops__head{display:flex;align-items:baseline;justify-content:space-between;gap:20px;margin-bottom:28px}
.crops__title{margin:0;font-size:24px;font-weight:700}
.crops__hint{font-family:var(--mono);font-size:12px;color:var(--ink-3)}
.crops__list{
  display:grid;
  grid-template-columns:repeat(auto-fit,minmax(230px,1fr));
  gap:18px;
  list-style:none;
  margin:0;
  padding:0;
}
.crop{
  display:flex;
  flex-direction:column;
  gap:12px;
  padding:24px 24px 26px;
  background:var(--surface);
  border:1px solid var(--line);
  border-radius:44px 22px 40px 26px / 26px 40px 24px 42px;
}
.crop__mark{width:46px;height:46px;background:var(--moss)}
.crop__mark--a{border-radius:70% 30% 55% 45% / 45% 55% 45% 55%}
.crop__mark--b{background:var(--clay);border-radius:30% 70% 45% 55% / 55% 45% 60% 40%}
.crop__mark--c{background:var(--ochre);border-radius:58% 42% 66% 34% / 40% 60% 40% 60%}
.crop__mark--d{background:var(--mist);border-radius:45% 55% 35% 65% / 60% 40% 60% 40%}
.crop__name{font-size:18px;font-weight:700}
.crop__desc{font-size:14px;line-height:1.8;color:var(--ink-3)}
.values{
  display:grid;
  grid-template-columns:repeat(auto-fit,minmax(260px,1fr));
  gap:20px;
  max-width:1120px;
  margin:0 auto;
  padding:0 40px 96px;
}
.value{
  padding:30px 28px 32px;
  color:var(--surface);
  border-radius:52px 30px 46px 32px / 34px 50px 32px 48px;
}
.value--moss{background:linear-gradient(150deg,var(--moss),var(--moss-deep))}
.value--clay{background:linear-gradient(150deg,var(--clay),#9c5c3d)}
.value--mist{background:linear-gradient(150deg,var(--mist),#5d7f8c)}
.value__title{margin:0 0 12px;font-size:20px;font-weight:700}
.value__text{margin:0;font-size:14px;line-height:1.9;opacity:.86}
.foot{
  display:flex;
  justify-content:space-between;
  gap:16px;
  max-width:1120px;
  margin:0 auto;
  padding:26px 40px 46px;
  border-top:1px solid var(--line);
  font-size:13px;
  color:var(--ink-3);
}
@media (max-width:860px){
  .nav{padding:16px 20px;gap:16px}
  .nav__links{display:none}
  .hero{grid-template-columns:minmax(0,1fr);gap:40px;padding:34px 20px 72px}
  .hero__shape{min-height:280px}
  .crops,.values{padding-left:20px;padding-right:20px}
  .foot{padding:22px 20px 36px;flex-direction:column}
}`,
        js: `/* 农场落地页：预订计数与到访登记反馈 */
(function () {
  var countEl = document.getElementById('count');
  var note = document.querySelector('.hero__note');
  var box = document.getElementById('box');
  var visit = document.getElementById('visit');
  var tour = document.getElementById('tour');
  var total = 128;

  function bump() {
    total += 1;
    countEl.textContent = String(total);
  }

  box.addEventListener('click', function () {
    bump();
    box.textContent = '已加入本季蔬菜箱';
    note.innerHTML = '订好了 · 第 ' + total + ' 户，周三随箱附上农场地图';
  });

  function toggleVisit() {
    var on = visit.classList.toggle('is-on');
    visit.textContent = on ? '已记下你的到访' : '预约参观';
    tour.textContent = on ? '到访已登记（本周六上午）' : '看看农场';
  }

  visit.addEventListener('click', toggleVisit);
  tour.addEventListener('click', toggleVisit);
})();`
      }
    },
    {
      id: 'ui_organic_page_2',
      name: '有机 · 植物图鉴',
      description: '长文科普阅读页，行宽控制在 62 字符内，引用块做成叶子形状的色块，顶部有阅读进度与正文字号调节。',
      category: 'page',
      subCategoryId: 'sc_p_content',
      tags: ['organic', 'page', 'botany', 'reading'],
      files: {
        html: `<!DOCTYPE html>
<html lang="zh-CN">
<head>
<meta charset="UTF-8" />
<meta name="viewport" content="width=device-width, initial-scale=1.0" />
<title>植物图鉴 · 有机</title>
<link rel="stylesheet" href="./style.css" />
</head>
<body>
<div class="progress" aria-hidden="true"><span class="progress__bar" id="progress"></span></div>
<div class="grain" aria-hidden="true"></div>

<header class="nav">
  <span class="nav__brand">苔野图鉴</span>
  <nav class="nav__links">
    <a class="nav__link is-on" href="#">物种</a>
    <a class="nav__link" href="#">栽培</a>
    <a class="nav__link" href="#">笔记</a>
  </nav>
  <button class="nav__size" id="size" type="button">字号 17px</button>
</header>

<main class="wrap">
  <article class="doc" id="doc">
    <header class="doc__head">
      <span class="doc__eyebrow">卷三 · 十字花科</span>
      <h1 class="doc__title">羽衣甘蓝：被霜磨过的甜</h1>
      <p class="doc__lead">
        它不甜，是因为我们把它种得太暖了。甘蓝要在零下的夜里待够七个晚上，
        叶片里的糖才肯从淀粉里走出来。
      </p>
      <div class="doc__meta">
        <span>2026-12-10</span>
        <span>阅读约 9 分钟</span>
        <span>林岸</span>
      </div>
    </header>

    <figure class="plate">
      <svg class="plate__art" viewBox="0 0 320 200" aria-label="羽衣甘蓝叶脉结构示意">
        <path class="plate__leaf" d="M160 18 C242 44 270 104 244 152 C222 190 176 186 146 158 C104 118 96 60 160 18 Z" />
        <path class="plate__vein" d="M160 22 C158 70 160 122 168 170" />
        <path class="plate__vein" d="M160 60 C188 60 210 56 230 44" />
        <path class="plate__vein" d="M160 94 C190 94 214 88 236 76" />
        <path class="plate__vein" d="M160 126 C186 128 204 122 218 112" />
      </svg>
      <figcaption class="plate__caption">图 1 · 主脉先分两侧，再各自分叉，叶缘始终留一圈空白</figcaption>
    </figure>

    <section class="doc__section" id="s1">
      <h2>为什么霜是甜的</h2>
      <p>
        低温会让细胞里的淀粉分解成可溶糖，这是植物自带的防冻手段。
        甜味不是为了取悦我们，而是为了让叶肉在结冰时不容易被冻穿。
        换句话说，你在菜市场尝到的那一点甜，是它替自己扛过严寒的证据。
      </p>
      <blockquote class="leafquote">
        霜降之后的第十天，甘蓝才真正开始变甜；提前一周采收，它只是棵菜。
      </blockquote>
    </section>

    <section class="doc__section" id="s2">
      <h2>一垄地的轮作</h2>
      <p>
        十字花科的根系会留在土里，把下一茬同科的菜养得很瘦。
        所以苔野把甘蓝与豆科轮作四年一轮，让豆根把氮留在原地，
        等甘蓝回来时刚好有现成的力气可用。
      </p>
      <p>
        这套节奏不追求产量。它只保证同一块地在十年里仍然是同一块地，
        而不是换了一批又一批的土壤。
      </p>
    </section>

    <section class="doc__section" id="s3">
      <h2>怎么挑</h2>
      <p>
        看叶片边缘有没有霜打过留下的褐斑，看梗是否脆断而不是弯折，
        再看根那一圈是不是还带土。带土的甘蓝在冰箱里能放七天，
        洗得太干净的那种，两天就开始发黑。
      </p>
    </section>
  </article>

  <aside class="side" aria-label="文章目录">
    <span class="side__label">本页</span>
    <ol class="side__list">
      <li><a class="is-on" href="#s1">为什么霜是甜的</a></li>
      <li><a href="#s2">一垄地的轮作</a></li>
      <li><a href="#s3">怎么挑</a></li>
    </ol>
    <span class="side__note">本页共 2,140 字</span>
  </aside>
</main>

<script src="./script.js"></script>
</body>
</html>`,
        css: `:root{
  --paper:#f5efe1;
  --paper-2:#ebe2cd;
  --surface:#fdf9f0;
  --ink:#2f3a2c;
  --ink-2:#58634f;
  --ink-3:#8b9180;
  --moss:#5d7a4d;
  --moss-deep:#3d5734;
  --clay:#c0764f;
  --oat:#e5d8ba;
  --ochre:#c9983f;
  --line:#dcd2ba;
  --sans:-apple-system,"Segoe UI","PingFang SC","Microsoft YaHei",sans-serif;
  --mono:ui-monospace,"Cascadia Code",Consolas,monospace;
}
*{box-sizing:border-box}
body{
  margin:0;
  background:var(--paper);
  color:var(--ink);
  font-family:var(--sans);
  font-size:16px;
  line-height:1.8;
  -webkit-font-smoothing:antialiased;
}
.grain{
  position:fixed;
  inset:0;
  z-index:9;
  pointer-events:none;
  opacity:.5;
  background-image:radial-gradient(rgba(47,58,44,.09) 1px,transparent 1px);
  background-size:5px 5px;
  mix-blend-mode:multiply;
}
.progress{position:fixed;left:0;right:0;top:0;height:3px;z-index:20;background:var(--paper-2)}
.progress__bar{display:block;height:100%;width:0;background:linear-gradient(90deg,var(--moss),var(--ochre));transition:width .12s linear}
.nav{
  display:flex;
  align-items:center;
  gap:28px;
  padding:22px 40px;
}
.nav__brand{font-size:17px;font-weight:700;letter-spacing:.1em}
.nav__links{display:flex;gap:22px;font-size:14px}
.nav__link{color:var(--ink-2);text-decoration:none}
.nav__link.is-on{color:var(--moss-deep);font-weight:600}
.nav__size{
  margin-left:auto;
  padding:8px 18px;
  font-family:var(--mono);
  font-size:12px;
  color:var(--ink-2);
  background:var(--surface);
  border:1px solid var(--line);
  border-radius:999px;
  cursor:pointer;
}
.nav__size:hover{border-color:var(--moss);color:var(--moss-deep)}
.wrap{
  display:grid;
  grid-template-columns:minmax(0,1fr) 180px;
  gap:56px;
  max-width:1000px;
  margin:0 auto;
  padding:40px 40px 110px;
}
.doc{min-width:0;font-size:17px;line-height:1.8}
.doc__head{padding-bottom:34px;border-bottom:1px solid var(--line)}
.doc__eyebrow{font-size:12px;letter-spacing:.18em;color:var(--clay)}
.doc__title{margin:16px 0 18px;font-size:clamp(30px,4.4vw,44px);line-height:1.25;font-weight:700;letter-spacing:-.01em}
.doc__lead{margin:0;max-width:66ch;font-size:19px;line-height:1.85;color:var(--ink-2)}
.doc__meta{display:flex;flex-wrap:wrap;gap:20px;margin-top:26px;font-family:var(--mono);font-size:12px;color:var(--ink-3)}
.plate{margin:40px 0 12px;padding:22px 22px 18px;background:var(--surface);border:1px solid var(--line);border-radius:46px 26px 42px 28px / 28px 42px 26px 44px}
.plate__art{display:block;width:100%;height:auto}
.plate__leaf{fill:rgba(93,122,77,.22);stroke:var(--moss);stroke-width:1.6}
.plate__vein{fill:none;stroke:var(--moss);stroke-width:1.2;stroke-linecap:round;opacity:.8}
.plate__caption{margin-top:12px;font-size:13px;color:var(--ink-3)}
.doc__section{padding-top:44px}
.doc__section h2{margin:0 0 18px;font-size:24px;font-weight:700;letter-spacing:-.01em}
.doc__section p{margin:0 0 20px;max-width:66ch;color:var(--ink-2)}
.leafquote{
  margin:34px 0;
  padding:28px 32px;
  background:var(--oat);
  border-radius:48% 14% 44% 16% / 18% 42% 24% 40%;
  font-size:18px;
  line-height:1.85;
  color:var(--ink);
}
.side{position:sticky;top:36px;align-self:start;display:flex;flex-direction:column;gap:14px}
.side__label{font-size:11px;letter-spacing:.2em;color:var(--ink-3)}
.side__list{margin:0;padding:0;list-style:none;counter-reset:side}
.side__list li{counter-increment:side}
.side__list a{
  display:block;
  padding:7px 0 7px 24px;
  font-size:13px;
  line-height:1.6;
  color:var(--ink-3);
  text-decoration:none;
  border-left:1px solid var(--line);
}
.side__list a::before{content:"0" counter(side);margin-right:8px;font-family:var(--mono);font-size:11px;color:var(--line)}
.side__list a:hover{color:var(--ink)}
.side__list a.is-on{color:var(--moss-deep);border-left:2px solid var(--moss);font-weight:600}
.side__note{font-family:var(--mono);font-size:11px;color:var(--ink-3)}
@media (max-width:860px){
  .nav{padding:16px 20px;gap:14px}
  .nav__links{display:none}
  .wrap{grid-template-columns:minmax(0,1fr);gap:34px;padding:28px 20px 76px}
  .side{position:static}
  .leafquote{border-radius:40px 18px 36px 20px / 20px 34px 22px 30px;padding:24px}
}`,
        js: `/* 图鉴长文：阅读进度条与正文字号切换 */
(function () {
  var bar = document.getElementById('progress');
  var doc = document.getElementById('doc');
  var sizeBtn = document.getElementById('size');
  var sizes = ['17px', '18px', '19.5px'];
  var index = 0;

  function sync() {
    var height = doc.offsetHeight - window.innerHeight * 0.6;
    var ratio = Math.min(1, Math.max(0, (window.scrollY + 60) / height));
    bar.style.width = (ratio * 100).toFixed(1) + '%';
  }

  window.addEventListener('scroll', sync, { passive: true });
  sync();

  sizeBtn.addEventListener('click', function () {
    index = (index + 1) % sizes.length;
    doc.style.fontSize = sizes[index];
    sizeBtn.textContent = '字号 ' + sizes[index];
  });
})();`
      }
    },
    {
      id: 'ui_organic_page_3',
      name: '有机 · 生长记录',
      description: '健康追踪应用界面，SVG 环形进度显示目标完成度，日周月胶囊切换会同步更新进度、步数与饮水等指标。',
      category: 'page',
      subCategoryId: 'sc_p_app',
      tags: ['organic', 'page', 'health', 'dashboard'],
      files: {
        html: `<!DOCTYPE html>
<html lang="zh-CN">
<head>
<meta charset="UTF-8" />
<meta name="viewport" content="width=device-width, initial-scale=1.0" />
<title>生长记录 · 有机</title>
<link rel="stylesheet" href="./style.css" />
</head>
<body>
<div class="grain" aria-hidden="true"></div>

<header class="nav">
  <span class="nav__brand">生长记录</span>
  <span class="nav__date">12 月 12 日 · 星期六</span>
</header>

<main class="wrap">
  <section class="hero">
    <div class="hero__ring">
      <svg class="ring" viewBox="0 0 160 160" aria-label="目标完成度环形图">
        <circle class="ring__track" cx="80" cy="80" r="66" />
        <circle class="ring__bar" id="ringBar" cx="80" cy="80" r="66" />
      </svg>
      <div class="hero__center">
        <strong class="hero__percent" id="percent">78<em>%</em></strong>
        <span class="hero__caption" id="caption">今日目标完成 78%</span>
      </div>
    </div>

    <div class="hero__side">
      <h1 class="hero__title">今天也慢慢走</h1>
      <p class="hero__text">
        不追求一次走完一万步。把今天拆成几段，每段之间坐下来喝口水，
        这就是这套记录法想说的全部。
      </p>
      <div class="seg" id="seg">
        <span class="seg__thumb" id="thumb" aria-hidden="true"></span>
        <button class="seg__item is-on" type="button" data-key="day">日</button>
        <button class="seg__item" type="button" data-key="week">周</button>
        <button class="seg__item" type="button" data-key="month">月</button>
      </div>
    </div>
  </section>

  <section class="metrics">
    <article class="metric">
      <span class="metric__label">步行</span>
      <strong class="metric__value" id="mSteps">6,820 步</strong>
      <span class="metric__hint">约 4.9 公里</span>
    </article>
    <article class="metric">
      <span class="metric__label">睡眠</span>
      <strong class="metric__value" id="mSleep">7 小时 12 分</strong>
      <span class="metric__hint">深睡 1 小时 40 分</span>
    </article>
    <article class="metric">
      <span class="metric__label">饮水</span>
      <strong class="metric__value" id="mWater">1.6 L</strong>
      <span class="metric__hint">建议 2.0 L</span>
    </article>
  </section>

  <section class="log">
    <header class="log__head">
      <h2 class="log__title">今日记录</h2>
      <span class="log__hint" id="logHint">共 3 条</span>
    </header>
    <ul class="log__list" id="logList">
      <li class="entry">
        <span class="entry__time">07:20</span>
        <span class="entry__what">沿溪谷慢走</span>
        <span class="entry__tag">步行</span>
      </li>
      <li class="entry">
        <span class="entry__time">12:40</span>
        <span class="entry__what">午间小睡</span>
        <span class="entry__tag">睡眠</span>
      </li>
      <li class="entry">
        <span class="entry__time">18:05</span>
        <span class="entry__what">田埂散步</span>
        <span class="entry__tag">步行</span>
      </li>
    </ul>
    <p class="log__empty" id="logEmpty" hidden>这个区间还没有记录，去走两步吧</p>
  </section>
</main>

<script src="./script.js"></script>
</body>
</html>`,
        css: `:root{
  --paper:#f2eee0;
  --paper-2:#e6e0cb;
  --surface:#fdfaf2;
  --ink:#2f3a2c;
  --ink-2:#58634f;
  --ink-3:#8b9180;
  --moss:#5d7a4d;
  --moss-deep:#3d5734;
  --clay:#c0764f;
  --oat:#e5d8ba;
  --ochre:#c9983f;
  --mist:#8aa5ae;
  --line:#dbd2bb;
  --sans:-apple-system,"Segoe UI","PingFang SC","Microsoft YaHei",sans-serif;
  --mono:ui-monospace,"Cascadia Code",Consolas,monospace;
}
*{box-sizing:border-box}
body{
  margin:0;
  min-height:100vh;
  background:var(--paper);
  color:var(--ink);
  font-family:var(--sans);
  font-size:16px;
  line-height:1.8;
  -webkit-font-smoothing:antialiased;
}
.grain{
  position:fixed;
  inset:0;
  z-index:9;
  pointer-events:none;
  opacity:.5;
  background-image:radial-gradient(rgba(47,58,44,.09) 1px,transparent 1px);
  background-size:5px 5px;
  mix-blend-mode:multiply;
}
.nav{
  display:flex;
  align-items:center;
  justify-content:space-between;
  gap:20px;
  padding:22px 40px;
}
.nav__brand{font-size:17px;font-weight:700;letter-spacing:.1em}
.nav__date{font-family:var(--mono);font-size:12px;color:var(--ink-3)}
.wrap{max-width:960px;margin:0 auto;padding:26px 40px 90px}
.hero{
  display:grid;
  grid-template-columns:260px minmax(0,1fr);
  align-items:center;
  gap:44px;
  padding:38px 40px 42px;
  background:var(--surface);
  border:1px solid var(--line);
  border-radius:56px 28px 50px 32px / 32px 50px 30px 54px;
}
.hero__ring{position:relative;width:220px;height:220px}
.ring{width:100%;height:100%;transform:rotate(-90deg)}
.ring__track{fill:none;stroke:var(--paper-2);stroke-width:14}
.ring__bar{fill:none;stroke:var(--moss);stroke-width:14;stroke-linecap:round;transition:stroke-dashoffset .55s ease}
.hero__center{position:absolute;inset:0;display:grid;place-content:center;justify-items:center;text-align:center}
.hero__percent{font-family:var(--mono);font-size:40px;font-weight:600;line-height:1}
.hero__percent em{font-style:normal;font-size:16px;margin-left:2px;color:var(--ink-3)}
.hero__caption{margin-top:8px;font-size:12px;color:var(--ink-3)}
.hero__title{margin:0 0 12px;font-size:28px;font-weight:700;letter-spacing:-.01em}
.hero__text{margin:0;max-width:30em;font-size:15px;line-height:1.9;color:var(--ink-2)}
.seg{
  position:relative;
  display:grid;
  grid-template-columns:repeat(3,1fr);
  width:210px;
  margin-top:26px;
  padding:4px;
  background:var(--paper-2);
  border-radius:999px;
}
.seg__thumb{
  position:absolute;
  top:4px;bottom:4px;left:4px;
  width:calc((100% - 8px) / 3);
  background:var(--moss-deep);
  border-radius:999px;
  transition:transform .24s ease;
}
.seg__item{
  position:relative;
  z-index:1;
  height:34px;
  font-family:inherit;
  font-size:14px;
  color:var(--ink-2);
  background:transparent;
  border:0;
  cursor:pointer;
  transition:color .18s ease;
}
.seg__item.is-on{color:var(--surface);font-weight:600}
.metrics{
  display:grid;
  grid-template-columns:repeat(auto-fit,minmax(220px,1fr));
  gap:16px;
  margin-top:22px;
}
.metric{
  display:flex;
  flex-direction:column;
  gap:6px;
  padding:24px 26px 26px;
  background:var(--surface);
  border:1px solid var(--line);
  border-radius:38px 20px 36px 22px / 22px 36px 20px 38px;
}
.metric__label{font-size:12px;letter-spacing:.14em;color:var(--ink-3)}
.metric__value{font-family:var(--mono);font-size:22px;font-weight:600}
.metric__hint{font-size:13px;color:var(--ink-3)}
.log{margin-top:44px}
.log__head{display:flex;align-items:baseline;justify-content:space-between;gap:16px;margin-bottom:18px}
.log__title{margin:0;font-size:22px;font-weight:700}
.log__hint{font-family:var(--mono);font-size:12px;color:var(--ink-3)}
.log__list{list-style:none;margin:0;padding:0}
.entry{
  display:grid;
  grid-template-columns:80px minmax(0,1fr) auto;
  align-items:center;
  gap:18px;
  padding:18px 24px;
  border-bottom:1px solid var(--line);
}
.entry:first-child{border-radius:26px 16px 0 0}
.entry:last-child{border-bottom:0;border-radius:0 0 16px 26px}
.entry__time{font-family:var(--mono);font-size:13px;color:var(--clay)}
.entry__what{font-size:16px}
.entry__tag{
  padding:3px 12px;
  font-size:12px;
  color:var(--moss-deep);
  background:var(--oat);
  border-radius:60% 40% 55% 45% / 45% 55% 45% 55%;
}
.log__empty{margin:18px 0 0;padding:34px;text-align:center;font-size:14px;color:var(--ink-3);background:var(--surface);border:1px dashed var(--line);border-radius:30px 18px 28px 20px}
@media (max-width:760px){
  .nav{padding:18px 20px}
  .wrap{padding:18px 20px 64px}
  .hero{grid-template-columns:minmax(0,1fr);gap:26px;padding:28px 24px 32px}
  .hero__ring{margin:0 auto}
  .entry{grid-template-columns:64px minmax(0,1fr);gap:12px;padding:15px 16px}
  .entry__tag{grid-column:2;justify-self:start}
}`,
        js: `/* 生长记录：周期切换驱动环形进度与指标刷新 */
(function () {
  var data = {
    day: { percent: 78, steps: '6,820 步', sleep: '7 小时 12 分', water: '1.6 L', logs: 3 },
    week: { percent: 62, steps: '38,400 步', sleep: '46 小时 05 分', water: '9.2 L', logs: 11 },
    month: { percent: 84, steps: '162,700 步', sleep: '188 小时 40 分', water: '41.5 L', logs: 26 }
  };

  var items = Array.prototype.slice.call(document.querySelectorAll('.seg__item'));
  var thumb = document.getElementById('thumb');
  var ringBar = document.getElementById('ringBar');
  var percentEl = document.getElementById('percent');
  var captionEl = document.getElementById('caption');
  var stepsEl = document.getElementById('mSteps');
  var sleepEl = document.getElementById('mSleep');
  var waterEl = document.getElementById('mWater');
  var logHint = document.getElementById('logHint');
  var logEmpty = document.getElementById('logEmpty');
  var entries = Array.prototype.slice.call(document.querySelectorAll('.entry'));
  var circle = 2 * Math.PI * 66;

  function render(key, index) {
    var item = data[key];
    items.forEach(function (el, i) { el.classList.toggle('is-on', i === index); });
    thumb.style.transform = 'translateX(' + index * 100 + '%)';
    ringBar.style.strokeDasharray = circle.toFixed(1);
    ringBar.style.strokeDashoffset = (circle * (1 - item.percent / 100)).toFixed(1);
    percentEl.innerHTML = item.percent + '<em>%</em>';
    captionEl.textContent = (key === 'day' ? '今日' : key === 'week' ? '本周' : '本月') + '目标完成 ' + item.percent + '%';
    stepsEl.textContent = item.steps;
    sleepEl.textContent = item.sleep;
    waterEl.textContent = item.water;
    logHint.textContent = '共 ' + item.logs + ' 条';
    logEmpty.hidden = item.logs > 0;
  }

  items.forEach(function (item, index) {
    item.addEventListener('click', function () {
      render(item.dataset.key, index);
    });
  });

  render('day', 0);
})();`
      }
    },
    {
      id: 'ui_organic_page_4',
      name: '有机 · 问诊预约',
      description: '预约问诊表单页，输入框用柔和的不规则圆角，底部一枚大圆角提交按钮，提交后显示确认卡片。',
      category: 'page',
      subCategoryId: 'sc_p_form',
      tags: ['organic', 'page', 'form', 'booking'],
      files: {
        html: `<!DOCTYPE html>
<html lang="zh-CN">
<head>
<meta charset="UTF-8" />
<meta name="viewport" content="width=device-width, initial-scale=1.0" />
<title>问诊预约 · 有机</title>
<link rel="stylesheet" href="./style.css" />
</head>
<body>
<div class="grain" aria-hidden="true"></div>

<main class="wrap">
  <section class="panel">
    <header class="panel__head">
      <span class="panel__mark" aria-hidden="true"></span>
      <h1 class="panel__title">预约一次问诊</h1>
      <p class="panel__text">
        苔野诊所每周三、周六开放。先说说你的情况，我们再留出合适的时间。
      </p>
    </header>

    <form class="form" id="form" novalidate>
      <label class="field">
        <span class="field__label">怎么称呼你</span>
        <input class="field__input" id="name" name="name" type="text" placeholder="林岸" autocomplete="name" />
      </label>

      <label class="field">
        <span class="field__label">联系方式</span>
        <input class="field__input" id="contact" name="contact" type="text" placeholder="手机或邮箱" autocomplete="off" />
      </label>

      <div class="field">
        <span class="field__label">想聊的方向</span>
        <div class="chips" id="chips">
          <label class="chip"><input type="radio" name="topic" value="睡眠" checked /><span>睡眠</span></label>
          <label class="chip"><input type="radio" name="topic" value="饮食" /><span>饮食</span></label>
          <label class="chip"><input type="radio" name="topic" value="情绪" /><span>情绪</span></label>
          <label class="chip"><input type="radio" name="topic" value="体力" /><span>体力</span></label>
        </div>
      </div>

      <label class="field">
        <span class="field__label">最近的情况（可留空）</span>
        <textarea class="field__area" id="note" name="note" rows="4" placeholder="睡得浅，晚饭常常拖到八点以后…"></textarea>
      </label>

      <p class="error" id="error" hidden>请先留下称呼和联系方式</p>

      <button class="submit" type="submit">提交预约</button>

      <p class="form__fine">诊所只在本地保存这份记录，不会发到别处。</p>
    </form>
  </section>

  <section class="done" id="done" hidden>
    <span class="done__mark" aria-hidden="true"></span>
    <h2 class="done__title">收到了，我们记下了</h2>
    <p class="done__text" id="doneText"></p>
    <button class="done__again" id="again" type="button">再填一份</button>
  </section>
</main>

<script src="./script.js"></script>
</body>
</html>`,
        css: `:root{
  --paper:#f3eee1;
  --paper-2:#e9e2ce;
  --surface:#fdfaf2;
  --ink:#2f3a2c;
  --ink-2:#58634f;
  --ink-3:#8b9180;
  --moss:#5d7a4d;
  --moss-deep:#3d5734;
  --clay:#c0764f;
  --oat:#e5d8ba;
  --ochre:#c9983f;
  --line:#dbd2bb;
  --sans:-apple-system,"Segoe UI","PingFang SC","Microsoft YaHei",sans-serif;
  --mono:ui-monospace,"Cascadia Code",Consolas,monospace;
}
*{box-sizing:border-box}
body{
  margin:0;
  min-height:100vh;
  display:grid;
  place-items:center;
  padding:44px 20px;
  background:
    radial-gradient(620px 420px at 18% 6%,rgba(93,122,77,.12),transparent 62%),
    radial-gradient(540px 400px at 86% 94%,rgba(192,118,79,.1),transparent 62%),
    var(--paper);
  color:var(--ink);
  font-family:var(--sans);
  font-size:16px;
  line-height:1.8;
  -webkit-font-smoothing:antialiased;
}
.grain{
  position:fixed;
  inset:0;
  z-index:9;
  pointer-events:none;
  opacity:.5;
  background-image:radial-gradient(rgba(47,58,44,.09) 1px,transparent 1px);
  background-size:5px 5px;
  mix-blend-mode:multiply;
}
.wrap{width:min(560px,100%)}
.panel{
  padding:38px 38px 34px;
  background:var(--surface);
  border:1px solid var(--line);
  border-radius:52px 26px 48px 30px / 30px 46px 28px 50px;
  box-shadow:0 24px 60px rgba(63,87,52,.08);
}
.panel__mark{display:block;width:46px;height:46px;background:linear-gradient(150deg,var(--moss),var(--moss-deep));border-radius:66% 34% 58% 42% / 44% 58% 42% 56%}
.panel__title{margin:22px 0 10px;font-size:28px;font-weight:700;letter-spacing:-.01em}
.panel__text{margin:0;max-width:26em;font-size:15px;line-height:1.85;color:var(--ink-2)}
.form{display:flex;flex-direction:column;gap:22px;margin-top:32px}
.field{display:flex;flex-direction:column;gap:9px}
.field__label{font-size:13px;font-weight:600;letter-spacing:.04em;color:var(--ink-2)}
.field__input{
  height:48px;
  padding:0 20px;
  font-family:inherit;
  font-size:15px;
  color:var(--ink);
  background:var(--paper);
  border:1px solid var(--line);
  border-radius:26px 14px 28px 16px / 16px 26px 14px 28px;
  outline:none;
  transition:border-color .18s ease,background .18s ease;
}
.field__area{
  padding:14px 20px;
  font-family:inherit;
  font-size:15px;
  line-height:1.8;
  color:var(--ink);
  background:var(--paper);
  border:1px solid var(--line);
  border-radius:22px 16px 26px 14px / 14px 22px 16px 26px;
  outline:none;
  resize:vertical;
  transition:border-color .18s ease,background .18s ease;
}
.field__input::placeholder,.field__area::placeholder{color:#adb2a2}
.field__input:focus,.field__area:focus{border-color:var(--moss);background:var(--surface)}
.field__input.is-bad,.field__area.is-bad{border-color:var(--clay)}
.chips{display:flex;flex-wrap:wrap;gap:10px}
.chip{position:relative}
.chip input{position:absolute;opacity:0;pointer-events:none}
.chip span{
  display:inline-block;
  padding:8px 20px;
  font-size:14px;
  color:var(--ink-2);
  background:var(--paper);
  border:1px solid var(--line);
  border-radius:60% 40% 55% 45% / 45% 55% 45% 55%;
  cursor:pointer;
  transition:color .18s ease,background .18s ease,border-color .18s ease;
}
.chip input:checked + span{color:var(--surface);background:var(--moss-deep);border-color:var(--moss-deep)}
.error{margin:0;padding:10px 18px;font-size:14px;color:#8c3f28;background:rgba(192,118,79,.12);border-radius:18px 12px 20px 10px / 12px 20px 12px 18px}
.submit{
  height:58px;
  font-family:inherit;
  font-size:17px;
  font-weight:600;
  color:var(--surface);
  background:linear-gradient(140deg,var(--moss),var(--moss-deep));
  border:0;
  border-radius:30px 18px 32px 20px / 20px 30px 18px 32px;
  cursor:pointer;
  box-shadow:0 12px 26px rgba(61,87,52,.18);
  transition:transform .12s ease,filter .18s ease;
}
.submit:hover{filter:brightness(1.08)}
.submit:active{transform:translateY(1px)}
.submit[disabled]{opacity:.6;cursor:wait}
.form__fine{margin:0;font-size:12px;line-height:1.8;color:var(--ink-3);text-align:center}
.done{
  padding:44px 40px 38px;
  text-align:center;
  background:var(--surface);
  border:1px solid var(--line);
  border-radius:50px 28px 46px 32px / 32px 46px 30px 48px;
}
.done__mark{display:block;width:52px;height:52px;margin:0 auto;background:linear-gradient(150deg,var(--ochre),var(--clay));border-radius:64% 36% 52% 48% / 48% 56% 44% 52%}
.done__title{margin:22px 0 10px;font-size:24px;font-weight:700}
.done__text{margin:0;font-size:15px;line-height:1.85;color:var(--ink-2)}
.done__again{
  margin-top:26px;
  padding:10px 26px;
  font-family:inherit;
  font-size:14px;
  color:var(--moss-deep);
  background:transparent;
  border:1px solid var(--moss);
  border-radius:999px;
  cursor:pointer;
}
.done__again:hover{background:rgba(93,122,77,.1)}
@media (max-width:520px){
  .panel{padding:30px 24px 26px}
  .done{padding:36px 24px 30px}
}`,
        js: `/* 预约表单：必填校验与提交确认 */
(function () {
  var form = document.getElementById('form');
  var panel = document.querySelector('.panel');
  var done = document.getElementById('done');
  var doneText = document.getElementById('doneText');
  var error = document.getElementById('error');
  var submit = form.querySelector('.submit');
  var name = document.getElementById('name');
  var contact = document.getElementById('contact');

  form.addEventListener('submit', function (event) {
    event.preventDefault();
    var nameValue = name.value.trim();
    var contactValue = contact.value.trim();
    var topic = form.querySelector('input[name="topic"]:checked');

    name.classList.remove('is-bad');
    contact.classList.remove('is-bad');

    if (!nameValue || !contactValue) {
      if (!nameValue) { name.classList.add('is-bad'); }
      if (!contactValue) { contact.classList.add('is-bad'); }
      error.hidden = false;
      return;
    }

    error.hidden = true;
    submit.disabled = true;
    submit.textContent = '正在提交…';
    setTimeout(function () {
      submit.disabled = false;
      submit.textContent = '提交预约';
      doneText.textContent = nameValue + '，我们会在三日内用 ' + contactValue + ' 联系你，主题是「' + (topic ? topic.value : '综合') + '」。';
      panel.hidden = true;
      done.hidden = false;
    }, 700);
  });

  document.getElementById('again').addEventListener('click', function () {
    done.hidden = true;
    panel.hidden = false;
    name.focus();
  });
})();`
      }
    },
    {
      id: 'ui_organic_card_1',
      name: '有机 · 春日食谱',
      description: '食谱展示卡，封面用 CSS 渐变 blob 形状绘制，配标题、简介、食材标签，可收藏也可换一道菜。',
      category: 'card',
      subCategoryId: 'sc_c_display',
      tags: ['organic', 'card', 'recipe', 'food'],
      files: {
        html: `<!DOCTYPE html>
<html lang="zh-CN">
<head>
<meta charset="UTF-8" />
<meta name="viewport" content="width=device-width, initial-scale=1.0" />
<title>春日食谱 · 有机</title>
<link rel="stylesheet" href="./style.css" />
</head>
<body>
<main class="stage">
  <article class="dish" id="dish">
    <div class="dish__cover" aria-hidden="true">
      <span class="dish__blob"></span>
      <svg class="dish__steam" viewBox="0 0 120 60">
        <path d="M40 54 C32 40 48 34 40 20" />
        <path d="M60 54 C52 38 68 32 60 16" />
        <path d="M80 54 C72 42 88 36 80 24" />
      </svg>
    </div>

    <div class="dish__body">
      <span class="dish__kicker" id="kicker">本周推荐 · 第 12 周</span>
      <h2 class="dish__title" id="title">雪菜炒芥兰</h2>
      <p class="dish__text" id="text">
        芥兰梗斜刀片薄，雪菜先干锅焙香，最后下梗翻炒二十秒，梗脆叶软。
      </p>

      <ul class="dish__tags" id="tags">
        <li>芥兰</li>
        <li>雪菜</li>
        <li>十分钟</li>
      </ul>

      <footer class="dish__foot">
        <button class="btn btn--solid" id="swap" type="button">换一道</button>
        <button class="btn btn--ghost" id="save" type="button">收藏</button>
      </footer>
    </div>
  </article>
</main>

<script src="./script.js"></script>
</body>
</html>`,
        css: `:root{
  --paper:#f4eee0;
  --paper-2:#e8e0c9;
  --surface:#fdfaf1;
  --ink:#2f3a2c;
  --ink-2:#58634f;
  --ink-3:#8b9180;
  --moss:#5d7a4d;
  --moss-deep:#3d5734;
  --clay:#c0764f;
  --oat:#e5d8ba;
  --ochre:#c9983f;
  --mist:#8aa5ae;
  --line:#dcd3bb;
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
  background:
    radial-gradient(600px 400px at 22% 4%,rgba(93,122,77,.12),transparent 62%),
    var(--paper);
  color:var(--ink);
  font-family:var(--sans);
  font-size:16px;
  line-height:1.8;
  -webkit-font-smoothing:antialiased;
}
.stage{width:min(400px,100%)}
.dish{
  overflow:hidden;
  background:var(--surface);
  border:1px solid var(--line);
  border-radius:48px 24px 44px 28px / 28px 42px 26px 46px;
  box-shadow:0 22px 54px rgba(63,87,52,.1);
  transition:transform .2s ease;
}
.dish:hover{transform:translateY(-3px)}
.dish__cover{position:relative;height:190px;overflow:hidden;background:var(--paper-2)}
.dish__blob{
  position:absolute;
  inset:-18% 0 0;
  background:
    radial-gradient(80% 70% at 34% 22%,rgba(255,252,242,.5),transparent 62%),
    linear-gradient(150deg,var(--moss) 0%,var(--moss-deep) 76%);
  border-radius:60% 40% 0 0 / 78% 66% 0 0;
}
.dish__steam{
  position:absolute;
  left:50%;
  bottom:26px;
  width:120px;
  transform:translateX(-50%);
  fill:none;
  stroke:rgba(253,250,241,.72);
  stroke-width:2.4;
  stroke-linecap:round;
}
.dish__body{padding:26px 28px 28px}
.dish__kicker{font-size:12px;letter-spacing:.14em;color:var(--clay)}
.dish__title{margin:12px 0 12px;font-size:24px;font-weight:700;letter-spacing:-.01em}
.dish__text{margin:0;font-size:15px;line-height:1.85;color:var(--ink-2)}
.dish__tags{
  display:flex;
  flex-wrap:wrap;
  gap:10px;
  list-style:none;
  margin:22px 0 0;
  padding:0;
}
.dish__tags li{
  padding:4px 14px;
  font-size:12px;
  color:var(--moss-deep);
  background:var(--oat);
  border-radius:60% 40% 55% 45% / 45% 55% 45% 55%;
}
.dish__foot{display:flex;gap:12px;margin-top:26px}
.btn{
  flex:1;
  height:44px;
  font-family:inherit;
  font-size:15px;
  font-weight:600;
  border:1px solid transparent;
  border-radius:26px 14px 28px 16px / 16px 26px 14px 28px;
  cursor:pointer;
  transition:background .18s ease,color .18s ease,border-color .18s ease;
}
.btn--solid{color:var(--surface);background:var(--moss-deep)}
.btn--solid:hover{background:var(--moss)}
.btn--ghost{color:var(--moss-deep);background:transparent;border-color:var(--moss)}
.btn--ghost:hover{background:rgba(93,122,77,.1)}
.btn--ghost.is-on{color:var(--surface);background:var(--clay);border-color:var(--clay)}`,
        js: `/* 食谱卡：换一道与收藏状态 */
(function () {
  var recipes = [
    {
      kicker: '本周推荐 · 第 12 周',
      title: '雪菜炒芥兰',
      text: '芥兰梗斜刀片薄，雪菜先干锅焙香，最后下梗翻炒二十秒，梗脆叶软。',
      tags: ['芥兰', '雪菜', '十分钟'],
      tone: 'linear-gradient(150deg,var(--moss) 0%,var(--moss-deep) 76%)'
    },
    {
      kicker: '本周推荐 · 第 13 周',
      title: '番茄炖牛腩',
      text: '牛腩冷水下锅焯掉血沫，番茄炒出沙再合锅，小火两小时，筷子一夹就散。',
      tags: ['牛腩', '番茄', '两小时'],
      tone: 'linear-gradient(150deg,var(--clay) 0%,#9c5c3d 78%)'
    },
    {
      kicker: '本周推荐 · 第 14 周',
      title: '菌菇荞麦凉面',
      text: '荞麦面过冷水更劲道，煎过的菌菇铺面，淋一点米醋与芝麻油，夏天吃正好。',
      tags: ['荞麦', '菌菇', '十分钟'],
      tone: 'linear-gradient(150deg,var(--ochre) 0%,#a8762c 78%)'
    }
  ];

  var index = 0;
  var blob = document.querySelector('.dish__blob');
  var kicker = document.getElementById('kicker');
  var title = document.getElementById('title');
  var text = document.getElementById('text');
  var tagList = document.getElementById('tags');
  var save = document.getElementById('save');
  var saved = false;

  function paint(recipe) {
    kicker.textContent = recipe.kicker;
    title.textContent = recipe.title;
    text.textContent = recipe.text;
    blob.style.background =
      'radial-gradient(80% 70% at 34% 22%,rgba(255,252,242,.5),transparent 62%),' + recipe.tone;
    tagList.innerHTML = '';
    recipe.tags.forEach(function (tag) {
      var li = document.createElement('li');
      li.textContent = tag;
      tagList.appendChild(li);
    });
  }

  document.getElementById('swap').addEventListener('click', function () {
    index = (index + 1) % recipes.length;
    paint(recipes[index]);
  });

  save.addEventListener('click', function () {
    saved = !saved;
    save.classList.toggle('is-on', saved);
    save.textContent = saved ? '已收藏' : '收藏';
  });
})();`
      }
    },
    {
      id: 'ui_organic_card_2',
      name: '有机 · 生态指标',
      description: '生态数据卡，环形进度配合年度面积折线图，切换本季与本年时数值、同比与曲线一起变化。',
      category: 'card',
      subCategoryId: 'sc_c_data',
      tags: ['organic', 'card', 'metric', 'chart'],
      files: {
        html: `<!DOCTYPE html>
<html lang="zh-CN">
<head>
<meta charset="UTF-8" />
<meta name="viewport" content="width=device-width, initial-scale=1.0" />
<title>生态指标 · 有机</title>
<link rel="stylesheet" href="./style.css" />
</head>
<body>
<main class="stage">
  <article class="card">
    <header class="card__head">
      <div>
        <span class="card__label">土壤有机质</span>
        <strong class="card__value" id="value">3.24<em>%</em></strong>
      </div>
      <span class="card__delta" id="delta">▲ 同比 +12.4%</span>
    </header>

    <div class="card__ring">
      <svg class="ring" viewBox="0 0 120 120" aria-label="有机质达成度">
        <circle class="ring__track" cx="60" cy="60" r="48" />
        <circle class="ring__bar" id="ringBar" cx="60" cy="60" r="48" />
      </svg>
      <span class="card__ringText" id="ringText">目标 2.8%</span>
    </div>

    <svg class="chart" viewBox="-4 0 308 90" preserveAspectRatio="none" aria-label="月度有机质趋势">
      <defs>
        <linearGradient id="orgFill" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stop-color="#5d7a4d" stop-opacity=".55" />
          <stop offset="100%" stop-color="#5d7a4d" stop-opacity=".08" />
        </linearGradient>
      </defs>
      <path class="chart__area" id="area" d="M0 72 L30 68 L60 64 L90 58 L120 54 L150 44 L180 40 L210 32 L240 28 L270 22 L300 18 L300 90 L0 90 Z" />
      <path class="chart__line" id="line" d="M0 72 L30 68 L60 64 L90 58 L120 54 L150 44 L180 40 L210 32 L240 28 L270 22 L300 18" />
      <circle class="chart__dot" id="dot" cx="300" cy="18" r="4" />
    </svg>

    <div class="tabs" id="tabs">
      <button class="tabs__item is-on" type="button" data-key="month">本月</button>
      <button class="tabs__item" type="button" data-key="quarter">本季</button>
      <button class="tabs__item" type="button" data-key="year">本年</button>
    </div>

    <ul class="stats">
      <li><span>检测地块</span><strong>12 块</strong></li>
      <li><span>堆肥用量</span><strong id="sCompost">8.4 t</strong></li>
      <li><span>蚯蚓密度</span><strong id="sWorm">每平米 31 条</strong></li>
    </ul>
  </article>
</main>

<script src="./script.js"></script>
</body>
</html>`,
        css: `:root{
  --paper:#f4eee0;
  --paper-2:#e8e0c9;
  --surface:#fdfaf1;
  --ink:#2f3a2c;
  --ink-2:#58634f;
  --ink-3:#8b9180;
  --moss:#5d7a4d;
  --moss-deep:#3d5734;
  --clay:#c0764f;
  --oat:#e5d8ba;
  --ochre:#c9983f;
  --line:#dcd3bb;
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
  background:
    radial-gradient(560px 380px at 80% 6%,rgba(201,152,63,.12),transparent 62%),
    var(--paper);
  color:var(--ink);
  font-family:var(--sans);
  font-size:16px;
  line-height:1.8;
  -webkit-font-smoothing:antialiased;
}
.stage{width:min(420px,100%)}
.card{
  padding:26px 28px 24px;
  background:var(--surface);
  border:1px solid var(--line);
  border-radius:46px 24px 42px 28px / 28px 40px 26px 44px;
  box-shadow:0 22px 54px rgba(63,87,52,.1);
}
.card__head{display:flex;align-items:flex-start;justify-content:space-between;gap:16px}
.card__label{display:block;font-size:12px;letter-spacing:.16em;color:var(--ink-3)}
.card__value{display:block;margin-top:8px;font-family:var(--mono);font-size:36px;font-weight:600;line-height:1}
.card__value em{font-style:normal;font-size:14px;margin-left:4px;color:var(--ink-3)}
.card__delta{
  padding:4px 12px;
  font-family:var(--mono);
  font-size:12px;
  color:var(--moss-deep);
  background:rgba(93,122,77,.14);
  border-radius:60% 40% 55% 45% / 45% 55% 45% 55%;
}
.card__ring{position:relative;width:120px;height:120px;margin:20px auto 4px}
.ring{width:100%;height:100%;transform:rotate(-90deg)}
.ring__track{fill:none;stroke:var(--paper-2);stroke-width:10}
.ring__bar{fill:none;stroke:var(--moss);stroke-width:10;stroke-linecap:round;transition:stroke-dashoffset .5s ease}
.card__ringText{position:absolute;left:0;right:0;top:50%;transform:translateY(-50%);text-align:center;font-size:12px;color:var(--ink-3)}
.chart{display:block;width:100%;height:90px;margin:14px 0 2px}
.chart__area{fill:url(#orgFill)}
.chart__line{fill:none;stroke:var(--moss);stroke-width:2;stroke-linecap:round;stroke-linejoin:round}
.chart__dot{fill:var(--clay)}
.tabs{display:flex;gap:8px;margin:16px 0 18px}
.tabs__item{
  padding:7px 16px;
  font-family:inherit;
  font-size:13px;
  color:var(--ink-3);
  background:transparent;
  border:1px solid var(--line);
  border-radius:60% 40% 55% 45% / 45% 55% 45% 55%;
  cursor:pointer;
  transition:color .18s ease,background .18s ease,border-color .18s ease;
}
.tabs__item:hover{color:var(--ink)}
.tabs__item.is-on{color:var(--surface);background:var(--moss-deep);border-color:var(--moss-deep)}
.stats{
  display:grid;
  grid-template-columns:repeat(3,1fr);
  gap:10px;
  margin:0;
  padding:18px 0 0;
  list-style:none;
  border-top:1px solid var(--line);
}
.stats li{display:flex;flex-direction:column;gap:6px}
.stats span{font-size:11px;letter-spacing:.08em;color:var(--ink-3)}
.stats strong{font-family:var(--mono);font-size:15px;color:var(--ink)}`,
        js: `/* 生态数据卡：切换统计区间并刷新环形与折线 */
(function () {
  var data = {
    month: {
      value: '3.24', delta: '▲ 同比 +12.4%', ring: 74, ringText: '目标 2.8%',
      compost: '8.4 t', worm: '每平米 31 条',
      line: 'M0 72 L30 68 L60 64 L90 58 L120 54 L150 44 L180 40 L210 32 L240 28 L270 22 L300 18'
    },
    quarter: {
      value: '3.02', delta: '▲ 同比 +9.1%', ring: 68, ringText: '目标 2.8%',
      compost: '24.7 t', worm: '每平米 28 条',
      line: 'M0 76 L30 72 L60 68 L90 64 L120 56 L150 58 L180 48 L210 44 L240 38 L270 34 L300 28'
    },
    year: {
      value: '2.86', delta: '▼ 同比 -2.3%', ring: 55, ringText: '目标 2.8%',
      compost: '96.2 t', worm: '每平米 25 条',
      line: 'M0 80 L30 76 L60 70 L90 66 L120 60 L150 58 L180 50 L210 52 L240 44 L270 40 L300 34'
    }
  };

  var tabs = document.querySelectorAll('#tabs .tabs__item');
  var valueEl = document.getElementById('value');
  var deltaEl = document.getElementById('delta');
  var ringBar = document.getElementById('ringBar');
  var ringText = document.getElementById('ringText');
  var lineEl = document.getElementById('line');
  var areaEl = document.getElementById('area');
  var dotEl = document.getElementById('dot');
  var compostEl = document.getElementById('sCompost');
  var wormEl = document.getElementById('sWorm');
  var circle = 2 * Math.PI * 48;

  function render(item) {
    valueEl.innerHTML = item.value + '<em>%</em>';
    deltaEl.textContent = item.delta;
    deltaEl.style.color = item.delta.charAt(0) === '▼' ? 'var(--clay)' : 'var(--moss-deep)';
    ringBar.style.strokeDasharray = circle.toFixed(1);
    ringBar.style.strokeDashoffset = (circle * (1 - item.ring / 100)).toFixed(1);
    ringText.textContent = item.ringText;
    lineEl.setAttribute('d', item.line);
    areaEl.setAttribute('d', item.line + ' L300 90 L0 90 Z');
    var last = item.line.split('L').pop().trim().split(' ');
    dotEl.setAttribute('cx', last[0]);
    dotEl.setAttribute('cy', last[1]);
    compostEl.textContent = item.compost;
    wormEl.textContent = item.worm;
  }

  tabs.forEach(function (tab) {
    tab.addEventListener('click', function () {
      tabs.forEach(function (t) { t.classList.toggle('is-on', t === tab); });
      render(data[tab.dataset.key]);
    });
  });

  render(data.month);
})();`
      }
    },
    {
      id: 'ui_organic_card_3',
      name: '有机 · 苔野会员',
      description: '订阅会员卡，渐变有机背景上列出四项权益，可切换年付月付价格，点击行动按钮即完成订阅。',
      category: 'card',
      subCategoryId: 'sc_c_action',
      tags: ['organic', 'card', 'membership', 'subscribe'],
      files: {
        html: `<!DOCTYPE html>
<html lang="zh-CN">
<head>
<meta charset="UTF-8" />
<meta name="viewport" content="width=device-width, initial-scale=1.0" />
<title>苔野会员 · 有机</title>
<link rel="stylesheet" href="./style.css" />
</head>
<body>
<main class="stage">
  <article class="member">
    <span class="member__leaf" aria-hidden="true"></span>
    <header class="member__head">
      <span class="member__brand">苔野农场</span>
      <span class="member__tier">年轮会员</span>
    </header>

    <div class="member__price">
      <strong class="member__amount" id="amount">¥ 596</strong>
      <span class="member__cycle" id="cycle">/ 年</span>
    </div>
    <p class="member__text" id="desc">每周一箱时令蔬菜，含两枚Recipe 手写卡片。</p>

    <ul class="member__list">
      <li class="perk">
        <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M20.2 12.2A6 6 0 0 0 11.7 3.7L4.8 10.6v8.6h8.6z" /><path d="M15.6 7.4 3.4 19.6" /><path d="M17 15H9.4" /></svg>
        <span>每周一箱当季蔬菜</span>
      </li>
      <li class="perk">
        <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M20.2 12.2A6 6 0 0 0 11.7 3.7L4.8 10.6v8.6h8.6z" /><path d="M15.6 7.4 3.4 19.6" /><path d="M17 15H9.4" /></svg>
        <span>每月一次农场半日参观</span>
      </li>
      <li class="perk">
        <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M20.2 12.2A6 6 0 0 0 11.7 3.7L4.8 10.6v8.6h8.6z" /><path d="M15.6 7.4 3.4 19.6" /><path d="M17 15H9.4" /></svg>
        <span>优先获得新品种试吃</span>
      </li>
      <li class="perk">
        <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M20.2 12.2A6 6 0 0 0 11.7 3.7L4.8 10.6v8.6h8.6z" /><path d="M15.6 7.4 3.4 19.6" /><path d="M17 15H9.4" /></svg>
        <span>全年土壤报告寄送</span>
      </li>
    </ul>

    <div class="member__switch" id="switch" role="switch" aria-checked="true" tabindex="0">
      <span class="member__track"><span class="member__knob"></span></span>
      <span class="member__switchText" id="switchText">年付 · 省两个月</span>
    </div>

    <button class="member__cta" id="cta" type="button">成为年轮会员</button>
    <p class="member__state" id="state">随时可以停，不需要说明理由。</p>
  </article>
</main>

<script src="./script.js"></script>
</body>
</html>`,
        css: `:root{
  --paper:#f3eee0;
  --paper-2:#e8e0c9;
  --surface:#fdfaf1;
  --ink:#2f3a2c;
  --ink-2:#58634f;
  --ink-3:#8b9180;
  --moss:#5d7a4d;
  --moss-deep:#3d5734;
  --clay:#c0764f;
  --oat:#e5d8ba;
  --ochre:#c9983f;
  --line:#dcd3bb;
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
  background:
    radial-gradient(620px 420px at 20% 6%,rgba(93,122,77,.14),transparent 62%),
    radial-gradient(520px 380px at 84% 96%,rgba(192,118,79,.12),transparent 62%),
    var(--paper);
  color:var(--ink);
  font-family:var(--sans);
  font-size:16px;
  line-height:1.8;
  -webkit-font-smoothing:antialiased;
}
.stage{width:min(400px,100%)}
.member{
  position:relative;
  overflow:hidden;
  padding:30px 32px 28px;
  color:#f6f2e6;
  background:
    radial-gradient(90% 70% at 84% 4%,rgba(201,152,63,.42),transparent 60%),
    linear-gradient(150deg,var(--moss) 0%,var(--moss-deep) 62%,#33482d 100%);
  border-radius:50px 26px 46px 30px / 30px 44px 28px 48px;
  box-shadow:0 26px 58px rgba(47,58,44,.26);
}
.member__leaf{
  position:absolute;
  right:-46px;
  top:-52px;
  width:190px;
  height:190px;
  background:rgba(245,238,214,.1);
  border-radius:70% 30% 58% 42% / 42% 56% 44% 58%;
  pointer-events:none;
}
.member__head{position:relative;display:flex;align-items:center;justify-content:space-between;gap:12px}
.member__brand{font-size:15px;font-weight:700;letter-spacing:.14em}
.member__tier{
  padding:4px 13px;
  font-size:12px;
  color:var(--moss-deep);
  background:var(--oat);
  border-radius:60% 40% 55% 45% / 45% 55% 45% 55%;
}
.member__price{position:relative;display:flex;align-items:baseline;gap:6px;margin-top:26px}
.member__amount{font-family:var(--mono);font-size:38px;font-weight:600;line-height:1}
.member__cycle{font-size:14px;opacity:.78}
.member__text{position:relative;margin:12px 0 0;font-size:14px;line-height:1.85;opacity:.86}
.member__list{position:relative;list-style:none;margin:24px 0 0;padding:20px 0 0;border-top:1px solid rgba(246,242,230,.24);display:flex;flex-direction:column;gap:12px}
.perk{display:flex;align-items:center;gap:12px;font-size:14px}
.perk svg{width:20px;height:20px;flex:none;fill:none;stroke:var(--oat);stroke-width:1.6;stroke-linecap:round;stroke-linejoin:round}
.member__switch{position:relative;display:flex;align-items:center;gap:12px;margin-top:26px;cursor:pointer;user-select:none}
.member__switch:focus-visible{outline:2px dashed var(--oat);outline-offset:4px}
.member__track{position:relative;width:56px;height:28px;border-radius:999px;background:rgba(246,242,230,.2);border:1px solid rgba(246,242,230,.4);transition:background .2s ease}
.member__knob{position:absolute;top:2px;right:2px;width:22px;height:22px;border-radius:60% 40% 55% 45% / 45% 55% 45% 55%;background:var(--oat);transition:transform .22s ease,background .22s ease}
.member__switch.is-off .member__track{background:rgba(246,242,230,.1)}
.member__switch.is-off .member__knob{transform:translateX(-28px);background:var(--mist)}
.member__switchText{font-size:13px;opacity:.9}
.member__cta{
  position:relative;
  width:100%;
  height:52px;
  margin-top:24px;
  font-family:inherit;
  font-size:16px;
  font-weight:600;
  color:var(--moss-deep);
  background:var(--oat);
  border:0;
  border-radius:28px 16px 30px 18px / 18px 28px 16px 30px;
  cursor:pointer;
  transition:transform .12s ease,filter .18s ease;
}
.member__cta:hover{filter:brightness(1.05)}
.member__cta:active{transform:translateY(1px)}
.member__cta.is-done{background:var(--ochre)}
.member__state{position:relative;margin:16px 0 0;font-size:12px;line-height:1.7;opacity:.72;text-align:center}`,
        js: `/* 会员卡：计费周期切换与订阅状态 */
(function () {
  var sw = document.getElementById('switch');
  var swText = document.getElementById('switchText');
  var amount = document.getElementById('amount');
  var cycle = document.getElementById('cycle');
  var desc = document.getElementById('desc');
  var cta = document.getElementById('cta');
  var state = document.getElementById('state');
  var yearly = true;

  function paint() {
    if (yearly) {
      amount.textContent = '¥ 596';
      cycle.textContent = '/ 年';
      desc.textContent = '每周一箱时令蔬菜，含两枚Recipe 手写卡片。';
      swText.textContent = '年付 · 省两个月';
    } else {
      amount.textContent = '¥ 68';
      cycle.textContent = '/ 月';
      desc.textContent = '每周一箱时令蔬菜，随时可以暂停。';
      swText.textContent = '月付 · 灵活停';
    }
  }

  function toggle() {
    yearly = !yearly;
    sw.classList.toggle('is-off', !yearly);
    sw.setAttribute('aria-checked', String(yearly));
    paint();
  }

  sw.addEventListener('click', toggle);
  sw.addEventListener('keydown', function (event) {
    if (event.key === ' ' || event.key === 'Enter') {
      event.preventDefault();
      toggle();
    }
  });

  cta.addEventListener('click', function () {
    cta.classList.add('is-done');
    cta.textContent = yearly ? '已订阅年轮会员' : '已订阅月付会员';
    state.textContent = '下周一的第一箱会在傍晚送到镇上驿站。';
  });
})();`
      }
    },
    {
      id: 'ui_organic_button_1',
      name: '有机 · 胶囊按钮',
      description: '主按钮组演示填充、描边、幽灵与禁用四种胶囊状态，圆角 999px，点击后给出状态提示。',
      category: 'button',
      subCategoryId: 'sc_b_primary',
      tags: ['organic', 'button', 'primary', 'pill'],
      files: {
        html: `<!DOCTYPE html>
<html lang="zh-CN">
<head>
<meta charset="UTF-8" />
<meta name="viewport" content="width=device-width, initial-scale=1.0" />
<title>胶囊按钮 · 有机</title>
<link rel="stylesheet" href="./style.css" />
</head>
<body>
<main class="stage">
  <header class="stage__head">
    <h1>胶囊按钮组</h1>
    <p>四种状态：填充、描边、幽灵、禁用。圆角 999px，按下去微微下沉。</p>
  </header>

  <div class="row">
    <button class="btn btn--fill" type="button" data-state="填充">订一箱蔬菜</button>
    <button class="btn btn--line" type="button" data-state="描边">看看农场</button>
    <button class="btn btn--ghost" type="button" data-state="幽灵">了解更多</button>
    <button class="btn btn--fill" type="button" disabled data-state="填充">已售罄</button>
  </div>

  <div class="row">
    <button class="btn btn--line btn--wide" id="wide" type="button">订阅每周时令提醒</button>
  </div>

  <p class="tip" id="tip">等待操作</p>
</main>

<script src="./script.js"></script>
</body>
</html>`,
        css: `:root{
  --paper:#f4eee0;
  --paper-2:#e8e0c9;
  --surface:#fdfaf1;
  --ink:#2f3a2c;
  --ink-2:#58634f;
  --ink-3:#8b9180;
  --moss:#5d7a4d;
  --moss-deep:#3d5734;
  --clay:#c0764f;
  --oat:#e5d8ba;
  --ochre:#c9983f;
  --line:#dcd3bb;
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
  background:
    radial-gradient(600px 400px at 26% 4%,rgba(93,122,77,.13),transparent 62%),
    var(--paper);
  color:var(--ink);
  font-family:var(--sans);
  font-size:16px;
  line-height:1.8;
  -webkit-font-smoothing:antialiased;
}
.stage{width:min(660px,100%)}
.stage__head{text-align:center;margin-bottom:34px}
.stage__head h1{margin:0 0 10px;font-size:26px;font-weight:700;letter-spacing:-.01em}
.stage__head p{margin:0;font-size:14px;color:var(--ink-3)}
.row{display:flex;flex-wrap:wrap;gap:14px;justify-content:center;margin-bottom:18px}
.btn{
  padding:13px 28px;
  font-family:inherit;
  font-size:15px;
  font-weight:600;
  border:1px solid transparent;
  border-radius:999px;
  cursor:pointer;
  transition:transform .12s ease,background .18s ease,color .18s ease,border-color .18s ease;
}
.btn:active:not(:disabled){transform:translateY(2px)}
.btn--fill{color:var(--surface);background:linear-gradient(140deg,var(--moss),var(--moss-deep))}
.btn--fill:hover:not(:disabled){filter:brightness(1.1)}
.btn--line{color:var(--moss-deep);background:transparent;border-color:var(--moss)}
.btn--line:hover:not(:disabled){background:rgba(93,122,77,.12)}
.btn--ghost{color:var(--ink-2);background:transparent;border-color:transparent}
.btn--ghost:hover:not(:disabled){color:var(--ink);background:var(--paper-2)}
.btn--wide{min-width:260px}
.btn:disabled{
  color:#a9ae9f;
  background:var(--paper-2);
  border-color:transparent;
  cursor:not-allowed;
}
.tip{
  display:block;
  width:fit-content;
  max-width:100%;
  margin:28px auto 0;
  padding:12px 20px;
  text-align:center;
  font-size:13px;
  color:var(--ink-2);
  background:var(--surface);
  border:1px dashed var(--line);
  border-radius:999px;
}`,
        js: `/* 胶囊按钮组：点击反馈与宽按钮切换 */
(function () {
  var tip = document.getElementById('tip');
  var wide = document.getElementById('wide');

  document.querySelectorAll('.btn').forEach(function (btn) {
    if (btn.disabled) { return; }
    btn.addEventListener('click', function () {
      tip.textContent = '已触发：' + (btn.dataset.state || '') + ' — ' + btn.textContent.trim();
    });
  });

  wide.addEventListener('click', function () {
    var on = wide.classList.toggle('is-on');
    wide.textContent = on ? '已订阅每周时令提醒' : '订阅每周时令提醒';
    tip.textContent = on ? '提醒已开启' : '提醒已关闭';
  });
})();`
      }
    },
    {
      id: 'ui_organic_button_2',
      name: '有机 · 图标按钮',
      description: '圆形图标按钮组，叶子、太阳、水滴与山峦全部用内联 SVG 线性绘制，选中态填充苔绿。',
      category: 'button',
      subCategoryId: 'sc_b_icon',
      tags: ['organic', 'button', 'icon', 'toolbar'],
      files: {
        html: `<!DOCTYPE html>
<html lang="zh-CN">
<head>
<meta charset="UTF-8" />
<meta name="viewport" content="width=device-width, initial-scale=1.0" />
<title>图标按钮 · 有机</title>
<link rel="stylesheet" href="./style.css" />
</head>
<body>
<main class="stage">
  <header class="stage__head">
    <h1>自然图标栏</h1>
    <p>56 × 56 圆形按钮，图标为内联 SVG 线条，单选互斥。</p>
  </header>

  <div class="bar" id="bar">
    <button class="ico is-on" type="button" aria-label="叶片" data-label="叶片">
      <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M20.2 12.2A6 6 0 0 0 11.7 3.7L4.8 10.6v8.6h8.6z" /><path d="M15.6 7.4 3.4 19.6" /><path d="M17 15H9.4" /></svg>
    </button>
    <button class="ico" type="button" aria-label="日头" data-label="日头">
      <svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="12" r="4.2" /><path d="M12 2.5v2.4M12 19.1v2.4M2.5 12h2.4M19.1 12h2.4M5.2 5.2l1.7 1.7M17.1 17.1l1.7 1.7M18.8 5.2l-1.7 1.7M6.9 17.1l-1.7 1.7" /></svg>
    </button>
    <button class="ico" type="button" aria-label="水滴" data-label="水滴">
      <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 3.5c3.6 4.2 5.6 7.2 5.6 9.8a5.6 5.6 0 0 1-11.2 0c0-2.6 2-5.6 5.6-9.8z" /><path d="M9.6 14.4a2.6 2.6 0 0 0 2.4 2.6" /></svg>
    </button>
    <button class="ico" type="button" aria-label="山峦" data-label="山峦">
      <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M3 19l6-9 4 5.4L15.6 12 21 19z" /><path d="M6.4 14.6a2.4 2.4 0 0 1 3.6-2.4" /></svg>
    </button>
    <button class="ico" type="button" aria-label="种子" data-label="种子">
      <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 21v-7" /><path d="M12 14c0-3.4 2.6-5.8 6-5.8 0 3.4-2.6 5.8-6 5.8z" /><path d="M12 16.5c0-2.9-2.2-5-5-5 0 2.9 2.2 5 5 5z" /></svg>
    </button>
    <button class="ico" type="button" aria-label="篓筐" data-label="篓筐">
      <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M3.2 10.5h17.6l-1.6 9H4.8z" /><path d="M7.6 10.5c0-4.4 2-7 4.4-7s4.4 2.6 4.4 7" /><path d="M8.6 14v3.4M12 14v3.4M15.4 14v3.4" /></svg>
    </button>
    <button class="ico" type="button" aria-label="雨伞" data-label="雨伞" disabled>
      <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M3.5 12a8.5 8.5 0 0 1 17 0z" /><path d="M12 12v6.5a2.2 2.2 0 0 0 4.3 0" /></svg>
    </button>
  </div>

  <p class="tip" id="tip">当前选中：叶片</p>
</main>

<script src="./script.js"></script>
</body>
</html>`,
        css: `:root{
  --paper:#f4eee0;
  --paper-2:#e8e0c9;
  --surface:#fdfaf1;
  --ink:#2f3a2c;
  --ink-2:#58634f;
  --ink-3:#8b9180;
  --moss:#5d7a4d;
  --moss-deep:#3d5734;
  --clay:#c0764f;
  --oat:#e5d8ba;
  --ochre:#c9983f;
  --line:#dcd3bb;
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
  background:
    radial-gradient(560px 400px at 78% 4%,rgba(201,152,63,.14),transparent 62%),
    var(--paper);
  color:var(--ink);
  font-family:var(--sans);
  font-size:16px;
  line-height:1.8;
  -webkit-font-smoothing:antialiased;
}
.stage{width:min(620px,100%)}
.stage__head{text-align:center;margin-bottom:32px}
.stage__head h1{margin:0 0 10px;font-size:26px;font-weight:700;letter-spacing:-.01em}
.stage__head p{margin:0;font-size:14px;color:var(--ink-3)}
.bar{
  display:flex;
  flex-wrap:wrap;
  gap:16px;
  justify-content:center;
  padding:24px;
  background:var(--surface);
  border:1px solid var(--line);
  border-radius:999px;
}
.ico{
  width:56px;
  height:56px;
  display:grid;
  place-items:center;
  color:var(--ink-2);
  background:transparent;
  border:1px solid var(--line);
  border-radius:60% 40% 55% 45% / 45% 55% 45% 55%;
  cursor:pointer;
  transition:color .18s ease,background .18s ease,border-color .18s ease,transform .12s ease;
}
.ico svg{width:24px;height:24px;fill:none;stroke:currentColor;stroke-width:1.6;stroke-linecap:round;stroke-linejoin:round}
.ico:hover:not(:disabled){color:var(--moss-deep);border-color:var(--moss);transform:translateY(-2px)}
.ico:active:not(:disabled){transform:translateY(0)}
.ico.is-on{color:var(--surface);background:var(--moss-deep);border-color:var(--moss-deep)}
.ico:disabled{color:#b4b9a9;cursor:not-allowed}
.tip{margin:28px 0 0;text-align:center;font-size:13px;color:var(--ink-3)}
@media (max-width:520px){
  .bar{gap:10px;padding:16px;border-radius:40px}
  .ico{width:50px;height:50px}
}`,
        js: `/* 图标按钮：单选切换与状态提示 */
(function () {
  var buttons = Array.prototype.slice.call(document.querySelectorAll('.ico'));
  var tip = document.getElementById('tip');

  buttons.forEach(function (btn) {
    if (btn.disabled) { return; }
    btn.addEventListener('click', function () {
      buttons.forEach(function (b) { b.classList.remove('is-on'); });
      btn.classList.add('is-on');
      tip.textContent = '当前选中：' + (btn.dataset.label || '');
    });
  });
})();`
      }
    },
    {
      id: 'ui_organic_button_3',
      name: '有机 · 自然控件',
      description: '控制器件集合：blob 形状的开关切换整页配色，胶囊分段选择视角，可拖动的滑块调整音量。',
      category: 'button',
      subCategoryId: 'sc_b_control',
      tags: ['organic', 'button', 'control', 'slider'],
      files: {
        html: `<!DOCTYPE html>
<html lang="zh-CN">
<head>
<meta charset="UTF-8" />
<meta name="viewport" content="width=device-width, initial-scale=1.0" />
<title>自然控件 · 有机</title>
<link rel="stylesheet" href="./style.css" />
</head>
<body>
<main class="stage">
  <header class="stage__head">
    <h1>自然控件</h1>
    <p>开关会换掉整页的色温，分段切换视角，滑块可拖动。</p>
  </header>

  <section class="panel">
    <span class="panel__label">时段</span>
    <div class="switch" id="switch" role="switch" aria-checked="true" tabindex="0">
      <span class="switch__track"><span class="switch__knob"></span></span>
      <span class="switch__text" id="switchText">日间 · 苔绿</span>
    </div>

    <span class="panel__label">视角</span>
    <div class="seg" id="seg">
      <span class="seg__thumb" id="thumb" aria-hidden="true"></span>
      <button class="seg__item is-on" type="button" data-view="全景">全景</button>
      <button class="seg__item" type="button" data-view="田垄">田垄</button>
      <button class="seg__item" type="button" data-view="溪谷">溪谷</button>
    </div>

    <span class="panel__label">音量</span>
    <div class="seek" id="seek">
      <span class="seek__fill" id="fill"></span>
      <span class="seek__knob" id="knob"></span>
    </div>
    <div class="seek__meta">
      <span id="cur">30</span>
      <span>100</span>
    </div>

    <p class="tip" id="tip">视角：全景</p>
  </section>
</main>

<script src="./script.js"></script>
</body>
</html>`,
        css: `:root{
  --paper:#f4eee0;
  --paper-2:#e8e0c9;
  --surface:#fdfaf1;
  --ink:#2f3a2c;
  --ink-2:#58634f;
  --ink-3:#8b9180;
  --moss:#5d7a4d;
  --moss-deep:#3d5734;
  --clay:#c0764f;
  --oat:#e5d8ba;
  --ochre:#c9983f;
  --mist:#8aa5ae;
  --line:#dcd3bb;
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
  background:
    radial-gradient(620px 420px at 24% 4%,rgba(93,122,77,.16),transparent 62%),
    var(--paper);
  color:var(--ink);
  font-family:var(--sans);
  font-size:16px;
  line-height:1.8;
  -webkit-font-smoothing:antialiased;
  transition:background .4s ease;
}
body.is-dusk{
  --paper:#e9e6dc;
  --paper-2:#dcd8cb;
  --surface:#f4f2ea;
  --ink:#333c39;
  --ink-2:#5b655f;
  --ink-3:#8d968d;
  --moss:#5f8a92;
  --moss-deep:#3d6169;
  --line:#d3d1c4;
  background:
    radial-gradient(620px 420px at 24% 4%,rgba(61,97,105,.18),transparent 62%),
    var(--paper);
}
.stage{width:min(620px,100%)}
.stage__head{text-align:center;margin-bottom:32px}
.stage__head h1{margin:0 0 10px;font-size:26px;font-weight:700;letter-spacing:-.01em}
.stage__head p{margin:0;font-size:14px;color:var(--ink-3)}
.panel{
  padding:30px 32px 28px;
  background:var(--surface);
  border:1px solid var(--line);
  border-radius:46px 24px 42px 28px / 28px 40px 26px 44px;
  box-shadow:0 22px 54px rgba(47,58,44,.1);
}
.panel__label{
  display:block;
  margin:0 0 12px;
  font-size:11px;
  letter-spacing:.2em;
  color:var(--ink-3);
}
.panel__label:not(:first-child){margin-top:30px}
.switch{display:flex;align-items:center;gap:14px;cursor:pointer;user-select:none}
.switch:focus-visible{outline:2px dashed var(--moss);outline-offset:4px}
.switch__track{
  position:relative;
  width:64px;
  height:32px;
  border-radius:60% 40% 55% 45% / 45% 55% 45% 55%;
  background:rgba(93,122,77,.24);
  border:1px solid rgba(93,122,77,.45);
  transition:background .22s ease;
}
.switch__knob{
  position:absolute;
  top:3px;
  right:3px;
  width:24px;
  height:24px;
  background:var(--moss-deep);
  border-radius:64% 36% 58% 42% / 46% 56% 44% 54%;
  transition:transform .24s ease,background .22s ease;
}
.switch.is-off .switch__track{background:rgba(138,165,174,.22);border-color:rgba(138,165,174,.5)}
.switch.is-off .switch__knob{transform:translateX(-32px);background:var(--mist)}
.switch__text{font-size:14px;color:var(--ink-2)}
.seg{
  position:relative;
  display:grid;
  grid-template-columns:repeat(3,1fr);
  padding:4px;
  background:var(--paper-2);
  border-radius:999px;
}
.seg__thumb{
  position:absolute;
  top:4px;bottom:4px;left:4px;
  width:calc((100% - 8px) / 3);
  background:var(--moss-deep);
  border-radius:999px;
  transition:transform .24s ease,background .22s ease;
}
.seg__item{
  position:relative;
  z-index:1;
  height:38px;
  font-family:inherit;
  font-size:14px;
  color:var(--ink-3);
  background:transparent;
  border:0;
  cursor:pointer;
  transition:color .18s ease;
}
.seg__item:hover{color:var(--ink-2)}
.seg__item.is-on{color:var(--surface);font-weight:600}
.seek{
  position:relative;
  height:14px;
  margin-top:8px;
  background:var(--paper-2);
  border-radius:999px;
  cursor:pointer;
}
.seek__fill{display:block;height:100%;width:30%;background:linear-gradient(90deg,var(--moss),var(--moss-deep));border-radius:999px;transition:width .18s ease}
.seek__knob{
  position:absolute;
  top:50%;
  left:30%;
  width:22px;
  height:22px;
  margin:-11px 0 0 -11px;
  background:var(--surface);
  border:2px solid var(--moss-deep);
  border-radius:64% 36% 58% 42% / 46% 56% 44% 54%;
  pointer-events:none;
}
.seek__meta{display:flex;justify-content:space-between;margin-top:12px;font-family:var(--mono);font-size:12px;color:var(--ink-3)}
.tip{
  margin:26px 0 0;
  padding-top:18px;
  border-top:1px dashed var(--line);
  text-align:center;
  font-size:13px;
  color:var(--ink-2);
}`,
        js: `/* 自然控件：色温开关、视角切换与音量滑块 */
(function () {
  var items = Array.prototype.slice.call(document.querySelectorAll('.seg__item'));
  var thumb = document.getElementById('thumb');
  var tip = document.getElementById('tip');
  var sw = document.getElementById('switch');
  var swText = document.getElementById('switchText');
  var seek = document.getElementById('seek');
  var fill = document.getElementById('fill');
  var knob = document.getElementById('knob');
  var cur = document.getElementById('cur');
  var dragging = false;

  function select(index) {
    items.forEach(function (item, i) { item.classList.toggle('is-on', i === index); });
    thumb.style.transform = 'translateX(' + index * 100 + '%)';
    tip.textContent = '视角：' + items[index].dataset.view;
  }

  items.forEach(function (item, index) {
    item.addEventListener('click', function () { select(index); });
  });

  function toggleLight() {
    var off = sw.classList.toggle('is-off');
    document.body.classList.toggle('is-dusk', off);
    sw.setAttribute('aria-checked', String(!off));
    swText.textContent = off ? '黄昏 · 雾霭蓝' : '日间 · 苔绿';
    tip.textContent = off ? '已切到黄昏色温' : '已切回日间色温';
  }

  sw.addEventListener('click', toggleLight);
  sw.addEventListener('keydown', function (event) {
    if (event.key === ' ' || event.key === 'Enter') {
      event.preventDefault();
      toggleLight();
    }
  });

  function move(clientX) {
    var box = seek.getBoundingClientRect();
    var ratio = Math.min(1, Math.max(0, (clientX - box.left) / box.width));
    var pct = (ratio * 100).toFixed(1);
    fill.style.width = pct + '%';
    knob.style.left = pct + '%';
    cur.textContent = String(Math.round(ratio * 100));
  }

  seek.addEventListener('mousedown', function (event) {
    dragging = true;
    move(event.clientX);
    event.preventDefault();
  });

  document.addEventListener('mousemove', function (event) {
    if (dragging) { move(event.clientX); }
  });

  document.addEventListener('mouseup', function () {
    if (dragging) {
      dragging = false;
      tip.textContent = '音量：' + cur.textContent;
    }
  });

  select(0);
})();`
      }
    }
  ]
}
