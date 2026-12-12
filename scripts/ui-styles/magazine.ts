import type { DesignDraft } from './types'

/**
 * 杂志 Magazine
 * 视觉规则：米白纸面配纯黑文字与一枚朱红专色油墨，栏位网格、大留白与 1px 发丝线构成版面，标题用衬线大字号，栏目名与图注一律小号字加宽字距。
 */
export function magazineDrafts(): DesignDraft[] {
  return [
    {
      id: 'ui_magazine_page_1',
      name: '杂志 · 封面号',
      description: '杂志封面页：超大刊头、期号横排条幅、封面故事标题与条形码，点击可轮换另一期封面。',
      category: 'page',
      subCategoryId: 'sc_p_showcase',
      tags: ['magazine', 'page', 'cover', 'editorial'],
      files: {
        html: `<!DOCTYPE html>
<html lang="zh-CN">
<head>
<meta charset="UTF-8" />
<meta name="viewport" content="width=device-width, initial-scale=1.0" />
<title>封面 · 拾页</title>
<link rel="stylesheet" href="./style.css" />
</head>
<body>
<header class="masthead">
  <div class="masthead__brand">
    <span class="masthead__logo">拾页</span>
    <span class="masthead__latin">FOLIO QUARTERLY</span>
  </div>
  <nav class="masthead__nav" aria-label="主导航">
    <a href="#">本期</a>
    <a href="#">往期</a>
    <a href="#">订阅</a>
  </nav>
  <div class="masthead__meta">
    <span>NO. 24</span>
    <span>2026 冬季号</span>
    <span>¥ 68</span>
  </div>
</header>

<section class="cover">
  <p class="cover__kicker" id="kicker">封面故事 · COVER STORY</p>
  <h1 class="cover__title" id="title">慢下来的城市</h1>

  <div class="band" id="band">
    <span class="band__tag" id="bandTag">专题</span>
    <span class="band__text" id="bandText">如何在四十分钟里看完一座城</span>
    <span class="band__no" id="bandNo">01</span>
  </div>

  <div class="cover__body">
    <p class="cover__lead" id="lead">我们把周末交还给街道，用脚步丈量那些被导航跳过的角落。</p>
    <ol class="cover__list" id="list"></ol>
  </div>
</section>

<footer class="foot">
  <div class="foot__bar">
    <svg class="barcode" viewBox="0 0 132 34" preserveAspectRatio="none" aria-hidden="true">
      <rect x="0" y="0" width="2" height="34" /><rect x="4" y="0" width="1" height="34" />
      <rect x="7" y="0" width="3" height="34" /><rect x="12" y="0" width="1" height="34" />
      <rect x="15" y="0" width="2" height="34" /><rect x="19" y="0" width="4" height="34" />
      <rect x="25" y="0" width="1" height="34" /><rect x="28" y="0" width="2" height="34" />
      <rect x="32" y="0" width="1" height="34" /><rect x="35" y="0" width="3" height="34" />
      <rect x="40" y="0" width="2" height="34" /><rect x="44" y="0" width="1" height="34" />
      <rect x="47" y="0" width="4" height="34" /><rect x="53" y="0" width="1" height="34" />
      <rect x="56" y="0" width="2" height="34" /><rect x="60" y="0" width="3" height="34" />
      <rect x="65" y="0" width="1" height="34" /><rect x="68" y="0" width="2" height="34" />
      <rect x="72" y="0" width="1" height="34" /><rect x="75" y="0" width="4" height="34" />
      <rect x="81" y="0" width="2" height="34" /><rect x="85" y="0" width="1" height="34" />
      <rect x="88" y="0" width="3" height="34" /><rect x="93" y="0" width="1" height="34" />
      <rect x="96" y="0" width="2" height="34" /><rect x="100" y="0" width="1" height="34" />
      <rect x="103" y="0" width="4" height="34" /><rect x="109" y="0" width="1" height="34" />
      <rect x="112" y="0" width="2" height="34" /><rect x="116" y="0" width="1" height="34" />
      <rect x="119" y="0" width="3" height="34" /><rect x="124" y="0" width="1" height="34" />
      <rect x="127" y="0" width="2" height="34" /><rect x="131" y="0" width="1" height="34" />
    </svg>
    <span class="foot__code">9 772026 120034</span>
  </div>
  <p class="foot__note" id="note">本期主打：城市与时间的重新协商。</p>
  <button class="swap" id="swap" type="button">换一期封面</button>
</footer>

<script src="./script.js"></script>
</body>
</html>`,
        css: `:root{
  --paper:#f6f4ef;
  --paper-2:#ece8df;
  --ink:#111111;
  --ink-2:#3d3b36;
  --ink-3:#807c72;
  --rule:#c6c1b5;
  --rule-soft:#e0dcd1;
  --accent:#c0362c;
  --serif:Georgia,"Songti SC","SimSun",serif;
  --sans:-apple-system,"Segoe UI","PingFang SC","Microsoft YaHei",sans-serif;
  --mono:ui-monospace,Consolas,monospace;
}
*{box-sizing:border-box}
body{
  margin:0;
  min-height:100vh;
  background:var(--paper);
  color:var(--ink);
  font-family:var(--serif);
  -webkit-font-smoothing:antialiased;
}
a{color:inherit}
.masthead{
  display:flex;
  align-items:flex-end;
  gap:32px;
  padding:18px 40px 14px;
  border-bottom:1px solid var(--ink);
}
.masthead__brand{display:flex;align-items:baseline;gap:12px}
.masthead__logo{font-size:30px;font-weight:700;letter-spacing:.14em}
.masthead__latin{font-family:var(--sans);font-size:10px;letter-spacing:.34em;color:var(--ink-3)}
.masthead__nav{display:flex;gap:20px;font-family:var(--sans);font-size:12px;letter-spacing:.16em}
.masthead__nav a{text-decoration:none;text-transform:uppercase}
.masthead__nav a:hover{color:var(--accent)}
.masthead__meta{
  margin-left:auto;
  display:flex;
  gap:22px;
  font-family:var(--mono);
  font-size:11px;
  letter-spacing:.1em;
  color:var(--ink-2);
}
.cover{padding:52px 40px 40px}
.cover__kicker{
  margin:0 0 18px;
  font-family:var(--sans);
  font-size:11px;
  font-weight:700;
  letter-spacing:.34em;
  text-transform:uppercase;
  color:var(--accent);
}
.cover__title{
  margin:0;
  font-size:clamp(46px,10.5vw,124px);
  line-height:.98;
  font-weight:700;
  letter-spacing:-.02em;
}
.band{
  display:flex;
  align-items:center;
  gap:18px;
  margin:26px 0 0;
  padding:14px 18px;
  background:var(--ink);
  color:var(--paper);
  cursor:pointer;
}
.band__tag{
  padding:2px 10px;
  font-family:var(--sans);
  font-size:11px;
  font-weight:700;
  letter-spacing:.24em;
  color:var(--ink);
  background:var(--accent);
}
.band__text{font-size:19px;letter-spacing:.02em}
.band__no{margin-left:auto;font-family:var(--mono);font-size:13px;letter-spacing:.16em}
.cover__body{
  display:grid;
  grid-template-columns:minmax(0,1.15fr) minmax(0,.85fr);
  gap:48px;
  margin-top:40px;
  padding-top:26px;
  border-top:1px solid var(--rule);
}
.cover__lead{
  margin:0;
  font-size:21px;
  line-height:1.72;
  color:var(--ink-2);
}
.cover__list{
  margin:0;
  padding:0;
  list-style:none;
  counter-reset:cover;
}
.cover__list li{
  counter-increment:cover;
  display:flex;
  align-items:baseline;
  gap:12px;
  padding:11px 0;
  border-bottom:1px solid var(--rule-soft);
  font-size:15px;
}
.cover__list li::before{
  content:counter(cover,decimal-leading-zero);
  font-family:var(--mono);
  font-size:11px;
  color:var(--accent);
}
.foot{
  display:flex;
  align-items:flex-end;
  gap:28px;
  padding:18px 40px 28px;
  border-top:1px solid var(--ink);
}
.foot__bar{display:flex;flex-direction:column;gap:4px}
.barcode{display:block;width:132px;height:34px;fill:var(--ink)}
.foot__code{font-family:var(--mono);font-size:10px;letter-spacing:.22em;color:var(--ink-3)}
.foot__note{margin:0;font-family:var(--sans);font-size:12px;letter-spacing:.08em;color:var(--ink-3)}
.swap{
  margin-left:auto;
  padding:11px 24px;
  font-family:var(--sans);
  font-size:12px;
  font-weight:700;
  letter-spacing:.2em;
  color:var(--paper);
  background:var(--ink);
  border:1px solid var(--ink);
  cursor:pointer;
  transition:background .15s ease,color .15s ease;
}
.swap:hover{color:var(--ink);background:transparent}
@media (max-width:760px){
  .masthead{flex-wrap:wrap;gap:14px;padding:16px 20px 12px}
  .masthead__meta{margin-left:0;gap:14px}
  .cover{padding:32px 20px 28px}
  .cover__body{grid-template-columns:minmax(0,1fr);gap:26px}
  .foot{flex-wrap:wrap;padding:16px 20px 24px}
  .swap{margin-left:0;width:100%}
}`,
        js: `/* 封面轮换：点击「换一期封面」或横条切换封面故事 */
(function () {
  var covers = [
    {
      kicker: '封面故事 · COVER STORY',
      title: '慢下来的城市',
      tag: '专题',
      band: '如何在四十分钟里看完一座城',
      no: '01',
      lead: '我们把周末交还给街道，用脚步丈量那些被导航跳过的角落。',
      list: ['凌晨五点的批发市场', '一条街的十七个门牌', '被高楼切碎的天空'],
      note: '本期主打：城市与时间的重新协商。'
    },
    {
      kicker: '封面故事 · COVER STORY',
      title: '一间房的灯',
      tag: '人物',
      band: '三个守夜人，和他们不熄的灯',
      no: '02',
      lead: '凌晨两点的修车铺、便利店的补货车，还有一间医院的长走廊。',
      list: ['修车铺的第三盏灯', '便利店的补货车', '值班室的白炽灯'],
      note: '本期主打：那些维持城市运转的深夜。'
    },
    {
      kicker: '封面故事 · COVER STORY',
      title: '纸的重量',
      tag: '手艺',
      band: '一本杂志从纸浆到装订要经过七十三道工序',
      no: '03',
      lead: '我们走进两家印厂，记录一本刊物落印前的最后一天。',
      list: ['调色车里的四十分钟', '折页机的节奏', '装订线上的最后一针'],
      note: '本期主打：一本刊物的制造过程。'
    }
  ];

  var index = 0;
  var kicker = document.getElementById('kicker');
  var title = document.getElementById('title');
  var bandTag = document.getElementById('bandTag');
  var bandText = document.getElementById('bandText');
  var bandNo = document.getElementById('bandNo');
  var lead = document.getElementById('lead');
  var list = document.getElementById('list');
  var note = document.getElementById('note');
  var swap = document.getElementById('swap');

  function render() {
    var item = covers[index];
    kicker.textContent = item.kicker;
    title.textContent = item.title;
    bandTag.textContent = item.tag;
    bandText.textContent = item.band;
    bandNo.textContent = item.no;
    lead.textContent = item.lead;
    note.textContent = item.note;
    swap.textContent = '换一期封面 · ' + item.no;

    list.innerHTML = '';
    item.list.forEach(function (text) {
      var li = document.createElement('li');
      li.textContent = text;
      list.appendChild(li);
    });
  }

  function next() {
    index = (index + 1) % covers.length;
    render();
  }

  swap.addEventListener('click', next);
  document.getElementById('band').addEventListener('click', next);
  render();
})();`
      }
    },
    {
      id: 'ui_magazine_page_2',
      name: '杂志 · 深度长文',
      description: '单页深度文章：衬线大标题、导语、首字下沉、双栏正文与页脚页码，可切换栏数与字号。',
      category: 'page',
      subCategoryId: 'sc_p_content',
      tags: ['magazine', 'page', 'feature', 'reading'],
      files: {
        html: `<!DOCTYPE html>
<html lang="zh-CN">
<head>
<meta charset="UTF-8" />
<meta name="viewport" content="width=device-width, initial-scale=1.0" />
<title>深度长文 · 拾页</title>
<link rel="stylesheet" href="./style.css" />
</head>
<body>
<div class="progress"><span class="progress__fill" id="progress"></span></div>

<header class="runhead">
  <span class="runhead__brand">拾页 · FOLIO</span>
  <span class="runhead__section">专题 · 城市的呼吸</span>
  <span class="runhead__folio" id="folio">P. 12</span>
</header>

<article class="feature">
  <header class="feature__head">
    <p class="feature__kicker">深度报道 · LONG READ</p>
    <h1 class="feature__title">我们为什么总在赶路</h1>
    <p class="feature__stand">
      效率被当作唯一的美德之后，人们忘记了「到达」本身也值得停留。本篇用三周的时间，
      记录了四位通勤者的日常路线，以及他们在路上失去与捡回的东西。
    </p>
    <div class="feature__byline">
      <span>撰文 / 周砚</span>
      <span>摄影 / 沈默</span>
      <span>2026-12-09</span>
      <span>阅读约 12 分钟</span>
    </div>
  </header>

  <div class="feature__body" id="body">
    <p class="drop">
      早上七点十二分，第三个人关上公寓的门。他的手机屏幕亮着，上面是 37 分钟的通勤预估，
      这条路线他走了四年，却从没注意过第三个路口那家永远亮着灯的修表铺。
    </p>
    <p>
      我们把通勤称作「被浪费的时间」，但很少有人算过这笔账究竟值多少。把它拆开来看，
      一年是四十个工作日，两百四十个法定假日，再乘以每天来回各一小时——这是一个足以
      读完八本书的量。真正被浪费的，也许不是时间，而是那些本可以完成别的事情的注意力。
    </p>
    <h2 class="feature__sub">路线是一种记忆</h2>
    <p>
      通勤者普遍保留着一条几乎不差的路线，误差不超过三分钟。这份精确来自反复，
      也来自回避：只要不拐弯，注意力就可以交给耳机、车窗或手机。绕过那个路口，
      意味着要多花两分钟重新校准身体与街道的关系。
    </p>
    <p>
      在我们跟踪的三十一天里，有九个人主动提出要换一条路走。理由各不相同，
      有人想避开施工围挡，有人只是想让一天从一个不同的方向开始。有意思的是，
      换过路线之后，他们当中有六个人把新路线保留成了默认选项。
    </p>
    <blockquote class="feature__quote">
      真正让人疲惫的不是距离，而是「这段路没有任何事发生」的感觉。
    </blockquote>
    <p>
      摄影记者沈默跟拍的那位受访者把这条变化写进了自己的日记：「拐弯之前我以为我在节省
      时间，拐弯之后我才发现我一直在偿还。」这句话被我们放在了本期封底，
      它没有答案，却准确地描述了一种被拖延的松弛。
    </p>
    <h2 class="feature__sub">慢一点的可能</h2>
    <p>
      慢并不总是效率的反面。在本期采访到的七位受访者中，有五位把「多走五分钟」列进了
      每周最值得保留的三件小事。他们说的慢，和效率管理手册里的慢不是同一件事：
      前者是把时间还给感知，后者只是把损失重新分配。
    </p>
    <p>
      如果路线是一种记忆，那么换路就是给记忆插入新的节点。我们不打算给出结论，
      只希望你在下一个路口多停三秒，看看那家店今天开了没有。
    </p>
  </div>

  <footer class="feature__foot">
    <span class="feature__folio">12</span>
    <span class="feature__foot-note">拾页 · 2026 冬季号 · 第 24 期</span>
  </footer>
</article>

<div class="tools">
  <button class="tools__btn" id="cols" type="button">版式：两栏宽排</button>
  <button class="tools__btn" id="size" type="button">字号：100%</button>
</div>

<script src="./script.js"></script>
</body>
</html>`,
        css: `:root{
  --paper:#f6f4ef;
  --paper-2:#ece8df;
  --ink:#111111;
  --ink-2:#3d3b36;
  --ink-3:#807c72;
  --rule:#c6c1b5;
  --rule-soft:#e0dcd1;
  --accent:#c0362c;
  --serif:Georgia,"Songti SC","SimSun",serif;
  --sans:-apple-system,"Segoe UI","PingFang SC","Microsoft YaHei",sans-serif;
  --mono:ui-monospace,Consolas,monospace;
}
*{box-sizing:border-box}
body{
  margin:0;
  background:var(--paper);
  color:var(--ink);
  font-family:var(--serif);
  -webkit-font-smoothing:antialiased;
}
.progress{
  position:sticky;
  top:0;
  z-index:5;
  height:3px;
  background:var(--rule-soft);
}
.progress__fill{display:block;height:100%;width:0;background:var(--accent)}
.runhead{
  position:sticky;
  top:3px;
  z-index:4;
  display:flex;
  align-items:center;
  gap:26px;
  padding:12px 40px;
  background:var(--paper);
  border-bottom:1px solid var(--rule);
  font-family:var(--sans);
  font-size:11px;
  letter-spacing:.2em;
  text-transform:uppercase;
}
.runhead__brand{font-weight:700;color:var(--accent)}
.runhead__section{color:var(--ink-3)}
.runhead__folio{margin-left:auto;font-family:var(--mono);letter-spacing:.12em}
.feature{max-width:760px;margin:0 auto;padding:60px 40px 120px}
.feature__head{padding-bottom:34px;border-bottom:1px solid var(--ink)}
.feature__kicker{
  margin:0;
  font-family:var(--sans);
  font-size:11px;
  font-weight:700;
  letter-spacing:.34em;
  text-transform:uppercase;
  color:var(--accent);
}
.feature__title{
  margin:20px 0 22px;
  font-size:clamp(34px,5.4vw,58px);
  line-height:1.16;
  font-weight:700;
  letter-spacing:-.01em;
}
.feature__stand{
  margin:0;
  font-size:19px;
  line-height:1.78;
  color:var(--ink-2);
}
.feature__byline{
  display:flex;
  flex-wrap:wrap;
  gap:20px;
  margin-top:28px;
  font-family:var(--sans);
  font-size:12px;
  letter-spacing:.1em;
  color:var(--ink-3);
}
.feature__body{
  margin-top:38px;
  font-size:16px;
  line-height:1.92;
  column-count:2;
  column-gap:38px;
  column-rule:1px solid var(--rule-soft);
}
.feature__body.is-wide{column-count:3;column-gap:30px}
.feature__body p{margin:0 0 18px;text-align:justify}
.feature__body .drop::first-letter{
  float:left;
  padding:6px 10px 0 0;
  font-size:62px;
  line-height:.82;
  font-weight:700;
  color:var(--accent);
}
.feature__sub{
  margin:26px 0 14px;
  font-family:var(--sans);
  font-size:13px;
  font-weight:700;
  letter-spacing:.16em;
  text-transform:uppercase;
  break-after:avoid;
}
.feature__quote{
  margin:24px 0;
  padding:2px 0 2px 18px;
  border-left:2px solid var(--accent);
  font-size:19px;
  line-height:1.7;
  font-style:italic;
  color:var(--ink);
  break-inside:avoid;
}
.feature__foot{
  display:flex;
  align-items:baseline;
  gap:18px;
  margin-top:52px;
  padding-top:18px;
  border-top:1px solid var(--rule);
  font-family:var(--sans);
  font-size:12px;
  letter-spacing:.14em;
  color:var(--ink-3);
}
.feature__folio{
  font-family:var(--serif);
  font-size:34px;
  font-weight:700;
  color:var(--ink);
}
.feature__foot-note{color:var(--ink-3)}
.tools{
  position:fixed;
  right:20px;
  bottom:20px;
  z-index:6;
  display:flex;
  gap:10px;
}
.tools__btn{
  padding:10px 18px;
  font-family:var(--sans);
  font-size:11px;
  font-weight:700;
  letter-spacing:.16em;
  color:var(--paper);
  background:var(--ink);
  border:1px solid var(--ink);
  cursor:pointer;
  transition:color .15s ease,background .15s ease;
}
.tools__btn:hover{color:var(--ink);background:transparent}
@media (max-width:760px){
  .runhead{padding:10px 20px;gap:14px}
  .feature{padding:36px 20px 96px}
  .feature__body{column-count:1}
  .feature__body.is-wide{column-count:1}
  .tools{left:20px;right:20px;justify-content:flex-end}
}`,
        js: `/* 栏数切换、字号切换与阅读进度 */
(function () {
  var body = document.getElementById('body');
  var colsBtn = document.getElementById('cols');
  var sizeBtn = document.getElementById('size');
  var fill = document.getElementById('progress');
  var folio = document.getElementById('folio');
  var wide = false;
  var scales = [1, 1.08, 1.16];
  var scaleIndex = 0;

  colsBtn.addEventListener('click', function () {
    wide = !wide;
    body.classList.toggle('is-wide', wide);
    colsBtn.textContent = '版式：' + (wide ? '三栏密排' : '两栏宽排');
  });

  sizeBtn.addEventListener('click', function () {
    scaleIndex = (scaleIndex + 1) % scales.length;
    body.style.fontSize = (16 * scales[scaleIndex]).toFixed(1) + 'px';
    sizeBtn.textContent = '字号：' + Math.round(scales[scaleIndex] * 100) + '%';
  });

  function sync() {
    var max = document.body.scrollHeight - window.innerHeight;
    var ratio = max > 0 ? window.scrollY / max : 0;
    var pct = Math.min(1, Math.max(0, ratio));
    fill.style.width = (pct * 100).toFixed(2) + '%';
    folio.textContent = 'P. ' + (12 + Math.round(pct * 36));
  }

  window.addEventListener('scroll', sync, { passive: true });
  sync();
})();`
      }
    },
    {
      id: 'ui_magazine_page_3',
      name: '杂志 · 跨页双栏',
      description: '跨页双栏版式：左右不对称栏位、中部出血图版、图注与边栏引文，可切换两种版面方案。',
      category: 'page',
      subCategoryId: 'sc_p_content',
      tags: ['magazine', 'page', 'spread', 'layout'],
      files: {
        html: `<!DOCTYPE html>
<html lang="zh-CN">
<head>
<meta charset="UTF-8" />
<meta name="viewport" content="width=device-width, initial-scale=1.0" />
<title>跨页双栏 · 拾页</title>
<link rel="stylesheet" href="./style.css" />
</head>
<body>
<header class="runhead">
  <span class="runhead__brand">拾页 · FOLIO</span>
  <span class="runhead__section">跨页 · SPREAD 18 — 19</span>
  <span class="runhead__folio">P. 18</span>
</header>

<main class="spread is-a" id="spread">
  <section class="cell cell--left">
    <p class="cell__kicker">手艺 · CRAFT</p>
    <h1 class="cell__title">两种手艺</h1>
    <p class="cell__text">
      一位做旧钟表的师傅和一位修复古籍的修复师，工作的共同点是：都不允许自己成为最后一道工序。
      他们把时间拆成可以被检查的步骤，再把判断交给下一个人。
    </p>
    <p class="cell__text">
      我们在同一条街上拜访了他们。街道很窄，两个铺面只隔一堵墙，却像是两种完全相反的时间观。
    </p>
  </section>

  <section class="cell cell--right">
    <p class="cell__text">
      钟表师傅的桌上摆着十七种起子，每一种都有名字。他修完一只表，会把它翻过来，
      听三秒钟，再交给下一个师傅复检。修复师的动作更安静：纸、浆糊、镊子、一盏斜射的灯。
    </p>
    <p class="cell__text">
      两种手艺都在做同一件事——把「看起来没问题」翻译成「确实没问题」。区别只在于，
      一种用耳朵，一种用手指。
    </p>
  </section>

  <figure class="plate" id="plate">
    <svg class="plate__art" viewBox="0 0 640 250" aria-label="图版：城南街区的走访底图">
      <rect class="plate__field" x="0" y="0" width="640" height="250" />
      <g class="plate__lines">
        <path d="M0 62h640M0 125h640M0 188h640" />
        <path d="M128 0v250M266 0v250M404 0v250M542 0v250" />
      </g>
      <g class="plate__blocks">
        <rect x="14" y="14" width="96" height="30" />
        <rect x="146" y="78" width="104" height="30" />
        <rect x="288" y="14" width="98" height="30" />
        <rect x="420" y="142" width="108" height="30" />
      </g>
      <circle class="plate__sun" cx="566" cy="62" r="27" />
      <path class="plate__route" d="M0 212 C120 190 200 232 320 210 S520 168 640 190" />
    </svg>
    <figcaption class="plate__cap">
      <span class="plate__cap-no">图 01</span>
      城南街区的走访底图：两间铺面之间隔着一堵墙，步行一百二十步。
    </figcaption>
  </figure>

  <aside class="quote">
    <p class="quote__text">「我不允许自己是最后一道工序。判断要交给别人，这样错的地方才找得出来。」</p>
    <p class="quote__from">—— 陈守时，五十七岁，钟表修复师</p>
  </aside>
</main>

<div class="tools">
  <button class="tools__btn" id="toggle" type="button">版式：A 型</button>
  <button class="tools__btn" id="bare" type="button">图版：带图注</button>
</div>

<script src="./script.js"></script>
</body>
</html>`,
        css: `:root{
  --paper:#f6f4ef;
  --paper-2:#ece8df;
  --ink:#111111;
  --ink-2:#3d3b36;
  --ink-3:#807c72;
  --rule:#c6c1b5;
  --rule-soft:#e0dcd1;
  --accent:#c0362c;
  --serif:Georgia,"Songti SC","SimSun",serif;
  --sans:-apple-system,"Segoe UI","PingFang SC","Microsoft YaHei",sans-serif;
  --mono:ui-monospace,Consolas,monospace;
}
*{box-sizing:border-box}
body{
  margin:0;
  background:var(--paper);
  color:var(--ink);
  font-family:var(--serif);
  -webkit-font-smoothing:antialiased;
}
.runhead{
  display:flex;
  align-items:center;
  gap:26px;
  padding:12px 40px;
  border-bottom:1px solid var(--ink);
  font-family:var(--sans);
  font-size:11px;
  letter-spacing:.2em;
  text-transform:uppercase;
}
.runhead__brand{font-weight:700;color:var(--accent)}
.runhead__section{color:var(--ink-3)}
.runhead__folio{margin-left:auto;font-family:var(--mono);letter-spacing:.12em}
.spread{
  display:grid;
  grid-template-columns:minmax(0,.82fr) minmax(0,1.18fr);
  gap:0 44px;
  max-width:1080px;
  margin:0 auto;
  padding:52px 40px 110px;
}
.cell{padding-bottom:34px}
.cell--left{border-right:1px solid var(--rule-soft);padding-right:44px}
.cell__kicker{
  margin:0 0 16px;
  font-family:var(--sans);
  font-size:11px;
  font-weight:700;
  letter-spacing:.34em;
  text-transform:uppercase;
  color:var(--accent);
}
.cell__title{
  margin:0 0 22px;
  font-size:clamp(32px,4.6vw,50px);
  line-height:1.14;
  font-weight:700;
  letter-spacing:-.01em;
}
.cell__text{margin:0 0 18px;font-size:16px;line-height:1.9;color:var(--ink-2);text-align:justify}
.plate{
  grid-column:1 / -1;
  margin:34px 0 0;
  padding-top:20px;
  border-top:1px solid var(--ink);
}
.plate__art{display:block;width:100%;height:auto}
.plate__field{fill:var(--paper-2)}
.plate__lines path{fill:none;stroke:var(--rule);stroke-width:1}
.plate__blocks rect{fill:none;stroke:var(--ink);stroke-width:1}
.plate__sun{fill:var(--accent)}
.plate__route{fill:none;stroke:var(--ink);stroke-width:1.4;stroke-dasharray:5 4}
.plate__cap{
  display:flex;
  gap:14px;
  margin-top:12px;
  font-family:var(--sans);
  font-size:12px;
  line-height:1.7;
  color:var(--ink-3);
}
.plate__cap-no{
  flex:none;
  font-weight:700;
  letter-spacing:.16em;
  color:var(--accent);
  text-transform:uppercase;
}
.plate.is-bare{padding-top:0;border-top:0}
.plate.is-bare .plate__cap{display:none}
.quote{
  margin:36px 0 0;
  padding:24px 26px;
  border:1px solid var(--ink);
}
.quote__text{
  margin:0;
  font-size:24px;
  line-height:1.62;
  letter-spacing:-.005em;
}
.quote__from{
  margin:18px 0 0;
  font-family:var(--sans);
  font-size:11px;
  letter-spacing:.18em;
  color:var(--ink-3);
}
.spread.is-a{
  grid-template-columns:minmax(0,.82fr) minmax(0,1.18fr);
}
.spread.is-b{
  grid-template-columns:minmax(0,1.24fr) minmax(0,.76fr);
}
.spread.is-b .cell--left{border-right:0;padding-right:0}
.spread.is-b .cell--right{border-left:1px solid var(--rule-soft);padding-left:44px}
.spread.is-b .quote{
  grid-column:1;
  margin:36px 44px 0 0;
}
.spread.is-b .plate{margin-top:0}
.tools{
  position:fixed;
  right:20px;
  bottom:20px;
  z-index:6;
  display:flex;
  gap:10px;
}
.tools__btn{
  padding:10px 18px;
  font-family:var(--sans);
  font-size:11px;
  font-weight:700;
  letter-spacing:.16em;
  color:var(--paper);
  background:var(--ink);
  border:1px solid var(--ink);
  cursor:pointer;
  transition:color .15s ease,background .15s ease;
}
.tools__btn:hover{color:var(--ink);background:transparent}
@media (max-width:820px){
  .runhead{padding:10px 20px;gap:14px}
  .spread{grid-template-columns:minmax(0,1fr);padding:32px 20px 96px}
  .cell--left{border-right:0;padding-right:0}
  .spread.is-b .cell--right{border-left:0;padding-left:0}
  .spread.is-b .quote{margin-right:0}
  .tools{left:20px;right:20px;justify-content:flex-end}
}`,
        js: `/* 版式方案切换与图版出血切换 */
(function () {
  var spread = document.getElementById('spread');
  var plate = document.getElementById('plate');
  var toggle = document.getElementById('toggle');
  var bare = document.getElementById('bare');
  var variants = ['a', 'b'];
  var index = 0;

  toggle.addEventListener('click', function () {
    index = (index + 1) % variants.length;
    spread.className = 'spread is-' + variants[index];
    toggle.textContent = '版式：' + variants[index].toUpperCase() + ' 型';
  });

  bare.addEventListener('click', function () {
    var on = plate.classList.toggle('is-bare');
    bare.textContent = '图版：' + (on ? '出血无图注' : '带图注');
  });
})();`
      }
    },
    {
      id: 'ui_magazine_page_4',
      name: '杂志 · 期号目录',
      description: '期号目录页：栏目分组清单、标题右对齐页码与点线引导线，按专题或栏目筛选条目。',
      category: 'page',
      subCategoryId: 'sc_p_catalog',
      tags: ['magazine', 'page', 'contents', 'index'],
      files: {
        html: `<!DOCTYPE html>
<html lang="zh-CN">
<head>
<meta charset="UTF-8" />
<meta name="viewport" content="width=device-width, initial-scale=1.0" />
<title>期号目录 · 拾页</title>
<link rel="stylesheet" href="./style.css" />
</head>
<body>
<header class="head">
  <h1 class="head__title">目录</h1>
  <span class="head__issue">CONTENTS · NO. 24 · 2026 冬季号</span>
</header>

<nav class="filter" id="filter" aria-label="栏目筛选">
  <button class="filter__btn is-on" type="button" data-key="all">全部</button>
  <button class="filter__btn" type="button" data-key="feature">专题</button>
  <button class="filter__btn" type="button" data-key="people">人物</button>
  <button class="filter__btn" type="button" data-key="place">现场</button>
  <button class="filter__btn" type="button" data-key="column">专栏</button>
</nav>

<div class="wrap">
  <ol class="toc" id="toc">
    <li class="toc__group" data-group="feature">
      <h2 class="toc__group-title">专题 <span>FEATURE</span></h2>
      <ul class="toc__items">
        <li class="toc__item" data-key="feature"><span class="toc__name">慢下来的城市</span><span class="toc__dots"></span><span class="toc__page">06</span></li>
        <li class="toc__item" data-key="feature"><span class="toc__name">我们为什么总在赶路</span><span class="toc__dots"></span><span class="toc__page">12</span></li>
        <li class="toc__item" data-key="feature"><span class="toc__name">两种手艺</span><span class="toc__dots"></span><span class="toc__page">18</span></li>
      </ul>
    </li>

    <li class="toc__group" data-group="people">
      <h2 class="toc__group-title">人物 <span>PEOPLE</span></h2>
      <ul class="toc__items">
        <li class="toc__item" data-key="people"><span class="toc__name">把一条街画成地图的人</span><span class="toc__dots"></span><span class="toc__page">28</span></li>
        <li class="toc__item" data-key="people"><span class="toc__name">守夜的三个钟表匠</span><span class="toc__dots"></span><span class="toc__page">34</span></li>
      </ul>
    </li>

    <li class="toc__group" data-group="place">
      <h2 class="toc__group-title">现场 <span>ON SITE</span></h2>
      <ul class="toc__items">
        <li class="toc__item" data-key="place"><span class="toc__name">凌晨五点的批发市场</span><span class="toc__dots"></span><span class="toc__page">40</span></li>
        <li class="toc__item" data-key="place"><span class="toc__name">一间印刷厂的最后一夜</span><span class="toc__dots"></span><span class="toc__page">44</span></li>
      </ul>
    </li>

    <li class="toc__group" data-group="column">
      <h2 class="toc__group-title">专栏 <span>COLUMN</span></h2>
      <ul class="toc__items">
        <li class="toc__item" data-key="column"><span class="toc__name">纸的重量</span><span class="toc__dots"></span><span class="toc__page">52</span></li>
        <li class="toc__item" data-key="column"><span class="toc__name">读者来信</span><span class="toc__dots"></span><span class="toc__page">58</span></li>
        <li class="toc__item" data-key="column"><span class="toc__name">封面故事手记</span><span class="toc__dots"></span><span class="toc__page">60</span></li>
      </ul>
    </li>
  </ol>

  <p class="empty" id="empty" hidden>该栏目本期没有内容</p>
</div>

<footer class="foot">
  <span id="count">共 10 篇</span>
  <span>拾页 · 2026 冬季号 · 第 24 期 · 定价 ¥ 68</span>
</footer>

<script src="./script.js"></script>
</body>
</html>`,
        css: `:root{
  --paper:#f6f4ef;
  --paper-2:#ece8df;
  --ink:#111111;
  --ink-2:#3d3b36;
  --ink-3:#807c72;
  --rule:#c6c1b5;
  --rule-soft:#e0dcd1;
  --accent:#c0362c;
  --serif:Georgia,"Songti SC","SimSun",serif;
  --sans:-apple-system,"Segoe UI","PingFang SC","Microsoft YaHei",sans-serif;
  --mono:ui-monospace,Consolas,monospace;
}
*{box-sizing:border-box}
body{
  margin:0;
  min-height:100vh;
  display:flex;
  flex-direction:column;
  background:var(--paper);
  color:var(--ink);
  font-family:var(--serif);
  -webkit-font-smoothing:antialiased;
}
.head{
  display:flex;
  align-items:baseline;
  gap:26px;
  padding:52px 40px 16px;
  border-bottom:1px solid var(--ink);
}
.head__title{margin:0;font-size:clamp(38px,6vw,64px);font-weight:700;letter-spacing:.08em}
.head__issue{font-family:var(--sans);font-size:11px;letter-spacing:.26em;color:var(--ink-3)}
.filter{
  display:flex;
  flex-wrap:wrap;
  gap:0;
  padding:0 40px;
  border-bottom:1px solid var(--rule);
}
.filter__btn{
  padding:14px 22px 12px;
  font-family:var(--sans);
  font-size:12px;
  font-weight:700;
  letter-spacing:.18em;
  color:var(--ink-3);
  background:transparent;
  border:0;
  border-right:1px solid var(--rule-soft);
  cursor:pointer;
  transition:color .15s ease;
}
.filter__btn:first-child{padding-left:0}
.filter__btn:hover{color:var(--ink)}
.filter__btn.is-on{color:var(--accent)}
.wrap{flex:1;max-width:900px;width:100%;margin:0 auto;padding:36px 40px 60px}
.toc{margin:0;padding:0;list-style:none}
.toc__group{margin-bottom:38px}
.toc__group.is-hidden{display:none}
.toc__group-title{
  display:flex;
  align-items:baseline;
  gap:14px;
  margin:0 0 6px;
  padding-bottom:10px;
  border-bottom:1px solid var(--ink);
  font-size:22px;
  font-weight:700;
  letter-spacing:.06em;
}
.toc__group-title span{
  font-family:var(--sans);
  font-size:10px;
  font-weight:700;
  letter-spacing:.3em;
  color:var(--accent);
}
.toc__items{list-style:none;margin:0;padding:0}
.toc__item{
  display:flex;
  align-items:baseline;
  gap:10px;
  padding:13px 4px;
  border-bottom:1px solid var(--rule-soft);
  cursor:pointer;
  transition:background .15s ease,color .15s ease;
}
.toc__item:hover{background:var(--paper-2)}
.toc__item.is-on{background:var(--paper-2);color:var(--accent)}
.toc__item.is-hidden{display:none}
.toc__name{font-size:17px}
.toc__dots{flex:1;border-bottom:1px dotted var(--rule);transform:translateY(-4px)}
.toc__page{font-family:var(--mono);font-size:13px;color:var(--ink-3);letter-spacing:.06em}
.empty{
  margin:30px 0 0;
  padding:40px;
  text-align:center;
  font-family:var(--sans);
  font-size:13px;
  letter-spacing:.1em;
  color:var(--ink-3);
  border:1px solid var(--rule);
}
.foot{
  display:flex;
  justify-content:space-between;
  gap:20px;
  padding:16px 40px;
  border-top:1px solid var(--ink);
  font-family:var(--sans);
  font-size:11px;
  letter-spacing:.16em;
  color:var(--ink-3);
}
@media (max-width:720px){
  .head{padding:32px 20px 14px;flex-wrap:wrap;gap:12px}
  .filter{padding:0 20px}
  .wrap{padding:26px 20px 44px}
  .foot{flex-direction:column;gap:6px;padding:14px 20px}
}`,
        js: `/* 目录筛选：按栏目隐藏条目并统计数量 */
(function () {
  var buttons = Array.prototype.slice.call(document.querySelectorAll('#filter .filter__btn'));
  var groups = Array.prototype.slice.call(document.querySelectorAll('.toc__group'));
  var items = Array.prototype.slice.call(document.querySelectorAll('.toc__item'));
  var empty = document.getElementById('empty');
  var count = document.getElementById('count');

  buttons.forEach(function (btn) {
    btn.addEventListener('click', function () {
      buttons.forEach(function (b) { b.classList.toggle('is-on', b === btn); });
      var key = btn.dataset.key;
      var visible = 0;

      items.forEach(function (item) {
        var show = key === 'all' || item.dataset.key === key;
        item.classList.toggle('is-hidden', !show);
        if (show) { visible += 1; }
      });

      groups.forEach(function (group) {
        var any = group.querySelectorAll('.toc__item:not(.is-hidden)').length > 0;
        group.classList.toggle('is-hidden', !any);
      });

      count.textContent = '共 ' + visible + ' 篇';
      empty.hidden = visible > 0;
    });
  });

  items.forEach(function (item) {
    item.addEventListener('click', function () {
      items.forEach(function (row) { row.classList.remove('is-on'); });
      item.classList.add('is-on');
    });
  });
})();`
      }
    },
    {
      id: 'ui_magazine_page_5',
      name: '杂志 · 人物访谈',
      description: '人物访谈页：大幅肖像、问答体排版、侧栏作者小传与大字引文，问答可逐条展开。',
      category: 'page',
      subCategoryId: 'sc_p_showcase',
      tags: ['magazine', 'page', 'interview', 'profile'],
      files: {
        html: `<!DOCTYPE html>
<html lang="zh-CN">
<head>
<meta charset="UTF-8" />
<meta name="viewport" content="width=device-width, initial-scale=1.0" />
<title>人物访谈 · 拾页</title>
<link rel="stylesheet" href="./style.css" />
</head>
<body>
<header class="head">
  <span class="head__kicker">人物 · INTERVIEW</span>
  <h1 class="head__title">把一条街画成地图的人</h1>
  <span class="head__issue">对话 / 周砚 · 2026 冬季号</span>
</header>

<main class="interview">
  <figure class="portrait">
    <svg class="portrait__art" viewBox="0 0 300 380" aria-label="受访者肖像速写">
      <rect class="portrait__bg" x="0" y="0" width="300" height="380" />
      <g class="portrait__lines">
        <path d="M0 44h300M0 88h300M0 132h300M0 176h300M0 220h300M0 264h300M0 308h300M0 352h300" />
      </g>
      <circle class="portrait__head" cx="150" cy="140" r="60" />
      <path class="portrait__body" d="M38 380c0-70 50-116 112-116s112 46 112 116z" />
    </svg>
    <figcaption class="portrait__cap">受访者 · 沈默，街头速写作者</figcaption>
  </figure>

  <div class="qa" id="qa">
    <article class="qa__item">
      <button class="qa__q" type="button"><span class="qa__mark">问</span>你是怎么开始画这条街的？</button>
      <div class="qa__a">
        <p>
          起初只是因为画不下整条街。一条街从这头走到那头要三十分钟，画完天就黑了，
          于是我开始只画路口、门牌和早上七点的影子。画了两年，反而比从前更清楚整条街的样子。
        </p>
      </div>
    </article>

    <article class="qa__item">
      <button class="qa__q" type="button"><span class="qa__mark">问</span>速写和照片的区别在哪里？</button>
      <div class="qa__a">
        <p>
          照片替你记住，速写替你判断。拍照的时候我在选构图，画的时候我在选意义——
          哪一扇门是开着的，哪棵树被自行车挡住了。画完的那张纸上，有一半是我当时没看见的东西。
        </p>
      </div>
    </article>

    <article class="qa__item">
      <button class="qa__q" type="button"><span class="qa__mark">问</span>这些画最后会用在哪里？</button>
      <div class="qa__a">
        <p>
          一部分进了市政厅的展廊，大部分留在我自己的本子里。本子比画多得多，
          我把每天路过的时间写在页脚，某天回头翻，才知道哪几周我走得特别慢。
        </p>
      </div>
    </article>

    <button class="qa__all" id="all" type="button">展开全部问答</button>
  </div>

  <aside class="bio">
    <h2 class="bio__title">关于作者</h2>
    <p class="bio__text">
      沈默，本刊特约作者，长期记录城市边缘的日常。已出版《路口笔记》，
      现为「慢地图」项目发起人。
    </p>
    <dl class="bio__list">
      <div><dt>常驻</dt><dd>城南</dd></div>
      <div><dt>本刊期号</dt><dd>第 14 / 24 期</dd></div>
      <div><dt>联系方式</dt><dd>letters@folio.test</dd></div>
    </dl>
  </aside>

  <blockquote class="pull">
    「我画的从来不是这条街，是我在这条街上度过的那些分钟。」
  </blockquote>
</main>

<script src="./script.js"></script>
</body>
</html>`,
        css: `:root{
  --paper:#f6f4ef;
  --paper-2:#ece8df;
  --ink:#111111;
  --ink-2:#3d3b36;
  --ink-3:#807c72;
  --rule:#c6c1b5;
  --rule-soft:#e0dcd1;
  --accent:#c0362c;
  --serif:Georgia,"Songti SC","SimSun",serif;
  --sans:-apple-system,"Segoe UI","PingFang SC","Microsoft YaHei",sans-serif;
  --mono:ui-monospace,Consolas,monospace;
}
*{box-sizing:border-box}
body{
  margin:0;
  background:var(--paper);
  color:var(--ink);
  font-family:var(--serif);
  -webkit-font-smoothing:antialiased;
}
.head{
  display:flex;
  flex-direction:column;
  gap:12px;
  padding:48px 40px 24px;
  border-bottom:1px solid var(--ink);
}
.head__kicker{
  font-family:var(--sans);
  font-size:11px;
  font-weight:700;
  letter-spacing:.34em;
  text-transform:uppercase;
  color:var(--accent);
}
.head__title{margin:0;font-size:clamp(34px,5.6vw,60px);line-height:1.12;font-weight:700;letter-spacing:-.01em}
.head__issue{font-family:var(--sans);font-size:11px;letter-spacing:.2em;color:var(--ink-3)}
.interview{
  display:grid;
  grid-template-columns:minmax(0,.78fr) minmax(0,1.22fr);
  gap:0 46px;
  max-width:1080px;
  margin:0 auto;
  padding:44px 40px 100px;
}
.portrait{margin:0 0 34px}
.portrait__art{display:block;width:100%;height:auto}
.portrait__bg{fill:var(--paper-2)}
.portrait__lines path{fill:none;stroke:var(--rule);stroke-width:1}
.portrait__head{fill:none;stroke:var(--ink);stroke-width:1.6}
.portrait__body{fill:var(--ink)}
.portrait__cap{
  margin-top:10px;
  font-family:var(--sans);
  font-size:11px;
  letter-spacing:.16em;
  color:var(--ink-3);
}
.qa{min-width:0}
.qa__item{border-top:1px solid var(--rule)}
.qa__item:last-of-type{border-bottom:1px solid var(--rule)}
.qa__q{
  display:flex;
  align-items:baseline;
  gap:14px;
  width:100%;
  padding:20px 0;
  font-family:var(--serif);
  font-size:20px;
  line-height:1.5;
  text-align:left;
  color:var(--ink);
  background:transparent;
  border:0;
  cursor:pointer;
}
.qa__mark{
  flex:none;
  width:24px;height:24px;
  display:grid;
  place-items:center;
  font-family:var(--sans);
  font-size:11px;
  font-weight:700;
  color:var(--paper);
  background:var(--ink);
}
.qa__item.is-open .qa__mark{background:var(--accent)}
.qa__a{
  max-height:0;
  overflow:hidden;
  transition:max-height .3s ease;
}
.qa__a p{
  margin:0 0 22px;
  padding-left:38px;
  font-size:16px;
  line-height:1.9;
  color:var(--ink-2);
  text-align:justify;
}
.qa__all{
  margin-top:24px;
  padding:11px 24px;
  font-family:var(--sans);
  font-size:11px;
  font-weight:700;
  letter-spacing:.2em;
  color:var(--paper);
  background:var(--ink);
  border:1px solid var(--ink);
  cursor:pointer;
}
.qa__all:hover{color:var(--ink);background:transparent}
.bio{
  grid-column:1;
  margin-top:44px;
  padding-top:22px;
  border-top:1px solid var(--ink);
}
.bio__title{
  margin:0 0 14px;
  font-family:var(--sans);
  font-size:12px;
  font-weight:700;
  letter-spacing:.26em;
  text-transform:uppercase;
}
.bio__text{margin:0 0 18px;font-size:14px;line-height:1.85;color:var(--ink-2)}
.bio__list{margin:0;display:grid;gap:10px}
.bio__list div{display:flex;gap:14px;font-family:var(--sans);font-size:12px}
.bio__list dt{width:78px;flex:none;letter-spacing:.14em;color:var(--ink-3)}
.bio__list dd{margin:0;font-family:var(--mono);color:var(--ink-2)}
.pull{
  grid-column:2;
  margin:44px 0 0;
  padding:0 0 0 0;
  font-size:clamp(22px,3vw,34px);
  line-height:1.55;
  letter-spacing:-.01em;
}
.pull::before{
  content:"“";
  display:block;
  font-size:52px;
  line-height:.6;
  color:var(--accent);
}
@media (max-width:820px){
  .head{padding:32px 20px 20px}
  .interview{grid-template-columns:minmax(0,1fr);padding:30px 20px 80px}
  .bio,.pull{grid-column:1}
}`,
        js: `/* 问答展开：单条手风琴 + 全部展开 */
(function () {
  var items = Array.prototype.slice.call(document.querySelectorAll('.qa__item'));
  var allBtn = document.getElementById('all');
  var allOpen = false;

  function setState(item, open) {
    item.classList.toggle('is-open', open);
    var body = item.querySelector('.qa__a');
    body.style.maxHeight = open ? body.scrollHeight + 'px' : '0px';
  }

  items.forEach(function (item) {
    item.querySelector('.qa__q').addEventListener('click', function () {
      var open = !item.classList.contains('is-open');
      items.forEach(function (row) { setState(row, false); });
      setState(item, open);
      allOpen = false;
      allBtn.textContent = '展开全部问答';
    });
  });

  allBtn.addEventListener('click', function () {
    allOpen = !allOpen;
    items.forEach(function (row) { setState(row, allOpen); });
    allBtn.textContent = allOpen ? '收起全部问答' : '展开全部问答';
  });

  setState(items[0], true);
})();`
      }
    },
    {
      id: 'ui_magazine_page_6',
      name: '杂志 · 订阅购买',
      description: '杂志订阅页：往期封面缩略网格、三档订阅方案、样刊阅读入口与合计金额，切换方案即时更新价格。',
      category: 'page',
      subCategoryId: 'sc_p_landing',
      tags: ['magazine', 'page', 'subscribe', 'shop'],
      files: {
        html: `<!DOCTYPE html>
<html lang="zh-CN">
<head>
<meta charset="UTF-8" />
<meta name="viewport" content="width=device-width, initial-scale=1.0" />
<title>订阅 · 拾页</title>
<link rel="stylesheet" href="./style.css" />
</head>
<body>
<header class="head">
  <h1 class="head__title">订阅拾页</h1>
  <span class="head__note">每季一期 · 纸质 + 电子 · 顺丰到付</span>
</header>

<main class="wrap">
  <section class="issues">
    <header class="section__head">
      <h2 class="section__title">往期封面</h2>
      <span class="section__hint" id="issueHint">已选：NO.24 2026 冬季号</span>
    </header>
    <ul class="issues__grid" id="issues">
      <li class="issue is-on" data-no="NO.24 · 2026 冬季号">
        <span class="issue__cover issue__cover--1"><span class="issue__logo">拾页</span><span class="issue__rule"></span><span class="issue__tag">慢下来的城市</span></span>
        <span class="issue__no">NO.24</span>
      </li>
      <li class="issue" data-no="NO.23 · 2026 秋季号">
        <span class="issue__cover issue__cover--2"><span class="issue__logo">拾页</span><span class="issue__rule"></span><span class="issue__tag">一间房的灯</span></span>
        <span class="issue__no">NO.23</span>
      </li>
      <li class="issue" data-no="NO.22 · 2026 夏季号">
        <span class="issue__cover issue__cover--3"><span class="issue__logo">拾页</span><span class="issue__rule"></span><span class="issue__tag">纸的重量</span></span>
        <span class="issue__no">NO.22</span>
      </li>
      <li class="issue" data-no="NO.21 · 2026 春季号">
        <span class="issue__cover issue__cover--4"><span class="issue__logo">拾页</span><span class="issue__rule"></span><span class="issue__tag">南方潮湿</span></span>
        <span class="issue__no">NO.21</span>
      </li>
      <li class="issue" data-no="NO.20 · 2025 冬季号">
        <span class="issue__cover issue__cover--5"><span class="issue__logo">拾页</span><span class="issue__rule"></span><span class="issue__tag">夜行清单</span></span>
        <span class="issue__no">NO.20</span>
      </li>
    </ul>
  </section>

  <section class="plans">
    <header class="section__head">
      <h2 class="section__title">订阅方案</h2>
      <span class="section__hint">随时可停</span>
    </header>
    <div class="plans__list" id="plans">
      <label class="plan is-on">
        <input type="radio" name="plan" value="68" checked />
        <span class="plan__name">单期</span>
        <span class="plan__price">¥ 68</span>
        <span class="plan__desc">单本纸质 + 电子版</span>
      </label>
      <label class="plan">
        <input type="radio" name="plan" value="372" />
        <span class="plan__name">半年</span>
        <span class="plan__price">¥ 372</span>
        <span class="plan__desc">两期，附赠往期目录册</span>
      </label>
      <label class="plan">
        <input type="radio" name="plan" value="680" />
        <span class="plan__name">全年</span>
        <span class="plan__price">¥ 680</span>
        <span class="plan__desc">四期，附赠年度手提袋</span>
      </label>
    </div>
  </section>

  <aside class="summary">
    <span class="summary__label">合计</span>
    <strong class="summary__price" id="total">¥ 68</strong>
    <span class="summary__note" id="note">单期订阅 · 顺丰到付 · 含电子版</span>
    <button class="summary__buy" id="buy" type="button">立即订阅</button>
    <button class="summary__sample" id="sample" type="button">先读样刊</button>
  </aside>
</main>

<script src="./script.js"></script>
</body>
</html>`,
        css: `:root{
  --paper:#f6f4ef;
  --paper-2:#ece8df;
  --ink:#111111;
  --ink-2:#3d3b36;
  --ink-3:#807c72;
  --rule:#c6c1b5;
  --rule-soft:#e0dcd1;
  --accent:#c0362c;
  --serif:Georgia,"Songti SC","SimSun",serif;
  --sans:-apple-system,"Segoe UI","PingFang SC","Microsoft YaHei",sans-serif;
  --mono:ui-monospace,Consolas,monospace;
}
*{box-sizing:border-box}
body{
  margin:0;
  min-height:100vh;
  background:var(--paper);
  color:var(--ink);
  font-family:var(--serif);
  -webkit-font-smoothing:antialiased;
}
.head{
  display:flex;
  align-items:baseline;
  gap:26px;
  flex-wrap:wrap;
  padding:44px 40px 20px;
  border-bottom:1px solid var(--ink);
}
.head__title{margin:0;font-size:clamp(34px,5vw,56px);font-weight:700;letter-spacing:.02em}
.head__note{font-family:var(--sans);font-size:11px;letter-spacing:.2em;color:var(--ink-3)}
.wrap{
  display:grid;
  grid-template-columns:minmax(0,1fr) 280px;
  gap:0 48px;
  max-width:1080px;
  margin:0 auto;
  padding:34px 40px 90px;
}
.section__head{
  display:flex;
  align-items:baseline;
  justify-content:space-between;
  gap:18px;
  padding-bottom:12px;
  margin-bottom:22px;
  border-bottom:1px solid var(--ink);
}
.section__title{margin:0;font-size:22px;font-weight:700;letter-spacing:.08em}
.section__hint{font-family:var(--sans);font-size:11px;letter-spacing:.14em;color:var(--ink-3)}
.issues__grid{
  margin:0 0 44px;
  padding:0;
  list-style:none;
  display:grid;
  grid-template-columns:repeat(auto-fill,minmax(140px,1fr));
  gap:24px;
}
.issue{display:flex;flex-direction:column;gap:8px;cursor:pointer}
.issue__cover{
  display:flex;
  flex-direction:column;
  gap:10px;
  aspect-ratio:3 / 4;
  padding:14px;
  border:1px solid var(--ink);
  background:var(--paper);
}
.issue__logo{font-size:19px;font-weight:700;letter-spacing:.12em}
.issue__rule{display:block;height:3px;background:var(--accent)}
.issue__tag{margin-top:auto;font-family:var(--sans);font-size:11px;letter-spacing:.1em;color:var(--ink-2)}
.issue__cover--1 .issue__rule{background:var(--accent)}
.issue__cover--2{background:var(--ink)}
.issue__cover--2 .issue__logo,.issue__cover--2 .issue__tag{color:var(--paper)}
.issue__cover--2 .issue__rule{background:var(--paper)}
.issue__cover--3 .issue__rule{height:40px;width:60%}
.issue__cover--4{background:var(--paper-2)}
.issue__cover--4 .issue__rule{background:var(--ink)}
.issue__cover--5 .issue__rule{background:var(--accent);height:60%}
.issue.is-on .issue__cover{outline:2px solid var(--accent);outline-offset:3px}
.issue__no{font-family:var(--mono);font-size:11px;letter-spacing:.14em;color:var(--ink-3)}
.plans__list{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:16px}
.plan{
  position:relative;
  display:flex;
  flex-direction:column;
  gap:8px;
  padding:20px 18px;
  border:1px solid var(--rule);
  cursor:pointer;
  transition:border-color .15s ease,background .15s ease;
}
.plan:hover{border-color:var(--ink)}
.plan input{position:absolute;opacity:0;pointer-events:none}
.plan__name{font-family:var(--sans);font-size:11px;font-weight:700;letter-spacing:.24em;color:var(--ink-3)}
.plan__price{font-size:26px;font-weight:700}
.plan__desc{font-family:var(--sans);font-size:11px;line-height:1.6;color:var(--ink-3)}
.plan:has(input:checked),.plan.is-on{border-color:var(--accent);background:var(--paper-2)}
.plan:has(input:checked) .plan__name,.plan.is-on .plan__name{color:var(--accent)}
.summary{
  grid-column:2;
  grid-row:1 / span 2;
  align-self:start;
  display:flex;
  flex-direction:column;
  gap:10px;
  padding:24px 22px;
  border:1px solid var(--ink);
}
.summary__label{font-family:var(--sans);font-size:11px;font-weight:700;letter-spacing:.26em;color:var(--ink-3)}
.summary__price{font-size:38px;line-height:1;font-weight:700}
.summary__note{margin:0;font-family:var(--sans);font-size:11px;line-height:1.7;color:var(--ink-3)}
.summary__buy{
  margin-top:8px;
  padding:13px 18px;
  font-family:var(--sans);
  font-size:12px;
  font-weight:700;
  letter-spacing:.22em;
  color:var(--paper);
  background:var(--ink);
  border:1px solid var(--ink);
  cursor:pointer;
}
.summary__buy:hover{color:var(--ink);background:transparent}
.summary__sample{
  padding:11px 18px;
  font-family:var(--sans);
  font-size:11px;
  font-weight:700;
  letter-spacing:.2em;
  color:var(--ink);
  background:transparent;
  border:1px solid var(--ink);
  cursor:pointer;
}
.summary__sample:hover{color:var(--paper);background:var(--ink)}
@media (max-width:900px){
  .wrap{grid-template-columns:minmax(0,1fr);padding:26px 20px 70px}
  .summary{grid-column:1;grid-row:auto;margin-top:34px}
  .plans__list{grid-template-columns:minmax(0,1fr)}
  .head{padding:30px 20px 16px}
}`,
        js: `/* 方案与往期选择：实时更新合计金额与提示 */
(function () {
  var radios = Array.prototype.slice.call(document.querySelectorAll('#plans input'));
  var issues = Array.prototype.slice.call(document.querySelectorAll('#issues .issue'));
  var total = document.getElementById('total');
  var note = document.getElementById('note');
  var issueHint = document.getElementById('issueHint');
  var buy = document.getElementById('buy');
  var sample = document.getElementById('sample');
  var planName = '';
  var issueName = '';

  function render() {
    total.textContent = '¥ ' + planName;
    note.textContent = issueName + ' · 顺丰到付 · 含电子版';
    issueHint.textContent = '已选：' + issueName;
  }

  radios.forEach(function (radio) {
    radio.addEventListener('change', function () {
      var label = radio.closest('.plan').querySelector('.plan__name').textContent;
      planName = radio.value;
      radios.forEach(function (item) {
        item.closest('.plan').classList.toggle('is-on', item === radio);
      });
      note.textContent = label + '订阅 · 顺丰到付 · 含电子版';
      total.textContent = '¥ ' + planName;
    });
  });

  issues.forEach(function (issue) {
    issue.addEventListener('click', function () {
      issues.forEach(function (row) { row.classList.remove('is-on'); });
      issue.classList.add('is-on');
      issueName = issue.dataset.no;
      render();
    });
  });

  buy.addEventListener('click', function () {
    buy.textContent = '已提交订阅';
    setTimeout(function () { buy.textContent = '立即订阅'; }, 1600);
  });

  sample.addEventListener('click', function () {
    sample.textContent = '样刊正在下载…';
    setTimeout(function () { sample.textContent = '先读样刊'; }, 1600);
  });

  planName = radios[0].value;
  issueName = issues[0].dataset.no;
  render();
})();`
      }
    },
    {
      id: 'ui_magazine_card_1',
      name: '杂志 · 封面故事卡',
      description: '封面故事卡：缩略封面、栏目名、标题、摘要与阅读时长，可收藏并展开全文摘要。',
      category: 'card',
      subCategoryId: 'sc_c_display',
      tags: ['magazine', 'card', 'story', 'feature'],
      files: {
        html: `<!DOCTYPE html>
<html lang="zh-CN">
<head>
<meta charset="UTF-8" />
<meta name="viewport" content="width=device-width, initial-scale=1.0" />
<title>封面故事卡 · 拾页</title>
<link rel="stylesheet" href="./style.css" />
</head>
<body>
<main class="stage">
  <article class="card" id="card">
    <div class="card__cover">
      <span class="card__cover-logo">拾页</span>
      <span class="card__cover-rule"></span>
      <span class="card__cover-title">慢下来的城市</span>
      <span class="card__cover-no">NO.24</span>
    </div>

    <div class="card__body">
      <span class="card__kicker">封面故事 · COVER STORY</span>
      <h2 class="card__title" id="title">慢下来的城市</h2>
      <p class="card__text" id="text">我们把周末交还给街道，用脚步丈量那些被导航跳过的角落。</p>
      <p class="card__more" id="more" hidden>编辑部走访了六个街区，记录凌晨五点的批发市场、一条街的十七个门牌，以及被高楼切碎的那片天空。</p>

      <footer class="card__foot">
        <span class="card__time">阅读约 12 分钟</span>
        <span class="card__state" id="state">未收藏</span>
        <button class="card__book" id="book" type="button" aria-label="收藏">
          <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M6 3h12v18l-6-5-6 5z" /></svg>
        </button>
      </footer>
      <button class="card__more-btn" id="toggle" type="button">展开摘要</button>
    </div>
  </article>
</main>

<script src="./script.js"></script>
</body>
</html>`,
        css: `:root{
  --paper:#f6f4ef;
  --paper-2:#ece8df;
  --ink:#111111;
  --ink-2:#3d3b36;
  --ink-3:#807c72;
  --rule:#c6c1b5;
  --rule-soft:#e0dcd1;
  --accent:#c0362c;
  --serif:Georgia,"Songti SC","SimSun",serif;
  --sans:-apple-system,"Segoe UI","PingFang SC","Microsoft YaHei",sans-serif;
  --mono:ui-monospace,Consolas,monospace;
}
*{box-sizing:border-box}
body{
  margin:0;
  min-height:100vh;
  display:grid;
  place-items:center;
  padding:44px 16px;
  background:var(--paper);
  color:var(--ink);
  font-family:var(--serif);
  -webkit-font-smoothing:antialiased;
}
.stage{width:min(420px,100%)}
.card{
  display:grid;
  grid-template-columns:132px minmax(0,1fr);
  border:1px solid var(--ink);
  background:var(--paper);
}
.card__cover{
  display:flex;
  flex-direction:column;
  gap:12px;
  padding:16px 14px;
  background:var(--paper-2);
  border-right:1px solid var(--ink);
}
.card__cover-logo{font-size:18px;font-weight:700;letter-spacing:.12em}
.card__cover-rule{display:block;height:3px;background:var(--accent)}
.card__cover-title{
  margin-top:auto;
  font-size:15px;
  line-height:1.35;
  font-weight:700;
  letter-spacing:-.01em;
}
.card__cover-no{font-family:var(--mono);font-size:10px;letter-spacing:.2em;color:var(--ink-3)}
.card__body{padding:20px 22px 18px;min-width:0}
.card__kicker{
  font-family:var(--sans);
  font-size:10px;
  font-weight:700;
  letter-spacing:.28em;
  text-transform:uppercase;
  color:var(--accent);
}
.card__title{
  margin:12px 0 10px;
  font-size:24px;
  line-height:1.28;
  font-weight:700;
  letter-spacing:-.01em;
}
.card__text{margin:0;font-size:14px;line-height:1.8;color:var(--ink-2)}
.card__more{margin:12px 0 0;font-size:14px;line-height:1.8;color:var(--ink-2)}
.card__foot{
  display:flex;
  align-items:center;
  gap:14px;
  margin-top:18px;
  padding-top:14px;
  border-top:1px solid var(--rule-soft);
}
.card__time{font-family:var(--sans);font-size:11px;letter-spacing:.1em;color:var(--ink-3)}
.card__state{font-family:var(--sans);font-size:11px;letter-spacing:.1em;color:var(--ink-3)}
.card__book{
  margin-left:auto;
  width:32px;height:32px;
  display:grid;
  place-items:center;
  color:var(--ink);
  background:transparent;
  border:1px solid var(--rule);
  cursor:pointer;
  transition:border-color .15s ease,color .15s ease;
}
.card__book:hover{border-color:var(--ink)}
.card__book svg{width:17px;height:17px;fill:none;stroke:currentColor;stroke-width:1.4;stroke-linejoin:round}
.card.is-saved .card__book{color:var(--accent);border-color:var(--accent)}
.card.is-saved .card__book svg{fill:var(--accent);stroke:var(--accent)}
.card.is-saved .card__state{color:var(--accent)}
.card__more-btn{
  margin-top:14px;
  padding:0;
  font-family:var(--sans);
  font-size:11px;
  font-weight:700;
  letter-spacing:.18em;
  color:var(--ink);
  background:transparent;
  border:0;
  border-bottom:1px solid var(--rule);
  cursor:pointer;
}
.card__more-btn:hover{color:var(--accent);border-bottom-color:var(--accent)}
@media (max-width:440px){
  .card{grid-template-columns:minmax(0,1fr)}
  .card__cover{border-right:0;border-bottom:1px solid var(--ink);flex-direction:row;align-items:center;gap:12px}
  .card__cover-title{margin-top:0}
}`,
        js: `/* 收藏切换与摘要展开 */
(function () {
  var card = document.getElementById('card');
  var book = document.getElementById('book');
  var state = document.getElementById('state');
  var more = document.getElementById('more');
  var toggle = document.getElementById('toggle');

  book.addEventListener('click', function () {
    var on = card.classList.toggle('is-saved');
    state.textContent = on ? '已收藏' : '未收藏';
  });

  toggle.addEventListener('click', function () {
    var open = more.hidden;
    more.hidden = !open;
    toggle.textContent = open ? '收起摘要' : '展开摘要';
  });
})();`
      }
    },
    {
      id: 'ui_magazine_card_2',
      name: '杂志 · 期刊数据卡',
      description: '期刊数据卡：期号统计、发行量与订阅数三组指标，配内联 SVG 柱线图，切换指标即时重绘。',
      category: 'card',
      subCategoryId: 'sc_c_data',
      tags: ['magazine', 'card', 'metrics', 'chart'],
      files: {
        html: `<!DOCTYPE html>
<html lang="zh-CN">
<head>
<meta charset="UTF-8" />
<meta name="viewport" content="width=device-width, initial-scale=1.0" />
<title>期刊数据卡 · 拾页</title>
<link rel="stylesheet" href="./style.css" />
</head>
<body>
<main class="stage">
  <article class="card">
    <header class="card__head">
      <div>
        <span class="card__label" id="label">订阅数</span>
        <strong class="card__value" id="value">48,260</strong>
      </div>
      <span class="card__delta" id="delta">▲ 12.4%</span>
    </header>

    <div class="tabs" id="tabs">
      <button class="tabs__btn is-on" type="button" data-key="sub">订阅</button>
      <button class="tabs__btn" type="button" data-key="print">发行</button>
      <button class="tabs__btn" type="button" data-key="read">阅读</button>
    </div>

    <svg class="chart" viewBox="0 0 320 112" preserveAspectRatio="none" aria-label="近六期统计">
      <g class="chart__grid">
        <line x1="0" y1="14" x2="320" y2="14" />
        <line x1="0" y1="44" x2="320" y2="44" />
        <line x1="0" y1="74" x2="320" y2="74" />
        <line x1="0" y1="104" x2="320" y2="104" />
      </g>
      <g class="chart__bars">
        <rect id="bar-0" x="8" y="58" width="30" height="46" />
        <rect id="bar-1" x="60" y="50" width="30" height="54" />
        <rect id="bar-2" x="112" y="45" width="30" height="59" />
        <rect id="bar-3" x="164" y="38" width="30" height="66" />
        <rect id="bar-4" x="216" y="31" width="30" height="73" />
        <rect id="bar-5" x="268" y="22" width="30" height="82" />
      </g>
      <path class="chart__line" id="line" d="M23 58 L75 50 L127 45 L179 38 L231 31 L283 22" />
      <g class="chart__dots">
        <circle id="dot-0" cx="23" cy="58" r="3" />
        <circle id="dot-1" cx="75" cy="50" r="3" />
        <circle id="dot-2" cx="127" cy="45" r="3" />
        <circle id="dot-3" cx="179" cy="38" r="3" />
        <circle id="dot-4" cx="231" cy="31" r="3" />
        <circle id="dot-5" cx="283" cy="22" r="3" />
      </g>
      <g class="chart__labels">
        <text x="23" y="112" text-anchor="middle">19</text>
        <text x="75" y="112" text-anchor="middle">20</text>
        <text x="127" y="112" text-anchor="middle">21</text>
        <text x="179" y="112" text-anchor="middle">22</text>
        <text x="231" y="112" text-anchor="middle">23</text>
        <text x="283" y="112" text-anchor="middle">24</text>
      </g>
    </svg>

    <ul class="stats">
      <li><span>本期新增</span><strong id="s0">3,180</strong></li>
      <li><span>续订率</span><strong id="s1">86%</strong></li>
      <li><span>最长订阅</span><strong id="s2">6 年</strong></li>
    </ul>

    <footer class="card__foot">
      <span>统计口径 · 近六期</span>
      <span>NO.19 — NO.24</span>
    </footer>
  </article>
</main>

<script src="./script.js"></script>
</body>
</html>`,
        css: `:root{
  --paper:#f6f4ef;
  --paper-2:#ece8df;
  --ink:#111111;
  --ink-2:#3d3b36;
  --ink-3:#807c72;
  --rule:#c6c1b5;
  --rule-soft:#e0dcd1;
  --accent:#c0362c;
  --serif:Georgia,"Songti SC","SimSun",serif;
  --sans:-apple-system,"Segoe UI","PingFang SC","Microsoft YaHei",sans-serif;
  --mono:ui-monospace,Consolas,monospace;
}
*{box-sizing:border-box}
body{
  margin:0;
  min-height:100vh;
  display:grid;
  place-items:center;
  padding:44px 16px;
  background:var(--paper);
  color:var(--ink);
  font-family:var(--serif);
  -webkit-font-smoothing:antialiased;
}
.stage{width:min(430px,100%)}
.card{padding:26px 24px 18px;border:1px solid var(--ink);background:var(--paper)}
.card__head{display:flex;align-items:flex-start;justify-content:space-between;gap:16px}
.card__label{
  display:block;
  font-family:var(--sans);
  font-size:11px;
  font-weight:700;
  letter-spacing:.28em;
  text-transform:uppercase;
  color:var(--ink-3);
}
.card__value{display:block;margin-top:10px;font-size:40px;line-height:1;font-weight:700;letter-spacing:-.01em}
.card__delta{
  padding:4px 10px;
  font-family:var(--mono);
  font-size:12px;
  letter-spacing:.06em;
  color:var(--accent);
  border:1px solid var(--accent);
}
.tabs{display:flex;gap:0;margin:22px 0 6px;border-bottom:1px solid var(--rule)}
.tabs__btn{
  padding:9px 16px 8px;
  font-family:var(--sans);
  font-size:11px;
  font-weight:700;
  letter-spacing:.2em;
  color:var(--ink-3);
  background:transparent;
  border:0;
  border-right:1px solid var(--rule-soft);
  cursor:pointer;
  transition:color .15s ease;
}
.tabs__btn:hover{color:var(--ink)}
.tabs__btn.is-on{color:var(--accent);box-shadow:inset 0 -2px 0 var(--accent)}
.chart{display:block;width:100%;height:112px;margin:12px 0 6px}
.chart__grid line{stroke:var(--rule-soft);stroke-width:1}
.chart__bars rect{fill:var(--paper-2);stroke:var(--ink);stroke-width:1}
.chart__line{fill:none;stroke:var(--accent);stroke-width:1.6;stroke-linejoin:round}
.chart__dots circle{fill:var(--accent)}
.chart__labels text{fill:var(--ink-3);font-family:var(--mono);font-size:9px;letter-spacing:.06em}
.stats{
  list-style:none;
  margin:0;
  padding:16px 0 0;
  border-top:1px solid var(--rule);
  display:grid;
  grid-template-columns:repeat(3,1fr);
  gap:12px;
}
.stats li{display:flex;flex-direction:column;gap:6px}
.stats span{font-family:var(--sans);font-size:10px;letter-spacing:.16em;color:var(--ink-3)}
.stats strong{font-family:var(--mono);font-size:15px;font-weight:600}
.card__foot{
  display:flex;
  justify-content:space-between;
  gap:12px;
  margin-top:18px;
  padding-top:12px;
  border-top:1px solid var(--rule-soft);
  font-family:var(--sans);
  font-size:10px;
  letter-spacing:.16em;
  color:var(--ink-3);
}`,
        js: `/* 指标切换：重绘柱线图并更新读数 */
(function () {
  var data = {
    sub: {
      label: '订阅数',
      value: '48,260',
      delta: '▲ 12.4%',
      bars: [46, 54, 59, 66, 73, 82],
      stats: ['3,180', '86%', '6 年']
    },
    print: {
      label: '发行量',
      value: '62,000',
      delta: '▼ 3.1%',
      bars: [80, 78, 76, 74, 71, 69],
      stats: ['4,600', '74%', '11 年']
    },
    read: {
      label: '篇均阅读',
      value: '14.2',
      delta: '▲ 0.8',
      bars: [38, 45, 50, 57, 62, 70],
      stats: ['2,940', '91%', '3 年']
    }
  };

  var buttons = Array.prototype.slice.call(document.querySelectorAll('#tabs .tabs__btn'));
  var labelEl = document.getElementById('label');
  var valueEl = document.getElementById('value');
  var deltaEl = document.getElementById('delta');
  var lineEl = document.getElementById('line');
  var statEls = [document.getElementById('s0'), document.getElementById('s1'), document.getElementById('s2')];
  var bars = [];
  var dots = [];
  var i;
  for (i = 0; i < 6; i += 1) {
    bars.push(document.getElementById('bar-' + i));
    dots.push(document.getElementById('dot-' + i));
  }

  function draw(item) {
    var path = '';

    item.bars.forEach(function (v, index) {
      var h = v * 1.05;
      var x = 8 + index * 52;
      var y = 104 - h;
      var bar = bars[index];
      var dot = dots[index];

      bar.setAttribute('x', String(x));
      bar.setAttribute('y', String(y));
      bar.setAttribute('height', String(h));
      dot.setAttribute('cx', String(x + 15));
      dot.setAttribute('cy', String(y));

      path += (index === 0 ? 'M' : 'L') + (x + 15) + ' ' + y + ' ';
    });

    lineEl.setAttribute('d', path.trim());
  }

  buttons.forEach(function (btn) {
    btn.addEventListener('click', function () {
      buttons.forEach(function (b) { b.classList.toggle('is-on', b === btn); });
      var item = data[btn.dataset.key];
      if (!item) { return; }
      labelEl.textContent = item.label;
      valueEl.textContent = item.value;
      deltaEl.textContent = item.delta;
      item.stats.forEach(function (text, index) { statEls[index].textContent = text; });
      draw(item);
    });
  });

  draw(data.sub);
})();`
      }
    },
    {
      id: 'ui_magazine_card_3',
      name: '杂志 · 订阅操作卡',
      description: '订阅操作卡：方案选择、优惠信息与订阅按钮，切换方案即时更新金额并给出提交回执。',
      category: 'card',
      subCategoryId: 'sc_c_action',
      tags: ['magazine', 'card', 'plan', 'subscribe'],
      files: {
        html: `<!DOCTYPE html>
<html lang="zh-CN">
<head>
<meta charset="UTF-8" />
<meta name="viewport" content="width=device-width, initial-scale=1.0" />
<title>订阅操作卡 · 拾页</title>
<link rel="stylesheet" href="./style.css" />
</head>
<body>
<main class="stage">
  <article class="card">
    <header class="card__head">
      <span class="card__kicker">订阅 · SUBSCRIBE</span>
      <h2 class="card__title">拾页 · 全年订阅</h2>
    </header>

    <div class="choices" id="choices">
      <label class="choice is-on">
        <input type="radio" name="plan" value="68" checked />
        <span class="choice__name">单期</span>
        <span class="choice__price">¥ 68</span>
      </label>
      <label class="choice">
        <input type="radio" name="plan" value="372" />
        <span class="choice__name">半年</span>
        <span class="choice__price">¥ 372</span>
      </label>
      <label class="choice">
        <input type="radio" name="plan" value="680" />
        <span class="choice__name">全年</span>
        <span class="choice__price">¥ 680</span>
      </label>
    </div>

    <ul class="perks">
      <li>每期纸质刊 + 电子版</li>
      <li>顺丰到付，可随时停订</li>
      <li>订阅者专属往期目录册</li>
    </ul>

    <p class="offer" id="offer">全年订阅立减 ¥ 80，赠年度手提袋</p>

    <footer class="card__foot">
      <span class="card__price" id="price">¥ 68</span>
      <button class="card__btn" id="submit" type="button">订阅</button>
    </footer>

    <p class="card__done" id="done" hidden>已提交订阅申请，编号 SUB-24-0417</p>
  </article>
</main>

<script src="./script.js"></script>
</body>
</html>`,
        css: `:root{
  --paper:#f6f4ef;
  --paper-2:#ece8df;
  --ink:#111111;
  --ink-2:#3d3b36;
  --ink-3:#807c72;
  --rule:#c6c1b5;
  --rule-soft:#e0dcd1;
  --accent:#c0362c;
  --serif:Georgia,"Songti SC","SimSun",serif;
  --sans:-apple-system,"Segoe UI","PingFang SC","Microsoft YaHei",sans-serif;
  --mono:ui-monospace,Consolas,monospace;
}
*{box-sizing:border-box}
body{
  margin:0;
  min-height:100vh;
  display:grid;
  place-items:center;
  padding:44px 16px;
  background:var(--paper);
  color:var(--ink);
  font-family:var(--serif);
  -webkit-font-smoothing:antialiased;
}
.stage{width:min(390px,100%)}
.card{padding:26px 24px 20px;border:1px solid var(--ink);background:var(--paper)}
.card__head{padding-bottom:16px;border-bottom:1px solid var(--ink)}
.card__kicker{
  font-family:var(--sans);
  font-size:10px;
  font-weight:700;
  letter-spacing:.3em;
  text-transform:uppercase;
  color:var(--accent);
}
.card__title{margin:12px 0 0;font-size:25px;line-height:1.26;font-weight:700}
.choices{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:0;margin:20px 0 18px;border:1px solid var(--rule)}
.choice{
  position:relative;
  display:flex;
  flex-direction:column;
  gap:6px;
  padding:14px 12px;
  border-right:1px solid var(--rule);
  cursor:pointer;
  transition:background .15s ease;
}
.choice:last-child{border-right:0}
.choice input{position:absolute;opacity:0;pointer-events:none}
.choice__name{font-family:var(--sans);font-size:11px;letter-spacing:.2em;color:var(--ink-3)}
.choice__price{font-size:19px;font-weight:700}
.choice:has(input:checked),.choice.is-on{background:var(--ink);color:var(--paper)}
.choice:has(input:checked) .choice__name,.choice.is-on .choice__name{color:var(--accent)}
.perks{
  list-style:none;
  margin:0 0 18px;
  padding:0;
  display:grid;
  gap:9px;
}
.perks li{
  position:relative;
  padding-left:18px;
  font-family:var(--sans);
  font-size:12px;
  color:var(--ink-2);
}
.perks li::before{
  content:"";
  position:absolute;
  left:0;
  top:7px;
  width:9px;
  height:1px;
  background:var(--accent);
}
.offer{
  margin:0 0 18px;
  padding:11px 14px;
  font-family:var(--sans);
  font-size:11px;
  line-height:1.7;
  letter-spacing:.06em;
  color:var(--ink);
  background:var(--paper-2);
  border-left:2px solid var(--accent);
}
.card__foot{display:flex;align-items:center;gap:16px;padding-top:16px;border-top:1px solid var(--rule)}
.card__price{font-size:30px;font-weight:700;letter-spacing:-.01em}
.card__btn{
  margin-left:auto;
  padding:12px 28px;
  font-family:var(--sans);
  font-size:12px;
  font-weight:700;
  letter-spacing:.24em;
  color:var(--paper);
  background:var(--ink);
  border:1px solid var(--ink);
  cursor:pointer;
  transition:color .15s ease,background .15s ease;
}
.card__btn:hover{color:var(--ink);background:transparent}
.card__done{
  margin:14px 0 0;
  font-family:var(--mono);
  font-size:11px;
  letter-spacing:.08em;
  color:var(--accent);
}`,
        js: `/* 方案选择与订阅提交反馈 */
(function () {
  var radios = Array.prototype.slice.call(document.querySelectorAll('#choices input'));
  var priceEl = document.getElementById('price');
  var offerEl = document.getElementById('offer');
  var submit = document.getElementById('submit');
  var done = document.getElementById('done');
  var offers = {
    '68': '单期订阅 · 含电子版，可随时停订',
    '372': '半年订阅 · 赠往期目录册一张',
    '680': '全年订阅立减 ¥ 80，赠年度手提袋'
  };

  radios.forEach(function (radio) {
    radio.addEventListener('change', function () {
      radios.forEach(function (item) {
        item.closest('.choice').classList.toggle('is-on', item === radio);
      });
      priceEl.textContent = '¥ ' + radio.value;
      offerEl.textContent = offers[radio.value];
      done.hidden = true;
    });
  });

  submit.addEventListener('click', function () {
    submit.textContent = '已提交';
    done.hidden = false;
    setTimeout(function () { submit.textContent = '订阅'; }, 1800);
  });
})();`
      }
    },
    {
      id: 'ui_magazine_button_1',
      name: '杂志 · 主按钮组',
      description: '方正主按钮组：实心黑、反白、描边与禁用四态，字距拉开的衬线标题字，点击给出状态提示。',
      category: 'button',
      subCategoryId: 'sc_b_primary',
      tags: ['magazine', 'button', 'primary', 'states'],
      files: {
        html: `<!DOCTYPE html>
<html lang="zh-CN">
<head>
<meta charset="UTF-8" />
<meta name="viewport" content="width=device-width, initial-scale=1.0" />
<title>主按钮组 · 拾页</title>
<link rel="stylesheet" href="./style.css" />
</head>
<body>
<main class="stage">
  <header class="stage__head">
    <h1 class="stage__title">订阅与购买</h1>
    <span class="stage__note">四态按钮 · 方正无圆角</span>
  </header>

  <section class="row">
    <button class="btn btn--solid" type="button" data-state="实心黑">立即订阅</button>
    <button class="btn btn--outline" type="button" data-state="描边">查看样刊</button>
    <button class="btn btn--solid" type="button" disabled data-state="实心黑">暂不可用</button>
  </section>

  <section class="strip">
    <span class="strip__label">反白 · REVERSED</span>
    <button class="btn btn--reverse" type="button" data-state="反白">在黑底上使用</button>
  </section>

  <section class="row row--wide">
    <button class="btn btn--solid btn--wide" type="button" data-state="实心黑">续订全年订阅并获取赠品</button>
  </section>

  <p class="tip" id="tip">等待操作</p>
</main>

<script src="./script.js"></script>
</body>
</html>`,
        css: `:root{
  --paper:#f6f4ef;
  --paper-2:#ece8df;
  --ink:#111111;
  --ink-2:#3d3b36;
  --ink-3:#807c72;
  --rule:#c6c1b5;
  --rule-soft:#e0dcd1;
  --accent:#c0362c;
  --serif:Georgia,"Songti SC","SimSun",serif;
  --sans:-apple-system,"Segoe UI","PingFang SC","Microsoft YaHei",sans-serif;
  --mono:ui-monospace,Consolas,monospace;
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
  font-family:var(--serif);
  -webkit-font-smoothing:antialiased;
}
.stage{width:min(660px,100%)}
.stage__head{
  display:flex;
  align-items:baseline;
  justify-content:space-between;
  gap:18px;
  padding-bottom:14px;
  margin-bottom:28px;
  border-bottom:1px solid var(--ink);
}
.stage__title{margin:0;font-size:26px;font-weight:700;letter-spacing:.06em}
.stage__note{font-family:var(--sans);font-size:10px;letter-spacing:.26em;color:var(--ink-3)}
.row{display:flex;flex-wrap:wrap;gap:14px;margin-bottom:18px}
.row--wide{margin-bottom:26px}
.strip{
  display:flex;
  align-items:center;
  gap:22px;
  padding:18px 22px;
  margin-bottom:18px;
  background:var(--ink);
}
.strip__label{
  font-family:var(--sans);
  font-size:10px;
  font-weight:700;
  letter-spacing:.28em;
  color:var(--paper);
}
.btn{
  padding:13px 28px;
  font-family:var(--serif);
  font-size:15px;
  font-weight:700;
  letter-spacing:.18em;
  color:var(--ink);
  background:transparent;
  border:1px solid var(--ink);
  cursor:pointer;
  transition:transform .1s ease,background .15s ease,color .15s ease;
}
.btn:active:not(:disabled){transform:translateY(1px)}
.btn--solid{color:var(--paper);background:var(--ink)}
.btn--solid:hover:not(:disabled){color:var(--ink);background:transparent}
.btn--outline{color:var(--ink);background:transparent}
.btn--outline:hover:not(:disabled){color:var(--paper);background:var(--ink)}
.btn--reverse{color:var(--ink);background:var(--paper);border-color:var(--paper)}
.btn--reverse:hover:not(:disabled){background:transparent;color:var(--paper)}
.btn--wide{min-width:300px}
.btn:disabled{
  color:var(--ink-3);
  background:transparent;
  border-color:var(--rule);
  cursor:not-allowed;
}
.tip{
  margin:26px 0 0;
  padding:12px 16px;
  font-family:var(--sans);
  font-size:12px;
  letter-spacing:.1em;
  color:var(--ink-3);
  border-left:2px solid var(--accent);
  background:var(--paper-2);
}`,
        js: `/* 按钮组：点击反馈与状态提示 */
(function () {
  var tip = document.getElementById('tip');

  document.querySelectorAll('.btn').forEach(function (btn) {
    if (btn.disabled) { return; }
    btn.addEventListener('click', function () {
      tip.textContent = '已触发：' + btn.dataset.state + ' — ' + btn.textContent.trim();
      tip.style.color = 'var(--ink)';
    });
  });
})();`
      }
    },
    {
      id: 'ui_magazine_button_2',
      name: '杂志 · 图标按钮组',
      description: '图标按钮组：分享、收藏、字号放大缩小与目录五个内联 SVG 按钮，1px 描边无圆角，目录可展开面板。',
      category: 'button',
      subCategoryId: 'sc_b_icon',
      tags: ['magazine', 'button', 'icon', 'toolbar'],
      files: {
        html: `<!DOCTYPE html>
<html lang="zh-CN">
<head>
<meta charset="UTF-8" />
<meta name="viewport" content="width=device-width, initial-scale=1.0" />
<title>图标按钮组 · 拾页</title>
<link rel="stylesheet" href="./style.css" />
</head>
<body>
<main class="stage">
  <header class="stage__head">
    <h1 class="stage__title">阅读工具</h1>
    <span class="stage__note">1px 描边 · 无圆角</span>
  </header>

  <div class="bar" id="bar">
    <button class="ico" type="button" aria-label="分享" data-label="分享">
      <svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="18" cy="5" r="2.4" /><circle cx="6" cy="12" r="2.4" /><circle cx="18" cy="19" r="2.4" /><path d="M8.2 10.8 15.8 6.4M8.2 13.2l7.6 4.4" /></svg>
    </button>
    <button class="ico" type="button" aria-label="收藏" data-label="收藏" id="fav">
      <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M6 3h12v18l-6-5-6 5z" /></svg>
    </button>
    <span class="bar__sep" aria-hidden="true"></span>
    <button class="ico ico--text" type="button" aria-label="放大字号" data-label="字号放大" id="larger"><span class="ico__glyph">A<span class="ico__plus">+</span></span></button>
    <button class="ico ico--text" type="button" aria-label="缩小字号" data-label="字号缩小" id="smaller"><span class="ico__glyph">A<span class="ico__minus">−</span></span></button>
    <span class="bar__sep" aria-hidden="true"></span>
    <button class="ico" type="button" aria-label="目录" data-label="目录" id="toc">
      <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M4 6h16M4 12h16M4 18h10" /></svg>
    </button>
  </div>

  <nav class="panel" id="panel" hidden>
    <span class="panel__title">本篇目录</span>
    <ol class="panel__list">
      <li>一、路线是一种记忆</li>
      <li>二、慢一点的可能</li>
      <li>三、留给自己的三分钟</li>
    </ol>
  </nav>

  <article class="sample" id="sample">
    <p>清晨六点四十分，街角的早餐铺已经排起队。没有人催促谁，只是各自把一秒一秒用完。</p>
  </article>

  <p class="tip" id="tip">当前状态：未收藏</p>
</main>

<script src="./script.js"></script>
</body>
</html>`,
        css: `:root{
  --paper:#f6f4ef;
  --paper-2:#ece8df;
  --ink:#111111;
  --ink-2:#3d3b36;
  --ink-3:#807c72;
  --rule:#c6c1b5;
  --rule-soft:#e0dcd1;
  --accent:#c0362c;
  --serif:Georgia,"Songti SC","SimSun",serif;
  --sans:-apple-system,"Segoe UI","PingFang SC","Microsoft YaHei",sans-serif;
  --mono:ui-monospace,Consolas,monospace;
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
  font-family:var(--serif);
  -webkit-font-smoothing:antialiased;
}
.stage{width:min(600px,100%)}
.stage__head{
  display:flex;
  align-items:baseline;
  justify-content:space-between;
  gap:18px;
  padding-bottom:14px;
  margin-bottom:24px;
  border-bottom:1px solid var(--ink);
}
.stage__title{margin:0;font-size:26px;font-weight:700;letter-spacing:.06em}
.stage__note{font-family:var(--sans);font-size:10px;letter-spacing:.26em;color:var(--ink-3)}
.bar{
  display:inline-flex;
  align-items:center;
  gap:8px;
  padding:8px 10px;
  border:1px solid var(--ink);
  background:var(--paper);
}
.bar__sep{width:1px;height:26px;margin:0 4px;background:var(--rule)}
.ico{
  width:42px;height:42px;
  display:grid;
  place-items:center;
  color:var(--ink);
  background:transparent;
  border:1px solid transparent;
  cursor:pointer;
  transition:border-color .15s ease,color .15s ease,background .15s ease;
}
.ico:hover:not(:disabled){border-color:var(--ink)}
.ico svg{width:20px;height:20px;fill:none;stroke:currentColor;stroke-width:1;stroke-linecap:round;stroke-linejoin:round}
.ico--text{
  font-family:var(--serif);
  font-size:17px;
  font-weight:700;
  letter-spacing:.04em;
}
.ico__glyph{display:inline-flex;align-items:baseline;line-height:1}
.ico__plus,.ico__minus{font-family:var(--sans);font-size:11px;margin-left:1px}
.ico.is-on{color:var(--paper);background:var(--ink)}
.ico.is-on svg{fill:var(--paper);stroke:var(--paper)}
.ico:disabled{color:var(--rule);cursor:not-allowed}
.panel{
  display:flex;
  gap:22px;
  margin-top:16px;
  padding:16px 18px;
  border:1px solid var(--rule);
  background:var(--paper-2);
}
.panel__title{
  flex:none;
  font-family:var(--sans);
  font-size:10px;
  font-weight:700;
  letter-spacing:.26em;
  color:var(--accent);
}
.panel__list{margin:0;padding-left:20px;font-size:14px;line-height:1.9;color:var(--ink-2)}
.sample{
  margin:26px 0 0;
  padding:22px 0 0;
  border-top:1px solid var(--rule);
}
.sample p{
  margin:0;
  font-size:18px;
  line-height:1.9;
  color:var(--ink-2);
  transition:font-size .15s ease;
}
.tip{
  margin:24px 0 0;
  font-family:var(--sans);
  font-size:12px;
  letter-spacing:.1em;
  color:var(--ink-3);
}`,
        js: `/* 图标按钮：收藏、字号调节与目录面板 */
(function () {
  var fav = document.getElementById('fav');
  var larger = document.getElementById('larger');
  var smaller = document.getElementById('smaller');
  var toc = document.getElementById('toc');
  var panel = document.getElementById('panel');
  var sample = document.getElementById('sample');
  var tip = document.getElementById('tip');
  var size = 18;

  function renderSize() {
    sample.querySelector('p').style.fontSize = size + 'px';
    tip.textContent = '正文字号：' + size + 'px';
  }

  fav.addEventListener('click', function () {
    var on = fav.classList.toggle('is-on');
    tip.textContent = '当前状态：' + (on ? '已收藏' : '未收藏');
  });

  larger.addEventListener('click', function () {
    size = Math.min(30, size + 3);
    renderSize();
  });

  smaller.addEventListener('click', function () {
    size = Math.max(13, size - 3);
    renderSize();
  });

  toc.addEventListener('click', function () {
    var on = toc.classList.toggle('is-on');
    panel.hidden = !on;
    tip.textContent = on ? '目录已展开' : '目录已收起';
  });

  document.querySelectorAll('.ico').forEach(function (ico) {
    if (ico === fav || ico === toc || ico === larger || ico === smaller) { return; }
    ico.addEventListener('click', function () {
      tip.textContent = '已触发：' + ico.dataset.label;
    });
  });
})();`
      }
    },
    {
      id: 'ui_magazine_button_3',
      name: '杂志 · 翻页控件',
      description: '翻页控制器件：上一期与下一期、期号步进与阅读进度条，切换期号时标题与进度同步变化。',
      category: 'button',
      subCategoryId: 'sc_b_control',
      tags: ['magazine', 'button', 'paging', 'control'],
      files: {
        html: `<!DOCTYPE html>
<html lang="zh-CN">
<head>
<meta charset="UTF-8" />
<meta name="viewport" content="width=device-width, initial-scale=1.0" />
<title>翻页控件 · 拾页</title>
<link rel="stylesheet" href="./style.css" />
</head>
<body>
<main class="stage">
  <header class="stage__head">
    <h1 class="stage__title">翻页控件</h1>
    <span class="stage__note">ISSUE NAVIGATION</span>
  </header>

  <section class="issue">
    <button class="nav" id="prev" type="button">上一期</button>
    <div class="issue__info">
      <span class="issue__no" id="no">NO.24</span>
      <span class="issue__name" id="name">慢下来的城市</span>
    </div>
    <button class="nav" id="next" type="button">下一期</button>
  </section>

  <section class="stepper">
    <span class="stepper__label">期号步进</span>
    <div class="stepper__ctrl">
      <button class="step" id="minus" type="button" aria-label="上一期">−</button>
      <span class="stepper__value" id="value">24</span>
      <button class="step" id="plus" type="button" aria-label="下一期">+</button>
    </div>
  </section>

  <section class="progress">
    <div class="progress__head">
      <span>阅读进度</span>
      <span id="pageText">第 3 页 / 共 48 页</span>
    </div>
    <div class="progress__track" id="track">
      <span class="progress__fill" id="fill"></span>
    </div>
    <div class="progress__marks" aria-hidden="true">
      <span>01</span><span>12</span><span>24</span><span>36</span><span>48</span>
    </div>
  </section>

  <p class="tip" id="tip">当前：第 24 期 · 慢下来的城市</p>
</main>

<script src="./script.js"></script>
</body>
</html>`,
        css: `:root{
  --paper:#f6f4ef;
  --paper-2:#ece8df;
  --ink:#111111;
  --ink-2:#3d3b36;
  --ink-3:#807c72;
  --rule:#c6c1b5;
  --rule-soft:#e0dcd1;
  --accent:#c0362c;
  --serif:Georgia,"Songti SC","SimSun",serif;
  --sans:-apple-system,"Segoe UI","PingFang SC","Microsoft YaHei",sans-serif;
  --mono:ui-monospace,Consolas,monospace;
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
  font-family:var(--serif);
  -webkit-font-smoothing:antialiased;
}
.stage{width:min(600px,100%)}
.stage__head{
  display:flex;
  align-items:baseline;
  justify-content:space-between;
  gap:18px;
  padding-bottom:14px;
  margin-bottom:26px;
  border-bottom:1px solid var(--ink);
}
.stage__title{margin:0;font-size:26px;font-weight:700;letter-spacing:.06em}
.stage__note{font-family:var(--sans);font-size:10px;letter-spacing:.26em;color:var(--ink-3)}
.issue{
  display:grid;
  grid-template-columns:120px minmax(0,1fr) 120px;
  align-items:center;
  gap:16px;
  padding-bottom:22px;
  border-bottom:1px solid var(--rule);
}
.nav{
  padding:12px 10px;
  font-family:var(--serif);
  font-size:15px;
  font-weight:700;
  letter-spacing:.14em;
  color:var(--ink);
  background:transparent;
  border:1px solid var(--ink);
  cursor:pointer;
  transition:color .15s ease,background .15s ease;
}
.nav:hover:not(:disabled){color:var(--paper);background:var(--ink)}
.nav:disabled{color:var(--rule);border-color:var(--rule);cursor:not-allowed}
.issue__info{display:flex;flex-direction:column;align-items:center;gap:6px;text-align:center}
.issue__no{font-family:var(--mono);font-size:13px;letter-spacing:.24em;color:var(--accent)}
.issue__name{font-size:24px;font-weight:700;letter-spacing:.02em}
.stepper{
  display:flex;
  align-items:center;
  justify-content:space-between;
  gap:18px;
  padding:20px 0;
  border-bottom:1px solid var(--rule);
}
.stepper__label{
  font-family:var(--sans);
  font-size:11px;
  font-weight:700;
  letter-spacing:.24em;
  color:var(--ink-3);
}
.stepper__ctrl{display:flex;align-items:center;gap:14px}
.step{
  width:38px;height:38px;
  font-family:var(--serif);
  font-size:19px;
  line-height:1;
  color:var(--ink);
  background:transparent;
  border:1px solid var(--ink);
  cursor:pointer;
  transition:color .15s ease,background .15s ease;
}
.step:hover:not(:disabled){color:var(--paper);background:var(--ink)}
.step:disabled{color:var(--rule);border-color:var(--rule);cursor:not-allowed}
.stepper__value{
  min-width:56px;
  text-align:center;
  font-family:var(--mono);
  font-size:24px;
  font-weight:600;
}
.progress{padding:22px 0 0}
.progress__head{
  display:flex;
  justify-content:space-between;
  gap:16px;
  font-family:var(--sans);
  font-size:11px;
  letter-spacing:.16em;
  color:var(--ink-3);
}
.progress__track{
  position:relative;
  height:10px;
  margin-top:12px;
  background:var(--paper-2);
  border:1px solid var(--rule);
  cursor:pointer;
}
.progress__fill{
  display:block;
  height:100%;
  width:6%;
  background:var(--accent);
  transition:width .25s ease;
}
.progress__marks{
  display:flex;
  justify-content:space-between;
  margin-top:8px;
  font-family:var(--mono);
  font-size:10px;
  color:var(--ink-3);
}
.tip{
  margin:26px 0 0;
  padding:12px 16px;
  font-family:var(--sans);
  font-size:12px;
  letter-spacing:.1em;
  color:var(--ink-2);
  border-left:2px solid var(--accent);
  background:var(--paper-2);
}`,
        js: `/* 翻页控件：期号切换、步进与进度条拖动 */
(function () {
  var issues = [
    { no: 24, name: '慢下来的城市' },
    { no: 23, name: '一间房的灯' },
    { no: 22, name: '纸的重量' },
    { no: 21, name: '南方潮湿' },
    { no: 20, name: '夜行清单' }
  ];

  var index = 0;
  var noEl = document.getElementById('no');
  var nameEl = document.getElementById('name');
  var valueEl = document.getElementById('value');
  var fill = document.getElementById('fill');
  var pageText = document.getElementById('pageText');
  var tip = document.getElementById('tip');
  var prev = document.getElementById('prev');
  var next = document.getElementById('next');
  var minus = document.getElementById('minus');
  var plus = document.getElementById('plus');
  var track = document.getElementById('track');
  var page = 3;
  var total = 48;

  function render() {
    var item = issues[index];
    noEl.textContent = 'NO.' + item.no;
    nameEl.textContent = item.name;
    valueEl.textContent = String(item.no);
    fill.style.width = ((page / total) * 100).toFixed(2) + '%';
    pageText.textContent = '第 ' + page + ' 页 / 共 ' + total + ' 页';
    tip.textContent = '当前：第 ' + item.no + ' 期 · ' + item.name;
    prev.disabled = index === issues.length - 1;
    next.disabled = index === 0;
    minus.disabled = prev.disabled;
    plus.disabled = next.disabled;
  }

  function move(step) {
    var nextIndex = index + step;
    if (nextIndex < 0 || nextIndex >= issues.length) { return; }
    index = nextIndex;
    page = 3 + index * 5;
    render();
  }

  prev.addEventListener('click', function () { move(-1); });
  next.addEventListener('click', function () { move(1); });
  minus.addEventListener('click', function () { move(-1); });
  plus.addEventListener('click', function () { move(1); });

  track.addEventListener('click', function (event) {
    var box = track.getBoundingClientRect();
    var ratio = Math.min(1, Math.max(0, (event.clientX - box.left) / box.width));
    page = Math.max(1, Math.round(ratio * total));
    render();
  });

  render();
})();`
      }
    }
  ]
}
