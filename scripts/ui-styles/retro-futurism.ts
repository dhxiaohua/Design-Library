import type { DesignDraft } from './types'

/**
 * 复古未来 Retro Futurism
 * 视觉规则：深空底色 + 青紫霓虹、网格地平线、扫描线叠加、等宽字体、切角轮廓。
 */
export function retroFuturismDrafts(): DesignDraft[] {
  return [
    {
      id: 'ui_retro-futurism_page_1',
      name: '复古未来 · 轨道控制台',
      description: '顶部标签切换的深空控制台，含遥测读数、任务队列与轨道图面板',
      category: 'page',
      subCategoryId: 'sc_p_app',
      tags: ['retro-futurism', 'page', 'dashboard', 'space'],
      files: {
        html: `<!DOCTYPE html>
<html lang="zh-CN">
<head>
<meta charset="UTF-8" />
<meta name="viewport" content="width=device-width, initial-scale=1.0" />
<title>轨道控制台 · Retro Futurism</title>
<link rel="stylesheet" href="./style.css" />
</head>
<body>
<div class="grid-bg" aria-hidden="true"></div>
<div class="scanline" aria-hidden="true"></div>

<header class="topbar">
  <div class="topbar__brand">
    <span class="pulse" aria-hidden="true"></span>
    ORBITAL-7
    <small>轨道中继站</small>
  </div>
  <nav class="topbar__nav" id="tabs" aria-label="控制台面板">
    <button class="tab is-on" type="button" data-panel="console">控制台</button>
    <button class="tab" type="button" data-panel="orbit">轨道图</button>
    <button class="tab" type="button" data-panel="comms">通讯</button>
  </nav>
  <div class="topbar__clock"><span id="clock">--:--:--</span><em>UTC+8</em></div>
</header>

<main class="shell">
  <section class="panel" data-panel="console">
    <div class="panel__head">
      <h2>舱段遥测</h2>
      <span class="badge badge--ok">全部在线</span>
    </div>
    <div class="readouts">
      <article class="readout">
        <span class="readout__label">舱内气压</span>
        <strong class="readout__value">101.3<em>kPa</em></strong>
        <span class="readout__delta up">+0.4</span>
      </article>
      <article class="readout">
        <span class="readout__label">核心温度</span>
        <strong class="readout__value">21.8<em>°C</em></strong>
        <span class="readout__delta down">-1.2</span>
      </article>
      <article class="readout">
        <span class="readout__label">功率负载</span>
        <strong class="readout__value">64<em>%</em></strong>
        <span class="readout__delta up">+8</span>
      </article>
      <article class="readout">
        <span class="readout__label">信号强度</span>
        <strong class="readout__value">-82<em>dBm</em></strong>
        <span class="readout__delta flat">±0</span>
      </article>
    </div>

    <div class="panel__head">
      <h2>任务队列</h2>
      <span class="badge">3 项待处理</span>
    </div>
    <ul class="queue">
      <li class="queue__row">
        <span class="queue__id">TSK-0421</span>
        <span class="queue__name">校准姿态喷嘴</span>
        <span class="chip chip--run">执行中</span>
      </li>
      <li class="queue__row">
        <span class="queue__id">TSK-0422</span>
        <span class="queue__name">同步地面测控数据</span>
        <span class="chip chip--wait">排队</span>
      </li>
      <li class="queue__row">
        <span class="queue__id">TSK-0423</span>
        <span class="queue__name">更换二号电池组</span>
        <span class="chip chip--wait">排队</span>
      </li>
    </ul>
  </section>

  <section class="panel is-hidden" data-panel="orbit">
    <div class="panel__head">
      <h2>近地轨道</h2>
      <span class="badge">LEO · 412 km</span>
    </div>
    <div class="orbit">
      <div class="orbit__ring orbit__ring--outer"></div>
      <div class="orbit__ring orbit__ring--inner"></div>
      <div class="orbit__planet"></div>
      <div class="orbit__sat"></div>
      <div class="orbit__caption">
        <span>倾角 51.6°</span>
        <span>周期 92.9 min</span>
        <span>速度 7.66 km/s</span>
      </div>
    </div>
  </section>

  <section class="panel is-hidden" data-panel="comms">
    <div class="panel__head">
      <h2>通讯日志</h2>
      <span class="badge badge--ok">链路正常</span>
    </div>
    <ul class="logs">
      <li class="logs__row"><span class="logs__time">09:41:02</span><span class="logs__text">地面站 A 呼入，已建立双向链路</span></li>
      <li class="logs__row"><span class="logs__time">09:38:55</span><span class="logs__text">姿态数据包已回传 12.4 KB</span></li>
      <li class="logs__row"><span class="logs__time">09:12:30</span><span class="logs__text">轨道机动完成，偏差 0.02 m/s</span></li>
      <li class="logs__row"><span class="logs__time">08:47:11</span><span class="logs__text">进入可见性窗口，预计 11 分钟</span></li>
    </ul>
  </section>
</main>

<script src="./script.js"></script>
</body>
</html>`,
        css: `:root{
  --void:#04070f;
  --void-2:#080e1d;
  --cyan:#22d3ee;
  --violet:#a855f7;
  --amber:#fb923c;
  --line:rgba(34,211,238,.22);
  --text:#d7e6f5;
  --muted:#7d90ab;
  --mono:ui-monospace,"Cascadia Code",Consolas,"Noto Sans SC",monospace;
}
*{box-sizing:border-box}
body{
  margin:0;
  min-height:100vh;
  background:
    radial-gradient(900px 520px at 78% -10%,rgba(168,85,247,.28),transparent 62%),
    radial-gradient(760px 480px at 6% 108%,rgba(34,211,238,.20),transparent 60%),
    linear-gradient(180deg,var(--void) 0%,var(--void-2) 100%);
  color:var(--text);
  font-family:var(--mono);
  -webkit-font-smoothing:antialiased;
}
.grid-bg{
  position:fixed;
  inset:0;
  z-index:0;
  pointer-events:none;
  background-image:
    linear-gradient(rgba(34,211,238,.07) 1px,transparent 1px),
    linear-gradient(90deg,rgba(34,211,238,.07) 1px,transparent 1px);
  background-size:52px 52px;
  mask-image:radial-gradient(ellipse 90% 70% at 50% 22%,#000 32%,transparent 78%);
}
.scanline{
  position:fixed;
  inset:0;
  z-index:1;
  pointer-events:none;
  background:repeating-linear-gradient(180deg,rgba(255,255,255,.035) 0 1px,transparent 1px 3px);
}
.topbar,.shell{position:relative;z-index:2}
.topbar{
  display:flex;
  align-items:center;
  gap:28px;
  height:62px;
  padding:0 28px;
  border-bottom:1px solid var(--line);
  background:rgba(4,7,15,.72);
  backdrop-filter:blur(10px);
}
.topbar__brand{
  display:flex;
  align-items:center;
  gap:10px;
  font-size:16px;
  font-weight:700;
  letter-spacing:.18em;
}
.topbar__brand small{
  font-size:11px;
  font-weight:400;
  letter-spacing:.08em;
  color:var(--muted);
}
.pulse{
  width:9px;
  height:9px;
  border-radius:50%;
  background:var(--cyan);
  box-shadow:0 0 0 4px rgba(34,211,238,.16),0 0 14px var(--cyan);
  animation:blink 1.8s ease-in-out infinite;
}
@keyframes blink{0%,100%{opacity:1}50%{opacity:.35}}
.topbar__nav{display:flex;gap:6px}
.tab{
  padding:8px 18px;
  font-family:inherit;
  font-size:12px;
  letter-spacing:.1em;
  color:var(--muted);
  background:transparent;
  border:1px solid transparent;
  cursor:pointer;
  transition:color .15s ease,border-color .15s ease;
}
.tab:hover{color:var(--text)}
.tab.is-on{
  color:var(--cyan);
  border-color:rgba(34,211,238,.55);
  background:rgba(34,211,238,.08);
  box-shadow:inset 0 0 18px rgba(34,211,238,.10);
}
.topbar__clock{
  margin-left:auto;
  display:flex;
  align-items:baseline;
  gap:8px;
  font-size:13px;
  color:var(--cyan);
}
.topbar__clock em{font-style:normal;font-size:10px;color:var(--muted)}
.shell{max-width:1180px;margin:0 auto;padding:32px 28px 56px}
.panel{
  border:1px solid var(--line);
  background:rgba(8,14,29,.72);
  clip-path:polygon(0 0,calc(100% - 18px) 0,100% 18px,100% 100%,18px 100%,0 calc(100% - 18px));
}
.panel.is-hidden{display:none}
.panel__head{
  display:flex;
  align-items:center;
  justify-content:space-between;
  padding:16px 20px;
  border-bottom:1px solid var(--line);
}
.panel__head h2{
  margin:0;
  font-size:13px;
  font-weight:700;
  letter-spacing:.2em;
  color:var(--cyan);
  text-transform:uppercase;
}
.badge{
  padding:4px 12px;
  font-size:11px;
  letter-spacing:.06em;
  color:var(--muted);
  border:1px solid var(--line);
}
.badge--ok{color:var(--cyan);border-color:rgba(34,211,238,.45)}
.readouts{
  display:grid;
  grid-template-columns:repeat(auto-fit,minmax(190px,1fr));
  gap:1px;
  background:var(--line);
}
.readout{
  display:flex;
  flex-direction:column;
  gap:8px;
  padding:22px 20px;
  background:rgba(6,11,23,.92);
}
.readout__label{font-size:11px;letter-spacing:.14em;color:var(--muted)}
.readout__value{font-size:30px;font-weight:700;line-height:1;color:var(--text)}
.readout__value em{font-style:normal;font-size:13px;margin-left:4px;color:var(--muted)}
.readout__delta{font-size:11px}
.readout__delta.up{color:var(--cyan)}
.readout__delta.down{color:var(--violet)}
.readout__delta.flat{color:var(--muted)}
.queue{list-style:none;margin:0;padding:0}
.queue__row{
  display:flex;
  align-items:center;
  gap:18px;
  padding:15px 20px;
  border-top:1px solid rgba(34,211,238,.10);
}
.queue__row:first-child{border-top:0}
.queue__id{font-size:11px;color:var(--violet);letter-spacing:.08em}
.queue__name{flex:1;font-size:13px}
.chip{
  padding:3px 11px;
  font-size:11px;
  border:1px solid var(--line);
  color:var(--muted);
}
.chip--run{color:var(--amber);border-color:rgba(251,146,60,.45)}
.chip--wait{color:var(--muted)}
.orbit{
  position:relative;
  display:grid;
  place-items:center;
  padding:56px 20px 40px;
  overflow:hidden;
}
.orbit__ring{
  position:absolute;
  border:1px solid rgba(34,211,238,.24);
  border-radius:50%;
}
.orbit__ring--outer{width:420px;height:420px}
.orbit__ring--inner{width:250px;height:250px;border-color:rgba(168,85,247,.26)}
.orbit__planet{
  width:150px;
  height:150px;
  border-radius:50%;
  background:radial-gradient(circle at 32% 28%,#3b6ea8,#0d1c33 62%);
  box-shadow:0 0 60px rgba(34,211,238,.18);
}
.orbit__sat{
  position:absolute;
  width:420px;
  height:420px;
  animation:spin 14s linear infinite;
}
.orbit__sat::before{
  content:"";
  position:absolute;
  top:-5px;
  left:50%;
  width:11px;
  height:11px;
  margin-left:-5px;
  border-radius:50%;
  background:var(--cyan);
  box-shadow:0 0 16px var(--cyan),0 0 34px rgba(34,211,238,.6);
}
@keyframes spin{to{transform:rotate(360deg)}}
.orbit__caption{
  position:absolute;
  bottom:22px;
  display:flex;
  gap:26px;
  font-size:11px;
  letter-spacing:.1em;
  color:var(--muted);
}
.logs{list-style:none;margin:0;padding:0}
.logs__row{
  display:flex;
  gap:20px;
  padding:14px 20px;
  border-top:1px solid rgba(34,211,238,.10);
  font-size:13px;
}
.logs__row:first-child{border-top:0}
.logs__time{color:var(--violet);font-size:12px}
@media (max-width:720px){
  .topbar{flex-wrap:wrap;height:auto;padding:14px 18px;gap:14px}
  .topbar__clock{margin-left:0}
  .shell{padding:20px 16px 40px}
}`,
        js: `/* 面板切换 */
(function () {
  var tabs = document.querySelectorAll('#tabs .tab');
  var panels = document.querySelectorAll('.panel');
  tabs.forEach(function (tab) {
    tab.addEventListener('click', function () {
      tabs.forEach(function (t) { t.classList.toggle('is-on', t === tab); });
      var key = tab.dataset.panel;
      panels.forEach(function (p) {
        p.classList.toggle('is-hidden', p.dataset.panel !== key);
      });
    });
  });
})();

/* 顶部时钟 */
(function () {
  var el = document.getElementById('clock');
  function pad(n) { return n < 10 ? '0' + n : '' + n; }
  function tick() {
    var d = new Date();
    el.textContent = pad(d.getHours()) + ':' + pad(d.getMinutes()) + ':' + pad(d.getSeconds());
  }
  tick();
  setInterval(tick, 1000);
})();`
      }
    },
    {
      id: 'ui_retro-futurism_page_2',
      name: '复古未来 · 空间站公告',
      description: '单栏长文公告，章节分隔线与等宽元信息栏，支持折叠细节',
      category: 'page',
      subCategoryId: 'sc_p_content',
      tags: ['retro-futurism', 'page', 'notice', 'editorial'],
      files: {
        html: `<!DOCTYPE html>
<html lang="zh-CN">
<head>
<meta charset="UTF-8" />
<meta name="viewport" content="width=device-width, initial-scale=1.0" />
<title>空间站公告 · Retro Futurism</title>
<link rel="stylesheet" href="./style.css" />
</head>
<body>
<div class="grid-bg" aria-hidden="true"></div>

<article class="notice">
  <header class="notice__head">
    <div class="notice__meta">
      <span class="notice__code">公告编号 STN-2026-114</span>
      <span class="notice__dot" aria-hidden="true"></span>
      <span class="notice__code">发布于 2026-12-08</span>
      <span class="notice__dot" aria-hidden="true"></span>
      <span class="notice__code">全体乘员</span>
    </div>
    <h1 class="notice__title">关于下阶段轨道机动与配电重构的通知</h1>
    <p class="notice__lead">
      为配合新一代实验舱的投运，本站在本季度末实施两次轨道机动，并同步调整三号与四号配电分区的负载分配。
      机动窗口内部分设备将短时离线。
    </p>
  </header>

  <section class="section">
    <h2 class="section__title"><span>01</span>机动安排</h2>
    <p class="section__text">
      第一次机动定于月末夜间窗口执行，历时约 42 分钟，轨道高度由 408 km 提升至 412 km。
      第二次机动安排在实验舱对接完成之后，窗口期另行通知。
    </p>
    <ul class="facts">
      <li class="facts__item"><span>窗口</span><strong>月末 02:40 - 03:22</strong></li>
      <li class="facts__item"><span>姿态</span><strong>惯性保持 / 三轴稳定</strong></li>
      <li class="facts__item"><span>影响</span><strong>姿控推力器与数据链</strong></li>
    </ul>
  </section>

  <section class="section">
    <h2 class="section__title"><span>02</span>配电调整</h2>
    <p class="section__text">
      三号分区将新增两组蓄电池，负载优先级由高到低依次为生保系统、实验冷链、常规照明。
      常规照明在机动期间将切换为低功率模式。
    </p>
    <details class="detail">
      <summary class="detail__summary">展开查看分区负载明细</summary>
      <div class="detail__body">
        <div class="meter"><span class="meter__label">三号分区</span><span class="meter__bar"><i style="width:82%"></i></span><span class="meter__value">82%</span></div>
        <div class="meter"><span class="meter__label">四号分区</span><span class="meter__bar"><i style="width:46%"></i></span><span class="meter__value">46%</span></div>
        <div class="meter"><span class="meter__label">实验舱</span><span class="meter__bar"><i style="width:63%"></i></span><span class="meter__value">63%</span></div>
      </div>
    </details>
  </section>

  <footer class="notice__foot">
    <span>ORBITAL-7 站内公共事务组</span>
    <span class="notice__stamp">已归档</span>
  </footer>
</article>

<script src="./script.js"></script>
</body>
</html>`,
        css: `:root{
  --void:#04070f;
  --void-2:#070c18;
  --cyan:#22d3ee;
  --violet:#a855f7;
  --line:rgba(34,211,238,.20);
  --text:#d7e6f5;
  --muted:#8296b0;
  --mono:ui-monospace,"Cascadia Code",Consolas,"Noto Sans SC",monospace;
}
*{box-sizing:border-box}
body{
  margin:0;
  min-height:100vh;
  background:
    radial-gradient(760px 460px at 82% -8%,rgba(168,85,247,.22),transparent 60%),
    linear-gradient(180deg,var(--void) 0%,var(--void-2) 100%);
  color:var(--text);
  font-family:var(--mono);
  line-height:1.8;
  -webkit-font-smoothing:antialiased;
}
.grid-bg{
  position:fixed;
  inset:0;
  z-index:0;
  pointer-events:none;
  background-image:
    linear-gradient(rgba(34,211,238,.06) 1px,transparent 1px),
    linear-gradient(90deg,rgba(34,211,238,.06) 1px,transparent 1px);
  background-size:56px 56px;
  mask-image:linear-gradient(180deg,#000 0%,transparent 70%);
}
.notice{
  position:relative;
  z-index:1;
  max-width:780px;
  margin:0 auto;
  padding:64px 32px 72px;
}
.notice__head{
  padding-bottom:28px;
  border-bottom:1px solid var(--line);
}
.notice__meta{
  display:flex;
  flex-wrap:wrap;
  align-items:center;
  gap:12px;
  font-size:11px;
  letter-spacing:.12em;
  color:var(--muted);
}
.notice__dot{width:4px;height:4px;border-radius:50%;background:var(--violet)}
.notice__title{
  margin:20px 0 18px;
  font-size:32px;
  line-height:1.35;
  font-weight:700;
  letter-spacing:.02em;
}
.notice__lead{
  margin:0;
  font-size:15px;
  color:#a9bdd4;
  border-left:2px solid var(--cyan);
  padding-left:18px;
}
.section{padding:34px 0;border-bottom:1px solid var(--line)}
.section__title{
  display:flex;
  align-items:center;
  gap:14px;
  margin:0 0 16px;
  font-size:17px;
  font-weight:700;
}
.section__title span{
  font-size:11px;
  letter-spacing:.16em;
  color:var(--cyan);
  padding:3px 9px;
  border:1px solid rgba(34,211,238,.42);
}
.section__text{margin:0;font-size:14px;color:#a9bdd4}
.facts{
  list-style:none;
  margin:24px 0 0;
  padding:0;
  border-top:1px solid var(--line);
}
.facts__item{
  display:flex;
  gap:24px;
  padding:13px 4px;
  border-bottom:1px solid var(--line);
  font-size:13px;
}
.facts__item span{width:64px;color:var(--muted);letter-spacing:.1em}
.facts__item strong{font-weight:600;color:var(--text)}
.detail{margin-top:24px;border:1px solid var(--line)}
.detail__summary{
  padding:13px 18px;
  font-size:13px;
  letter-spacing:.06em;
  color:var(--cyan);
  cursor:pointer;
  list-style:none;
}
.detail__summary::-webkit-details-marker{display:none}
.detail__summary::before{content:"▸ ";color:var(--violet)}
.detail[open] .detail__summary::before{content:"▾ "}
.detail__body{padding:6px 18px 18px;border-top:1px solid var(--line)}
.meter{
  display:flex;
  align-items:center;
  gap:14px;
  padding:9px 0;
  font-size:12px;
}
.meter__label{width:78px;color:var(--muted)}
.meter__bar{
  flex:1;
  height:6px;
  background:rgba(34,211,238,.12);
  overflow:hidden;
}
.meter__bar i{display:block;height:100%;background:linear-gradient(90deg,var(--cyan),var(--violet))}
.meter__value{width:42px;text-align:right;color:var(--cyan)}
.notice__foot{
  display:flex;
  justify-content:space-between;
  padding-top:26px;
  font-size:12px;
  letter-spacing:.1em;
  color:var(--muted);
}
.notice__stamp{color:var(--violet)}
@media (max-width:640px){
  .notice{padding:40px 18px 52px}
  .notice__title{font-size:24px}
  .facts__item{flex-direction:column;gap:4px}
}`,
        js: `/* 折叠段落展开时更新序号标记 */
(function () {
  var detail = document.querySelector('.detail');
  if (!detail) { return; }
  detail.addEventListener('toggle', function () {
    detail.style.borderColor = detail.open ? 'rgba(34,211,238,.45)' : 'rgba(34,211,238,.20)';
  });
})();`
      }
    },
    {
      id: 'ui_retro-futurism_page_3',
      name: '复古未来 · 雷达监控',
      description: '圆形扫描雷达与目标列表并列，实时更新接触点与告警等级',
      category: 'page',
      subCategoryId: 'sc_p_app',
      tags: ['retro-futurism', 'page', 'radar', 'monitoring'],
      files: {
        html: `<!DOCTYPE html>
<html lang="zh-CN">
<head>
<meta charset="UTF-8" />
<meta name="viewport" content="width=device-width, initial-scale=1.0" />
<title>雷达监控 · Retro Futurism</title>
<link rel="stylesheet" href="./style.css" />
</head>
<body>
<div class="grid-bg" aria-hidden="true"></div>

<header class="head">
  <h1 class="head__title">RADAR&nbsp;<span>近距离监视</span></h1>
  <div class="head__right">
    <span class="pill pill--live"><i></i>扫描中</span>
    <span class="pill">RANGE 240 km</span>
  </div>
</header>

<main class="layout">
  <section class="scope" aria-label="雷达扫描范围">
    <div class="scope__dial">
      <div class="scope__sweep"></div>
      <div class="scope__ring scope__ring--1"></div>
      <div class="scope__ring scope__ring--2"></div>
      <div class="scope__ring scope__ring--3"></div>
      <div class="scope__cross scope__cross--v"></div>
      <div class="scope__cross scope__cross--h"></div>
      <div class="scope__blip scope__blip--a" data-label="A-17"></div>
      <div class="scope__blip scope__blip--b" data-label="K-04"></div>
      <div class="scope__blip scope__blip--c" data-label="M-92"></div>
      <div class="scope__center"></div>
    </div>
    <div class="scope__legend">
      <span><i class="dot dot--cyan"></i>已识别</span>
      <span><i class="dot dot--amber"></i>待确认</span>
      <span><i class="dot dot--violet"></i>友方</span>
    </div>
  </section>

  <section class="contacts">
    <div class="contacts__head">
      <h2>接触目标</h2>
      <span class="contacts__count">03</span>
    </div>
    <ul class="contacts__list" id="contacts">
      <li class="contact">
        <span class="contact__id">A-17</span>
        <span class="contact__meta">方位 042° · 距离 88 km</span>
        <span class="level level--warn">待确认</span>
      </li>
      <li class="contact">
        <span class="contact__id">K-04</span>
        <span class="contact__meta">方位 217° · 距离 143 km</span>
        <span class="level level--ok">已识别</span>
      </li>
      <li class="contact">
        <span class="contact__id">M-92</span>
        <span class="contact__meta">方位 311° · 距离 26 km</span>
        <span class="level level--friend">友方</span>
      </li>
    </ul>
    <div class="contacts__foot">
      <span>累计接触 1,284</span>
      <span>本周期 03</span>
    </div>
  </section>
</main>

<script src="./script.js"></script>
</body>
</html>`,
        css: `:root{
  --void:#04070f;
  --cyan:#22d3ee;
  --violet:#a855f7;
  --amber:#fb923c;
  --line:rgba(34,211,238,.22);
  --text:#d7e6f5;
  --muted:#7d90ab;
  --mono:ui-monospace,"Cascadia Code",Consolas,"Noto Sans SC",monospace;
}
*{box-sizing:border-box}
body{
  margin:0;
  min-height:100vh;
  background:
    radial-gradient(700px 420px at 50% 0%,rgba(34,211,238,.16),transparent 62%),
    linear-gradient(180deg,var(--void) 0%,#060b16 100%);
  color:var(--text);
  font-family:var(--mono);
  -webkit-font-smoothing:antialiased;
}
.grid-bg{
  position:fixed;
  inset:0;
  z-index:0;
  pointer-events:none;
  background-image:
    linear-gradient(rgba(34,211,238,.06) 1px,transparent 1px),
    linear-gradient(90deg,rgba(34,211,238,.06) 1px,transparent 1px);
  background-size:48px 48px;
  mask-image:radial-gradient(ellipse 80% 60% at 50% 40%,#000 20%,transparent 80%);
}
.head,.layout{position:relative;z-index:1}
.head{
  display:flex;
  align-items:center;
  justify-content:space-between;
  gap:20px;
  padding:24px 32px;
  border-bottom:1px solid var(--line);
}
.head__title{margin:0;font-size:18px;letter-spacing:.24em;font-weight:700}
.head__title span{font-size:11px;letter-spacing:.14em;color:var(--muted);margin-left:10px}
.head__right{display:flex;gap:10px}
.pill{
  display:inline-flex;
  align-items:center;
  gap:8px;
  padding:6px 14px;
  font-size:11px;
  letter-spacing:.1em;
  color:var(--muted);
  border:1px solid var(--line);
}
.pill--live{color:var(--cyan);border-color:rgba(34,211,238,.45)}
.pill--live i{
  width:7px;height:7px;border-radius:50%;
  background:var(--cyan);
  box-shadow:0 0 10px var(--cyan);
  animation:blink 1.4s ease-in-out infinite;
}
@keyframes blink{0%,100%{opacity:1}50%{opacity:.25}}
.layout{
  display:grid;
  grid-template-columns:minmax(0,1.2fr) minmax(280px,.8fr);
  gap:24px;
  max-width:1180px;
  margin:0 auto;
  padding:32px;
}
.scope{
  padding:26px;
  border:1px solid var(--line);
  background:rgba(6,12,24,.72);
}
.scope__dial{
  position:relative;
  width:min(100%,460px);
  aspect-ratio:1;
  margin:0 auto;
  border-radius:50%;
  overflow:hidden;
  background:
    radial-gradient(circle,rgba(34,211,238,.10) 0%,rgba(4,7,15,.9) 68%);
  border:1px solid rgba(34,211,238,.30);
}
.scope__sweep{
  position:absolute;
  inset:0;
  background:conic-gradient(from 0deg,rgba(34,211,238,.42) 0deg,rgba(34,211,238,.04) 42deg,transparent 60deg);
  animation:spin 4.5s linear infinite;
}
@keyframes spin{to{transform:rotate(360deg)}}
.scope__ring{
  position:absolute;
  top:50%;left:50%;
  transform:translate(-50%,-50%);
  border:1px solid rgba(34,211,238,.20);
  border-radius:50%;
}
.scope__ring--1{width:66%;height:66%}
.scope__ring--2{width:42%;height:42%}
.scope__ring--3{width:18%;height:18%}
.scope__cross{position:absolute;background:rgba(34,211,238,.14)}
.scope__cross--v{top:0;bottom:0;left:50%;width:1px}
.scope__cross--h{left:0;right:0;top:50%;height:1px}
.scope__center{
  position:absolute;
  top:50%;left:50%;
  width:7px;height:7px;
  margin:-3px 0 0 -3px;
  border-radius:50%;
  background:var(--cyan);
  box-shadow:0 0 12px var(--cyan);
}
.scope__blip{
  position:absolute;
  width:9px;height:9px;
  border-radius:50%;
  background:var(--cyan);
  box-shadow:0 0 12px var(--cyan);
}
.scope__blip::after{
  content:attr(data-label);
  position:absolute;
  left:14px;top:-4px;
  font-size:10px;
  letter-spacing:.08em;
  color:var(--text);
  white-space:nowrap;
}
.scope__blip--a{top:26%;left:62%;background:var(--amber);box-shadow:0 0 12px var(--amber)}
.scope__blip--b{top:58%;left:24%}
.scope__blip--c{top:44%;left:74%;background:var(--violet);box-shadow:0 0 12px var(--violet)}
.scope__legend{
  display:flex;
  flex-wrap:wrap;
  gap:20px;
  justify-content:center;
  margin-top:24px;
  font-size:11px;
  letter-spacing:.08em;
  color:var(--muted);
}
.scope__legend span{display:inline-flex;align-items:center;gap:7px}
.dot{width:8px;height:8px;border-radius:50%}
.dot--cyan{background:var(--cyan)}
.dot--amber{background:var(--amber)}
.dot--violet{background:var(--violet)}
.contacts{
  display:flex;
  flex-direction:column;
  border:1px solid var(--line);
  background:rgba(6,12,24,.72);
}
.contacts__head{
  display:flex;
  align-items:center;
  justify-content:space-between;
  padding:16px 20px;
  border-bottom:1px solid var(--line);
}
.contacts__head h2{margin:0;font-size:13px;letter-spacing:.18em;color:var(--cyan);text-transform:uppercase}
.contacts__count{font-size:12px;color:var(--violet)}
.contacts__list{list-style:none;margin:0;padding:0;flex:1}
.contact{
  display:grid;
  grid-template-columns:auto 1fr auto;
  align-items:center;
  gap:14px;
  padding:16px 20px;
  border-bottom:1px solid rgba(34,211,238,.10);
  transition:background .15s ease;
}
.contact:hover{background:rgba(34,211,238,.06)}
.contact__id{font-size:15px;font-weight:700;color:var(--cyan)}
.contact__meta{font-size:11px;color:var(--muted);letter-spacing:.04em}
.level{padding:3px 10px;font-size:11px;border:1px solid currentColor}
.level--ok{color:var(--cyan)}
.level--warn{color:var(--amber)}
.level--friend{color:var(--violet)}
.contacts__foot{
  display:flex;
  justify-content:space-between;
  padding:14px 20px;
  font-size:11px;
  letter-spacing:.1em;
  color:var(--muted);
  border-top:1px solid var(--line);
}
@media (max-width:900px){
  .layout{grid-template-columns:1fr;padding:20px 16px}
  .head{flex-wrap:wrap;padding:18px}
}`,
        js: `/* 接触点轻微漂移，模拟真实回波 */
(function () {
  var blips = document.querySelectorAll('.scope__blip');
  blips.forEach(function (blip, index) {
    var seed = index * 37;
    setInterval(function () {
      var dx = Math.round(Math.sin(Date.now() / 1400 + seed) * 9);
      var dy = Math.round(Math.cos(Date.now() / 1700 + seed) * 7);
      blip.style.translate = dx + 'px ' + dy + 'px';
    }, 90);
  });
})();

/* 列表行点击后高亮对应回波 */
(function () {
  var rows = document.querySelectorAll('.contact');
  var blips = document.querySelectorAll('.scope__blip');
  rows.forEach(function (row, index) {
    row.addEventListener('click', function () {
      rows.forEach(function (r) { r.style.background = ''; });
      row.style.background = 'rgba(34,211,238,.10)';
      if (blips[index]) {
        blips[index].style.scale = '1.8';
        setTimeout(function () { blips[index].style.scale = ''; }, 420);
      }
    });
  });
})();`
      }
    },
    {
      id: 'ui_retro-futurism_page_4',
      name: '复古未来 · 复古终端',
      description: '等宽绿字终端窗口，含命令行输入与打字机输出效果',
      category: 'page',
      subCategoryId: 'sc_p_content',
      tags: ['retro-futurism', 'page', 'terminal', 'console'],
      files: {
        html: `<!DOCTYPE html>
<html lang="zh-CN">
<head>
<meta charset="UTF-8" />
<meta name="viewport" content="width=device-width, initial-scale=1.0" />
<title>复古终端 · Retro Futurism</title>
<link rel="stylesheet" href="./style.css" />
</head>
<body>
<div class="crt" aria-hidden="true"></div>

<section class="terminal">
  <header class="terminal__bar">
    <span class="terminal__dot"></span>
    <span class="terminal__dot"></span>
    <span class="terminal__dot"></span>
    <span class="terminal__title">orbit-shell — 80×24</span>
  </header>

  <div class="terminal__body" id="out">
    <p class="line line--sys">ORBITAL-7 本地终端 v2.4.1 &nbsp;· &nbsp;上次登录 2026-12-11 23:07</p>
    <p class="line">输入 <span class="cmd">help</span> 查看可用指令，输入 <span class="cmd">status</span> 获取舱段状态。</p>
    <p class="line line--sys">加载遥测缓存… 完成（1,284 条）</p>
  </div>

  <form class="terminal__input" id="form">
    <span class="prompt">root@orbit-7:~$</span>
    <input id="cmd" type="text" autocomplete="off" spellcheck="false" aria-label="命令输入" />
  </form>
</section>

<script src="./script.js"></script>
</body>
</html>`,
        css: `:root{
  --void:#03060a;
  --green:#5ef2a0;
  --green-dim:rgba(94,242,160,.55);
  --amber:#fbbf24;
  --mono:ui-monospace,"Cascadia Code",Consolas,"Noto Sans SC",monospace;
}
*{box-sizing:border-box}
body{
  margin:0;
  min-height:100vh;
  display:grid;
  place-items:center;
  padding:32px 16px;
  background:radial-gradient(800px 500px at 50% 30%,rgba(94,242,160,.10),transparent 65%),var(--void);
  color:var(--green);
  font-family:var(--mono);
  -webkit-font-smoothing:antialiased;
}
.crt{
  position:fixed;
  inset:0;
  z-index:3;
  pointer-events:none;
  background:repeating-linear-gradient(180deg,rgba(0,0,0,.28) 0 1px,transparent 1px 3px);
}
.terminal{
  position:relative;
  z-index:2;
  width:min(760px,100%);
  border:1px solid rgba(94,242,160,.34);
  background:rgba(3,8,6,.92);
  box-shadow:0 0 44px rgba(94,242,160,.14),inset 0 0 60px rgba(94,242,160,.05);
}
.terminal__bar{
  display:flex;
  align-items:center;
  gap:8px;
  padding:10px 14px;
  border-bottom:1px solid rgba(94,242,160,.24);
  background:rgba(94,242,160,.05);
}
.terminal__dot{width:9px;height:9px;border-radius:50%;background:rgba(94,242,160,.35)}
.terminal__dot:first-child{background:rgba(251,113,133,.7)}
.terminal__dot:nth-child(2){background:rgba(251,191,36,.7)}
.terminal__dot:nth-child(3){background:rgba(94,242,160,.7)}
.terminal__title{margin-left:10px;font-size:11px;letter-spacing:.12em;color:var(--green-dim)}
.terminal__body{
  min-height:340px;
  max-height:460px;
  overflow:auto;
  padding:20px 18px;
  font-size:13px;
  line-height:1.85;
}
.line{margin:0 0 8px;white-space:pre-wrap;word-break:break-all}
.line--sys{color:var(--green-dim)}
.cmd{color:var(--amber)}
.terminal__input{
  display:flex;
  align-items:center;
  gap:10px;
  padding:13px 18px;
  border-top:1px solid rgba(94,242,160,.24);
}
.prompt{font-size:13px;color:var(--green-dim);white-space:nowrap}
.terminal__input input{
  flex:1;
  min-width:0;
  font-family:var(--mono);
  font-size:13px;
  color:var(--green);
  background:transparent;
  border:0;
  outline:none;
  caret-color:var(--green);
}
.terminal__input input::placeholder{color:rgba(94,242,160,.35)}
@media (max-width:560px){
  body{padding:16px 10px}
  .terminal__body{min-height:260px}
  .prompt{font-size:11px}
}`,
        js: `/* 简易命令行：内置几条指令，未知指令给出提示 */
(function () {
  var out = document.getElementById('out');
  var form = document.getElementById('form');
  var input = document.getElementById('cmd');

  var commands = {
    help: '可用指令：help、status、clear、whoami、date',
    status: '舱段状态：气压 101.3 kPa / 温度 21.8 C / 负载 64%',
    whoami: '当前用户：root（站内运维）',
    date: '当前时间：' + new Date().toString()
  };

  function write(text, cls) {
    var p = document.createElement('p');
    p.className = 'line' + (cls ? ' ' + cls : '');
    p.textContent = text;
    out.appendChild(p);
  }

  form.addEventListener('submit', function (event) {
    event.preventDefault();
    var value = input.value.trim();
    if (!value) { return; }

    write('root@orbit-7:~$ ' + value);

    if (value === 'clear') {
      out.innerHTML = '';
    } else if (commands[value]) {
      write(commands[value], 'line--sys');
    } else {
      write('未知指令：' + value + '，输入 help 查看可用指令', 'line--sys');
    }

    input.value = '';
    out.scrollTop = out.scrollHeight;
  });
})();`
      }
    },
    {
      id: 'ui_retro-futurism_card_1',
      name: '复古未来 · 任务舱卡',
      description: '带进度、状态标签与操作按钮的任务卡片，可标记完成',
      category: 'card',
      subCategoryId: 'sc_c_action',
      tags: ['retro-futurism', 'card', 'task', 'action'],
      files: {
        html: `<!DOCTYPE html>
<html lang="zh-CN">
<head>
<meta charset="UTF-8" />
<meta name="viewport" content="width=device-width, initial-scale=1.0" />
<title>任务舱卡 · Retro Futurism</title>
<link rel="stylesheet" href="./style.css" />
</head>
<body>
<div class="grid-bg" aria-hidden="true"></div>

<div class="stage">
  <article class="card">
    <header class="card__head">
      <span class="card__code">TSK-0421</span>
      <span class="card__flag">优先级 高</span>
    </header>
    <h2 class="card__title">校准姿态喷嘴</h2>
    <p class="card__text">调整四号喷嘴的推力矢量偏角，偏差需控制在 0.05° 以内。</p>

    <div class="progress">
      <div class="progress__bar"><i id="bar" style="width:38%"></i></div>
      <span class="progress__value" id="pct">38%</span>
    </div>

    <ul class="meta">
      <li><span>执行单元</span><strong>机械臂 B-2</strong></li>
      <li><span>预计耗时</span><strong>12 min</strong></li>
      <li><span>创建于</span><strong>09:22</strong></li>
    </ul>

    <footer class="card__foot">
      <button class="btn btn--primary" id="run" type="button">开始执行</button>
      <button class="btn" id="hold" type="button">挂起</button>
      <span class="card__state" id="state">待启动</span>
    </footer>
  </article>
</div>

<script src="./script.js"></script>
</body>
</html>`,
        css: `:root{
  --void:#04070f;
  --cyan:#22d3ee;
  --violet:#a855f7;
  --amber:#fb923c;
  --line:rgba(34,211,238,.22);
  --text:#d7e6f5;
  --muted:#7d90ab;
  --mono:ui-monospace,"Cascadia Code",Consolas,"Noto Sans SC",monospace;
}
*{box-sizing:border-box}
body{
  margin:0;
  min-height:100vh;
  display:grid;
  place-items:center;
  padding:40px 16px;
  background:
    radial-gradient(620px 380px at 70% -10%,rgba(168,85,247,.22),transparent 62%),
    linear-gradient(180deg,var(--void) 0%,#060b16 100%);
  color:var(--text);
  font-family:var(--mono);
  -webkit-font-smoothing:antialiased;
}
.grid-bg{
  position:fixed;
  inset:0;
  z-index:0;
  pointer-events:none;
  background-image:
    linear-gradient(rgba(34,211,238,.06) 1px,transparent 1px),
    linear-gradient(90deg,rgba(34,211,238,.06) 1px,transparent 1px);
  background-size:48px 48px;
  mask-image:radial-gradient(ellipse 70% 60% at 50% 40%,#000 20%,transparent 80%);
}
.stage{position:relative;z-index:1;width:min(420px,100%)}
.card{
  padding:24px;
  border:1px solid var(--line);
  background:rgba(8,14,29,.88);
  clip-path:polygon(0 0,calc(100% - 20px) 0,100% 20px,100% 100%,20px 100%,0 calc(100% - 20px));
  box-shadow:0 18px 50px rgba(0,0,0,.45);
}
.card__head{display:flex;align-items:center;justify-content:space-between;gap:12px}
.card__code{font-size:11px;letter-spacing:.16em;color:var(--violet)}
.card__flag{
  padding:3px 10px;
  font-size:11px;
  color:var(--amber);
  border:1px solid rgba(251,146,60,.42);
}
.card__title{margin:16px 0 10px;font-size:20px;font-weight:700;letter-spacing:.02em}
.card__text{margin:0;font-size:13px;line-height:1.75;color:#9db0c8}
.progress{display:flex;align-items:center;gap:12px;margin:22px 0 18px}
.progress__bar{
  flex:1;
  height:8px;
  background:rgba(34,211,238,.12);
  overflow:hidden;
}
.progress__bar i{
  display:block;
  height:100%;
  background:linear-gradient(90deg,var(--cyan),var(--violet));
  transition:width .3s ease;
}
.progress__value{font-size:12px;color:var(--cyan);width:42px;text-align:right}
.meta{list-style:none;margin:0 0 22px;padding:0;border-top:1px solid var(--line)}
.meta li{
  display:flex;
  justify-content:space-between;
  gap:16px;
  padding:10px 0;
  border-bottom:1px solid rgba(34,211,238,.10);
  font-size:12px;
}
.meta span{color:var(--muted);letter-spacing:.08em}
.meta strong{font-weight:600}
.card__foot{display:flex;align-items:center;gap:10px}
.btn{
  padding:10px 18px;
  font-family:var(--mono);
  font-size:12px;
  letter-spacing:.1em;
  color:var(--text);
  background:transparent;
  border:1px solid var(--line);
  cursor:pointer;
  transition:color .15s ease,border-color .15s ease,background .15s ease;
}
.btn:hover{color:var(--cyan);border-color:rgba(34,211,238,.6);background:rgba(34,211,238,.07)}
.btn--primary{
  color:var(--void);
  background:var(--cyan);
  border-color:var(--cyan);
  box-shadow:0 0 18px rgba(34,211,238,.35);
}
.btn--primary:hover{color:var(--void);background:#5ee2f6;border-color:#5ee2f6}
.card__state{margin-left:auto;font-size:11px;letter-spacing:.1em;color:var(--muted)}`,
        js: `/* 模拟执行进度推进 */
(function () {
  var run = document.getElementById('run');
  var hold = document.getElementById('hold');
  var bar = document.getElementById('bar');
  var pct = document.getElementById('pct');
  var state = document.getElementById('state');
  var value = 38;
  var timer = null;

  function render() {
    bar.style.width = value + '%';
    pct.textContent = value + '%';
  }

  run.addEventListener('click', function () {
    if (timer) { return; }
    state.textContent = '执行中';
    state.style.color = 'var(--amber)';
    timer = setInterval(function () {
      value += 4;
      if (value >= 100) {
        value = 100;
        clearInterval(timer);
        timer = null;
        state.textContent = '已完成';
        state.style.color = 'var(--cyan)';
      }
      render();
    }, 420);
  });

  hold.addEventListener('click', function () {
    if (timer) {
      clearInterval(timer);
      timer = null;
    }
    state.textContent = '已挂起';
    state.style.color = 'var(--muted)';
  });
})();`
      }
    },
    {
      id: 'ui_retro-futurism_card_2',
      name: '复古未来 · 霓虹数据卡',
      description: '指标数值配迷你趋势图与涨跌标记，可切换统计周期',
      category: 'card',
      subCategoryId: 'sc_c_data',
      tags: ['retro-futurism', 'card', 'metric', 'chart'],
      files: {
        html: `<!DOCTYPE html>
<html lang="zh-CN">
<head>
<meta charset="UTF-8" />
<meta name="viewport" content="width=device-width, initial-scale=1.0" />
<title>霓虹数据卡 · Retro Futurism</title>
<link rel="stylesheet" href="./style.css" />
</head>
<body>
<div class="grid-bg" aria-hidden="true"></div>

<div class="stage">
  <article class="card">
    <header class="card__head">
      <div>
        <span class="card__label">轨道高度</span>
        <strong class="card__value">412<em>km</em></strong>
      </div>
      <span class="card__delta">▲ 4.2</span>
    </header>

    <svg class="spark" viewBox="0 0 320 92" preserveAspectRatio="none" aria-label="近 24 小时轨道高度趋势">
      <defs>
        <linearGradient id="fill" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stop-color="#22d3ee" stop-opacity=".38" />
          <stop offset="100%" stop-color="#22d3ee" stop-opacity="0" />
        </linearGradient>
      </defs>
      <path class="spark__area" d="M0 74 L32 66 L64 70 L96 52 L128 58 L160 40 L192 46 L224 28 L256 34 L288 18 L320 24 L320 92 L0 92 Z" />
      <path class="spark__line" d="M0 74 L32 66 L64 70 L96 52 L128 58 L160 40 L192 46 L224 28 L256 34 L288 18 L320 24" />
      <circle class="spark__dot" cx="320" cy="24" r="4" />
    </svg>

    <div class="tabs" id="tabs">
      <button class="tabs__item is-on" type="button">24H</button>
      <button class="tabs__item" type="button">7D</button>
      <button class="tabs__item" type="button">30D</button>
    </div>

    <ul class="stats">
      <li><span>最低</span><strong>404 km</strong></li>
      <li><span>最高</span><strong>418 km</strong></li>
      <li><span>均值</span><strong>411 km</strong></li>
    </ul>
  </article>
</div>

<script src="./script.js"></script>
</body>
</html>`,
        css: `:root{
  --void:#04070f;
  --cyan:#22d3ee;
  --violet:#a855f7;
  --line:rgba(34,211,238,.22);
  --text:#d7e6f5;
  --muted:#7d90ab;
  --mono:ui-monospace,"Cascadia Code",Consolas,"Noto Sans SC",monospace;
}
*{box-sizing:border-box}
body{
  margin:0;
  min-height:100vh;
  display:grid;
  place-items:center;
  padding:40px 16px;
  background:
    radial-gradient(640px 400px at 24% -8%,rgba(34,211,238,.20),transparent 62%),
    linear-gradient(180deg,var(--void) 0%,#060b16 100%);
  color:var(--text);
  font-family:var(--mono);
  -webkit-font-smoothing:antialiased;
}
.grid-bg{
  position:fixed;
  inset:0;
  z-index:0;
  pointer-events:none;
  background-image:
    linear-gradient(rgba(34,211,238,.06) 1px,transparent 1px),
    linear-gradient(90deg,rgba(34,211,238,.06) 1px,transparent 1px);
  background-size:48px 48px;
  mask-image:radial-gradient(ellipse 70% 60% at 50% 40%,#000 20%,transparent 80%);
}
.stage{position:relative;z-index:1;width:min(400px,100%)}
.card{
  padding:24px;
  border:1px solid var(--line);
  background:rgba(8,14,29,.88);
  clip-path:polygon(0 0,calc(100% - 20px) 0,100% 20px,100% 100%,20px 100%,0 calc(100% - 20px));
  box-shadow:0 18px 50px rgba(0,0,0,.45);
}
.card__head{display:flex;align-items:flex-start;justify-content:space-between;gap:16px}
.card__label{display:block;font-size:11px;letter-spacing:.16em;color:var(--muted)}
.card__value{display:block;margin-top:8px;font-size:36px;font-weight:700;line-height:1}
.card__value em{font-style:normal;font-size:13px;margin-left:5px;color:var(--muted)}
.card__delta{
  padding:4px 10px;
  font-size:12px;
  color:var(--cyan);
  border:1px solid rgba(34,211,238,.42);
  background:rgba(34,211,238,.08);
}
.spark{width:100%;height:92px;margin:20px 0 4px;display:block}
.spark__area{fill:url(#fill)}
.spark__line{fill:none;stroke:var(--cyan);stroke-width:2;filter:drop-shadow(0 0 6px rgba(34,211,238,.6))}
.spark__dot{fill:var(--cyan);filter:drop-shadow(0 0 8px rgba(34,211,238,.9))}
.tabs{display:flex;gap:4px;margin:14px 0 18px}
.tabs__item{
  padding:6px 14px;
  font-family:var(--mono);
  font-size:11px;
  letter-spacing:.1em;
  color:var(--muted);
  background:transparent;
  border:1px solid var(--line);
  cursor:pointer;
  transition:color .15s ease,border-color .15s ease,background .15s ease;
}
.tabs__item:hover{color:var(--text)}
.tabs__item.is-on{
  color:var(--void);
  background:var(--cyan);
  border-color:var(--cyan);
}
.stats{
  list-style:none;
  margin:0;
  padding:16px 0 0;
  border-top:1px solid var(--line);
  display:grid;
  grid-template-columns:repeat(3,1fr);
  gap:10px;
}
.stats li{display:flex;flex-direction:column;gap:6px}
.stats span{font-size:11px;letter-spacing:.1em;color:var(--muted)}
.stats strong{font-size:14px;font-weight:600;color:var(--text)}`,
        js: `/* 切换统计周期，数值与趋势随之变化 */
(function () {
  var data = {
    '24H': { value: 412, delta: '▲ 4.2', low: '404 km', high: '418 km', avg: '411 km' },
    '7D': { value: 409, delta: '▼ 1.8', low: '398 km', high: '415 km', avg: '406 km' },
    '30D': { value: 406, delta: '▲ 9.6', low: '386 km', high: '412 km', avg: '399 km' }
  };

  var buttons = document.querySelectorAll('#tabs .tabs__item');
  var valueEl = document.querySelector('.card__value');
  var deltaEl = document.querySelector('.card__delta');
  var stats = document.querySelectorAll('.stats strong');

  buttons.forEach(function (button) {
    button.addEventListener('click', function () {
      buttons.forEach(function (b) { b.classList.toggle('is-on', b === button); });
      var item = data[button.textContent.trim()];
      if (!item) { return; }
      valueEl.innerHTML = item.value + '<em>km</em>';
      deltaEl.textContent = item.delta;
      stats[0].textContent = item.low;
      stats[1].textContent = item.high;
      stats[2].textContent = item.avg;
    });
  });
})();`
      }
    },
    {
      id: 'ui_retro-futurism_card_3',
      name: '复古未来 · 切角徽章卡',
      description: '成就徽章展示卡，切角边框与金属质感的等级标记',
      category: 'card',
      subCategoryId: 'sc_c_display',
      tags: ['retro-futurism', 'card', 'badge', 'achievement'],
      files: {
        html: `<!DOCTYPE html>
<html lang="zh-CN">
<head>
<meta charset="UTF-8" />
<meta name="viewport" content="width=device-width, initial-scale=1.0" />
<title>切角徽章卡 · Retro Futurism</title>
<link rel="stylesheet" href="./style.css" />
</head>
<body>
<div class="grid-bg" aria-hidden="true"></div>

<div class="stage">
  <article class="card">
    <div class="card__corner" aria-hidden="true"></div>
    <div class="emblem" aria-hidden="true">
      <svg viewBox="0 0 64 64">
        <path d="M32 4 L58 18 L58 46 L32 60 L6 46 L6 18 Z" />
        <path class="emblem__inner" d="M32 14 L48 23 L48 41 L32 50 L16 41 L16 23 Z" />
        <path class="emblem__mark" d="M23 32 L29 38 L42 24" />
      </svg>
    </div>

    <span class="card__rank">等级 07 · 稀有</span>
    <h2 class="card__title">深空驻留者</h2>
    <p class="card__text">连续 30 个轨道周期保持在岗，期间设备零故障、指令零延迟。</p>

    <ul class="card__list">
      <li><span>驻留周期</span><strong>30</strong></li>
      <li><span>累计时长</span><strong>46 h</strong></li>
      <li><span>解锁于</span><strong>2026-11-30</strong></li>
    </ul>

    <button class="btn" type="button" id="equip">装配徽章</button>
  </article>
</div>

<script src="./script.js"></script>
</body>
</html>`,
        css: `:root{
  --void:#04070f;
  --cyan:#22d3ee;
  --violet:#a855f7;
  --amber:#fb923c;
  --line:rgba(168,85,247,.26);
  --text:#d7e6f5;
  --muted:#7d90ab;
  --mono:ui-monospace,"Cascadia Code",Consolas,"Noto Sans SC",monospace;
}
*{box-sizing:border-box}
body{
  margin:0;
  min-height:100vh;
  display:grid;
  place-items:center;
  padding:40px 16px;
  background:
    radial-gradient(600px 400px at 76% 0%,rgba(168,85,247,.26),transparent 62%),
    linear-gradient(180deg,var(--void) 0%,#070c1a 100%);
  color:var(--text);
  font-family:var(--mono);
  -webkit-font-smoothing:antialiased;
}
.grid-bg{
  position:fixed;
  inset:0;
  z-index:0;
  pointer-events:none;
  background-image:
    linear-gradient(rgba(168,85,247,.07) 1px,transparent 1px),
    linear-gradient(90deg,rgba(168,85,247,.07) 1px,transparent 1px);
  background-size:46px 46px;
  mask-image:radial-gradient(ellipse 70% 60% at 50% 45%,#000 20%,transparent 80%);
}
.stage{position:relative;z-index:1;width:min(360px,100%)}
.card{
  position:relative;
  padding:32px 26px 26px;
  text-align:center;
  border:1px solid var(--line);
  background:
    linear-gradient(160deg,rgba(168,85,247,.14) 0%,rgba(8,14,29,.92) 42%),
    rgba(8,14,29,.92);
  clip-path:polygon(24px 0,calc(100% - 24px) 0,100% 24px,100% calc(100% - 24px),calc(100% - 24px) 100%,24px 100%,0 calc(100% - 24px),0 24px);
  box-shadow:0 20px 54px rgba(0,0,0,.5);
}
.card__corner{
  position:absolute;
  top:12px;right:12px;
  width:14px;height:14px;
  border-top:1px solid var(--amber);
  border-right:1px solid var(--amber);
  opacity:.8;
}
.emblem{width:86px;margin:0 auto 18px}
.emblem svg{width:100%;display:block}
.emblem path{fill:none;stroke:var(--violet);stroke-width:2;filter:drop-shadow(0 0 10px rgba(168,85,247,.55))}
.emblem__inner{stroke:var(--cyan);opacity:.7}
.emblem__mark{stroke:var(--amber);stroke-width:3;stroke-linecap:round;stroke-linejoin:round;filter:none}
.card__rank{
  display:inline-block;
  padding:4px 12px;
  font-size:11px;
  letter-spacing:.14em;
  color:var(--amber);
  border:1px solid rgba(251,146,60,.42);
}
.card__title{margin:16px 0 10px;font-size:21px;font-weight:700;letter-spacing:.04em}
.card__text{margin:0;font-size:13px;line-height:1.75;color:#9db0c8}
.card__list{
  list-style:none;
  margin:22px 0;
  padding:16px 0 0;
  border-top:1px solid var(--line);
  display:grid;
  gap:10px;
}
.card__list li{display:flex;justify-content:space-between;font-size:12px}
.card__list span{color:var(--muted);letter-spacing:.08em}
.card__list strong{font-weight:600}
.btn{
  width:100%;
  padding:11px 18px;
  font-family:var(--mono);
  font-size:12px;
  letter-spacing:.14em;
  color:var(--void);
  background:linear-gradient(90deg,var(--violet),var(--cyan));
  border:0;
  cursor:pointer;
  clip-path:polygon(12px 0,100% 0,calc(100% - 12px) 100%,0 100%);
  transition:filter .15s ease;
}
.btn:hover{filter:brightness(1.12)}
.btn.is-on{background:var(--text);color:var(--void)}`,
        js: `/* 徽章装配状态切换 */
(function () {
  var btn = document.getElementById('equip');
  btn.addEventListener('click', function () {
    var on = btn.classList.toggle('is-on');
    btn.textContent = on ? '已装配' : '装配徽章';
  });
})();`
      }
    },
    {
      id: 'ui_retro-futurism_button_1',
      name: '复古未来 · 霓虹按钮组',
      description: '发光描边、实心、切角、幽灵与禁用五种按钮状态',
      category: 'button',
      subCategoryId: 'sc_b_primary',
      tags: ['retro-futurism', 'button', 'primary', 'neon'],
      files: {
        html: `<!DOCTYPE html>
<html lang="zh-CN">
<head>
<meta charset="UTF-8" />
<meta name="viewport" content="width=device-width, initial-scale=1.0" />
<title>霓虹按钮组 · Retro Futurism</title>
<link rel="stylesheet" href="./style.css" />
</head>
<body>
<div class="grid-bg" aria-hidden="true"></div>

<section class="board">
  <header class="board__head">
    <h1>霓虹按钮组</h1>
    <span>5 种状态 · 等宽标签</span>
  </header>

  <div class="row">
    <button class="btn btn--glow" type="button">启动程序</button>
    <button class="btn btn--solid" type="button">确认接入</button>
    <button class="btn btn--cut" type="button">中止任务</button>
    <button class="btn btn--ghost" type="button">查看日志</button>
    <button class="btn btn--glow" type="button" disabled>权限不足</button>
  </div>

  <div class="row row--stack">
    <button class="btn btn--warn" type="button" id="warn">强制中断</button>
    <button class="btn btn--ghost" type="button" id="reset">恢复默认</button>
  </div>

  <p class="hint" id="hint">等待操作</p>
</section>

<script src="./script.js"></script>
</body>
</html>`,
        css: `:root{
  --void:#04070f;
  --cyan:#22d3ee;
  --violet:#a855f7;
  --amber:#fb923c;
  --danger:#f43f5e;
  --line:rgba(34,211,238,.22);
  --text:#d7e6f5;
  --muted:#7d90ab;
  --mono:ui-monospace,"Cascadia Code",Consolas,"Noto Sans SC",monospace;
}
*{box-sizing:border-box}
body{
  margin:0;
  min-height:100vh;
  display:grid;
  place-items:center;
  padding:40px 16px;
  background:
    radial-gradient(700px 420px at 50% 0%,rgba(34,211,238,.16),transparent 62%),
    linear-gradient(180deg,var(--void) 0%,#060b16 100%);
  color:var(--text);
  font-family:var(--mono);
  -webkit-font-smoothing:antialiased;
}
.grid-bg{
  position:fixed;
  inset:0;
  z-index:0;
  pointer-events:none;
  background-image:
    linear-gradient(rgba(34,211,238,.06) 1px,transparent 1px),
    linear-gradient(90deg,rgba(34,211,238,.06) 1px,transparent 1px);
  background-size:48px 48px;
  mask-image:radial-gradient(ellipse 70% 60% at 50% 40%,#000 20%,transparent 80%);
}
.board{position:relative;z-index:1;width:min(720px,100%)}
.board__head{
  display:flex;
  align-items:baseline;
  justify-content:space-between;
  gap:16px;
  padding-bottom:16px;
  margin-bottom:26px;
  border-bottom:1px solid var(--line);
}
.board__head h1{margin:0;font-size:16px;letter-spacing:.2em;color:var(--cyan);text-transform:uppercase}
.board__head span{font-size:11px;letter-spacing:.1em;color:var(--muted)}
.row{display:flex;flex-wrap:wrap;gap:14px;margin-bottom:20px}
.row--stack{align-items:center}
.btn{
  position:relative;
  padding:12px 24px;
  font-family:var(--mono);
  font-size:12px;
  letter-spacing:.14em;
  color:var(--cyan);
  background:rgba(34,211,238,.05);
  border:1px solid rgba(34,211,238,.55);
  cursor:pointer;
  transition:color .15s ease,border-color .15s ease,background .15s ease,box-shadow .15s ease;
}
.btn:hover:not(:disabled){
  background:rgba(34,211,238,.14);
  border-color:var(--cyan);
  box-shadow:0 0 16px rgba(34,211,238,.35);
}
.btn:active:not(:disabled){transform:translateY(1px)}
.btn:disabled{
  color:var(--muted);
  border-color:rgba(125,144,171,.28);
  background:transparent;
  cursor:not-allowed;
}
.btn--solid{
  color:var(--void);
  background:var(--cyan);
  border-color:var(--cyan);
  box-shadow:0 0 20px rgba(34,211,238,.32);
}
.btn--solid:hover:not(:disabled){color:var(--void);background:#67e6f8;border-color:#67e6f8}
.btn--cut{
  color:var(--violet);
  border-color:rgba(168,85,247,.55);
  clip-path:polygon(10px 0,100% 0,calc(100% - 10px) 100%,0 100%);
}
.btn--cut:hover:not(:disabled){background:rgba(168,85,247,.14);border-color:var(--violet);box-shadow:0 0 16px rgba(168,85,247,.35)}
.btn--ghost{
  color:var(--muted);
  background:transparent;
  border-color:transparent;
}
.btn--ghost:hover:not(:disabled){color:var(--cyan);background:rgba(34,211,238,.08);box-shadow:none}
.btn--warn{
  color:var(--danger);
  border-color:rgba(244,63,94,.55);
  background:rgba(244,63,94,.05);
}
.btn--warn:hover:not(:disabled){background:rgba(244,63,94,.14);border-color:var(--danger);box-shadow:0 0 16px rgba(244,63,94,.32)}
.hint{
  margin:24px 0 0;
  padding:12px 16px;
  font-size:12px;
  letter-spacing:.08em;
  color:var(--muted);
  border-left:2px solid var(--cyan);
  background:rgba(34,211,238,.05);
}`,
        js: `/* 按钮点击反馈 */
(function () {
  var hint = document.getElementById('hint');
  var warn = document.getElementById('warn');
  var reset = document.getElementById('reset');

  document.querySelectorAll('.btn').forEach(function (btn) {
    if (btn.disabled) { return; }
    btn.addEventListener('click', function () {
      hint.textContent = '已触发：' + btn.textContent.trim();
      hint.style.color = 'var(--cyan)';
    });
  });

  warn.addEventListener('click', function () {
    hint.textContent = '已触发：强制中断（需二次确认）';
    hint.style.color = 'var(--danger)';
  });

  reset.addEventListener('click', function () {
    hint.textContent = '已触发：恢复默认';
    hint.style.color = 'var(--muted)';
  });
})();`
      }
    },
    {
      id: 'ui_retro-futurism_button_2',
      name: '复古未来 · 电源键',
      description: '圆形电源图标按钮组，带按压反馈与状态指示灯',
      category: 'button',
      subCategoryId: 'sc_b_icon',
      tags: ['retro-futurism', 'button', 'icon', 'power'],
      files: {
        html: `<!DOCTYPE html>
<html lang="zh-CN">
<head>
<meta charset="UTF-8" />
<meta name="viewport" content="width=device-width, initial-scale=1.0" />
<title>电源键 · Retro Futurism</title>
<link rel="stylesheet" href="./style.css" />
</head>
<body>
<div class="grid-bg" aria-hidden="true"></div>

<section class="board">
  <header class="board__head">
    <h1>电源键</h1>
    <span>图标按钮 · 状态指示</span>
  </header>

  <div class="keys">
    <button class="key key--on is-active" type="button" aria-label="电源开关" data-label="电源">
      <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 3v9" /><path d="M6.5 6.5a8 8 0 1 0 11 0" /></svg>
      <span class="key__lamp" aria-hidden="true"></span>
    </button>

    <button class="key" type="button" aria-label="重启" data-label="重启">
      <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M20 12a8 8 0 1 1-2.3-5.6" /><path d="M20 4v5h-5" /></svg>
      <span class="key__lamp" aria-hidden="true"></span>
    </button>

    <button class="key" type="button" aria-label="警报" data-label="警报">
      <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 4 3 19h18L12 4z" /><path d="M12 10v4" /><path d="M12 16.5h.01" /></svg>
      <span class="key__lamp" aria-hidden="true"></span>
    </button>

    <button class="key" type="button" aria-label="定位" data-label="定位">
      <svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="12" r="3" /><path d="M12 2v3M12 19v3M2 12h3M19 12h3" /></svg>
      <span class="key__lamp" aria-hidden="true"></span>
    </button>
  </div>

  <p class="hint" id="hint">当前状态：待机</p>
</section>

<script src="./script.js"></script>
</body>
</html>`,
        css: `:root{
  --void:#04070f;
  --cyan:#22d3ee;
  --violet:#a855f7;
  --amber:#fb923c;
  --line:rgba(34,211,238,.22);
  --text:#d7e6f5;
  --muted:#7d90ab;
  --mono:ui-monospace,"Cascadia Code",Consolas,"Noto Sans SC",monospace;
}
*{box-sizing:border-box}
body{
  margin:0;
  min-height:100vh;
  display:grid;
  place-items:center;
  padding:40px 16px;
  background:
    radial-gradient(660px 420px at 50% 8%,rgba(34,211,238,.16),transparent 62%),
    linear-gradient(180deg,var(--void) 0%,#060b16 100%);
  color:var(--text);
  font-family:var(--mono);
  -webkit-font-smoothing:antialiased;
}
.grid-bg{
  position:fixed;
  inset:0;
  z-index:0;
  pointer-events:none;
  background-image:
    linear-gradient(rgba(34,211,238,.06) 1px,transparent 1px),
    linear-gradient(90deg,rgba(34,211,238,.06) 1px,transparent 1px);
  background-size:48px 48px;
  mask-image:radial-gradient(ellipse 70% 60% at 50% 40%,#000 20%,transparent 80%);
}
.board{position:relative;z-index:1;width:min(640px,100%)}
.board__head{
  display:flex;
  align-items:baseline;
  justify-content:space-between;
  gap:16px;
  padding-bottom:16px;
  margin-bottom:30px;
  border-bottom:1px solid var(--line);
}
.board__head h1{margin:0;font-size:16px;letter-spacing:.2em;color:var(--cyan);text-transform:uppercase}
.board__head span{font-size:11px;letter-spacing:.1em;color:var(--muted)}
.keys{display:flex;flex-wrap:wrap;gap:22px;justify-content:center}
.key{
  position:relative;
  width:82px;
  height:82px;
  display:grid;
  place-items:center;
  color:var(--muted);
  background:rgba(8,14,29,.85);
  border:1px solid var(--line);
  border-radius:50%;
  cursor:pointer;
  transition:color .15s ease,border-color .15s ease,box-shadow .15s ease,transform .1s ease;
}
.key svg{width:30px;height:30px;fill:none;stroke:currentColor;stroke-width:1.8;stroke-linecap:round;stroke-linejoin:round}
.key:hover{
  color:var(--cyan);
  border-color:rgba(34,211,238,.6);
  box-shadow:0 0 22px rgba(34,211,238,.28);
}
.key:active{transform:scale(.94)}
.key.is-active{
  color:var(--void);
  background:var(--cyan);
  border-color:var(--cyan);
  box-shadow:0 0 26px rgba(34,211,238,.45);
}
.key__lamp{
  position:absolute;
  bottom:11px;
  width:6px;
  height:6px;
  border-radius:50%;
  background:rgba(125,144,171,.4);
}
.key.is-active .key__lamp{background:var(--void);box-shadow:0 0 8px rgba(4,7,15,.8)}
.hint{
  margin:30px 0 0;
  text-align:center;
  font-size:12px;
  letter-spacing:.08em;
  color:var(--muted);
}`,
        js: `/* 电源键：开关互斥，其余键点按后短暂激活 */
(function () {
  var power = document.querySelector('.key--on');
  var keys = document.querySelectorAll('.key');
  var hint = document.getElementById('hint');

  keys.forEach(function (key) {
    key.addEventListener('click', function () {
      var label = key.dataset.label;

      if (key === power) {
        var on = !key.classList.contains('is-active');
        key.classList.toggle('is-active', on);
        hint.textContent = '当前状态：' + (on ? '运行中' : '待机');
        return;
      }

      key.classList.add('is-active');
      hint.textContent = '已触发：' + label;
      setTimeout(function () {
        key.classList.remove('is-active');
      }, 700);
    });
  });
})();`
      }
    },
    {
      id: 'ui_retro-futurism_button_3',
      name: '复古未来 · 方向控制盘',
      description: '十字方向键与中心确认键组成的控制器件，支持键盘方向键',
      category: 'button',
      subCategoryId: 'sc_b_control',
      tags: ['retro-futurism', 'button', 'dpad', 'control'],
      files: {
        html: `<!DOCTYPE html>
<html lang="zh-CN">
<head>
<meta charset="UTF-8" />
<meta name="viewport" content="width=device-width, initial-scale=1.0" />
<title>方向控制盘 · Retro Futurism</title>
<link rel="stylesheet" href="./style.css" />
</head>
<body>
<div class="grid-bg" aria-hidden="true"></div>

<section class="board">
  <header class="board__head">
    <h1>方向控制盘</h1>
    <span>支持方向键操作</span>
  </header>

  <div class="pad">
    <button class="pad__key pad__key--up" type="button" data-dir="上" aria-label="向上">▲</button>
    <button class="pad__key pad__key--left" type="button" data-dir="左" aria-label="向左">◀</button>
    <button class="pad__key pad__key--center" type="button" data-dir="确认" aria-label="确认">●</button>
    <button class="pad__key pad__key--right" type="button" data-dir="右" aria-label="向右">▶</button>
    <button class="pad__key pad__key--down" type="button" data-dir="下" aria-label="向下">▼</button>
  </div>

  <div class="side">
    <button class="side__key" type="button" data-label="旋转">旋转</button>
    <button class="side__key" type="button" data-label="缩放">缩放</button>
    <button class="side__key side__key--warn" type="button" data-label="归位">归位</button>
  </div>

  <p class="hint" id="hint">未选择方向</p>
</section>

<script src="./script.js"></script>
</body>
</html>`,
        css: `:root{
  --void:#04070f;
  --cyan:#22d3ee;
  --violet:#a855f7;
  --amber:#fb923c;
  --line:rgba(34,211,238,.22);
  --text:#d7e6f5;
  --muted:#7d90ab;
  --mono:ui-monospace,"Cascadia Code",Consolas,"Noto Sans SC",monospace;
}
*{box-sizing:border-box}
body{
  margin:0;
  min-height:100vh;
  display:grid;
  place-items:center;
  padding:40px 16px;
  background:
    radial-gradient(680px 420px at 50% 6%,rgba(168,85,247,.18),transparent 62%),
    linear-gradient(180deg,var(--void) 0%,#060b16 100%);
  color:var(--text);
  font-family:var(--mono);
  -webkit-font-smoothing:antialiased;
}
.grid-bg{
  position:fixed;
  inset:0;
  z-index:0;
  pointer-events:none;
  background-image:
    linear-gradient(rgba(34,211,238,.06) 1px,transparent 1px),
    linear-gradient(90deg,rgba(34,211,238,.06) 1px,transparent 1px);
  background-size:48px 48px;
  mask-image:radial-gradient(ellipse 70% 60% at 50% 40%,#000 20%,transparent 80%);
}
.board{position:relative;z-index:1;width:min(560px,100%);text-align:center}
.board__head{
  display:flex;
  align-items:baseline;
  justify-content:space-between;
  gap:16px;
  padding-bottom:16px;
  margin-bottom:28px;
  border-bottom:1px solid var(--line);
}
.board__head h1{margin:0;font-size:16px;letter-spacing:.2em;color:var(--cyan);text-transform:uppercase}
.board__head span{font-size:11px;letter-spacing:.1em;color:var(--muted)}
.pad{
  position:relative;
  width:210px;
  height:210px;
  margin:0 auto 30px;
}
.pad__key{
  position:absolute;
  display:grid;
  place-items:center;
  font-family:var(--mono);
  font-size:15px;
  color:var(--muted);
  background:rgba(8,14,29,.88);
  border:1px solid var(--line);
  cursor:pointer;
  transition:color .12s ease,background .12s ease,border-color .12s ease,box-shadow .12s ease;
}
.pad__key:hover{
  color:var(--cyan);
  border-color:rgba(34,211,238,.6);
  background:rgba(34,211,238,.10);
}
.pad__key.is-on{
  color:var(--void);
  background:var(--cyan);
  border-color:var(--cyan);
  box-shadow:0 0 20px rgba(34,211,238,.45);
}
.pad__key--up{top:0;left:62px;width:86px;height:62px;clip-path:polygon(0 0,100% 0,100% 78%,50% 100%,0 78%)}
.pad__key--down{bottom:0;left:62px;width:86px;height:62px;clip-path:polygon(50% 0,100% 22%,100% 100%,0 100%,0 22%)}
.pad__key--left{top:62px;left:0;width:62px;height:86px;clip-path:polygon(0 0,78% 0,100% 50%,78% 100%,0 100%)}
.pad__key--right{top:62px;right:0;width:62px;height:86px;clip-path:polygon(22% 0,100% 0,100% 100%,22% 100%,0 50%)}
.pad__key--center{
  top:62px;left:62px;
  width:86px;height:86px;
  border-radius:50%;
  color:var(--violet);
  border-color:rgba(168,85,247,.5);
}
.pad__key--center.is-on{background:var(--violet);border-color:var(--violet);color:var(--void)}
.side{display:flex;justify-content:center;gap:12px;margin-bottom:26px}
.side__key{
  padding:9px 20px;
  font-family:var(--mono);
  font-size:12px;
  letter-spacing:.12em;
  color:var(--text);
  background:rgba(8,14,29,.85);
  border:1px solid var(--line);
  cursor:pointer;
  transition:color .15s ease,border-color .15s ease,background .15s ease;
}
.side__key:hover{color:var(--cyan);border-color:rgba(34,211,238,.6);background:rgba(34,211,238,.08)}
.side__key--warn{color:var(--amber);border-color:rgba(251,146,60,.45)}
.side__key--warn:hover{color:var(--void);background:var(--amber);border-color:var(--amber)}
.hint{margin:0;font-size:12px;letter-spacing:.08em;color:var(--muted)}`,
        js: `/* 方向键：点击与键盘方向键等价 */
(function () {
  var keys = document.querySelectorAll('.pad__key');
  var hint = document.getElementById('hint');
  var map = { ArrowUp: '.pad__key--up', ArrowDown: '.pad__key--down', ArrowLeft: '.pad__key--left', ArrowRight: '.pad__key--right' };

  function press(key) {
    keys.forEach(function (k) { k.classList.remove('is-on'); });
    key.classList.add('is-on');
    hint.textContent = '当前选择：' + key.dataset.dir;
  }

  keys.forEach(function (key) {
    key.addEventListener('click', function () { press(key); });
  });

  document.querySelectorAll('.side__key').forEach(function (key) {
    key.addEventListener('click', function () {
      hint.textContent = '已触发：' + key.dataset.label;
    });
  });

  document.addEventListener('keydown', function (event) {
    var selector = map[event.key];
    if (!selector) { return; }
    event.preventDefault();
    press(document.querySelector(selector));
  });
})();`
      }
    }
  ]
}
