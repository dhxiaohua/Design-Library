import type { DesignDraft } from './types'

/**
 * 信号 Signal
 * 视觉规则：深墨蓝底色配单一荧光黄绿强调色，等宽字排版、1px 实线描边与直角面板构成仪表质感，状态以红绿黄小灯点表示。
 */
export function signalDrafts(): DesignDraft[] {
  return [
    {
      id: 'ui_signal_page_1',
      name: '信号 · 通信调度台',
      description: '通信调度界面：左侧频道列表、中间实时频谱强度条、右侧链路状态灯矩阵，点击频道可切换信号源。',
      category: 'page',
      subCategoryId: 'sc_p_app',
      tags: ['signal', 'page', 'dispatch', 'console'],
      files: {
        html: `<!DOCTYPE html>
<html lang="zh-CN">
<head>
<meta charset="UTF-8" />
<meta name="viewport" content="width=device-width, initial-scale=1.0" />
<title>通信调度台 · Signal</title>
<link rel="stylesheet" href="./style.css" />
</head>
<body>
<header class="bar">
  <span class="bar__brand">SIGNAL</span>
  <span class="bar__unit">DISPATCH / UHF</span>
  <span class="bar__right">
    <span class="lamp lamp--green" aria-hidden="true"></span>
    <span class="bar__clock" id="clock">--:--:--</span>
  </span>
</header>

<main class="deck">
  <aside class="panel">
    <div class="panel__head">频道列表<span id="chanCount">06</span></div>
    <ul class="chans" id="chanList">
      <li class="chan is-on" data-name="塔台调度" data-freq="118.7" data-lv="88">
        <span class="chan__id">CH-01</span>
        <span class="chan__name">塔台调度</span>
        <span class="chan__db">-54</span>
      </li>
      <li class="chan" data-name="海岸守望" data-freq="156.8" data-lv="74">
        <span class="chan__id">CH-02</span>
        <span class="chan__name">海岸守望</span>
        <span class="chan__db">-61</span>
      </li>
      <li class="chan" data-name="山岭中继" data-freq="412.4" data-lv="62">
        <span class="chan__id">CH-03</span>
        <span class="chan__name">山岭中继</span>
        <span class="chan__db">-68</span>
      </li>
      <li class="chan" data-name="港区调度" data-freq="121.9" data-lv="94">
        <span class="chan__id">CH-04</span>
        <span class="chan__name">港区调度</span>
        <span class="chan__db">-49</span>
      </li>
      <li class="chan" data-name="气象播报" data-freq="162.5" data-lv="51">
        <span class="chan__id">CH-05</span>
        <span class="chan__name">气象播报</span>
        <span class="chan__db">-72</span>
      </li>
      <li class="chan" data-name="应急演练" data-freq="39.5" data-lv="33">
        <span class="chan__id">CH-06</span>
        <span class="chan__name">应急演练</span>
        <span class="chan__db">-83</span>
      </li>
    </ul>
    <div class="panel__foot">链路已建立 03 / 06</div>
  </aside>

  <section class="panel meter">
    <header class="meter__head">
      <h1 class="meter__title" id="chanName">塔台调度</h1>
      <span class="meter__freq" id="freq">118.700 MHz</span>
    </header>
    <div class="meter__scale">
      <span>-120</span><span>-90</span><span>-60</span><span>-30</span>
    </div>
    <div class="bars" id="bars"></div>
    <div class="meter__foot">
      <span class="readout">电平 <strong id="db">-54</strong> dBm</span>
      <span class="readout">占用 <strong id="busy">32</strong> %</span>
      <span class="readout">误码 <strong id="ber">0.0040</strong></span>
    </div>
  </section>

  <aside class="panel">
    <div class="panel__head">链路状态灯<span id="lampCount">00</span></div>
    <div class="lamps" id="lampGrid"></div>
    <ul class="legend">
      <li><i class="lamp lamp--green"></i>正常</li>
      <li><i class="lamp lamp--amber"></i>告警</li>
      <li><i class="lamp lamp--red"></i>中断</li>
      <li><i class="lamp lamp--off"></i>空闲</li>
    </ul>
  </aside>
</main>

<script src="./script.js"></script>
</body>
</html>`,
        css: `:root{
  --void:#070a0e;
  --panel:#0d1218;
  --panel-2:#121a23;
  --line:#1c2732;
  --line-2:#2a3745;
  --ink:#dbe6f0;
  --ink-2:#8ea0b2;
  --ink-3:#5a697a;
  --accent:#c8ff00;
  --accent-soft:rgba(200,255,0,.12);
  --red:#ff4b3e;
  --green:#3ad46f;
  --amber:#ffb020;
  --mono:ui-monospace,"Cascadia Code",Consolas,"PingFang SC","Microsoft YaHei",monospace;
}
*{box-sizing:border-box}
body{
  margin:0;
  min-height:100vh;
  background:var(--void);
  color:var(--ink);
  font-family:var(--mono);
  font-size:13px;
  -webkit-font-smoothing:antialiased;
}
body::before{
  content:"";
  position:fixed;
  inset:0;
  z-index:0;
  pointer-events:none;
  background-image:
    linear-gradient(rgba(200,255,0,.030) 1px,transparent 1px),
    linear-gradient(90deg,rgba(200,255,0,.030) 1px,transparent 1px);
  background-size:32px 32px;
}
.bar{
  position:relative;
  z-index:1;
  display:flex;
  align-items:center;
  gap:18px;
  height:52px;
  padding:0 22px;
  background:var(--panel);
  border-bottom:1px solid var(--line);
}
.bar__brand{font-size:14px;font-weight:700;letter-spacing:.3em;color:var(--accent);text-shadow:0 0 12px rgba(200,255,0,.35)}
.bar__unit{font-size:11px;letter-spacing:.16em;color:var(--ink-3)}
.bar__right{margin-left:auto;display:flex;align-items:center;gap:12px}
.bar__clock{font-size:13px;letter-spacing:.1em;color:var(--ink-2)}
.lamp{width:8px;height:8px;border-radius:50%;background:var(--line-2);flex:none}
.lamp--green{background:var(--green);box-shadow:0 0 8px rgba(58,212,111,.55)}
.lamp--amber{background:var(--amber);box-shadow:0 0 8px rgba(255,176,32,.55)}
.lamp--red{background:var(--red);box-shadow:0 0 8px rgba(255,75,62,.55)}
.lamp--off{background:#1b2530}
.deck{
  position:relative;
  z-index:1;
  display:grid;
  grid-template-columns:230px minmax(0,1fr) 248px;
  gap:1px;
  background:var(--line);
  min-height:calc(100vh - 52px);
}
.panel{background:var(--panel);padding-bottom:16px}
.panel__head{
  display:flex;
  align-items:center;
  justify-content:space-between;
  padding:12px 16px;
  border-bottom:1px solid var(--line);
  font-size:11px;
  letter-spacing:.18em;
  color:var(--ink-3);
}
.panel__foot{padding:14px 16px;font-size:11px;letter-spacing:.08em;color:var(--ink-3)}
.chans{list-style:none;margin:0;padding:0}
.chan{
  display:grid;
  grid-template-columns:52px minmax(0,1fr) auto;
  align-items:center;
  gap:10px;
  padding:11px 16px;
  border-bottom:1px solid rgba(28,39,50,.7);
  cursor:pointer;
  transition:background .14s ease;
}
.chan:hover{background:var(--panel-2)}
.chan.is-on{background:var(--accent-soft);box-shadow:inset 3px 0 0 var(--accent)}
.chan__id{font-size:11px;letter-spacing:.08em;color:var(--ink-3)}
.chan.is-on .chan__id{color:var(--accent)}
.chan__name{font-size:13px;overflow:hidden;text-overflow:ellipsis;white-space:nowrap}
.chan__db{font-size:11px;color:var(--ink-3)}
.chan.is-on .chan__db{color:var(--ink)}
.meter{display:flex;flex-direction:column;padding-bottom:18px}
.meter__head{
  display:flex;
  align-items:baseline;
  gap:16px;
  padding:16px 20px 12px;
  border-bottom:1px solid var(--line);
}
.meter__title{margin:0;font-size:18px;font-weight:700;letter-spacing:.06em}
.meter__freq{margin-left:auto;font-size:22px;color:var(--accent);text-shadow:0 0 14px rgba(200,255,0,.3)}
.meter__scale{display:grid;grid-template-columns:repeat(4,1fr);padding:10px 20px 0;font-size:10px;letter-spacing:.12em;color:var(--ink-3)}
.bars{
  position:relative;
  display:flex;
  align-items:flex-end;
  gap:6px;
  flex:1;
  min-height:288px;
  margin:10px 20px 0;
  padding:14px 0 0;
  border-bottom:1px solid var(--line-2);
  background:repeating-linear-gradient(180deg,rgba(42,55,69,.85) 0 1px,transparent 1px 54px);
}
.bars::before{
  content:"";
  position:absolute;
  left:0;right:0;
  bottom:58%;
  border-top:1px dashed rgba(255,176,32,.45);
}
.bar-cell{flex:1;display:flex;flex-direction:column;justify-content:flex-end;height:100%}
.bar-cell i{
  display:block;
  height:38%;
  background:linear-gradient(180deg,#3d4b5d 0%,#1d2733 100%);
  transition:height .16s linear;
}
.bar-cell.is-hot i{
  background:linear-gradient(180deg,var(--accent) 0 7px,#3d4b5d 7px 45%,#1d2733 100%);
  box-shadow:0 0 6px rgba(200,255,0,.22);
}
.meter__foot{display:flex;flex-wrap:wrap;gap:26px;padding:16px 20px 0;font-size:11px;letter-spacing:.08em;color:var(--ink-3)}
.readout strong{margin-left:6px;font-size:15px;color:var(--ink)}
.lamps{display:grid;grid-template-columns:repeat(8,1fr);gap:12px;padding:18px 16px}
.lamps__cell{
  width:9px;height:9px;
  justify-self:center;
  align-self:center;
  border-radius:50%;
  background:#141d26;
  border:1px solid #1c2732;
}
.lamps__cell.is-green{background:var(--green);border-color:var(--green);box-shadow:0 0 6px rgba(58,212,111,.5)}
.lamps__cell.is-amber{background:var(--amber);border-color:var(--amber);box-shadow:0 0 6px rgba(255,176,32,.5)}
.lamps__cell.is-red{background:var(--red);border-color:var(--red);box-shadow:0 0 6px rgba(255,75,62,.5)}
.legend{list-style:none;margin:0;padding:0 16px;display:flex;flex-direction:column;gap:8px;font-size:11px;color:var(--ink-3)}
.legend li{display:flex;align-items:center;gap:9px}
@media (max-width:980px){
  .deck{grid-template-columns:minmax(0,1fr)}
  .meter__freq{font-size:17px}
  .bars{height:200px}
}`,
        js: `/* 调度台：频道切换、频谱刷新与链路状态灯轮询 */
(function () {
  var chans = Array.prototype.slice.call(document.querySelectorAll('.chan'));
  var bars = document.getElementById('bars');
  var chanName = document.getElementById('chanName');
  var freqEl = document.getElementById('freq');
  var dbEl = document.getElementById('db');
  var busyEl = document.getElementById('busy');
  var berEl = document.getElementById('ber');
  var lampGrid = document.getElementById('lampGrid');
  var lampCount = document.getElementById('lampCount');
  var clock = document.getElementById('clock');
  var cells = [];
  var lamps = [];
  var level = 88;
  var i;

  for (i = 0; i < 24; i += 1) {
    var cell = document.createElement('div');
    var fill = document.createElement('i');
    cell.className = 'bar-cell';
    cell.appendChild(fill);
    bars.appendChild(cell);
    cells.push(fill);
  }

  for (i = 0; i < 32; i += 1) {
    var lamp = document.createElement('span');
    lamp.className = 'lamps__cell';
    lampGrid.appendChild(lamp);
    lamps.push(lamp);
  }

  function paint(base) {
    var t = Date.now() / 620;
    var heights = [];
    var order = [];
    var n;
    for (n = 0; n < cells.length; n += 1) {
      var wave = Math.sin(t + n * 0.55) * 15 + Math.sin(t * 0.53 + n * 0.23) * 9;
      heights.push(Math.max(4, Math.min(99, base + wave)));
      order.push(n);
    }
    order.sort(function (a, b) { return heights[b] - heights[a]; });
    var hot = {};
    for (n = 0; n < 3; n += 1) { hot[order[n]] = true; }
    for (n = 0; n < cells.length; n += 1) {
      cells[n].style.height = heights[n].toFixed(1) + '%';
      cells[n].parentNode.classList.toggle('is-hot', hot[n] === true);
    }
    dbEl.textContent = String(Math.round(-120 + base * 0.74));
    busyEl.textContent = String(Math.round(base * 0.36));
    berEl.textContent = (0.0018 + (100 - base) * 0.00006).toFixed(4);
  }

  function cycleLamps() {
    var live = 0;
    for (var n = 0; n < lamps.length; n += 1) {
      var roll = Math.random();
      var state = roll > 0.88 ? 'is-red' : roll > 0.72 ? 'is-amber' : roll > 0.24 ? 'is-green' : '';
      lamps[n].className = 'lamps__cell' + (state ? ' ' + state : '');
      if (state) { live += 1; }
    }
    lampCount.textContent = live < 10 ? '0' + live : String(live);
  }

  chans.forEach(function (chan) {
    chan.addEventListener('click', function () {
      chans.forEach(function (item) { item.classList.toggle('is-on', item === chan); });
      chanName.textContent = chan.dataset.name;
      freqEl.textContent = Number(chan.dataset.freq).toFixed(3) + ' MHz';
      level = Number(chan.dataset.lv);
      paint(level);
    });
  });

  function pad(n) { return n < 10 ? '0' + n : '' + n; }
  function tick() {
    var d = new Date();
    clock.textContent = pad(d.getHours()) + ':' + pad(d.getMinutes()) + ':' + pad(d.getSeconds());
  }

  tick();
  setInterval(tick, 1000);
  setInterval(function () { paint(level); }, 260);
  setInterval(cycleLamps, 1500);
  cycleLamps();
  paint(level);
})();`
      }
    },
    {
      id: 'ui_signal_page_2',
      name: '信号 · 无线电资讯',
      description: '无线电资讯长文页，顶部频段标签可切换，侧栏展示对应频段的收听人数、峰值时段与相关频率列表。',
      category: 'page',
      subCategoryId: 'sc_p_content',
      tags: ['signal', 'page', 'radio', 'editorial'],
      files: {
        html: `<!DOCTYPE html>
<html lang="zh-CN">
<head>
<meta charset="UTF-8" />
<meta name="viewport" content="width=device-width, initial-scale=1.0" />
<title>无线电资讯 · Signal</title>
<link rel="stylesheet" href="./style.css" />
</head>
<body>
<header class="bar">
  <span class="bar__brand">SHORTWAVE</span>
  <span class="bar__unit">无线电资讯 / 日报</span>
  <span class="bar__right"><span class="bar__date">2026-12-12</span></span>
</header>

<main class="wrap">
  <article class="doc">
    <header class="doc__head">
      <div class="tags" id="tags">
        <button class="tag is-on" type="button" data-band="hf">短波 HF</button>
        <button class="tag" type="button" data-band="vhf">甚高频 VHF</button>
        <button class="tag" type="button" data-band="uhf">特高频 UHF</button>
      </div>
      <h1 class="doc__title" id="title">北纬 47 度的一次短波通联</h1>
      <p class="doc__lead" id="lead">
        清晨五点四十分，功率放大器预热完毕。操作员把频率微调到 3.758 MHz，
        耳机里先是电流的底噪，随后浮出一段被磁暴撕碎的摩尔斯电码。
      </p>
      <div class="doc__meta">
        <span>记者 陈默</span>
        <span>2026-12-12</span>
        <span>阅读约 6 分钟</span>
      </div>
    </header>

    <section class="doc__section">
      <h2 class="doc__h2">01 / 底噪之下</h2>
      <p>
        短波段的传播依赖电离层反射，昼夜更替会让可用频段整体上移或下移一个量级。
        当值的电台几乎都养成了一个习惯：在整点前后听一遍相邻频段，判断当天的衰落区在哪里。
      </p>
      <p>
        这份耐心在数字通信普及之后显得多余，但对守台的人来说，它仍然是判断链路可用性的唯一可靠依据。
      </p>
    </section>

    <section class="doc__section">
      <h2 class="doc__h2">02 / 守台人的仪表盘</h2>
      <p>
        接收机面板上的信号强度指针很少指向满格。值班员真正关心的是指针的抖动幅度：
        抖动大，说明频段正在衰落；指针稳定，说明这一路链路还有几小时的窗口期。
      </p>
      <blockquote class="quote">频率会变，习惯不会。</blockquote>
    </section>

    <footer class="doc__foot">
      <button class="btn btn--solid" id="save" type="button">收藏稿件</button>
      <span class="doc__state" id="state">未收藏</span>
    </footer>
  </article>

  <aside class="side">
    <div class="panel__head">收听数据<span id="bandTag">HF</span></div>
    <ul class="stats">
      <li><span>峰值时段</span><strong id="peak">02:00 — 04:00</strong></li>
      <li><span>收听人数</span><strong id="listeners">12,480</strong></li>
      <li><span>平均停留</span><strong id="dwell">08:34</strong></li>
    </ul>

    <div class="panel__head">时段分布</div>
    <div class="chart" id="chart"></div>

    <div class="panel__head">相关频率</div>
    <ul class="links" id="links"></ul>
  </aside>
</main>

<script src="./script.js"></script>
</body>
</html>`,
        css: `:root{
  --void:#070a0e;
  --panel:#0d1218;
  --panel-2:#121a23;
  --line:#1c2732;
  --line-2:#2a3745;
  --ink:#dbe6f0;
  --ink-2:#8ea0b2;
  --ink-3:#5a697a;
  --accent:#c8ff00;
  --accent-soft:rgba(200,255,0,.12);
  --red:#ff4b3e;
  --green:#3ad46f;
  --amber:#ffb020;
  --mono:ui-monospace,"Cascadia Code",Consolas,"PingFang SC","Microsoft YaHei",monospace;
}
*{box-sizing:border-box}
body{
  margin:0;
  min-height:100vh;
  background:var(--void);
  color:var(--ink);
  font-family:var(--mono);
  font-size:14px;
  line-height:1.9;
  -webkit-font-smoothing:antialiased;
}
body::before{
  content:"";
  position:fixed;
  inset:0;
  z-index:0;
  pointer-events:none;
  background-image:linear-gradient(rgba(200,255,0,.028) 1px,transparent 1px);
  background-size:100% 34px;
}
.bar{
  position:relative;
  z-index:1;
  display:flex;
  align-items:center;
  gap:18px;
  height:52px;
  padding:0 22px;
  background:var(--panel);
  border-bottom:1px solid var(--line);
}
.bar__brand{font-size:14px;font-weight:700;letter-spacing:.28em;color:var(--accent);text-shadow:0 0 12px rgba(200,255,0,.32)}
.bar__unit{font-size:11px;letter-spacing:.16em;color:var(--ink-3)}
.bar__right{margin-left:auto}
.bar__date{font-size:12px;color:var(--ink-2);letter-spacing:.1em}
.wrap{
  position:relative;
  z-index:1;
  display:grid;
  grid-template-columns:minmax(0,1fr) 300px;
  gap:32px;
  max-width:1120px;
  margin:0 auto;
  padding:44px 28px 80px;
}
.tags{display:flex;flex-wrap:wrap;gap:8px;margin-bottom:20px}
.tag{
  padding:6px 14px;
  font-family:var(--mono);
  font-size:11px;
  letter-spacing:.12em;
  color:var(--ink-3);
  background:transparent;
  border:1px solid var(--line-2);
  border-radius:2px;
  cursor:pointer;
  transition:color .15s ease,border-color .15s ease,background .15s ease;
}
.tag:hover{color:var(--ink-2);border-color:var(--ink-3)}
.tag.is-on{color:var(--void);background:var(--accent);border-color:var(--accent);font-weight:700}
.doc__head{padding-bottom:26px;border-bottom:1px solid var(--line)}
.doc__title{margin:0 0 16px;font-size:32px;line-height:1.35;font-weight:700;letter-spacing:.01em}
.doc__lead{margin:0;max-width:640px;font-size:15px;color:var(--ink-2)}
.doc__meta{display:flex;flex-wrap:wrap;gap:20px;margin-top:20px;font-size:11px;letter-spacing:.1em;color:var(--ink-3)}
.doc__section{padding-top:30px}
.doc__h2{margin:0 0 14px;font-size:15px;font-weight:700;letter-spacing:.1em;color:var(--accent)}
.doc__section p{margin:0 0 16px;max-width:640px;color:var(--ink-2)}
.quote{
  margin:22px 0 0;
  padding:10px 16px;
  border-left:2px solid var(--accent);
  background:rgba(200,255,0,.05);
  font-size:14px;
  color:var(--ink);
}
.doc__foot{display:flex;align-items:center;gap:16px;margin-top:34px;padding-top:22px;border-top:1px solid var(--line)}
.btn{
  padding:10px 20px;
  font-family:var(--mono);
  font-size:12px;
  letter-spacing:.12em;
  color:var(--ink);
  background:transparent;
  border:1px solid var(--line-2);
  border-radius:2px;
  cursor:pointer;
  transition:border-color .15s ease,color .15s ease,background .15s ease;
}
.btn:hover{border-color:var(--accent);color:var(--accent)}
.btn--solid{color:var(--void);background:var(--accent);border-color:var(--accent);font-weight:700}
.btn--solid:hover{color:var(--void);background:#d8ff3c;border-color:#d8ff3c}
.doc__state{font-size:12px;letter-spacing:.1em;color:var(--ink-3)}
.side{border:1px solid var(--line);background:var(--panel);align-self:start}
.panel__head{
  display:flex;
  align-items:center;
  justify-content:space-between;
  padding:11px 16px;
  border-bottom:1px solid var(--line);
  font-size:11px;
  letter-spacing:.18em;
  color:var(--ink-3);
}
.stats{list-style:none;margin:0;padding:6px 16px}
.stats li{display:flex;justify-content:space-between;align-items:baseline;gap:12px;padding:11px 0;border-bottom:1px solid rgba(28,39,50,.8)}
.stats li:last-child{border-bottom:0}
.stats span{font-size:11px;letter-spacing:.08em;color:var(--ink-3)}
.stats strong{font-size:14px;color:var(--ink)}
.chart{display:flex;align-items:flex-end;gap:4px;height:92px;padding:14px 16px 16px}
.chart__bar{flex:1;height:var(--h);background:linear-gradient(180deg,#3d4b5d 0%,#1d2733 100%)}
.chart__bar.is-peak{background:linear-gradient(180deg,var(--accent) 0%,#5c7a12 100%);box-shadow:0 0 8px rgba(200,255,0,.25)}
.links{list-style:none;margin:0;padding:6px 16px 14px}
.links li{display:flex;justify-content:space-between;gap:12px;padding:9px 0;border-bottom:1px solid rgba(28,39,50,.8);font-size:12px}
.links li:last-child{border-bottom:0}
.links__freq{color:var(--accent)}
.links__name{color:var(--ink-2)}
@media (max-width:880px){
  .wrap{grid-template-columns:minmax(0,1fr);padding:28px 18px 56px}
  .doc__title{font-size:24px}
}`,
        js: `/* 资讯页：频段标签切换收听数据与相关频率 */
(function () {
  var data = {
    hf: {
      tag: 'HF',
      title: '北纬 47 度的一次短波通联',
      lead: '清晨五点四十分，功率放大器预热完毕。操作员把频率微调到 3.758 MHz，耳机里先是电流的底噪，随后浮出一段被磁暴撕碎的摩尔斯电码。',
      peak: '02:00 — 04:00',
      listeners: '12,480',
      dwell: '08:34',
      bars: [16, 24, 38, 56, 78, 92, 86, 64, 42, 28, 18, 10],
      links: [['3.760 MHz', '中东信号'], ['7.405 MHz', '南太平洋'], ['18.600 MHz', '西海岸中继']]
    },
    vhf: {
      tag: 'VHF',
      title: '海岸线上的调频接力',
      lead: '一百三十六点五兆赫属于航空移动业务，话音清晰却不属于任何人。海岸救援队靠它把海岸线切成十几段，每段之间靠手持机接力。',
      peak: '19:00 — 22:00',
      listeners: '8,930',
      dwell: '06:12',
      bars: [8, 14, 22, 34, 48, 60, 72, 88, 96, 74, 46, 20],
      links: [['118.700 MHz', '塔台调度'], ['136.500 MHz', '海岸接力'], ['156.800 MHz', '海事频道']]
    },
    uhf: {
      tag: 'UHF',
      title: '四百兆赫的城市缝隙',
      lead: '四百一十二点四兆赫穿楼能力最好，也最容易被高楼反射。城市里的对讲机用户发明了一套暗号，把楼号写在频率尾数里。',
      peak: '11:00 — 13:00',
      listeners: '21,305',
      dwell: '11:48',
      bars: [22, 40, 58, 72, 66, 48, 30, 18, 12, 20, 34, 52],
      links: [['412.400 MHz', '山岭中继'], ['445.100 MHz', '城市对讲'], ['467.800 MHz', '物业网关']]
    }
  };

  var tags = Array.prototype.slice.call(document.querySelectorAll('.tag'));
  var titleEl = document.getElementById('title');
  var leadEl = document.getElementById('lead');
  var peakEl = document.getElementById('peak');
  var listenersEl = document.getElementById('listeners');
  var dwellEl = document.getElementById('dwell');
  var bandTag = document.getElementById('bandTag');
  var chart = document.getElementById('chart');
  var links = document.getElementById('links');

  function render(item) {
    titleEl.textContent = item.title;
    leadEl.textContent = item.lead;
    peakEl.textContent = item.peak;
    listenersEl.textContent = item.listeners;
    dwellEl.textContent = item.dwell;
    bandTag.textContent = item.tag;

    chart.innerHTML = '';
    var max = Math.max.apply(null, item.bars);
    for (var n = 0; n < item.bars.length; n += 1) {
      var bar = document.createElement('span');
      bar.className = item.bars[n] === max ? 'chart__bar is-peak' : 'chart__bar';
      bar.style.setProperty('--h', item.bars[n] + '%');
      chart.appendChild(bar);
    }

    links.innerHTML = '';
    for (var k = 0; k < item.links.length; k += 1) {
      var li = document.createElement('li');
      var freq = document.createElement('span');
      var name = document.createElement('span');
      freq.className = 'links__freq';
      name.className = 'links__name';
      freq.textContent = item.links[k][0];
      name.textContent = item.links[k][1];
      li.appendChild(freq);
      li.appendChild(name);
      links.appendChild(li);
    }
  }

  tags.forEach(function (tag) {
    tag.addEventListener('click', function () {
      tags.forEach(function (t) { t.classList.toggle('is-on', t === tag); });
      var item = data[tag.dataset.band];
      if (item) { render(item); }
    });
  });

  var save = document.getElementById('save');
  var state = document.getElementById('state');
  save.addEventListener('click', function () {
    var on = save.classList.toggle('is-on');
    save.textContent = on ? '已收藏' : '收藏稿件';
    state.textContent = on ? '稿件已存入离线夹' : '未收藏';
    state.style.color = on ? 'var(--accent)' : 'var(--ink-3)';
  });

  render(data.hf);
})();`
      }
    },
    {
      id: 'ui_signal_page_3',
      name: '信号 · 电台目录',
      description: '电台目录页，顶部频率刻度条可拖动设定下限，配合类型筛选过滤电台卡片网格并实时统计命中数量。',
      category: 'page',
      subCategoryId: 'sc_p_catalog',
      tags: ['signal', 'page', 'catalog', 'station'],
      files: {
        html: `<!DOCTYPE html>
<html lang="zh-CN">
<head>
<meta charset="UTF-8" />
<meta name="viewport" content="width=device-width, initial-scale=1.0" />
<title>电台目录 · Signal</title>
<link rel="stylesheet" href="./style.css" />
</head>
<body>
<header class="bar">
  <span class="bar__brand">DIRECTORY</span>
  <span class="bar__unit">已收录 128 座电台</span>
  <span class="bar__right"><span class="bar__tag">CAT-06</span></span>
</header>

<main class="wrap">
  <section class="ruler">
    <div class="ruler__head">
      <span class="ruler__label">频率刻度</span>
      <span class="ruler__value">下限 <strong id="minFreq">88.0</strong> MHz</span>
    </div>
    <div class="ruler__track" id="track">
      <span class="ruler__mark" id="mark" style="left:0%"></span>
    </div>
    <div class="ruler__scale">
      <span>88</span><span>100</span><span>112</span><span>124</span><span>136</span><span>148</span><span>160</span>
    </div>
  </section>

  <nav class="filters" id="filters" aria-label="类型筛选">
    <span class="filters__label">类型</span>
    <button class="filter is-on" type="button" data-kind="all">全部</button>
    <button class="filter" type="button" data-kind="news">新闻</button>
    <button class="filter" type="button" data-kind="music">音乐</button>
    <button class="filter" type="button" data-kind="talk">谈话</button>
    <button class="filter" type="button" data-kind="weather">气象</button>
    <span class="filters__count" id="count">显示 8 / 8 座</span>
  </nav>

  <ul class="grid" id="grid">
    <li class="station" data-kind="news" data-freq="98.6">
      <header class="station__head"><span class="station__freq">98.6</span><span class="station__band">FM</span></header>
      <h2 class="station__name">城市晨间新闻</h2>
      <div class="station__bars"><i style="--h:82%"></i><i style="--h:64%"></i><i style="--h:90%"></i><i style="--h:46%"></i><i style="--h:70%"></i></div>
      <footer class="station__foot"><span>24 小时播音</span><i class="lamp lamp--green"></i></footer>
    </li>
    <li class="station" data-kind="music" data-freq="101.9">
      <header class="station__head"><span class="station__freq">101.9</span><span class="station__band">FM</span></header>
      <h2 class="station__name">海岸人民广播</h2>
      <div class="station__bars"><i style="--h:56%"></i><i style="--h:78%"></i><i style="--h:62%"></i><i style="--h:88%"></i><i style="--h:52%"></i></div>
      <footer class="station__foot"><span>立体声播音</span><i class="lamp lamp--green"></i></footer>
    </li>
    <li class="station" data-kind="talk" data-freq="104.3">
      <header class="station__head"><span class="station__freq">104.3</span><span class="station__band">FM</span></header>
      <h2 class="station__name">深夜谈话室</h2>
      <div class="station__bars"><i style="--h:34%"></i><i style="--h:48%"></i><i style="--h:30%"></i><i style="--h:56%"></i><i style="--h:40%"></i></div>
      <footer class="station__foot"><span>23:00 — 04:00</span><i class="lamp lamp--amber"></i></footer>
    </li>
    <li class="station" data-kind="weather" data-freq="112.5">
      <header class="station__head"><span class="station__freq">112.5</span><span class="station__band">AM</span></header>
      <h2 class="station__name">沿海气象台</h2>
      <div class="station__bars"><i style="--h:94%"></i><i style="--h:88%"></i><i style="--h:96%"></i><i style="--h:84%"></i><i style="--h:92%"></i></div>
      <footer class="station__foot"><span>每三小时一次</span><i class="lamp lamp--green"></i></footer>
    </li>
    <li class="station" data-kind="news" data-freq="118.7">
      <header class="station__head"><span class="station__freq">118.7</span><span class="station__band">VHF</span></header>
      <h2 class="station__name">塔台调度频段</h2>
      <div class="station__bars"><i style="--h:72%"></i><i style="--h:66%"></i><i style="--h:80%"></i><i style="--h:58%"></i><i style="--h:74%"></i></div>
      <footer class="station__foot"><span>航空移动业务</span><i class="lamp lamp--green"></i></footer>
    </li>
    <li class="station" data-kind="music" data-freq="126.4">
      <header class="station__head"><span class="station__freq">126.4</span><span class="station__band">FM</span></header>
      <h2 class="station__name">山谷轻音乐</h2>
      <div class="station__bars"><i style="--h:44%"></i><i style="--h:52%"></i><i style="--h:38%"></i><i style="--h:60%"></i><i style="--h:46%"></i></div>
      <footer class="station__foot"><span>低发射功率</span><i class="lamp lamp--amber"></i></footer>
    </li>
    <li class="station" data-kind="talk" data-freq="139.2">
      <header class="station__head"><span class="station__freq">139.2</span><span class="station__band">FM</span></header>
      <h2 class="station__name">城郊班车电台</h2>
      <div class="station__bars"><i style="--h:68%"></i><i style="--h:54%"></i><i style="--h:72%"></i><i style="--h:50%"></i><i style="--h:64%"></i></div>
      <footer class="station__foot"><span>路况播报</span><i class="lamp lamp--green"></i></footer>
    </li>
    <li class="station" data-kind="weather" data-freq="151.8">
      <header class="station__head"><span class="station__freq">151.8</span><span class="station__band">AM</span></header>
      <h2 class="station__name">山区预警频段</h2>
      <div class="station__bars"><i style="--h:86%"></i><i style="--h:74%"></i><i style="--h:92%"></i><i style="--h:68%"></i><i style="--h:80%"></i></div>
      <footer class="station__foot"><span>应急优先</span><i class="lamp lamp--red"></i></footer>
    </li>
  </ul>

  <p class="empty" id="empty" hidden>当前条件下没有匹配的电台</p>
</main>

<script src="./script.js"></script>
</body>
</html>`,
        css: `:root{
  --void:#070a0e;
  --panel:#0d1218;
  --panel-2:#121a23;
  --line:#1c2732;
  --line-2:#2a3745;
  --ink:#dbe6f0;
  --ink-2:#8ea0b2;
  --ink-3:#5a697a;
  --accent:#c8ff00;
  --accent-soft:rgba(200,255,0,.12);
  --red:#ff4b3e;
  --green:#3ad46f;
  --amber:#ffb020;
  --mono:ui-monospace,"Cascadia Code",Consolas,"PingFang SC","Microsoft YaHei",monospace;
}
*{box-sizing:border-box}
body{
  margin:0;
  min-height:100vh;
  background:var(--void);
  color:var(--ink);
  font-family:var(--mono);
  font-size:13px;
  -webkit-font-smoothing:antialiased;
}
body::before{
  content:"";
  position:fixed;
  inset:0;
  z-index:0;
  pointer-events:none;
  background-image:
    linear-gradient(rgba(200,255,0,.030) 1px,transparent 1px),
    linear-gradient(90deg,rgba(200,255,0,.030) 1px,transparent 1px);
  background-size:36px 36px;
}
.bar{
  position:relative;
  z-index:1;
  display:flex;
  align-items:center;
  gap:18px;
  height:52px;
  padding:0 22px;
  background:var(--panel);
  border-bottom:1px solid var(--line);
}
.bar__brand{font-size:14px;font-weight:700;letter-spacing:.28em;color:var(--accent);text-shadow:0 0 12px rgba(200,255,0,.32)}
.bar__unit{font-size:11px;letter-spacing:.16em;color:var(--ink-3)}
.bar__right{margin-left:auto}
.bar__tag{padding:3px 10px;font-size:11px;letter-spacing:.14em;color:var(--ink-2);border:1px solid var(--line-2)}
.wrap{position:relative;z-index:1;max-width:1120px;margin:0 auto;padding:32px 28px 72px}
.ruler{border:1px solid var(--line);background:var(--panel);padding:16px 20px 18px;margin-bottom:20px}
.ruler__head{display:flex;align-items:baseline;justify-content:space-between;margin-bottom:12px}
.ruler__label{font-size:11px;letter-spacing:.2em;color:var(--ink-3)}
.ruler__value{font-size:12px;color:var(--ink-2)}
.ruler__value strong{color:var(--accent);font-size:14px}
.ruler__track{
  position:relative;
  height:46px;
  border:1px solid var(--line-2);
  background:
    repeating-linear-gradient(90deg,var(--line-2) 0 1px,transparent 1px 44px),
    repeating-linear-gradient(90deg,rgba(42,55,69,.5) 0 1px,transparent 1px 11px),
    var(--panel-2);
  cursor:ew-resize;
}
.ruler__mark{
  position:absolute;
  top:-6px;bottom:-6px;
  width:2px;
  margin-left:-1px;
  background:var(--accent);
  box-shadow:0 0 10px rgba(200,255,0,.5);
}
.ruler__mark::after{
  content:"";
  position:absolute;
  left:-5px;top:-6px;
  border-left:6px solid transparent;
  border-right:6px solid transparent;
  border-top:7px solid var(--accent);
}
.ruler__scale{display:grid;grid-template-columns:repeat(7,1fr);margin-top:8px;font-size:10px;color:var(--ink-3);letter-spacing:.08em}
.ruler__scale span:first-child{text-align:left}
.ruler__scale span:last-child{text-align:right}
.filters{display:flex;align-items:center;flex-wrap:wrap;gap:8px;margin-bottom:22px}
.filters__label{margin-right:6px;font-size:11px;letter-spacing:.18em;color:var(--ink-3)}
.filters__count{margin-left:auto;font-size:11px;letter-spacing:.1em;color:var(--ink-3)}
.filter{
  padding:7px 16px;
  font-family:var(--mono);
  font-size:12px;
  letter-spacing:.08em;
  color:var(--ink-2);
  background:transparent;
  border:1px solid var(--line-2);
  border-radius:2px;
  cursor:pointer;
  transition:color .15s ease,border-color .15s ease,background .15s ease;
}
.filter:hover{color:var(--ink);border-color:var(--ink-3)}
.filter.is-on{color:var(--void);background:var(--accent);border-color:var(--accent);font-weight:700}
.grid{
  list-style:none;
  margin:0;
  padding:0;
  display:grid;
  grid-template-columns:repeat(auto-fill,minmax(232px,1fr));
  gap:1px;
  background:var(--line);
  border:1px solid var(--line);
}
.station{display:flex;flex-direction:column;gap:12px;padding:18px;background:var(--panel);transition:background .15s ease}
.station:hover{background:var(--panel-2)}
.station.is-hidden{display:none}
.station__head{display:flex;align-items:baseline;justify-content:space-between}
.station__freq{font-size:24px;font-weight:700;color:var(--accent);letter-spacing:-.01em}
.station__band{padding:2px 8px;font-size:10px;letter-spacing:.12em;color:var(--ink-3);border:1px solid var(--line-2)}
.station__name{margin:0;font-size:15px;font-weight:600}
.station__bars{display:flex;align-items:flex-end;gap:4px;height:34px}
.station__bars i{flex:1;height:var(--h);background:linear-gradient(180deg,#3d4b5d 0%,#1d2733 100%)}
.station__foot{display:flex;align-items:center;justify-content:space-between;gap:10px;padding-top:12px;border-top:1px solid var(--line);font-size:11px;color:var(--ink-3);letter-spacing:.06em}
.lamp{width:8px;height:8px;border-radius:50%;flex:none}
.lamp--green{background:var(--green);box-shadow:0 0 8px rgba(58,212,111,.55)}
.lamp--amber{background:var(--amber);box-shadow:0 0 8px rgba(255,176,32,.55)}
.lamp--red{background:var(--red);box-shadow:0 0 8px rgba(255,75,62,.55)}
.empty{margin:24px 0 0;padding:44px;text-align:center;font-size:13px;color:var(--ink-3);border:1px dashed var(--line-2)}
@media (max-width:640px){
  .wrap{padding:22px 16px 48px}
  .grid{grid-template-columns:minmax(0,1fr)}
}`,
        js: `/* 目录页：刻度条设定频率下限并与类型筛选联动 */
(function () {
  var track = document.getElementById('track');
  var mark = document.getElementById('mark');
  var minFreq = document.getElementById('minFreq');
  var filters = Array.prototype.slice.call(document.querySelectorAll('.filter'));
  var stations = Array.prototype.slice.call(document.querySelectorAll('.station'));
  var empty = document.getElementById('empty');
  var countEl = document.getElementById('count');
  var kind = 'all';
  var floor = 88;

  function apply() {
    var visible = 0;
    stations.forEach(function (station) {
      var freq = Number(station.dataset.freq);
      var show = (kind === 'all' || station.dataset.kind === kind) && freq >= floor;
      station.classList.toggle('is-hidden', !show);
      if (show) { visible += 1; }
    });
    empty.hidden = visible > 0;
    countEl.textContent = '显示 ' + visible + ' / ' + stations.length + ' 座';
  }

  function setFloor(value) {
    floor = Math.max(88, Math.min(160, value));
    var ratio = (floor - 88) / (160 - 88);
    mark.style.left = (ratio * 100).toFixed(2) + '%';
    minFreq.textContent = floor.toFixed(1);
    apply();
  }

  track.addEventListener('click', function (event) {
    var box = track.getBoundingClientRect();
    var ratio = Math.min(1, Math.max(0, (event.clientX - box.left) / box.width));
    setFloor(88 + ratio * 72);
  });

  filters.forEach(function (filter) {
    filter.addEventListener('click', function () {
      filters.forEach(function (f) { f.classList.toggle('is-on', f === filter); });
      kind = filter.dataset.kind;
      apply();
    });
  });

  setFloor(88);
})();`
      }
    },
    {
      id: 'ui_signal_page_4',
      name: '信号 · 发射许可',
      description: '发射许可申请表，右侧频段占用图可点选频段并实时更新参数预览，提交前校验必填项并给出受理编号。',
      category: 'page',
      subCategoryId: 'sc_p_form',
      tags: ['signal', 'page', 'license', 'form'],
      files: {
        html: `<!DOCTYPE html>
<html lang="zh-CN">
<head>
<meta charset="UTF-8" />
<meta name="viewport" content="width=device-width, initial-scale=1.0" />
<title>发射许可 · Signal</title>
<link rel="stylesheet" href="./style.css" />
</head>
<body>
<header class="bar">
  <span class="bar__brand">LICENSE</span>
  <span class="bar__unit">发射许可申请 / 表格 LIC-2026</span>
  <span class="bar__right"><span class="lamp lamp--amber" id="sysLamp" aria-hidden="true"></span><span class="bar__tag">待提交</span></span>
</header>

<main class="wrap">
  <form class="form" id="form" novalidate>
    <section class="block">
      <div class="block__head">申请单位</div>
      <label class="field">
        <span class="field__label">单位名称</span>
        <input class="field__input" type="text" name="org" placeholder="示例：北岸无线电俱乐部" />
      </label>
      <label class="field">
        <span class="field__label">联系人</span>
        <input class="field__input" type="text" name="person" placeholder="姓名" />
      </label>
      <label class="field">
        <span class="field__label">通信联络</span>
        <input class="field__input" type="text" name="contact" placeholder="电话或值台频道" />
      </label>
    </section>

    <section class="block">
      <div class="block__head">发射参数</div>
      <label class="field">
        <span class="field__label">呼号</span>
        <input class="field__input" type="text" name="call" placeholder="例如 BY-4712" />
      </label>
      <div class="field">
        <span class="field__label">使用频段</span>
        <div class="bands" id="bands">
          <label class="band"><input type="radio" name="band" value="LF" /><span>LF</span></label>
          <label class="band"><input type="radio" name="band" value="MF" /><span>MF</span></label>
          <label class="band"><input type="radio" name="band" value="HF" checked /><span>HF</span></label>
          <label class="band"><input type="radio" name="band" value="VHF" /><span>VHF</span></label>
          <label class="band"><input type="radio" name="band" value="UHF" /><span>UHF</span></label>
        </div>
      </div>
      <label class="field">
        <span class="field__label">发射功率 W</span>
        <input class="field__input" type="number" name="power" value="25" min="1" max="200" />
      </label>
      <label class="field">
        <span class="field__label">台址坐标</span>
        <input class="field__input" type="text" name="site" placeholder="例如 39.9042 N / 116.4074 E" />
      </label>
    </section>

    <section class="block">
      <div class="block__head">使用时段</div>
      <div class="hours">
        <label class="hour"><input type="checkbox" name="hour" value="day" checked /><span>白天 06:00-18:00</span></label>
        <label class="hour"><input type="checkbox" name="hour" value="night" /><span>夜间 18:00-06:00</span></label>
      </div>
      <label class="field">
        <span class="field__label">备注</span>
        <textarea class="field__input field__input--area" name="note" rows="3" placeholder="天线形式、架设高度等补充说明"></textarea>
      </label>
    </section>

    <p class="msg msg--error" id="error" hidden></p>
    <p class="msg msg--ok" id="ok" hidden></p>

    <button class="submit" type="submit" id="submit">提交申请</button>
    <p class="note">提交即表示承诺遵守发射功率与占频时段限制。</p>
  </form>

  <aside class="side">
    <div class="panel__head">频段占用<span id="bandLabel">HF</span></div>
    <div class="spectrum" id="spectrum">
      <button class="spectrum__seg" type="button" data-band="LF">LF</button>
      <button class="spectrum__seg" type="button" data-band="MF">MF</button>
      <button class="spectrum__seg is-on" type="button" data-band="HF">HF</button>
      <button class="spectrum__seg" type="button" data-band="VHF">VHF</button>
      <button class="spectrum__seg" type="button" data-band="UHF">UHF</button>
    </div>

    <div class="panel__head">参数预览</div>
    <ul class="preview">
      <li><span>频段</span><strong id="pvBand">HF</strong></li>
      <li><span>功率</span><strong id="pvPower">25 W</strong></li>
      <li><span>台址</span><strong id="pvSite">未填写</strong></li>
      <li><span>占用判定</span><strong id="pvState" class="is-warn">待校验</strong></li>
    </ul>

    <div class="panel__head">说明</div>
    <p class="side__text">
      民用频段功率上限 25 W，需登记台址；超过上限的申请将转入人工复核流程，通常需要 15 个工作日。
    </p>
  </aside>
</main>

<script src="./script.js"></script>
</body>
</html>`,
        css: `:root{
  --void:#070a0e;
  --panel:#0d1218;
  --panel-2:#121a23;
  --line:#1c2732;
  --line-2:#2a3745;
  --ink:#dbe6f0;
  --ink-2:#8ea0b2;
  --ink-3:#5a697a;
  --accent:#c8ff00;
  --accent-soft:rgba(200,255,0,.12);
  --red:#ff4b3e;
  --green:#3ad46f;
  --amber:#ffb020;
  --mono:ui-monospace,"Cascadia Code",Consolas,"PingFang SC","Microsoft YaHei",monospace;
}
*{box-sizing:border-box}
body{
  margin:0;
  min-height:100vh;
  background:var(--void);
  color:var(--ink);
  font-family:var(--mono);
  font-size:13px;
  -webkit-font-smoothing:antialiased;
}
body::before{
  content:"";
  position:fixed;
  inset:0;
  z-index:0;
  pointer-events:none;
  background-image:linear-gradient(rgba(200,255,0,.028) 1px,transparent 1px);
  background-size:100% 32px;
}
.bar{
  position:relative;
  z-index:1;
  display:flex;
  align-items:center;
  gap:18px;
  height:52px;
  padding:0 22px;
  background:var(--panel);
  border-bottom:1px solid var(--line);
}
.bar__brand{font-size:14px;font-weight:700;letter-spacing:.28em;color:var(--accent);text-shadow:0 0 12px rgba(200,255,0,.32)}
.bar__unit{font-size:11px;letter-spacing:.16em;color:var(--ink-3)}
.bar__right{margin-left:auto;display:flex;align-items:center;gap:12px}
.bar__tag{padding:3px 10px;font-size:11px;letter-spacing:.14em;color:var(--ink-2);border:1px solid var(--line-2)}
.lamp{width:8px;height:8px;border-radius:50%;flex:none}
.lamp--green{background:var(--green);box-shadow:0 0 8px rgba(58,212,111,.55)}
.lamp--amber{background:var(--amber);box-shadow:0 0 8px rgba(255,176,32,.55)}
.lamp--red{background:var(--red);box-shadow:0 0 8px rgba(255,75,62,.55)}
.wrap{
  position:relative;
  z-index:1;
  display:grid;
  grid-template-columns:minmax(0,1fr) 300px;
  gap:28px;
  max-width:1080px;
  margin:0 auto;
  padding:36px 28px 72px;
}
.block{border:1px solid var(--line);background:var(--panel);padding:0 20px 22px;margin-bottom:20px}
.block__head{
  margin:0 -20px 20px;
  padding:12px 20px;
  border-bottom:1px solid var(--line);
  font-size:11px;
  letter-spacing:.2em;
  color:var(--ink-3);
}
.field{display:flex;flex-direction:column;gap:7px;margin-bottom:18px}
.field:last-child{margin-bottom:0}
.field__label{font-size:11px;letter-spacing:.1em;color:var(--ink-2)}
.field__input{
  height:42px;
  padding:0 12px;
  font-family:var(--mono);
  font-size:13px;
  color:var(--ink);
  background:var(--panel-2);
  border:1px solid var(--line-2);
  border-radius:2px;
  outline:none;
  transition:border-color .15s ease,box-shadow .15s ease;
}
.field__input--area{height:auto;padding:10px 12px;line-height:1.7;resize:vertical}
.field__input::placeholder{color:#4b5866}
.field__input:focus{border-color:var(--accent);box-shadow:0 0 0 1px rgba(200,255,0,.28)}
.bands{display:flex;flex-wrap:wrap;gap:8px}
.band{position:relative}
.band input{position:absolute;opacity:0;pointer-events:none}
.band span{
  display:inline-block;
  padding:8px 18px;
  font-size:12px;
  letter-spacing:.12em;
  color:var(--ink-2);
  background:var(--panel-2);
  border:1px solid var(--line-2);
  border-radius:2px;
  cursor:pointer;
  transition:color .15s ease,border-color .15s ease,background .15s ease;
}
.band input:checked + span{color:var(--void);background:var(--accent);border-color:var(--accent);font-weight:700}
.band input:focus-visible + span{outline:2px dashed var(--accent);outline-offset:3px}
.hours{display:flex;flex-wrap:wrap;gap:8px;margin-bottom:18px}
.hour{position:relative}
.hour input{position:absolute;opacity:0;pointer-events:none}
.hour span{
  display:inline-block;
  padding:8px 16px;
  font-size:12px;
  color:var(--ink-2);
  background:var(--panel-2);
  border:1px solid var(--line-2);
  border-radius:2px;
  cursor:pointer;
}
.hour input:checked + span{color:var(--accent);border-color:var(--accent);background:var(--accent-soft)}
.msg{margin:0 0 16px;padding:11px 14px;font-size:12px;letter-spacing:.04em;border-radius:2px}
.msg--error{color:var(--red);border:1px solid rgba(255,75,62,.5);background:rgba(255,75,62,.08)}
.msg--ok{color:var(--accent);border:1px solid rgba(200,255,0,.5);background:rgba(200,255,0,.07)}
.submit{
  height:46px;
  padding:0 30px;
  font-family:var(--mono);
  font-size:13px;
  font-weight:700;
  letter-spacing:.2em;
  color:var(--void);
  background:var(--accent);
  border:1px solid var(--accent);
  border-radius:2px;
  cursor:pointer;
  transition:background .15s ease,box-shadow .15s ease;
}
.submit:hover{background:#d8ff3c;box-shadow:0 0 18px rgba(200,255,0,.28)}
.submit[disabled]{opacity:.6;cursor:wait}
.note{margin:14px 0 0;font-size:11px;color:var(--ink-3);letter-spacing:.04em}
.side{border:1px solid var(--line);background:var(--panel);align-self:start}
.panel__head{
  display:flex;
  align-items:center;
  justify-content:space-between;
  padding:12px 16px;
  border-bottom:1px solid var(--line);
  font-size:11px;
  letter-spacing:.18em;
  color:var(--ink-3);
}
.spectrum{display:grid;grid-template-columns:repeat(5,1fr);gap:1px;background:var(--line);border-bottom:1px solid var(--line)}
.spectrum__seg{
  height:56px;
  font-family:var(--mono);
  font-size:11px;
  letter-spacing:.08em;
  color:var(--ink-3);
  background:var(--panel-2);
  border:0;
  cursor:pointer;
  transition:color .15s ease,background .15s ease;
}
.spectrum__seg:hover{color:var(--ink)}
.spectrum__seg.is-on{color:var(--void);background:var(--accent);font-weight:700}
.preview{list-style:none;margin:0;padding:8px 16px}
.preview li{display:flex;justify-content:space-between;align-items:baseline;gap:12px;padding:10px 0;border-bottom:1px solid rgba(28,39,50,.8)}
.preview li:last-child{border-bottom:0}
.preview span{font-size:11px;letter-spacing:.08em;color:var(--ink-3)}
.preview strong{font-size:13px;color:var(--ink)}
.preview strong.is-warn{color:var(--amber)}
.preview strong.is-good{color:var(--accent)}
.side__text{margin:0;padding:16px;font-size:12px;line-height:1.9;color:var(--ink-2)}
@media (max-width:880px){
  .wrap{grid-template-columns:minmax(0,1fr);padding:24px 18px 52px}
}`,
        js: `/* 许可表单：频段联动、参数预览与提交校验 */
(function () {
  var form = document.getElementById('form');
  var errorEl = document.getElementById('error');
  var okEl = document.getElementById('ok');
  var submit = document.getElementById('submit');
  var bandLabel = document.getElementById('bandLabel');
  var pvBand = document.getElementById('pvBand');
  var pvPower = document.getElementById('pvPower');
  var pvSite = document.getElementById('pvSite');
  var pvState = document.getElementById('pvState');
  var sysLamp = document.getElementById('sysLamp');
  var segs = Array.prototype.slice.call(document.querySelectorAll('.spectrum__seg'));

  function currentBand() {
    var checked = form.querySelector('input[name="band"]:checked');
    return checked ? checked.value : 'HF';
  }

  function refresh() {
    var band = currentBand();
    var power = Number(form.elements.power.value) || 0;
    var site = form.elements.site.value.trim();

    bandLabel.textContent = band;
    pvBand.textContent = band;
    pvPower.textContent = power + ' W';
    pvSite.textContent = site || '未填写';

    segs.forEach(function (seg) {
      seg.classList.toggle('is-on', seg.dataset.band === band);
    });

    if (power > 25) {
      pvState.textContent = '需人工复核';
      pvState.className = 'is-warn';
    } else if (power > 0 && site) {
      pvState.textContent = '符合民用标准';
      pvState.className = 'is-good';
    } else {
      pvState.textContent = '待补全台址';
      pvState.className = 'is-warn';
    }
  }

  segs.forEach(function (seg) {
    seg.addEventListener('click', function () {
      var input = form.querySelector('input[name="band"][value="' + seg.dataset.band + '"]');
      if (input) {
        input.checked = true;
        refresh();
      }
    });
  });

  form.addEventListener('change', refresh);
  form.addEventListener('input', refresh);

  form.addEventListener('submit', function (event) {
    event.preventDefault();
    var org = form.elements.org.value.trim();
    var call = form.elements.call.value.trim();
    var power = Number(form.elements.power.value);

    if (!org || !call || !power) {
      errorEl.textContent = '单位名称、呼号与发射功率为必填项';
      errorEl.hidden = false;
      okEl.hidden = true;
      return;
    }

    errorEl.hidden = true;
    var no = 'LIC-2026-' + String(Math.floor(Math.random() * 9000) + 1000);
    okEl.textContent = '申请已受理，编号 ' + no + '，预计 5 个工作日内完成频段核验';
    okEl.hidden = false;
    submit.disabled = true;
    submit.textContent = '已提交';
    sysLamp.className = 'lamp lamp--green';
    setTimeout(function () {
      submit.disabled = false;
      submit.textContent = '提交申请';
    }, 1800);
  });

  refresh();
})();`
      }
    },
    {
      id: 'ui_signal_card_1',
      name: '信号 · 频率卡',
      description: '频率展示卡，大号频率读数配动态波形条、电台名与收听按钮，按下后波形与状态灯同步变化。',
      category: 'card',
      subCategoryId: 'sc_c_display',
      tags: ['signal', 'card', 'frequency', 'listen'],
      files: {
        html: `<!DOCTYPE html>
<html lang="zh-CN">
<head>
<meta charset="UTF-8" />
<meta name="viewport" content="width=device-width, initial-scale=1.0" />
<title>频率卡 · Signal</title>
<link rel="stylesheet" href="./style.css" />
</head>
<body>
<main class="stage">
  <article class="card" id="card">
    <header class="card__head">
      <span class="card__label">正在播出</span>
      <span class="lamp lamp--off" id="lamp" aria-hidden="true"></span>
    </header>

    <div class="card__freq">
      <span id="freq">101.9</span><em>MHz</em>
    </div>

    <div class="wave" id="wave" aria-hidden="true"></div>

    <h2 class="card__name">海岸人民广播</h2>
    <p class="card__meta">FM · 立体声 · 24 小时播音</p>

    <div class="card__foot">
      <button class="btn btn--solid" id="listen" type="button">收听</button>
      <span class="card__state" id="state">已停止</span>
    </div>
  </article>
</main>

<script src="./script.js"></script>
</body>
</html>`,
        css: `:root{
  --void:#070a0e;
  --panel:#0d1218;
  --panel-2:#121a23;
  --line:#1c2732;
  --line-2:#2a3745;
  --ink:#dbe6f0;
  --ink-2:#8ea0b2;
  --ink-3:#5a697a;
  --accent:#c8ff00;
  --accent-soft:rgba(200,255,0,.12);
  --red:#ff4b3e;
  --green:#3ad46f;
  --amber:#ffb020;
  --mono:ui-monospace,"Cascadia Code",Consolas,"PingFang SC","Microsoft YaHei",monospace;
}
*{box-sizing:border-box}
body{
  margin:0;
  min-height:100vh;
  display:grid;
  place-items:center;
  padding:40px 16px;
  background:var(--void);
  color:var(--ink);
  font-family:var(--mono);
  font-size:13px;
  -webkit-font-smoothing:antialiased;
}
.stage{width:min(400px,100%)}
.card{
  position:relative;
  padding:22px 24px 20px;
  background:var(--panel);
  border:1px solid var(--line-2);
  border-radius:2px;
  box-shadow:0 18px 44px rgba(0,0,0,.5);
  transition:border-color .2s ease,box-shadow .2s ease;
}
.card.is-live{border-color:rgba(200,255,0,.55);box-shadow:0 18px 44px rgba(0,0,0,.5),0 0 22px rgba(200,255,0,.12)}
.card::before{
  content:"";
  position:absolute;
  inset:0;
  pointer-events:none;
  background-image:
    linear-gradient(rgba(200,255,0,.05) 1px,transparent 1px),
    linear-gradient(90deg,rgba(200,255,0,.05) 1px,transparent 1px);
  background-size:20px 20px;
}
.card__head{position:relative;display:flex;align-items:center;justify-content:space-between}
.card__label{font-size:11px;letter-spacing:.24em;color:var(--ink-3)}
.lamp{width:8px;height:8px;border-radius:50%;flex:none}
.lamp--green{background:var(--green);box-shadow:0 0 8px rgba(58,212,111,.6)}
.lamp--amber{background:var(--amber);box-shadow:0 0 8px rgba(255,176,32,.6)}
.lamp--off{background:#1b2530}
.card__freq{position:relative;display:flex;align-items:baseline;gap:8px;margin:18px 0 4px}
.card__freq span{font-size:48px;font-weight:700;line-height:1;letter-spacing:-.02em;color:var(--accent)}
.card__freq em{font-style:normal;font-size:14px;color:var(--ink-3)}
.wave{
  position:relative;
  display:flex;
  align-items:flex-end;
  gap:3px;
  height:62px;
  margin:16px 0 18px;
  padding-bottom:6px;
  border-bottom:1px solid var(--line);
}
.wave i{
  flex:1;
  min-width:2px;
  height:8%;
  background:linear-gradient(180deg,#3d4b5d 0 5px,#1d2733 5px 100%);
  transition:height .12s linear;
}
.card.is-live .wave i{background:linear-gradient(180deg,var(--accent) 0 5px,#4a5b2a 5px 100%)}
.card__name{position:relative;margin:0;font-size:18px;font-weight:700;letter-spacing:.02em}
.card__meta{position:relative;margin:6px 0 0;font-size:11px;letter-spacing:.12em;color:var(--ink-3)}
.card__foot{position:relative;display:flex;align-items:center;gap:16px;margin-top:20px;padding-top:16px;border-top:1px solid var(--line)}
.btn{
  padding:11px 24px;
  font-family:var(--mono);
  font-size:13px;
  font-weight:700;
  letter-spacing:.16em;
  color:var(--void);
  background:var(--accent);
  border:1px solid var(--accent);
  border-radius:2px;
  cursor:pointer;
  transition:background .15s ease,color .15s ease,box-shadow .15s ease;
}
.btn:hover{background:#d8ff3c;box-shadow:0 0 16px rgba(200,255,0,.28)}
.btn.is-on{color:var(--accent);background:transparent}
.btn.is-on:hover{color:var(--void);background:var(--accent)}
.card__state{font-size:11px;letter-spacing:.14em;color:var(--ink-3)}`,
        js: `/* 频率卡：收听状态切换与波形起伏 */
(function () {
  var card = document.getElementById('card');
  var wave = document.getElementById('wave');
  var lamp = document.getElementById('lamp');
  var listen = document.getElementById('listen');
  var state = document.getElementById('state');
  var bars = [];
  var timer = null;
  var i;

  for (i = 0; i < 28; i += 1) {
    var bar = document.createElement('i');
    wave.appendChild(bar);
    bars.push(bar);
  }

  function paint() {
    var t = Date.now() / 260;
    for (var n = 0; n < bars.length; n += 1) {
      var h = 12 + Math.abs(Math.sin(t + n * 0.42)) * 78 + Math.sin(t * 2.1 + n) * 8;
      bars[n].style.height = Math.max(6, Math.min(100, h)).toFixed(1) + '%';
    }
  }

  function stop() {
    if (timer) { clearInterval(timer); }
    timer = null;
    for (var n = 0; n < bars.length; n += 1) { bars[n].style.height = '8%'; }
    card.classList.remove('is-live');
    lamp.className = 'lamp lamp--off';
    listen.classList.remove('is-on');
    listen.textContent = '收听';
    state.textContent = '已停止';
  }

  function start() {
    if (timer) { return; }
    timer = setInterval(paint, 110);
    card.classList.add('is-live');
    lamp.className = 'lamp lamp--green';
    listen.classList.add('is-on');
    listen.textContent = '停止';
    state.textContent = '正在接收';
  }

  listen.addEventListener('click', function () {
    if (timer) { stop(); } else { start(); }
  });

  stop();
})();`
      }
    },
    {
      id: 'ui_signal_card_2',
      name: '信号 · 强度卡',
      description: '信号强度数据卡，柱状强度图配 dBm 读数与质量评级，可重新采样刷新整组数值与评级灯色。',
      category: 'card',
      subCategoryId: 'sc_c_data',
      tags: ['signal', 'card', 'strength', 'meter'],
      files: {
        html: `<!DOCTYPE html>
<html lang="zh-CN">
<head>
<meta charset="UTF-8" />
<meta name="viewport" content="width=device-width, initial-scale=1.0" />
<title>强度卡 · Signal</title>
<link rel="stylesheet" href="./style.css" />
</head>
<body>
<main class="stage">
  <article class="card">
    <header class="card__head">
      <div>
        <span class="card__label">信号强度</span>
        <strong class="card__value" id="value">-67<em>dBm</em></strong>
      </div>
      <span class="grade" id="grade">B</span>
    </header>

    <div class="chart" id="chart"></div>
    <div class="chart__axis">
      <span>00</span><span>06</span><span>12</span><span>18</span><span>24</span>
    </div>

    <ul class="stats">
      <li><span>峰值</span><strong id="peak">-41 dBm</strong></li>
      <li><span>谷值</span><strong id="trough">-92 dBm</strong></li>
      <li><span>丢包率</span><strong id="loss">0.8%</strong></li>
    </ul>

    <button class="btn" id="resample" type="button">重新采样</button>
  </article>
</main>

<script src="./script.js"></script>
</body>
</html>`,
        css: `:root{
  --void:#070a0e;
  --panel:#0d1218;
  --panel-2:#121a23;
  --line:#1c2732;
  --line-2:#2a3745;
  --ink:#dbe6f0;
  --ink-2:#8ea0b2;
  --ink-3:#5a697a;
  --accent:#c8ff00;
  --accent-soft:rgba(200,255,0,.12);
  --red:#ff4b3e;
  --green:#3ad46f;
  --amber:#ffb020;
  --mono:ui-monospace,"Cascadia Code",Consolas,"PingFang SC","Microsoft YaHei",monospace;
}
*{box-sizing:border-box}
body{
  margin:0;
  min-height:100vh;
  display:grid;
  place-items:center;
  padding:40px 16px;
  background:var(--void);
  color:var(--ink);
  font-family:var(--mono);
  font-size:13px;
  -webkit-font-smoothing:antialiased;
}
.stage{width:min(400px,100%)}
.card{
  padding:22px 24px 20px;
  background:var(--panel);
  border:1px solid var(--line-2);
  border-radius:2px;
  box-shadow:0 18px 44px rgba(0,0,0,.5);
}
.card__head{display:flex;align-items:flex-start;justify-content:space-between;gap:16px}
.card__label{display:block;font-size:11px;letter-spacing:.24em;color:var(--ink-3)}
.card__value{display:block;margin-top:10px;font-size:32px;font-weight:700;line-height:1;color:var(--accent)}
.card__value em{font-style:normal;font-size:13px;margin-left:6px;color:var(--ink-3);text-shadow:none}
.grade{
  min-width:44px;
  padding:5px 0;
  text-align:center;
  font-size:22px;
  font-weight:700;
  color:var(--void);
  background:var(--amber);
  border-radius:2px;
}
.grade.is-a{background:var(--green)}
.grade.is-b{background:var(--accent)}
.grade.is-c{background:var(--amber)}
.grade.is-d{background:var(--red)}
.chart{
  display:flex;
  align-items:flex-end;
  gap:4px;
  height:104px;
  margin:20px 0 0;
  padding-bottom:6px;
  border-bottom:1px solid var(--line);
  background:repeating-linear-gradient(180deg,rgba(42,55,69,.75) 0 1px,transparent 1px 26px);
}
.chart i{flex:1;height:var(--h);background:linear-gradient(180deg,#3d4b5d 0%,#1d2733 100%);transition:height .25s ease}
.chart i.is-hot{background:linear-gradient(180deg,var(--accent) 0%,#5c7a12 100%);box-shadow:0 0 7px rgba(200,255,0,.25)}
.chart__axis{display:flex;justify-content:space-between;margin-top:8px;font-size:10px;letter-spacing:.1em;color:var(--ink-3)}
.stats{
  list-style:none;
  margin:18px 0;
  padding:14px 0 0;
  border-top:1px solid var(--line);
  display:grid;
  grid-template-columns:repeat(3,1fr);
  gap:8px;
}
.stats li{display:flex;flex-direction:column;gap:6px}
.stats span{font-size:10px;letter-spacing:.12em;color:var(--ink-3)}
.stats strong{font-size:14px;color:var(--ink)}
.btn{
  width:100%;
  padding:11px 18px;
  font-family:var(--mono);
  font-size:12px;
  letter-spacing:.18em;
  color:var(--ink);
  background:transparent;
  border:1px solid var(--line-2);
  border-radius:2px;
  cursor:pointer;
  transition:color .15s ease,border-color .15s ease,border-color .15s ease,background .15s ease;
}
.btn:hover{color:var(--accent);border-color:var(--accent);background:var(--accent-soft)}`,
        js: `/* 强度卡：重新采样并同步数值、评级与柱状图 */
(function () {
  var valueEl = document.getElementById('value');
  var gradeEl = document.getElementById('grade');
  var peakEl = document.getElementById('peak');
  var troughEl = document.getElementById('trough');
  var lossEl = document.getElementById('loss');
  var chart = document.getElementById('chart');
  var btn = document.getElementById('resample');

  function grade(db) {
    if (db >= -55) { return { label: 'A', cls: 'is-a' }; }
    if (db >= -70) { return { label: 'B', cls: 'is-b' }; }
    if (db >= -85) { return { label: 'C', cls: 'is-c' }; }
    return { label: 'D', cls: 'is-d' };
  }

  function sample() {
    var values = [];
    var i;
    for (i = 0; i < 24; i += 1) {
      values.push(Math.round(-96 + Math.random() * 56));
    }
    var peak = Math.max.apply(null, values);
    var trough = Math.min.apply(null, values);
    var avg = Math.round(values.reduce(function (sum, n) { return sum + n; }, 0) / values.length);

    valueEl.innerHTML = avg + '<em>dBm</em>';
    var g = grade(avg);
    gradeEl.textContent = g.label;
    gradeEl.className = 'grade ' + g.cls;
    peakEl.textContent = peak + ' dBm';
    troughEl.textContent = trough + ' dBm';
    lossEl.textContent = (Math.max(0.1, (trough + 100) / 40)).toFixed(1) + '%';

    chart.innerHTML = '';
    for (i = 0; i < values.length; i += 1) {
      var bar = document.createElement('i');
      var height = Math.round((values[i] + 100) * 1.5);
      bar.className = values[i] >= -55 ? 'is-hot' : '';
      bar.style.setProperty('--h', Math.max(6, Math.min(100, height)) + '%');
      chart.appendChild(bar);
    }
  }

  btn.addEventListener('click', function () {
    sample();
    btn.textContent = '已重新采样';
    setTimeout(function () { btn.textContent = '重新采样'; }, 1200);
  });

  sample();
})();`
      }
    },
    {
      id: 'ui_signal_card_3',
      name: '信号 · 对讲卡',
      description: '对讲操作卡，含频道选择、电平表与呼叫按钮，呼叫接通后状态灯转绿并开始计时，再次按下挂断。',
      category: 'card',
      subCategoryId: 'sc_c_action',
      tags: ['signal', 'card', 'intercom', 'call'],
      files: {
        html: `<!DOCTYPE html>
<html lang="zh-CN">
<head>
<meta charset="UTF-8" />
<meta name="viewport" content="width=device-width, initial-scale=1.0" />
<title>对讲卡 · Signal</title>
<link rel="stylesheet" href="./style.css" />
</head>
<body>
<main class="stage">
  <article class="card" id="card">
    <header class="card__head">
      <span class="card__label">对讲</span>
      <span class="card__state" id="state">待机</span>
    </header>

    <ul class="chans" id="chans">
      <li><button class="chan is-on" type="button" data-name="塔台调度">CH-01 塔台调度</button></li>
      <li><button class="chan" type="button" data-name="港区调度">CH-04 港区调度</button></li>
      <li><button class="chan" type="button" data-name="山岭中继">CH-03 山岭中继</button></li>
    </ul>

    <div class="level" id="level" aria-hidden="true"></div>
    <div class="level__scale"><span>弱</span><span>电平</span><span>强</span></div>

    <footer class="card__foot">
      <button class="call" id="call" type="button">呼叫</button>
      <span class="card__timer" id="timer">00:00</span>
    </footer>
  </article>
</main>

<script src="./script.js"></script>
</body>
</html>`,
        css: `:root{
  --void:#070a0e;
  --panel:#0d1218;
  --panel-2:#121a23;
  --line:#1c2732;
  --line-2:#2a3745;
  --ink:#dbe6f0;
  --ink-2:#8ea0b2;
  --ink-3:#5a697a;
  --accent:#c8ff00;
  --accent-soft:rgba(200,255,0,.12);
  --red:#ff4b3e;
  --green:#3ad46f;
  --amber:#ffb020;
  --mono:ui-monospace,"Cascadia Code",Consolas,"PingFang SC","Microsoft YaHei",monospace;
}
*{box-sizing:border-box}
body{
  margin:0;
  min-height:100vh;
  display:grid;
  place-items:center;
  padding:40px 16px;
  background:var(--void);
  color:var(--ink);
  font-family:var(--mono);
  font-size:13px;
  -webkit-font-smoothing:antialiased;
}
.stage{width:min(380px,100%)}
.card{
  padding:22px 22px 20px;
  background:var(--panel);
  border:1px solid var(--line-2);
  border-radius:2px;
  box-shadow:0 18px 44px rgba(0,0,0,.5);
  transition:border-color .2s ease;
}
.card.is-live{border-color:rgba(58,212,111,.5)}
.card__head{display:flex;align-items:center;justify-content:space-between;padding-bottom:14px;border-bottom:1px solid var(--line)}
.card__label{font-size:11px;letter-spacing:.24em;color:var(--ink-3)}
.card__state{padding:3px 10px;font-size:11px;letter-spacing:.12em;color:var(--ink-2);border:1px solid var(--line-2);border-radius:2px}
.card.is-live .card__state{color:var(--void);background:var(--green);border-color:var(--green);font-weight:700}
.chans{list-style:none;margin:16px 0;padding:0;border:1px solid var(--line)}
.chan{
  width:100%;
  padding:11px 14px;
  font-family:var(--mono);
  font-size:13px;
  text-align:left;
  color:var(--ink-2);
  background:transparent;
  border:0;
  border-bottom:1px solid var(--line);
  cursor:pointer;
  transition:color .15s ease,background .15s ease;
}
.chan:last-child{border-bottom:0}
.chan:hover{background:var(--panel-2);color:var(--ink)}
.chan.is-on{color:var(--accent);background:var(--accent-soft);box-shadow:inset 3px 0 0 var(--accent)}
.level{display:flex;align-items:flex-end;gap:3px;height:44px;padding:6px 0;border-bottom:1px solid var(--line-2)}
.level i{flex:1;height:14%;background:linear-gradient(180deg,#3d4b5d 0 5px,#1d2733 5px 100%);transition:height .1s linear}
.level i.is-hot{background:linear-gradient(180deg,var(--accent) 0 5px,#4a5b2a 5px 100%)}
.level__scale{display:flex;justify-content:space-between;margin-top:8px;font-size:10px;letter-spacing:.12em;color:var(--ink-3)}
.card__foot{display:flex;align-items:center;gap:16px;margin-top:20px}
.call{
  flex:1;
  height:46px;
  font-family:var(--mono);
  font-size:14px;
  font-weight:700;
  letter-spacing:.24em;
  color:var(--void);
  background:var(--accent);
  border:1px solid var(--accent);
  border-radius:2px;
  cursor:pointer;
  transition:background .15s ease,color .15s ease,box-shadow .15s ease;
}
.call:hover{background:#d8ff3c;box-shadow:0 0 16px rgba(200,255,0,.28)}
.call.is-on{color:var(--red);background:transparent;border-color:var(--red)}
.card__timer{font-size:18px;letter-spacing:.08em;color:var(--ink-2)}`,
        js: `/* 对讲卡：频道选择、呼叫接通与通话计时 */
(function () {
  var card = document.getElementById('card');
  var chans = Array.prototype.slice.call(document.querySelectorAll('.chan'));
  var level = document.getElementById('level');
  var callBtn = document.getElementById('call');
  var state = document.getElementById('state');
  var timerEl = document.getElementById('timer');
  var bars = [];
  var timer = null;
  var seconds = 0;
  var i;

  for (i = 0; i < 20; i += 1) {
    var bar = document.createElement('i');
    level.appendChild(bar);
    bars.push(bar);
  }

  function paint() {
    var t = Date.now() / 300;
    for (var n = 0; n < bars.length; n += 1) {
      var h = 10 + Math.abs(Math.sin(t + n * 0.5)) * 84;
      bars[n].style.height = Math.max(6, Math.min(100, h)).toFixed(1) + '%';
      bars[n].classList.toggle('is-hot', h > 74);
    }
  }

  function format(s) {
    var m = Math.floor(s / 60);
    var r = s % 60;
    return (m < 10 ? '0' + m : m) + ':' + (r < 10 ? '0' + r : r);
  }

  function hang() {
    if (timer) { clearInterval(timer); }
    timer = null;
    seconds = 0;
    timerEl.textContent = '00:00';
    card.classList.remove('is-live');
    state.textContent = '待机';
    callBtn.classList.remove('is-on');
    callBtn.textContent = '呼叫';
    for (var n = 0; n < bars.length; n += 1) { bars[n].style.height = '14%'; }
  }

  function connect() {
    if (timer) { return; }
    callBtn.textContent = '挂断';
    callBtn.classList.add('is-on');
    state.textContent = '呼叫中';
    setTimeout(function () {
      if (!callBtn.classList.contains('is-on')) { return; }
      card.classList.add('is-live');
      state.textContent = '通话中';
      timer = setInterval(function () {
        seconds += 1;
        timerEl.textContent = format(seconds);
        paint();
      }, 200);
    }, 600);
  }

  chans.forEach(function (chan) {
    chan.addEventListener('click', function () {
      chans.forEach(function (item) { item.classList.toggle('is-on', item === chan); });
      if (timer) { hang(); }
      state.textContent = '已选 ' + chan.dataset.name;
    });
  });

  callBtn.addEventListener('click', function () {
    if (callBtn.classList.contains('is-on')) { hang(); } else { connect(); }
  });

  hang();
})();`
      }
    },
    {
      id: 'ui_signal_button_1',
      name: '信号 · 主按钮组',
      description: '方正硬边主按钮组，含填充、描边、方形与禁用四态，按钮左端带可切换的状态灯点。',
      category: 'button',
      subCategoryId: 'sc_b_primary',
      tags: ['signal', 'button', 'primary', 'square'],
      files: {
        html: `<!DOCTYPE html>
<html lang="zh-CN">
<head>
<meta charset="UTF-8" />
<meta name="viewport" content="width=device-width, initial-scale=1.0" />
<title>主按钮组 · Signal</title>
<link rel="stylesheet" href="./style.css" />
</head>
<body>
<main class="stage">
  <header class="stage__head">
    <h1>主按钮组</h1>
    <p>填充 / 描边 / 方形 / 禁用 —— 全部为直角硬边。</p>
  </header>

  <div class="row">
    <button class="btn btn--fill" type="button" data-state="填充">建立链路<span class="btn__lamp"></span></button>
    <button class="btn btn--line" type="button" data-state="描边">频道扫描<span class="btn__lamp"></span></button>
    <button class="btn btn--square" type="button" data-state="方形">PTT<span class="btn__lamp"></span></button>
    <button class="btn btn--fill" type="button" disabled data-state="填充">权限不足</button>
  </div>

  <div class="row">
    <button class="btn btn--fill btn--wide" id="transmit" type="button">开始发射<span class="btn__lamp"></span></button>
  </div>

  <p class="tip" id="tip">等待操作</p>
</main>

<script src="./script.js"></script>
</body>
</html>`,
        css: `:root{
  --void:#070a0e;
  --panel:#0d1218;
  --panel-2:#121a23;
  --line:#1c2732;
  --line-2:#2a3745;
  --ink:#dbe6f0;
  --ink-2:#8ea0b2;
  --ink-3:#5a697a;
  --accent:#c8ff00;
  --accent-soft:rgba(200,255,0,.12);
  --red:#ff4b3e;
  --green:#3ad46f;
  --amber:#ffb020;
  --mono:ui-monospace,"Cascadia Code",Consolas,"PingFang SC","Microsoft YaHei",monospace;
}
*{box-sizing:border-box}
body{
  margin:0;
  min-height:100vh;
  display:grid;
  place-items:center;
  padding:48px 16px;
  background:var(--void);
  color:var(--ink);
  font-family:var(--mono);
  font-size:13px;
  -webkit-font-smoothing:antialiased;
}
body::before{
  content:"";
  position:fixed;
  inset:0;
  z-index:0;
  pointer-events:none;
  background-image:
    linear-gradient(rgba(200,255,0,.030) 1px,transparent 1px),
    linear-gradient(90deg,rgba(200,255,0,.030) 1px,transparent 1px);
  background-size:32px 32px;
}
.stage{position:relative;z-index:1;width:min(660px,100%)}
.stage__head{text-align:center;margin-bottom:32px}
.stage__head h1{margin:0 0 10px;font-size:24px;font-weight:700;letter-spacing:.22em;color:var(--accent);text-shadow:0 0 14px rgba(200,255,0,.3)}
.stage__head p{margin:0;font-size:13px;color:var(--ink-3)}
.row{display:flex;flex-wrap:wrap;gap:14px;justify-content:center;margin-bottom:18px}
.btn{
  position:relative;
  display:inline-flex;
  align-items:center;
  gap:10px;
  padding:13px 24px;
  font-family:var(--mono);
  font-size:13px;
  font-weight:700;
  letter-spacing:.16em;
  color:var(--ink);
  background:transparent;
  border:1px solid var(--line-2);
  border-radius:0;
  cursor:pointer;
  transition:color .15s ease,border-color .15s ease,background .15s ease,box-shadow .15s ease;
}
.btn__lamp{width:7px;height:7px;border-radius:50%;background:var(--line-2);flex:none;transition:background .15s ease,box-shadow .15s ease}
.btn:hover:not(:disabled){border-color:var(--accent);color:var(--accent)}
.btn:hover:not(:disabled) .btn__lamp{background:var(--green);box-shadow:0 0 8px rgba(58,212,111,.6)}
.btn:active:not(:disabled){transform:translateY(1px)}
.btn--fill{color:var(--void);background:var(--accent);border-color:var(--accent)}
.btn--fill:hover:not(:disabled){color:var(--void);background:#d8ff3c;border-color:#d8ff3c;box-shadow:0 0 18px rgba(200,255,0,.28)}
.btn--fill .btn__lamp{background:#5c7a12}
.btn--fill:hover:not(:disabled) .btn__lamp{background:var(--void);box-shadow:none}
.btn--line{color:var(--accent);border-color:rgba(200,255,0,.55);background:rgba(200,255,0,.05)}
.btn--line:hover:not(:disabled){background:rgba(200,255,0,.14);border-color:var(--accent)}
.btn--square{width:58px;height:58px;padding:0;justify-content:center;font-size:12px;letter-spacing:.1em}
.btn--wide{min-width:260px;justify-content:center}
.btn:disabled{color:#4b5866;background:transparent;border-color:#1c2732;cursor:not-allowed}
.btn:disabled .btn__lamp{background:#1c2732}
.btn.is-on{color:var(--red);border-color:var(--red);background:rgba(255,75,62,.08)}
.btn.is-on .btn__lamp{background:var(--red);box-shadow:0 0 8px rgba(255,75,62,.6)}
.tip{
  margin:28px 0 0;
  padding:12px 18px;
  text-align:center;
  font-size:12px;
  letter-spacing:.12em;
  color:var(--ink-3);
  border:1px solid var(--line);
  background:var(--panel);
}`,
        js: `/* 主按钮组：点击反馈与发射状态切换 */
(function () {
  var tip = document.getElementById('tip');
  var transmit = document.getElementById('transmit');

  Array.prototype.slice.call(document.querySelectorAll('.btn')).forEach(function (btn) {
    if (btn.disabled) { return; }
    btn.addEventListener('click', function () {
      tip.textContent = '已触发：' + (btn.dataset.state || '') + ' — ' + btn.textContent.trim();
      tip.style.color = 'var(--accent)';
    });
  });

  transmit.addEventListener('click', function () {
    var on = transmit.classList.toggle('is-on');
    transmit.textContent = on ? '停止发射' : '开始发射';
    tip.textContent = on ? '发射中，功率 25 W' : '发射已停止';
    tip.style.color = on ? 'var(--red)' : 'var(--accent)';
  });
})();`
      }
    },
    {
      id: 'ui_signal_button_2',
      name: '信号 · 图标按钮组',
      description: '硬边方形图标按钮组，天线、发射、放大、锁定、增益与静音图标全部内联 SVG 绘制，选中态以强调色描边标记。',
      category: 'button',
      subCategoryId: 'sc_b_icon',
      tags: ['signal', 'button', 'icon', 'toolbar'],
      files: {
        html: `<!DOCTYPE html>
<html lang="zh-CN">
<head>
<meta charset="UTF-8" />
<meta name="viewport" content="width=device-width, initial-scale=1.0" />
<title>图标按钮组 · Signal</title>
<link rel="stylesheet" href="./style.css" />
</head>
<body>
<main class="stage">
  <header class="stage__head">
    <h1>ICON BAR</h1>
    <p>52 × 52 硬边方形按钮，图标均为内联 SVG。</p>
  </header>

  <div class="bar" id="bar">
    <button class="ico" type="button" aria-label="天线" data-label="天线">
      <svg viewBox="0 0 24 24" aria-hidden="true">
        <path d="M12 21V10" />
        <path d="M7.5 12.5a6.5 6.5 0 0 1 9 0" />
        <path d="M4.5 9a11 11 0 0 1 15 0" />
        <path d="M8.5 21h7" />
      </svg>
    </button>

    <button class="ico" type="button" aria-label="发射" data-label="发射">
      <svg viewBox="0 0 24 24" aria-hidden="true">
        <circle cx="12" cy="12" r="2.5" />
        <path d="M7.5 7.5a6.4 6.4 0 0 0 0 9" />
        <path d="M16.5 7.5a6.4 6.4 0 0 1 0 9" />
        <path d="M4.5 4.5a10.6 10.6 0 0 0 0 15" />
        <path d="M19.5 4.5a10.6 10.6 0 0 1 0 15" />
      </svg>
    </button>

    <button class="ico" type="button" aria-label="放大" data-label="放大">
      <svg viewBox="0 0 24 24" aria-hidden="true">
        <circle cx="10.5" cy="10.5" r="6.5" />
        <path d="M15.5 15.5 20 20" />
        <path d="M8 10.5h5M10.5 8v5" />
      </svg>
    </button>

    <button class="ico" type="button" aria-label="锁定" data-label="锁定">
      <svg viewBox="0 0 24 24" aria-hidden="true">
        <rect x="5" y="10" width="14" height="10" />
        <path d="M8 10V7a4 4 0 0 1 8 0v3" />
      </svg>
    </button>

    <button class="ico" type="button" aria-label="增益" data-label="增益">
      <svg viewBox="0 0 24 24" aria-hidden="true">
        <path d="M4 19v-3" />
        <path d="M9 19v-6" />
        <path d="M14 19v-10" />
        <path d="M19 19V5" />
      </svg>
    </button>

    <button class="ico" type="button" aria-label="静音" data-label="静音">
      <svg viewBox="0 0 24 24" aria-hidden="true">
        <path d="M4 9h3l5-4v14l-5-4H4z" />
        <path d="M16 9l5 6M21 9l-5 6" />
      </svg>
    </button>

    <button class="ico" type="button" aria-label="锁定频率" data-label="锁定频率" disabled>
      <svg viewBox="0 0 24 24" aria-hidden="true">
        <path d="M4 8h16v9H4z" />
        <path d="M8 17v3M16 17v3" />
      </svg>
    </button>
  </div>

  <p class="tip" id="tip">当前状态：待机</p>
</main>

<script src="./script.js"></script>
</body>
</html>`,
        css: `:root{
  --void:#070a0e;
  --panel:#0d1218;
  --panel-2:#121a23;
  --line:#1c2732;
  --line-2:#2a3745;
  --ink:#dbe6f0;
  --ink-2:#8ea0b2;
  --ink-3:#5a697a;
  --accent:#c8ff00;
  --accent-soft:rgba(200,255,0,.12);
  --red:#ff4b3e;
  --green:#3ad46f;
  --amber:#ffb020;
  --mono:ui-monospace,"Cascadia Code",Consolas,"PingFang SC","Microsoft YaHei",monospace;
}
*{box-sizing:border-box}
body{
  margin:0;
  min-height:100vh;
  display:grid;
  place-items:center;
  padding:48px 16px;
  background:var(--void);
  color:var(--ink);
  font-family:var(--mono);
  font-size:13px;
  -webkit-font-smoothing:antialiased;
}
body::before{
  content:"";
  position:fixed;
  inset:0;
  z-index:0;
  pointer-events:none;
  background-image:
    linear-gradient(rgba(200,255,0,.030) 1px,transparent 1px),
    linear-gradient(90deg,rgba(200,255,0,.030) 1px,transparent 1px);
  background-size:32px 32px;
}
.stage{position:relative;z-index:1;width:min(620px,100%)}
.stage__head{text-align:center;margin-bottom:32px}
.stage__head h1{margin:0 0 10px;font-size:22px;font-weight:700;letter-spacing:.3em;color:var(--accent);text-shadow:0 0 14px rgba(200,255,0,.3)}
.stage__head p{margin:0;font-size:13px;color:var(--ink-3)}
.bar{display:flex;flex-wrap:wrap;gap:12px;justify-content:center;padding:20px;background:var(--panel);border:1px solid var(--line)}
.ico{
  position:relative;
  width:52px;height:52px;
  display:grid;
  place-items:center;
  color:var(--ink-2);
  background:var(--panel-2);
  border:1px solid var(--line-2);
  border-radius:0;
  cursor:pointer;
  transition:color .15s ease,border-color .15s ease,background .15s ease,box-shadow .15s ease;
}
.ico svg{width:22px;height:22px;fill:none;stroke:currentColor;stroke-width:1.6;stroke-linecap:round;stroke-linejoin:round}
.ico:hover:not(:disabled){color:var(--accent);border-color:var(--accent);box-shadow:0 0 14px rgba(200,255,0,.2)}
.ico:active:not(:disabled){transform:translateY(1px)}
.ico.is-on{color:var(--void);background:var(--accent);border-color:var(--accent)}
.ico.is-on::after{
  content:"";
  position:absolute;
  right:-1px;bottom:-1px;
  width:7px;height:7px;
  background:var(--green);
  border:1px solid var(--void);
}
.ico:disabled{color:#3f4b58;background:#0b1015;border-color:#18212b;cursor:not-allowed}
.tip{
  margin:28px 0 0;
  text-align:center;
  font-size:12px;
  letter-spacing:.14em;
  color:var(--ink-3);
}`,
        js: `/* 图标按钮组：选中态切换与状态提示 */
(function () {
  var tip = document.getElementById('tip');
  var icos = Array.prototype.slice.call(document.querySelectorAll('.ico'));

  icos.forEach(function (ico) {
    if (ico.disabled) { return; }
    ico.addEventListener('click', function () {
      var on = ico.classList.toggle('is-on');
      tip.textContent = (on ? '已开启：' : '已关闭：') + (ico.dataset.label || '');
      tip.style.color = on ? 'var(--accent)' : 'var(--ink-3)';
    });
  });
})();`
      }
    },
    {
      id: 'ui_signal_button_3',
      name: '信号 · 控制器件',
      description: '面板控制器件组：可拖动旋转的频率旋钮、带刻度的推子、开关与频道步进器，读数随操作实时变化。',
      category: 'button',
      subCategoryId: 'sc_b_control',
      tags: ['signal', 'button', 'control', 'knob'],
      files: {
        html: `<!DOCTYPE html>
<html lang="zh-CN">
<head>
<meta charset="UTF-8" />
<meta name="viewport" content="width=device-width, initial-scale=1.0" />
<title>控制器件 · Signal</title>
<link rel="stylesheet" href="./style.css" />
</head>
<body>
<main class="stage">
  <header class="stage__head">
    <h1>CONTROL PANEL</h1>
    <p>旋钮可拖动旋转，推子可拖动定位，键盘方向键亦可微调。</p>
  </header>

  <section class="panel">
    <div class="panel__label">调谐频率 TUNING</div>
    <div class="tuner">
      <div class="knob" id="knob" role="slider" tabindex="0" aria-valuemin="88" aria-valuemax="160" aria-valuenow="101.9" aria-label="调谐频率">
        <svg class="knob__ring" viewBox="0 0 120 120" aria-hidden="true">
          <circle class="knob__ticks" cx="60" cy="60" r="52" />
          <circle class="knob__arc" id="arc" cx="60" cy="60" r="45" />
        </svg>
        <span class="knob__dial"></span>
        <span class="knob__pointer" aria-hidden="true"></span>
      </div>
      <div class="tuner__readout">
        <strong id="freq">101.9</strong>
        <span>MHz</span>
        <em id="band">FM</em>
      </div>
    </div>

    <div class="panel__label">增益 GAIN</div>
    <div class="fader" id="fader">
      <span class="fader__track" id="faderTrack"><span class="fader__fill" id="faderFill"></span><span class="fader__knob" id="faderKnob"></span></span>
      <span class="fader__value" id="faderVal">+12 dB</span>
    </div>

    <div class="panel__label">发射允许 TX</div>
    <div class="switch" id="switch" role="switch" aria-checked="true" tabindex="0">
      <span class="switch__track"><span class="switch__knob"></span></span>
      <span class="switch__text" id="switchText">发射允许：开</span>
    </div>

    <div class="panel__label">频道 CHANNEL</div>
    <div class="stepper">
      <button class="stepper__btn" id="chDown" type="button" aria-label="上一频道">−</button>
      <span class="stepper__value" id="chValue">CH-03</span>
      <button class="stepper__btn" id="chUp" type="button" aria-label="下一频道">+</button>
    </div>

    <p class="tip" id="tip">频率 101.9 MHz · 频道 CH-03</p>
  </section>
</main>

<script src="./script.js"></script>
</body>
</html>`,
        css: `:root{
  --void:#070a0e;
  --panel:#0d1218;
  --panel-2:#121a23;
  --line:#1c2732;
  --line-2:#2a3745;
  --ink:#dbe6f0;
  --ink-2:#8ea0b2;
  --ink-3:#5a697a;
  --accent:#c8ff00;
  --accent-soft:rgba(200,255,0,.12);
  --red:#ff4b3e;
  --green:#3ad46f;
  --amber:#ffb020;
  --mono:ui-monospace,"Cascadia Code",Consolas,"PingFang SC","Microsoft YaHei",monospace;
}
*{box-sizing:border-box}
body{
  margin:0;
  min-height:100vh;
  display:grid;
  place-items:center;
  padding:44px 16px;
  background:var(--void);
  color:var(--ink);
  font-family:var(--mono);
  font-size:13px;
  -webkit-font-smoothing:antialiased;
}
body::before{
  content:"";
  position:fixed;
  inset:0;
  z-index:0;
  pointer-events:none;
  background-image:
    linear-gradient(rgba(200,255,0,.030) 1px,transparent 1px),
    linear-gradient(90deg,rgba(200,255,0,.030) 1px,transparent 1px);
  background-size:32px 32px;
}
.stage{position:relative;z-index:1;width:min(560px,100%)}
.stage__head{text-align:center;margin-bottom:30px}
.stage__head h1{margin:0 0 10px;font-size:22px;font-weight:700;letter-spacing:.3em;color:var(--accent);text-shadow:0 0 14px rgba(200,255,0,.3)}
.stage__head p{margin:0;font-size:13px;color:var(--ink-3)}
.panel{padding:26px 28px 22px;background:var(--panel);border:1px solid var(--line)}
.panel__label{margin:0 0 14px;font-size:11px;letter-spacing:.26em;color:var(--ink-3)}
.panel__label:not(:first-child){margin-top:26px}
.tuner{display:flex;align-items:center;gap:26px}
.knob{
  position:relative;
  width:124px;height:124px;
  flex:none;
  cursor:grab;
  touch-action:none;
}
.knob:focus-visible{outline:2px dashed var(--accent);outline-offset:6px}
.knob__ring{position:absolute;inset:0;width:100%;height:100%}
.knob__ticks{fill:none;stroke:var(--line-2);stroke-width:5;stroke-dasharray:1 7.14}
.knob__arc{
  fill:none;
  stroke:var(--accent);
  stroke-width:2.5;
  stroke-dasharray:0 283;
  transform-box:view-box;
  transform:rotate(135deg);
  transform-origin:50% 50%;
}
.knob__dial{
  position:absolute;
  inset:22px;
  border:1px solid var(--line-2);
  border-radius:50%;
  background:radial-gradient(circle at 38% 32%,#1b2531 0%,#0b1015 72%);
}
.knob__pointer{
  position:absolute;
  left:50%;top:30px;
  width:2px;height:32px;
  margin-left:-1px;
  background:linear-gradient(180deg,var(--accent) 0 13px,rgba(200,255,0,.22) 13px 100%);
  transform-origin:50% 100%;
  box-shadow:0 0 8px rgba(200,255,0,.4);
}
.tuner__readout{display:flex;flex-direction:column;gap:4px}
.tuner__readout strong{font-size:34px;font-weight:700;line-height:1;color:var(--accent)}
.tuner__readout span{font-size:12px;color:var(--ink-3);letter-spacing:.1em}
.tuner__readout em{font-style:normal;margin-top:8px;font-size:12px;letter-spacing:.14em;color:var(--ink-2);border:1px solid var(--line-2);padding:3px 10px;align-self:flex-start}
.fader{display:flex;align-items:center;gap:18px}
.fader__track{
  position:relative;
  flex:1;
  height:16px;
  background:var(--panel-2);
  border:1px solid var(--line-2);
  cursor:ew-resize;
}
.fader__fill{display:block;height:100%;width:62%;background:linear-gradient(90deg,rgba(200,255,0,.35),var(--accent))}
.fader__knob{
  position:absolute;
  top:50%;left:62%;
  width:12px;height:26px;
  margin:-13px 0 0 -6px;
  background:var(--ink);
  border:1px solid var(--void);
}
.fader__value{width:74px;text-align:right;font-size:14px;color:var(--ink)}
.switch{display:flex;align-items:center;gap:14px;cursor:pointer;user-select:none}
.switch:focus-visible{outline:2px dashed var(--accent);outline-offset:4px}
.switch__track{
  position:relative;
  width:62px;height:26px;
  background:#16202b;
  border:1px solid var(--line-2);
}
.switch__knob{
  position:absolute;
  top:2px;left:2px;
  width:24px;height:20px;
  background:var(--ink-3);
  transition:transform .18s ease,background .18s ease;
}
.switch.is-on .switch__knob{transform:translateX(32px);background:var(--accent);box-shadow:0 0 10px rgba(200,255,0,.35)}
.switch__text{font-size:12px;letter-spacing:.1em;color:var(--ink-2)}
.stepper{display:flex;align-items:stretch;gap:1px;background:var(--line);border:1px solid var(--line)}
.stepper__btn{
  width:52px;height:42px;
  font-family:var(--mono);
  font-size:18px;
  line-height:1;
  color:var(--ink);
  background:var(--panel-2);
  border:0;
  cursor:pointer;
  transition:color .15s ease,background .15s ease;
}
.stepper__btn:hover{color:var(--void);background:var(--accent)}
.stepper__value{
  flex:1;
  display:grid;
  place-items:center;
  font-size:15px;
  letter-spacing:.16em;
  color:var(--accent);
  background:var(--panel);
}
.tip{
  margin:26px 0 0;
  padding-top:18px;
  border-top:1px solid var(--line);
  text-align:center;
  font-size:12px;
  letter-spacing:.12em;
  color:var(--ink-3);
}
@media (max-width:520px){
  .tuner{flex-direction:column;align-items:flex-start}
}`,
        js: `/* 控制器件：旋钮拖动、推子定位、开关与频道步进 */
(function () {
  var knob = document.getElementById('knob');
  var arc = document.getElementById('arc');
  var freqEl = document.getElementById('freq');
  var bandEl = document.getElementById('band');
  var faderTrack = document.getElementById('faderTrack');
  var faderFill = document.getElementById('faderFill');
  var faderKnob = document.getElementById('faderKnob');
  var faderVal = document.getElementById('faderVal');
  var sw = document.getElementById('switch');
  var swText = document.getElementById('switchText');
  var chValue = document.getElementById('chValue');
  var tip = document.getElementById('tip');
  var value = 101.9;
  var gain = 62;
  var channel = 3;
  var dragging = false;
  var faderDragging = false;

  function bandOf(f) {
    if (f < 100) { return '低频段'; }
    if (f < 130) { return '中频段'; }
    return '高频段';
  }

  function renderKnob() {
    var ratio = (value - 88) / (160 - 88);
    var angle = -135 + ratio * 270;
    var pointer = knob.querySelector('.knob__pointer');
    pointer.style.transform = 'rotate(' + angle.toFixed(2) + 'deg)';    arc.style.strokeDasharray = (212 * ratio).toFixed(1) + ' 283';
    knob.setAttribute('aria-valuenow', value.toFixed(1));
    freqEl.textContent = value.toFixed(1);
    bandEl.textContent = bandOf(value);
  }

  function setValue(f) {
    value = Math.max(88, Math.min(160, f));
    renderKnob();
    tip.textContent = '频率 ' + value.toFixed(1) + ' MHz · 频道 CH-0' + channel;
  }

  function fromPointer(event) {
    var box = knob.getBoundingClientRect();
    var cx = box.left + box.width / 2;
    var cy = box.top + box.height / 2;
    var deg = Math.atan2(event.clientY - cy, event.clientX - cx) * 180 / Math.PI;
    var norm = ((deg % 360) + 360) % 360;
    var sweep = norm - 135;
    if (sweep < 0) { sweep += 360; }
    var ratio;
    if (sweep <= 270) {
      ratio = sweep / 270;
    } else {
      ratio = sweep < 315 ? 1 : 0;
    }
    setValue(88 + ratio * 72);
  }

  knob.addEventListener('mousedown', function (event) {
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

  knob.addEventListener('keydown', function (event) {
    if (event.key === 'ArrowRight' || event.key === 'ArrowUp') {
      event.preventDefault();
      setValue(value + 0.5);
    }
    if (event.key === 'ArrowLeft' || event.key === 'ArrowDown') {
      event.preventDefault();
      setValue(value - 0.5);
    }
  });

  function setGain(ratio) {
    gain = Math.max(0, Math.min(100, ratio * 100));
    faderFill.style.width = gain + '%';
    faderKnob.style.left = gain + '%';
    faderVal.textContent = (gain - 50 >= 0 ? '+' : '') + Math.round(gain - 50) + ' dB';
  }

  function fromFader(event) {
    var box = faderTrack.getBoundingClientRect();
    var ratio = (event.clientX - box.left) / box.width;
    setGain(ratio);
  }

  faderTrack.addEventListener('mousedown', function (event) {
    faderDragging = true;
    fromFader(event);
    event.preventDefault();
  });

  document.addEventListener('mousemove', function (event) {
    if (faderDragging) { fromFader(event); }
  });

  document.addEventListener('mouseup', function () {
    faderDragging = false;
  });

  sw.addEventListener('click', function () {
    var on = sw.classList.toggle('is-on');
    sw.setAttribute('aria-checked', String(on));
    swText.textContent = '发射允许：' + (on ? '开' : '关');
    tip.textContent = '发射允许已' + (on ? '开启' : '关闭');
  });

  sw.addEventListener('keydown', function (event) {
    if (event.key === ' ' || event.key === 'Enter') {
      event.preventDefault();
      sw.click();
    }
  });

  function setChannel(next) {
    channel = Math.max(1, Math.min(6, next));
    chValue.textContent = 'CH-0' + channel;
    tip.textContent = '频率 ' + value.toFixed(1) + ' MHz · 频道 CH-0' + channel;
  }

  document.getElementById('chDown').addEventListener('click', function () { setChannel(channel - 1); });
  document.getElementById('chUp').addEventListener('click', function () { setChannel(channel + 1); });

  renderKnob();
  setGain(gain / 100);
  setChannel(channel);
})();`
      }
    }
  ]
}
