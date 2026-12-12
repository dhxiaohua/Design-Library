import type { DesignDraft } from './types'

/**
 * 极简拟物 Minimal Skeuomorphism
 * 视觉规则：米白哑光底 + 近黑墨色 + 单一陶土橙点缀，控件靠柔和双层阴影与顶边 1px 高光显出体积。
 */
export function minimalSkeuomorphismDrafts(): DesignDraft[] {
  return [
    {
      id: 'ui_minimal-skeuomorphism_page_1',
      name: '极简拟物 · 音响新品页',
      description: '桌面音响落地页：哑光材质大图位、卖点三栏与参数表，切换配色实时更换材质与文案',
      category: 'page',
      subCategoryId: 'sc_p_landing',
      tags: ['skeuomorphism', 'page', 'hardware', 'matte'],
      files: {
        html: `<!DOCTYPE html>
<html lang="zh-CN">
<head>
<meta charset="UTF-8" />
<meta name="viewport" content="width=device-width, initial-scale=1.0" />
<title>岩间 P1 · 桌面音响</title>
<link rel="stylesheet" href="./style.css" />
</head>
<body>
<header class="top">
  <span class="top__mark">岩间</span>
  <nav class="top__nav">
    <a href="#feature">特性</a>
    <a href="#spec">参数</a>
    <a href="#">附件</a>
  </nav>
  <button class="top__cta" type="button" id="book">预约试听</button>
</header>

<main class="hero">
  <div class="hero__stage" id="stage">
    <span class="stage__tag" id="tag">砂岩色</span>
    <svg class="stage__figure" viewBox="0 0 320 320" role="img" aria-label="岩间 P1 桌面音响示意">
      <defs>
        <linearGradient id="body" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stop-color="#fbf9f4" />
          <stop offset="1" stop-color="#cdc5b6" />
        </linearGradient>
      </defs>
      <ellipse cx="160" cy="268" rx="98" ry="16" fill="rgba(33,31,28,.14)" />
      <rect x="72" y="48" width="176" height="212" rx="26" fill="url(#body)" />
      <rect x="72" y="48" width="176" height="212" rx="26" fill="none" stroke="rgba(33,31,28,.16)" />
      <circle cx="160" cy="132" r="48" fill="#efe9dd" stroke="rgba(33,31,28,.18)" />
      <circle cx="160" cy="132" r="21" fill="#ccc3b2" stroke="rgba(33,31,28,.3)" />
      <circle cx="160" cy="132" r="6" fill="#8d8577" />
      <circle cx="160" cy="222" r="15" fill="#e3ddd0" stroke="rgba(33,31,28,.22)" />
      <g stroke="rgba(33,31,28,.1)">
        <path d="M92 168h136M92 182h136M92 196h136" />
      </g>
    </svg>
    <div class="stage__swatch" role="group" aria-label="配色">
      <button class="swatch is-on" type="button" data-tone="sand">砂岩</button>
      <button class="swatch" type="button" data-tone="ink">墨岩</button>
      <button class="swatch" type="button" data-tone="clay">陶土</button>
    </div>
  </div>

  <div class="hero__copy">
    <span class="hero__eyebrow">P1 · 桌面音响</span>
    <h1 class="hero__title">把一整间听感<br />收进一只手</h1>
    <p class="hero__lead">
      双同轴单元搭配被动辐射器，哑光实木腔体把多余谐波留在箱体内。放在桌面、靠墙、入睡，都不必重调。
    </p>
    <div class="hero__price">
      <span class="price__num">¥2,480</span>
      <span class="price__note">含三年质保与一次上门调音</span>
    </div>
    <div class="hero__cta">
      <button class="btn btn--solid" type="button" id="buy">加入购物车</button>
      <button class="btn btn--line" type="button" id="draw">查看结构图</button>
    </div>
    <p class="hero__note" id="note">现货 · 三个工作日内发出</p>
  </div>
</main>

<section class="feature" id="feature">
  <article class="feat">
    <span class="feat__num">01</span>
    <h2 class="feat__title">哑光实木腔体</h2>
    <p class="feat__text">整块榉木掏空打磨，表面做哑光处理，指纹留不住，光也不刺眼。</p>
  </article>
  <article class="feat">
    <span class="feat__num">02</span>
    <h2 class="feat__title">同轴双单元</h2>
    <p class="feat__text">高音振膜与中低音同轴排布，声像稳定，听人声时不必把音量推大。</p>
  </article>
  <article class="feat">
    <span class="feat__num">03</span>
    <h2 class="feat__title">实体旋钮</h2>
    <p class="feat__text">一颗带阻尼的金属旋钮负责音量与配对，盲操也能停在想要的刻度上。</p>
  </article>
</section>

<section class="spec" id="spec">
  <header class="spec__head">
    <h2>技术参数</h2>
    <span>单位：毫米 / 克</span>
  </header>
  <table class="spec__table">
    <tbody>
      <tr><th scope="row">整机尺寸</th><td>168 × 148 × 226</td></tr>
      <tr><th scope="row">单元配置</th><td>1.8″ 同轴 + 4″ 被动辐射器</td></tr>
      <tr><th scope="row">频响范围</th><td>52 Hz – 22 kHz（±3 dB）</td></tr>
      <tr><th scope="row">额定功率</th><td>2 × 20 W</td></tr>
      <tr><th scope="row">连接方式</th><td>蓝牙 5.3 / USB-C / 3.5 mm</td></tr>
      <tr><th scope="row">电池容量</th><td>4,600 mAh · 续航 18 小时</td></tr>
      <tr><th scope="row">整机重量</th><td>2,860</td></tr>
    </tbody>
  </table>
</section>

<footer class="foot">
  <span>岩间声学 · 杭州</span>
  <span>工作日 10:00 – 19:00 · 400-820-1174</span>
</footer>

<script src="./script.js"></script>
</body>
</html>`,
        css: `:root{
  --paper:#f0ede6;
  --surface:#f9f7f2;
  --surface-2:#e8e3d9;
  --line:#dbd5c8;
  --line-strong:#c3bcac;
  --ink:#211f1c;
  --ink-2:#57524a;
  --ink-3:#8d877d;
  --accent:#b05f36;
  --accent-deep:#8f4827;
  --accent-soft:#f0e1d6;
  --mat-hi:#f2ece1;
  --mat-lo:#bdb4a3;
  --sans:-apple-system,"Segoe UI","PingFang SC","Microsoft YaHei",sans-serif;
  --mono:ui-monospace,Consolas,monospace;
  --lift:0 1px 1px rgba(33,31,28,.05), 0 10px 22px rgba(33,31,28,.07);
  --bevel:inset 0 1px 0 rgba(255,255,255,.9), inset 0 -1px 0 rgba(33,31,28,.08);
  --inset:inset 0 2px 4px rgba(33,31,28,.15), inset 0 -1px 0 rgba(255,255,255,.55);
}
*{box-sizing:border-box}
body{
  margin:0;
  background:var(--paper);
  color:var(--ink);
  font-family:var(--sans);
  font-size:15px;
  line-height:1.75;
  -webkit-font-smoothing:antialiased;
}
.top{
  display:flex;
  align-items:center;
  gap:32px;
  height:62px;
  padding:0 40px;
  background:var(--surface);
  border-bottom:1px solid var(--line);
  box-shadow:var(--bevel);
}
.top__mark{font-size:15px;font-weight:700;letter-spacing:.22em}
.top__nav{display:flex;gap:26px;font-size:14px;color:var(--ink-2)}
.top__nav a{color:inherit;text-decoration:none;padding-bottom:2px;border-bottom:1px solid transparent}
.top__nav a:hover{color:var(--ink);border-bottom-color:var(--line-strong)}
.top__cta{
  margin-left:auto;
  padding:8px 18px;
  font-family:inherit;
  font-size:13px;
  font-weight:600;
  color:var(--surface);
  background:var(--ink);
  border:1px solid var(--ink);
  border-radius:7px;
  cursor:pointer;
  box-shadow:var(--bevel);
  transition:transform .15s ease,box-shadow .15s ease;
}
.top__cta:hover{transform:translateY(1px);box-shadow:inset 0 1px 0 rgba(255,255,255,.25)}
.hero{
  display:grid;
  grid-template-columns:minmax(0,1.05fr) minmax(0,.95fr);
  gap:64px;
  align-items:center;
  max-width:1180px;
  margin:0 auto;
  padding:72px 40px 80px;
}
.hero__stage{
  position:relative;
  display:grid;
  place-items:center;
  padding:52px 32px 34px;
  background:linear-gradient(155deg,var(--mat-hi),var(--mat-lo));
  border:1px solid var(--line-strong);
  border-radius:10px;
  box-shadow:var(--lift),var(--bevel);
  transition:background .3s ease;
}
.hero__stage[data-tone="ink"]{--mat-hi:#6d6a66;--mat-lo:#3d3b38}
.hero__stage[data-tone="clay"]{--mat-hi:#e0b39a;--mat-lo:#a86340}
.stage__tag{
  position:absolute;
  top:20px;
  left:22px;
  padding:4px 12px;
  font-size:12px;
  letter-spacing:.06em;
  color:var(--ink-2);
  background:rgba(255,255,255,.6);
  border:1px solid rgba(255,255,255,.7);
  border-radius:6px;
}
.stage__figure{width:min(330px,80%)}
.stage__swatch{display:flex;gap:10px;margin-top:26px}
.swatch{
  padding:7px 16px;
  font-family:inherit;
  font-size:13px;
  color:var(--ink-2);
  background:var(--surface);
  border:1px solid var(--line-strong);
  border-radius:6px;
  cursor:pointer;
  box-shadow:var(--bevel);
  transition:transform .15s ease,color .15s ease,border-color .15s ease;
}
.swatch:hover{transform:translateY(1px)}
.swatch.is-on{color:var(--accent-deep);border-color:var(--accent);background:var(--accent-soft)}
.hero__eyebrow{font-size:12px;letter-spacing:.18em;color:var(--ink-3)}
.hero__title{margin:18px 0 20px;font-size:44px;line-height:1.28;font-weight:700;letter-spacing:-.015em}
.hero__lead{margin:0;font-size:16px;color:var(--ink-2)}
.hero__price{display:flex;align-items:baseline;gap:14px;margin:28px 0 26px}
.price__num{font-family:var(--mono);font-size:28px;font-weight:600}
.price__note{font-size:13px;color:var(--ink-3)}
.hero__cta{display:flex;gap:14px;flex-wrap:wrap}
.btn{
  padding:12px 26px;
  font-family:inherit;
  font-size:15px;
  font-weight:600;
  border-radius:8px;
  cursor:pointer;
  transition:transform .15s ease,box-shadow .15s ease,background .15s ease;
}
.btn--solid{
  color:#fdfbf7;
  background:linear-gradient(180deg,#bd6a40,var(--accent));
  border:1px solid var(--accent-deep);
  box-shadow:inset 0 1px 0 rgba(255,255,255,.28),0 1px 0 var(--accent-deep);
}
.btn--solid:hover{transform:translateY(1px);box-shadow:inset 0 1px 0 rgba(255,255,255,.22)}
.btn--line{
  color:var(--ink);
  background:linear-gradient(180deg,#fdfcf8,var(--surface-2));
  border:1px solid var(--line-strong);
  box-shadow:var(--bevel),0 1px 0 var(--line-strong);
}
.btn--line:hover{transform:translateY(1px);box-shadow:inset 0 1px 0 rgba(255,255,255,.8)}
.hero__note{margin:20px 0 0;font-size:13px;color:var(--ink-3)}
.feature{
  display:grid;
  grid-template-columns:repeat(3,minmax(0,1fr));
  gap:24px;
  max-width:1180px;
  margin:0 auto;
  padding:0 40px 72px;
}
.feat{
  padding:30px 28px 28px;
  background:var(--surface);
  border:1px solid var(--line);
  border-radius:10px;
  box-shadow:var(--lift),var(--bevel);
}
.feat__num{font-family:var(--mono);font-size:12px;color:var(--accent)}
.feat__title{margin:14px 0 10px;font-size:19px;font-weight:700}
.feat__text{margin:0;font-size:14px;color:var(--ink-2)}
.spec{max-width:1180px;margin:0 auto;padding:0 40px 80px}
.spec__head{
  display:flex;
  align-items:baseline;
  justify-content:space-between;
  padding-bottom:14px;
  margin-bottom:6px;
  border-bottom:1px solid var(--line-strong);
}
.spec__head h2{margin:0;font-size:20px;font-weight:700}
.spec__head span{font-size:12px;color:var(--ink-3)}
.spec__table{width:100%;border-collapse:collapse;font-size:14px}
.spec__table th,.spec__table td{padding:14px 10px;text-align:left;border-bottom:1px solid var(--line)}
.spec__table th{width:34%;font-weight:600;color:var(--ink-2)}
.spec__table td{font-family:var(--mono);color:var(--ink)}
.spec__table tr:hover{background:rgba(255,255,255,.55)}
.foot{
  display:flex;
  justify-content:space-between;
  flex-wrap:wrap;
  gap:12px;
  padding:26px 40px;
  font-size:12px;
  color:var(--ink-3);
  border-top:1px solid var(--line);
}
@media (max-width:960px){
  .hero{grid-template-columns:minmax(0,1fr);gap:36px;padding:44px 20px 56px}
  .feature{grid-template-columns:minmax(0,1fr);padding:0 20px 56px}
  .spec{padding:0 20px 56px}
  .top{padding:0 20px;gap:20px}
  .hero__title{font-size:32px}
}`,
        js: `/* 配色切换与按钮反馈 */
(function () {
  var stage = document.getElementById('stage');
  var tag = document.getElementById('tag');
  var note = document.getElementById('note');
  var swatches = document.querySelectorAll('.swatch');
  var names = { sand: '砂岩色', ink: '墨岩色', clay: '陶土色' };
  var stocks = {
    sand: '现货 · 三个工作日内发出',
    ink: '墨岩色每周三补货',
    clay: '陶土色现货 · 三个工作日内发出'
  };

  swatches.forEach(function (swatch) {
    swatch.addEventListener('click', function () {
      swatches.forEach(function (item) { item.classList.remove('is-on'); });
      swatch.classList.add('is-on');
      var tone = swatch.getAttribute('data-tone');
      stage.setAttribute('data-tone', tone);
      tag.textContent = names[tone];
      note.textContent = stocks[tone];
    });
  });

  var buy = document.getElementById('buy');
  buy.addEventListener('click', function () {
    buy.textContent = '已加入购物车';
    note.textContent = '商品已放入购物车，可在右上角结算';
    setTimeout(function () { buy.textContent = '加入购物车'; }, 1800);
  });

  var draw = document.getElementById('draw');
  draw.addEventListener('click', function () {
    draw.textContent = '结构图已在下方展开';
    document.getElementById('spec').scrollIntoView({ behavior: 'smooth', block: 'start' });
    setTimeout(function () { draw.textContent = '查看结构图'; }, 1800);
  });

  document.getElementById('book').addEventListener('click', function () {
    this.textContent = '已预约，稍后回电';
  });
})();`
      }
    },
    {
      id: 'ui_minimal-skeuomorphism_page_2',
      name: '极简拟物 · 设备控制台',
      description: '桌面声学控制台：左侧实体图标导航、中间设备状态面板、右侧旋钮与推子，可拖动调节',
      category: 'page',
      subCategoryId: 'sc_p_app',
      tags: ['skeuomorphism', 'page', 'console', 'hardware'],
      files: {
        html: `<!DOCTYPE html>
<html lang="zh-CN">
<head>
<meta charset="UTF-8" />
<meta name="viewport" content="width=device-width, initial-scale=1.0" />
<title>工位控制台 · 极简拟物</title>
<link rel="stylesheet" href="./style.css" />
</head>
<body>
<div class="app">
  <aside class="rail">
    <span class="rail__brand">声研所</span>
    <nav class="rail__nav" id="rail">
      <button class="rail__btn is-on" type="button" data-view="source">
        <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M4 6v12M8 12h8M16 8l4 4-4 4" /></svg>
        <span>音源</span>
      </button>
      <button class="rail__btn" type="button" data-view="mic">
        <svg viewBox="0 0 24 24" aria-hidden="true"><rect x="9" y="3" width="6" height="11" rx="3" /><path d="M6 11a6 6 0 0 0 12 0M12 17v4" /></svg>
        <span>麦克风</span>
      </button>
      <button class="rail__btn" type="button" data-view="room">
        <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M4 20V8l8-4 8 4v12" /><path d="M9 20v-6h6v6" /></svg>
        <span>监听室</span>
      </button>
      <button class="rail__btn" type="button" data-view="power">
        <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 4v8" /><path d="M7.5 6.5a8 8 0 1 0 9 0" /></svg>
        <span>电源</span>
      </button>
    </nav>
    <span class="rail__foot">v2.4</span>
  </aside>

  <main class="deck">
    <header class="deck__head">
      <div class="deck__id">
        <h1 class="deck__title" id="viewTitle">音源</h1>
        <p class="deck__sub" id="viewSub">当前输入：光学同轴</p>
      </div>
      <span class="lamp is-on" id="lamp">监听中</span>
    </header>

    <section class="meter">
      <span class="meter__label">输出电平</span>
      <div class="meter__track"><span class="meter__fill" id="meterFill"></span></div>
      <span class="meter__value" id="meterValue">-17 dB</span>
    </section>

    <section class="stats">
      <article class="stat">
        <span class="stat__label">本次会话</span>
        <strong class="stat__value" id="statA">02:14</strong>
      </article>
      <article class="stat">
        <span class="stat__label">峰值电平</span>
        <strong class="stat__value" id="statB">-3.1 dB</strong>
      </article>
      <article class="stat">
        <span class="stat__label">占用带宽</span>
        <strong class="stat__value" id="statC">42 kHz</strong>
      </article>
    </section>

    <section class="log">
      <h2 class="log__title">设备记录</h2>
      <ul class="log__list" id="logList"></ul>
    </section>
  </main>

  <aside class="rack">
    <h2 class="rack__title">监听设置</h2>

    <div class="knob" id="knob" role="slider" tabindex="0" aria-label="监听音量" aria-valuemin="0" aria-valuemax="100" aria-valuenow="72">
      <span class="knob__dial"><span class="knob__mark"></span></span>
      <span class="knob__label">监听音量</span>
      <span class="knob__value" id="knobValue">72%</span>
    </div>

    <div class="knob" id="knobBass" role="slider" tabindex="0" aria-label="低频旋钮" aria-valuemin="0" aria-valuemax="100" aria-valuenow="40">
      <span class="knob__dial"><span class="knob__mark"></span></span>
      <span class="knob__label">低频微调</span>
      <span class="knob__value" id="bassValue">40%</span>
    </div>

    <div class="fader">
      <span class="fader__label">低频补偿</span>
      <input class="fader__range" type="range" id="fader" min="-6" max="6" step="1" value="0" />
      <span class="fader__value" id="faderValue">0 dB</span>
    </div>

    <p class="rack__tip">旋钮可按住拖动，也可用方向键微调。</p>
  </aside>
</div>

<script src="./script.js"></script>
</body>
</html>`,
        css: `:root{
  --paper:#efece5;
  --surface:#f9f7f2;
  --surface-2:#e7e2d8;
  --line:#dad4c7;
  --line-strong:#c1baa9;
  --ink:#211f1c;
  --ink-2:#56514a;
  --ink-3:#8b857b;
  --accent:#b05f36;
  --accent-deep:#8e4826;
  --accent-soft:#f0e1d6;
  --sans:-apple-system,"Segoe UI","PingFang SC","Microsoft YaHei",sans-serif;
  --mono:ui-monospace,Consolas,monospace;
  --lift:0 1px 1px rgba(33,31,28,.06), 0 10px 22px rgba(33,31,28,.07);
  --bevel:inset 0 1px 0 rgba(255,255,255,.9), inset 0 -1px 0 rgba(33,31,28,.09);
  --inset:inset 0 2px 5px rgba(33,31,28,.16), inset 0 -1px 0 rgba(255,255,255,.5);
}
*{box-sizing:border-box}
body{
  margin:0;
  min-height:100vh;
  background:var(--paper);
  color:var(--ink);
  font-family:var(--sans);
  font-size:15px;
  -webkit-font-smoothing:antialiased;
}
.app{
  display:grid;
  grid-template-columns:104px minmax(0,1fr) 268px;
  min-height:100vh;
}
.rail{
  display:flex;
  flex-direction:column;
  align-items:center;
  gap:22px;
  padding:22px 12px;
  background:var(--surface-2);
  border-right:1px solid var(--line-strong);
  box-shadow:inset -1px 0 0 rgba(255,255,255,.5);
}
.rail__brand{font-size:12px;font-weight:700;letter-spacing:.18em;color:var(--ink-2)}
.rail__nav{display:flex;flex-direction:column;gap:14px;width:100%}
.rail__btn{
  display:flex;
  flex-direction:column;
  align-items:center;
  gap:6px;
  padding:11px 4px 9px;
  font-family:inherit;
  font-size:11px;
  color:var(--ink-2);
  background:linear-gradient(180deg,#fbf9f5,#e6e1d6);
  border:1px solid var(--line-strong);
  border-radius:8px;
  cursor:pointer;
  box-shadow:var(--bevel),0 1px 0 var(--line-strong);
  transition:transform .12s ease,box-shadow .12s ease;
}
.rail__btn svg{width:22px;height:22px;fill:none;stroke:currentColor;stroke-width:1.5;stroke-linecap:round;stroke-linejoin:round}
.rail__btn:hover{transform:translateY(1px)}
.rail__btn.is-on{
  color:var(--accent-deep);
  background:linear-gradient(180deg,#f3e4da,#e8cfc0);
  border-color:var(--accent);
  box-shadow:inset 0 1px 0 rgba(255,255,255,.6),0 1px 0 var(--accent-deep);
}
.rail__foot{margin-top:auto;font-family:var(--mono);font-size:11px;color:var(--ink-3)}
.deck{padding:30px 34px 46px;min-width:0}
.deck__head{display:flex;align-items:flex-start;justify-content:space-between;gap:20px}
.deck__title{margin:0;font-size:26px;font-weight:700;letter-spacing:-.01em}
.deck__sub{margin:6px 0 0;font-size:13px;color:var(--ink-3)}
.lamp{
  display:inline-flex;
  align-items:center;
  gap:7px;
  padding:5px 13px;
  font-size:12px;
  color:var(--ink-2);
  background:var(--surface);
  border:1px solid var(--line-strong);
  border-radius:20px;
  box-shadow:var(--bevel);
}
.lamp::before{content:"";width:8px;height:8px;border-radius:50%;background:#b9b2a5}
.lamp.is-on::before{background:var(--accent);box-shadow:0 0 0 3px rgba(176,95,54,.18)}
.meter{
  display:grid;
  grid-template-columns:78px minmax(0,1fr) 64px;
  align-items:center;
  gap:16px;
  margin:26px 0 24px;
  padding:16px 20px;
  background:var(--surface);
  border:1px solid var(--line);
  border-radius:9px;
  box-shadow:var(--lift),var(--bevel);
}
.meter__label{font-size:12px;color:var(--ink-3)}
.meter__track{height:10px;border-radius:5px;background:var(--surface-2);box-shadow:var(--inset);overflow:hidden}
.meter__fill{display:block;height:100%;width:36%;border-radius:5px;background:linear-gradient(90deg,#c98a63,var(--accent));transition:width .25s ease}
.meter__value{font-family:var(--mono);font-size:13px;text-align:right}
.stats{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:16px;margin-bottom:26px}
.stat{
  display:flex;
  flex-direction:column;
  gap:6px;
  padding:18px 20px;
  background:var(--surface);
  border:1px solid var(--line);
  border-radius:9px;
  box-shadow:var(--lift),var(--bevel);
}
.stat__label{font-size:11px;letter-spacing:.08em;color:var(--ink-3)}
.stat__value{font-family:var(--mono);font-size:20px;font-weight:600}
.log{padding:20px 22px 8px;background:var(--surface);border:1px solid var(--line);border-radius:9px;box-shadow:var(--lift),var(--bevel)}
.log__title{margin:0 0 12px;font-size:14px;font-weight:700}
.log__list{list-style:none;margin:0;padding:0}
.log__list li{display:flex;gap:18px;padding:10px 0;font-size:13px;color:var(--ink-2);border-bottom:1px solid var(--line)}
.log__list li:last-child{border-bottom:0}
.log__list li span:first-child{font-family:var(--mono);font-size:12px;color:var(--ink-3)}
.rack{
  padding:30px 26px;
  background:var(--surface-2);
  border-left:1px solid var(--line-strong);
  box-shadow:inset 1px 0 0 rgba(255,255,255,.5);
}
.rack__title{margin:0 0 26px;font-size:14px;font-weight:700;letter-spacing:.04em}
.knob{display:flex;flex-direction:column;align-items:center;gap:8px;margin-bottom:26px;cursor:grab}
.knob:active{cursor:grabbing}
.knob__dial{
  position:relative;
  width:86px;
  height:86px;
  border-radius:50%;
  background:radial-gradient(circle at 34% 28%,#fdfbf7 0%,#d8d1c3 58%,#b9b0a0 100%);
  border:1px solid var(--line-strong);
  box-shadow:0 4px 8px rgba(33,31,28,.2),inset 0 1px 0 rgba(255,255,255,.85);
}
.knob__mark{
  position:absolute;
  top:8px;
  left:50%;
  width:3px;
  height:22px;
  margin-left:-1.5px;
  border-radius:2px;
  background:var(--accent);
  transform-origin:50% 35px;
  transform:rotate(-135deg);
}
.knob:focus-visible{outline:none}
.knob:focus-visible .knob__dial{box-shadow:0 4px 8px rgba(33,31,28,.2),0 0 0 3px rgba(176,95,54,.3)}
.knob__label{font-size:12px;color:var(--ink-2)}
.knob__value{font-family:var(--mono);font-size:13px;color:var(--ink)}
.fader{display:flex;flex-direction:column;gap:8px;padding-top:20px;border-top:1px solid var(--line-strong)}
.fader__label{font-size:12px;color:var(--ink-2)}
.fader__range{
  -webkit-appearance:none;
  appearance:none;
  width:100%;
  height:22px;
  background:transparent;
  cursor:pointer;
}
.fader__range::-webkit-slider-runnable-track{height:10px;border-radius:5px;background:var(--surface);box-shadow:var(--inset)}
.fader__range::-webkit-slider-thumb{
  -webkit-appearance:none;
  width:20px;
  height:26px;
  margin-top:-8px;
  border-radius:4px;
  background:linear-gradient(180deg,#fdfcf8,#ddd6c8);
  border:1px solid var(--line-strong);
  box-shadow:0 2px 4px rgba(33,31,28,.24),inset 0 1px 0 rgba(255,255,255,.9);
}
.fader__range::-moz-range-track{height:10px;border-radius:5px;background:var(--surface);box-shadow:var(--inset)}
.fader__range::-moz-range-thumb{width:18px;height:26px;border-radius:4px;background:linear-gradient(180deg,#fdfcf8,#ddd6c8);border:1px solid var(--line-strong)}
.fader__value{font-family:var(--mono);font-size:13px}
.rack__tip{margin:22px 0 0;font-size:11px;line-height:1.6;color:var(--ink-3)}
@media (max-width:1040px){
  .app{grid-template-columns:88px minmax(0,1fr)}
  .rack{grid-column:1 / -1;border-left:0;border-top:1px solid var(--line-strong)}
}`,
        js: `/* 面板切换、旋钮拖动与推子联动 */
(function () {
  var VIEWS = {
    source: {
      title: '音源',
      sub: '当前输入：光学同轴',
      lamp: '监听中',
      volume: 72,
      stats: ['02:14', '-3.1 dB', '42 kHz'],
      logs: [
        ['09:41', '切换到光学同轴输入'],
        ['09:38', '锁定采样率为 96 kHz'],
        ['09:30', '时钟源同步完成']
      ]
    },
    mic: {
      title: '麦克风',
      sub: '通道一：电容麦 · 48V 幻象供电',
      lamp: '录音中',
      volume: 58,
      stats: ['01:02', '-1.4 dB', '48 kHz'],
      logs: [
        ['09:52', '通道一打开增益 24 dB'],
        ['09:50', '防喷罩检测：已安装'],
        ['09:47', '低切滤波器 80 Hz 启用']
      ]
    },
    room: {
      title: '监听室',
      sub: '房间声学：低频峰值 -2.1 dB',
      lamp: '测量中',
      volume: 44,
      stats: ['00:38', '-6.8 dB', '24 kHz'],
      logs: [
        ['10:06', '低频峰值 -2.1 dB，建议移动监听位'],
        ['10:02', '房间尺寸 4.2 × 3.6 × 2.7 m'],
        ['09:58', '吸音板覆盖 62% 墙面']
      ]
    },
    power: {
      title: '电源',
      sub: '隔离变压器：正常',
      lamp: '待机',
      volume: 12,
      stats: ['00:00', '-30.0 dB', '0 kHz'],
      logs: [
        ['10:11', '进入待机，功放切断'],
        ['10:10', '电源纹波 4 mV'],
        ['10:09', '接地环路检测：通过']
      ]
    }
  };

  var title = document.getElementById('viewTitle');
  var sub = document.getElementById('viewSub');
  var lamp = document.getElementById('lamp');
  var meterFill = document.getElementById('meterFill');
  var meterValue = document.getElementById('meterValue');
  var logList = document.getElementById('logList');
  var stats = [document.getElementById('statA'), document.getElementById('statB'), document.getElementById('statC')];
  var buttons = document.querySelectorAll('.rail__btn');
  var setVolume = null;

  function render(view) {
    var data = VIEWS[view];
    title.textContent = data.title;
    sub.textContent = data.sub;
    lamp.textContent = data.lamp;
    stats.forEach(function (node, index) { node.textContent = data.stats[index]; });
    logList.innerHTML = '';
    data.logs.forEach(function (row) {
      var li = document.createElement('li');
      var time = document.createElement('span');
      var text = document.createElement('span');
      time.textContent = row[0];
      text.textContent = row[1];
      li.appendChild(time);
      li.appendChild(text);
      logList.appendChild(li);
    });
    if (setVolume) { setVolume(data.volume); }
  }

  buttons.forEach(function (button) {
    button.addEventListener('click', function () {
      buttons.forEach(function (item) { item.classList.remove('is-on'); });
      button.classList.add('is-on');
      render(button.getAttribute('data-view'));
    });
  });

  function bindKnob(id, valueId, onChange) {
    var knob = document.getElementById(id);
    var output = document.getElementById(valueId);
    var value = Number(knob.getAttribute('aria-valuenow'));
    var dragging = false;
    var last = 0;

    function paint() {
      knob.setAttribute('aria-valuenow', String(value));
      output.textContent = value + '%';
      knob.querySelector('.knob__mark').style.transform = 'rotate(' + (-135 + value * 2.7) + 'deg)';
      if (onChange) { onChange(value); }
    }

    function set(next) {
      value = Math.min(100, Math.max(0, next));
      paint();
    }

    function angle(event) {
      var box = knob.querySelector('.knob__dial').getBoundingClientRect();
      var cx = box.left + box.width / 2;
      var cy = box.top + box.height / 2;
      return Math.atan2(event.clientY - cy, event.clientX - cx) * 180 / Math.PI;
    }

    knob.addEventListener('mousedown', function (event) {
      dragging = true;
      last = angle(event);
      event.preventDefault();
    });

    window.addEventListener('mousemove', function (event) {
      if (!dragging) { return; }
      var current = angle(event);
      var delta = current - last;
      if (delta > 180) { delta -= 360; }
      if (delta < -180) { delta += 360; }
      last = current;
      set(value + delta * 0.55);
    });

    window.addEventListener('mouseup', function () { dragging = false; });

    knob.addEventListener('keydown', function (event) {
      if (event.key !== 'ArrowUp' && event.key !== 'ArrowDown' &&
          event.key !== 'ArrowRight' && event.key !== 'ArrowLeft') { return; }
      event.preventDefault();
      var step = event.shiftKey ? 10 : 3;
      set(value + (event.key === 'ArrowUp' || event.key === 'ArrowRight' ? step : -step));
    });

    paint();
    return set;
  }

  setVolume = bindKnob('knob', 'knobValue', function (value) {
    meterFill.style.width = value + '%';
    meterValue.textContent = Math.round(-60 + value * 0.6) + ' dB';
  });
  var setBass = bindKnob('knobBass', 'bassValue');

  var fader = document.getElementById('fader');
  var faderValue = document.getElementById('faderValue');
  fader.addEventListener('input', function () {
    var value = Number(fader.value);
    faderValue.textContent = (value > 0 ? '+' : '') + value + ' dB';
    setBass(40 + value * 8);
  });

  render('source');
})();`
      }
    },
    {
      id: 'ui_minimal-skeuomorphism_page_3',
      name: '极简拟物 · 纸质注册表单',
      description: '纸质感的注册页：浮雕面板、内凹输入框与带高光边的主按钮，提交后显示回执',
      category: 'page',
      subCategoryId: 'sc_p_form',
      tags: ['skeuomorphism', 'page', 'form', 'paper'],
      files: {
        html: `<!DOCTYPE html>
<html lang="zh-CN">
<head>
<meta charset="UTF-8" />
<meta name="viewport" content="width=device-width, initial-scale=1.0" />
<title>加入会员 · 极简拟物</title>
<link rel="stylesheet" href="./style.css" />
</head>
<body>
<main class="desk">
  <section class="sheet">
    <header class="sheet__head">
      <span class="sheet__brand">纸间</span>
      <h1 class="sheet__title">加入纸间会员</h1>
      <p class="sheet__text">每月一张纸，把日子记下来。注册后可同步所有纸册。</p>
    </header>

    <form class="form" id="form" novalidate>
      <label class="field">
        <span class="field__label">称呼</span>
        <input class="field__input" type="text" name="nick" placeholder="怎么称呼你" autocomplete="nickname" />
      </label>

      <label class="field">
        <span class="field__label">邮箱</span>
        <input class="field__input" type="email" name="mail" placeholder="name@example.com" autocomplete="email" />
        <span class="field__hint" id="mailHint">用于接收每月寄送提醒</span>
      </label>

      <label class="field">
        <span class="field__label">设置密码</span>
        <input class="field__input" type="password" name="pwd" placeholder="至少 8 位" autocomplete="new-password" />
        <span class="field__meter"><i id="pwdBar"></i></span>
      </label>

      <label class="check">
        <input type="checkbox" name="paper" />
        <span class="check__box" aria-hidden="true"></span>
        <span>寄送纸质月刊（每年 12 期）</span>
      </label>

      <p class="error" id="error" hidden>请填写称呼、邮箱与密码</p>

      <button class="submit" type="submit">注册并寄出第一本</button>
    </form>

    <footer class="sheet__foot">
      <span>已有账号？</span>
      <a href="#">直接登录</a>
    </footer>
  </section>

  <aside class="aside">
    <div class="aside__card">
      <span class="aside__num">01</span>
      <p>选一张纸色，收到时按你的偏好印。</p>
    </div>
    <div class="aside__card">
      <span class="aside__num">02</span>
      <p>写满一本寄回来，我们帮你装订留档。</p>
    </div>
  </aside>
</main>

<script src="./script.js"></script>
</body>
</html>`,
        css: `:root{
  --paper:#eae6dd;
  --sheet:#fbf9f3;
  --sheet-2:#f1ece1;
  --line:#d9d3c5;
  --line-strong:#bfb8a7;
  --ink:#211f1c;
  --ink-2:#555049;
  --ink-3:#8a8479;
  --accent:#b05f36;
  --accent-deep:#8d4725;
  --accent-soft:#f0e2d7;
  --sans:-apple-system,"Segoe UI","PingFang SC","Microsoft YaHei",sans-serif;
  --mono:ui-monospace,Consolas,monospace;
  --lift:0 1px 1px rgba(33,31,28,.06), 0 14px 28px rgba(33,31,28,.08);
  --bevel:inset 0 1px 0 rgba(255,255,255,.9), inset 0 -1px 0 rgba(33,31,28,.09);
  --inset:inset 0 3px 6px rgba(33,31,28,.17), inset 0 -1px 0 rgba(255,255,255,.55);
}
*{box-sizing:border-box}
body{
  margin:0;
  min-height:100vh;
  background:
    repeating-linear-gradient(90deg,rgba(33,31,28,.022) 0 1px,transparent 1px 3px),
    var(--paper);
  color:var(--ink);
  font-family:var(--sans);
  font-size:15px;
  -webkit-font-smoothing:antialiased;
}
.desk{
  display:grid;
  grid-template-columns:minmax(0,420px) 232px;
  gap:48px;
  justify-content:center;
  align-items:start;
  padding:72px 24px;
}
.sheet{
  padding:40px 38px 32px;
  background:linear-gradient(180deg,var(--sheet),var(--sheet-2));
  border:1px solid var(--line-strong);
  border-radius:10px;
  box-shadow:var(--lift),var(--bevel);
}
.sheet__brand{display:block;font-size:12px;font-weight:700;letter-spacing:.24em;color:var(--ink-3)}
.sheet__title{margin:20px 0 10px;font-size:27px;font-weight:700;letter-spacing:-.01em}
.sheet__text{margin:0;font-size:14px;color:var(--ink-2)}
.form{margin-top:30px;display:flex;flex-direction:column;gap:20px}
.field{display:flex;flex-direction:column;gap:8px}
.field__label{font-size:12px;font-weight:600;color:var(--ink-2)}
.field__input{
  height:44px;
  padding:0 14px;
  font-family:inherit;
  font-size:15px;
  color:var(--ink);
  background:var(--sheet);
  border:1px solid var(--line-strong);
  border-radius:8px;
  outline:none;
  box-shadow:var(--inset);
  transition:border-color .15s ease,box-shadow .15s ease;
}
.field__input::placeholder{color:#b4ad9f}
.field__input:focus{border-color:var(--accent);box-shadow:var(--inset),0 0 0 3px rgba(176,95,54,.14)}
.field__hint{font-size:12px;color:var(--ink-3)}
.field__meter{display:block;height:5px;border-radius:3px;background:var(--sheet-2);box-shadow:var(--inset);overflow:hidden}
.field__meter i{display:block;height:100%;width:0;border-radius:3px;background:var(--accent);transition:width .2s ease}
.check{display:flex;align-items:center;gap:10px;font-size:14px;color:var(--ink-2);cursor:pointer}
.check input{position:absolute;opacity:0;width:0;height:0}
.check__box{
  width:19px;
  height:19px;
  flex:none;
  border-radius:5px;
  background:var(--sheet);
  border:1px solid var(--line-strong);
  box-shadow:var(--inset);
  position:relative;
  transition:background .15s ease,border-color .15s ease;
}
.check__box::after{
  content:"";
  position:absolute;
  left:6px;
  top:2px;
  width:5px;
  height:10px;
  border:solid var(--surface);
  border-width:0 2px 2px 0;
  transform:rotate(45deg) scale(0);
  transition:transform .15s ease;
}
.check input:checked + .check__box{background:var(--accent);border-color:var(--accent-deep)}
.check input:checked + .check__box::after{transform:rotate(45deg) scale(1)}
.check input:focus-visible + .check__box{box-shadow:var(--inset),0 0 0 3px rgba(176,95,54,.18)}
.error{margin:0;font-size:13px;color:#8f3b26}
.submit{
  height:48px;
  margin-top:4px;
  font-family:inherit;
  font-size:16px;
  font-weight:600;
  color:#fdfbf6;
  background:linear-gradient(180deg,#bd6a40,var(--accent));
  border:1px solid var(--accent-deep);
  border-radius:8px;
  cursor:pointer;
  box-shadow:inset 0 1px 0 rgba(255,255,255,.34),0 2px 0 var(--accent-deep);
  transition:transform .12s ease,box-shadow .12s ease;
}
.submit:hover{transform:translateY(1px);box-shadow:inset 0 1px 0 rgba(255,255,255,.28),0 1px 0 var(--accent-deep)}
.submit:active{transform:translateY(2px);box-shadow:inset 0 2px 4px rgba(0,0,0,.22)}
.sheet__foot{
  display:flex;
  gap:6px;
  margin-top:26px;
  padding-top:20px;
  border-top:1px solid var(--line);
  font-size:13px;
  color:var(--ink-3);
}
.sheet__foot a{color:var(--accent-deep);text-decoration:none;border-bottom:1px solid rgba(142,72,38,.4)}
.aside{display:flex;flex-direction:column;gap:16px}
.aside__card{
  padding:20px 20px 18px;
  background:linear-gradient(180deg,var(--sheet),var(--sheet-2));
  border:1px solid var(--line-strong);
  border-radius:9px;
  box-shadow:var(--lift),var(--bevel);
}
.aside__num{font-family:var(--mono);font-size:12px;color:var(--accent)}
.aside__card p{margin:10px 0 0;font-size:13px;line-height:1.7;color:var(--ink-2)}
@media (max-width:820px){
  .desk{grid-template-columns:minmax(0,420px);gap:24px;padding:36px 16px}
  .aside{flex-direction:row}
  .aside__card{flex:1}
}`,
        js: `/* 密码强度提示与提交校验 */
(function () {
  var form = document.getElementById('form');
  var error = document.getElementById('error');
  var bar = document.getElementById('pwdBar');
  var mail = document.querySelector('input[name="mail"]');
  var mailHint = document.getElementById('mailHint');

  form.elements.pwd.addEventListener('input', function () {
    var value = form.elements.pwd.value;
    var score = 0;
    if (value.length >= 8) { score += 34; }
    if (/[0-9]/.test(value)) { score += 33; }
    if (/[a-zA-Z]/.test(value)) { score += 33; }
    bar.style.width = Math.min(100, score) + '%';
    bar.style.background = score > 66 ? '#5c7a52' : score > 33 ? '#c08a3e' : 'var(--accent)';
  });

  mail.addEventListener('blur', function () {
    var value = mail.value.trim();
    mailHint.textContent = value && value.indexOf('@') < 0
      ? '邮箱格式看起来不太对'
      : '用于接收每月寄送提醒';
  });

  form.addEventListener('submit', function (event) {
    event.preventDefault();
    var nick = form.elements.nick.value.trim();
    var address = form.elements.mail.value.trim();
    var pwd = form.elements.pwd.value.trim();

    if (!nick || !address || !pwd) {
      error.hidden = false;
      return;
    }
    if (address.indexOf('@') < 0) {
      error.hidden = false;
      error.textContent = '邮箱格式看起来不太对';
      return;
    }

    error.hidden = true;
    error.textContent = '请填写称呼、邮箱与密码';
    var button = form.querySelector('.submit');
    button.textContent = '正在寄出…';
    button.disabled = true;
    setTimeout(function () {
      button.textContent = '注册成功，第一本已在路上';
      button.disabled = false;
    }, 1400);
  });
})();`
      }
    },
    {
      id: 'ui_minimal-skeuomorphism_page_4',
      name: '极简拟物 · 器材目录页',
      description: '器材目录：左侧筛选抽屉含拟物滑块与拨动开关，右侧产品网格卡片带厚度与实体按钮',
      category: 'page',
      subCategoryId: 'sc_p_catalog',
      tags: ['skeuomorphism', 'page', 'catalog', 'gear'],
      files: {
        html: `<!DOCTYPE html>
<html lang="zh-CN">
<head>
<meta charset="UTF-8" />
<meta name="viewport" content="width=device-width, initial-scale=1.0" />
<title>器材目录 · 极简拟物</title>
<link rel="stylesheet" href="./style.css" />
</head>
<body>
<header class="top">
  <span class="top__brand">纸间器材</span>
  <span class="top__count" id="count">共 6 件</span>
</header>

<div class="wrap">
  <aside class="drawer">
    <div class="drawer__group">
      <span class="drawer__label">价格上限</span>
      <div class="slider">
        <input class="slider__range" type="range" id="price" min="0" max="100" value="100" />
        <span class="slider__value" id="priceValue">¥3,000 以内</span>
      </div>
    </div>

    <div class="drawer__group">
      <span class="drawer__label">类型</span>
      <label class="toggle">
        <input type="checkbox" data-kind="键盘" checked />
        <span class="toggle__track"><span class="toggle__cap"></span></span>
        <span>键盘</span>
      </label>
      <label class="toggle">
        <input type="checkbox" data-kind="鼠标" checked />
        <span class="toggle__track"><span class="toggle__cap"></span></span>
        <span>鼠标</span>
      </label>
      <label class="toggle">
        <input type="checkbox" data-kind="音频" checked />
        <span class="toggle__track"><span class="toggle__cap"></span></span>
        <span>音频</span>
      </label>
    </div>

    <div class="drawer__group">
      <span class="drawer__label">仅看现货</span>
      <label class="toggle">
        <input type="checkbox" id="stock" />
        <span class="toggle__track"><span class="toggle__cap"></span></span>
        <span>现货优先</span>
      </label>
    </div>

    <button class="drawer__reset" type="button" id="reset">重置筛选</button>
  </aside>

  <main class="grid" id="grid">
    <article class="item" data-kind="键盘" data-price="42">
      <span class="item__kind">键盘</span>
      <h2 class="item__name">云墨 68 键</h2>
      <p class="item__desc">静音红轴，铝合金外壳，配重下沉不打滑。</p>
      <div class="item__foot">
        <span class="item__price">¥1,280</span>
        <button class="mini" type="button" data-name="云墨 68 键">加入清单</button>
      </div>
    </article>

    <article class="item" data-kind="键盘" data-price="88">
      <span class="item__kind">键盘</span>
      <h2 class="item__name">云墨 87 键</h2>
      <p class="item__desc">带旋钮的客制化版本，喷砂喷漆两种表面可选。</p>
      <div class="item__foot">
        <span class="item__price">¥2,080</span>
        <button class="mini" type="button" data-name="云墨 87 键">加入清单</button>
      </div>
    </article>

    <article class="item" data-kind="鼠标" data-price="24">
      <span class="item__kind">鼠标</span>
      <h2 class="item__name">素履 轻量版</h2>
      <p class="item__desc">58 克镁合金外壳，四脚贴地走直线不飘。</p>
      <div class="item__foot">
        <span class="item__price">¥720</span>
        <button class="mini" type="button" data-name="素履 轻量版">加入清单</button>
      </div>
    </article>

    <article class="item" data-kind="鼠标" data-price="58">
      <span class="item__kind">鼠标</span>
      <h2 class="item__name">素履 无线版</h2>
      <p class="item__desc">2.4G 与蓝牙双模，续航 90 天，底盖可磁吸拆卸。</p>
      <div class="item__foot">
        <span class="item__price">¥1,740</span>
        <button class="mini" type="button" data-name="素履 无线版">加入清单</button>
      </div>
    </article>

    <article class="item" data-kind="音频" data-price="76">
      <span class="item__kind">音频</span>
      <h2 class="item__name">回声 便携音箱</h2>
      <p class="item__desc">被动辐射器设计，户外可用，防水等级 IPX5。</p>
      <div class="item__foot">
        <span class="item__price">¥2,280</span>
        <button class="mini" type="button" data-name="回声 便携音箱">加入清单</button>
      </div>
    </article>

    <article class="item" data-kind="音频" data-price="35">
      <span class="item__kind">音频</span>
      <h2 class="item__name">回声 桌面支架</h2>
      <p class="item__desc">实木底座，可仰角 12 度，配合近场摆放更稳。</p>
      <div class="item__foot">
        <span class="item__price">¥1,050</span>
        <button class="mini" type="button" data-name="回声 桌面支架">加入清单</button>
      </div>
    </article>
  </main>
</div>

<p class="empty" id="empty" hidden>这个条件下暂时没有合适的器材</p>

<script src="./script.js"></script>
</body>
</html>`,
        css: `:root{
  --paper:#eeebe4;
  --surface:#faf8f3;
  --surface-2:#e7e2d8;
  --line:#dad4c7;
  --line-strong:#c1baa9;
  --ink:#211f1c;
  --ink-2:#56514a;
  --ink-3:#8b857b;
  --accent:#b05f36;
  --accent-deep:#8e4826;
  --accent-soft:#f0e1d6;
  --sans:-apple-system,"Segoe UI","PingFang SC","Microsoft YaHei",sans-serif;
  --mono:ui-monospace,Consolas,monospace;
  --lift:0 1px 1px rgba(33,31,28,.06), 0 12px 24px rgba(33,31,28,.07);
  --bevel:inset 0 1px 0 rgba(255,255,255,.9), inset 0 -1px 0 rgba(33,31,28,.09);
  --inset:inset 0 2px 5px rgba(33,31,28,.16), inset 0 -1px 0 rgba(255,255,255,.5);
}
*{box-sizing:border-box}
body{
  margin:0;
  min-height:100vh;
  background:var(--paper);
  color:var(--ink);
  font-family:var(--sans);
  font-size:15px;
  -webkit-font-smoothing:antialiased;
}
.top{
  display:flex;
  align-items:center;
  justify-content:space-between;
  height:62px;
  padding:0 34px;
  background:var(--surface);
  border-bottom:1px solid var(--line-strong);
  box-shadow:var(--bevel);
}
.top__brand{font-size:15px;font-weight:700;letter-spacing:.16em}
.top__count{font-family:var(--mono);font-size:13px;color:var(--ink-3)}
.wrap{
  display:grid;
  grid-template-columns:246px minmax(0,1fr);
  gap:30px;
  max-width:1200px;
  margin:0 auto;
  padding:34px 34px 72px;
}
.drawer{
  align-self:start;
  padding:24px 22px;
  background:linear-gradient(180deg,var(--surface),var(--surface-2));
  border:1px solid var(--line-strong);
  border-radius:10px;
  box-shadow:var(--lift),var(--bevel);
}
.drawer__group{padding-bottom:22px;margin-bottom:22px;border-bottom:1px solid var(--line)}
.drawer__group:last-of-type{border-bottom:0;margin-bottom:0;padding-bottom:0}
.drawer__label{display:block;margin-bottom:14px;font-size:11px;letter-spacing:.12em;color:var(--ink-3)}
.slider{display:flex;flex-direction:column;gap:10px}
.slider__range{
  -webkit-appearance:none;
  appearance:none;
  width:100%;
  height:24px;
  background:transparent;
  cursor:pointer;
}
.slider__range::-webkit-slider-runnable-track{height:10px;border-radius:5px;background:var(--surface);box-shadow:var(--inset)}
.slider__range::-webkit-slider-thumb{
  -webkit-appearance:none;
  width:22px;
  height:22px;
  margin-top:-6px;
  border-radius:50%;
  background:radial-gradient(circle at 34% 28%,#fdfbf7,#cfc8b9);
  border:1px solid var(--line-strong);
  box-shadow:0 2px 5px rgba(33,31,28,.28),inset 0 1px 0 rgba(255,255,255,.9);
}
.slider__range::-moz-range-track{height:10px;border-radius:5px;background:var(--surface);box-shadow:var(--inset)}
.slider__range::-moz-range-thumb{width:20px;height:20px;border-radius:50%;background:#e2dccf;border:1px solid var(--line-strong)}
.slider__value{font-family:var(--mono);font-size:13px;color:var(--ink)}
.toggle{display:flex;align-items:center;gap:10px;margin-bottom:12px;font-size:14px;color:var(--ink-2);cursor:pointer}
.toggle:last-child{margin-bottom:0}
.toggle input{position:absolute;opacity:0;width:0;height:0}
.toggle__track{
  position:relative;
  width:44px;
  height:24px;
  flex:none;
  border-radius:12px;
  background:var(--surface-2);
  border:1px solid var(--line-strong);
  box-shadow:var(--inset);
  transition:background .18s ease,border-color .18s ease;
}
.toggle__cap{
  position:absolute;
  top:2px;
  left:2px;
  width:18px;
  height:18px;
  border-radius:50%;
  background:radial-gradient(circle at 34% 28%,#fdfbf7,#d2cbbe);
  border:1px solid var(--line-strong);
  box-shadow:0 2px 4px rgba(33,31,28,.28);
  transition:transform .18s ease;
}
.toggle input:checked + .toggle__track{background:var(--accent-soft);border-color:var(--accent)}
.toggle input:checked + .toggle__track .toggle__cap{transform:translateX(20px)}
.toggle input:focus-visible + .toggle__track{box-shadow:var(--inset),0 0 0 3px rgba(176,95,54,.2)}
.drawer__reset{
  width:100%;
  margin-top:22px;
  padding:10px 0;
  font-family:inherit;
  font-size:13px;
  color:var(--ink-2);
  background:linear-gradient(180deg,#fdfcf8,#e6e1d6);
  border:1px solid var(--line-strong);
  border-radius:7px;
  cursor:pointer;
  box-shadow:var(--bevel),0 1px 0 var(--line-strong);
  transition:transform .12s ease;
}
.drawer__reset:hover{transform:translateY(1px)}
.grid{display:grid;grid-template-columns:repeat(auto-fill,minmax(268px,1fr));gap:24px;align-content:start}
.item{
  display:flex;
  flex-direction:column;
  padding:24px 22px 20px;
  background:linear-gradient(180deg,var(--surface),#f3efe6);
  border:1px solid var(--line-strong);
  border-bottom:4px solid #cfc7b5;
  border-radius:9px;
  box-shadow:var(--lift),var(--bevel);
  transition:transform .15s ease,box-shadow .15s ease;
}
.item:hover{transform:translateY(-2px);box-shadow:0 2px 2px rgba(33,31,28,.06),0 16px 30px rgba(33,31,28,.09)}
.item.is-hidden{display:none}
.item__kind{font-size:11px;letter-spacing:.1em;color:var(--ink-3)}
.item__name{margin:10px 0 8px;font-size:18px;font-weight:700}
.item__desc{margin:0 0 20px;font-size:13px;line-height:1.7;color:var(--ink-2);flex:1}
.item__foot{display:flex;align-items:center;justify-content:space-between;gap:12px;padding-top:16px;border-top:1px solid var(--line)}
.item__price{font-family:var(--mono);font-size:15px;font-weight:600}
.mini{
  padding:8px 15px;
  font-family:inherit;
  font-size:12px;
  font-weight:600;
  color:#fdfbf6;
  background:linear-gradient(180deg,#bd6a40,var(--accent));
  border:1px solid var(--accent-deep);
  border-radius:6px;
  cursor:pointer;
  box-shadow:inset 0 1px 0 rgba(255,255,255,.3),0 1px 0 var(--accent-deep);
  transition:transform .12s ease,box-shadow .12s ease;
}
.mini:hover{transform:translateY(1px);box-shadow:inset 0 1px 0 rgba(255,255,255,.24),0 0 0 var(--accent-deep)}
.mini.is-added{color:var(--ink);background:linear-gradient(180deg,#f4f1ea,#e4dfd4);border-color:var(--line-strong);box-shadow:var(--bevel)}
.empty{margin:0;padding:56px 20px;text-align:center;font-size:14px;color:var(--ink-3);background:var(--surface);border:1px dashed var(--line-strong);border-radius:10px}
@media (max-width:900px){
  .wrap{grid-template-columns:minmax(0,1fr);padding:24px 18px 56px}
  .top{padding:0 18px}
}`,
        js: `/* 价格滑块与类型开关联合筛选 */
(function () {
  var items = Array.prototype.slice.call(document.querySelectorAll('.item'));
  var price = document.getElementById('price');
  var priceValue = document.getElementById('priceValue');
  var count = document.getElementById('count');
  var empty = document.getElementById('empty');
  var toggles = Array.prototype.slice.call(document.querySelectorAll('.toggle input[data-kind]'));
  var stock = document.getElementById('stock');

  function apply() {
    var limit = Number(price.value);
    var kinds = {};
    toggles.forEach(function (input) {
      if (input.checked) { kinds[input.getAttribute('data-kind')] = true; }
    });
    var visible = 0;

    items.forEach(function (item) {
      var ok = kinds[item.getAttribute('data-kind')] && Number(item.getAttribute('data-price')) <= limit;
      item.classList.toggle('is-hidden', !ok);
      if (ok) { visible += 1; }
    });

    priceValue.textContent = '¥' + (limit * 30) + ' 以内';
    count.textContent = '共 ' + visible + ' 件';
    empty.hidden = visible > 0;
  }

  price.addEventListener('input', apply);
  toggles.forEach(function (input) { input.addEventListener('change', apply); });
  stock.addEventListener('change', apply);

  document.getElementById('reset').addEventListener('click', function () {
    price.value = 100;
    toggles.forEach(function (input) { input.checked = true; });
    stock.checked = false;
    apply();
  });

  document.querySelectorAll('.mini').forEach(function (button) {
    button.addEventListener('click', function () {
      var added = button.classList.toggle('is-added');
      button.textContent = added ? '已在清单' : '加入清单';
    });
  });

  apply();
})();`
      }
    },
    {
      id: 'ui_minimal-skeuomorphism_card_1',
      name: '极简拟物 · 器材展示卡',
      description: '单张产品展示卡：顶部材质色块、中部标题与说明、底部实体「加入清单」按钮',
      category: 'card',
      subCategoryId: 'sc_c_display',
      tags: ['skeuomorphism', 'card', 'product', 'display'],
      files: {
        html: `<!DOCTYPE html>
<html lang="zh-CN">
<head>
<meta charset="UTF-8" />
<meta name="viewport" content="width=device-width, initial-scale=1.0" />
<title>器材展示卡 · 极简拟物</title>
<link rel="stylesheet" href="./style.css" />
</head>
<body>
<main class="stage">
  <article class="card">
    <div class="card__visual">
      <svg viewBox="0 0 220 140" aria-label="云墨键盘示意">
        <rect x="18" y="34" width="184" height="72" rx="10" fill="#e9e3d7" stroke="rgba(33,31,28,.18)" />
        <g fill="#cdc6b6">
          <rect x="30" y="46" width="14" height="14" rx="3" /><rect x="48" y="46" width="14" height="14" rx="3" />
          <rect x="66" y="46" width="14" height="14" rx="3" /><rect x="84" y="46" width="14" height="14" rx="3" />
          <rect x="102" y="46" width="14" height="14" rx="3" /><rect x="120" y="46" width="14" height="14" rx="3" />
          <rect x="138" y="46" width="14" height="14" rx="3" /><rect x="156" y="46" width="14" height="14" rx="3" />
          <rect x="174" y="46" width="14" height="14" rx="3" />
          <rect x="30" y="64" width="20" height="14" rx="3" /><rect x="54" y="64" width="14" height="14" rx="3" />
          <rect x="72" y="64" width="14" height="14" rx="3" /><rect x="90" y="64" width="14" height="14" rx="3" />
          <rect x="108" y="64" width="14" height="14" rx="3" /><rect x="126" y="64" width="14" height="14" rx="3" />
          <rect x="144" y="64" width="14" height="14" rx="3" /><rect x="162" y="64" width="26" height="14" rx="3" />
          <rect x="30" y="82" width="26" height="14" rx="3" /><rect x="60" y="82" width="14" height="14" rx="3" />
          <rect x="78" y="82" width="14" height="14" rx="3" /><rect x="96" y="82" width="14" height="14" rx="3" />
          <rect x="114" y="82" width="66" height="14" rx="3" />
        </g>
      </svg>
    </div>

    <div class="card__body">
      <span class="card__kind">客制化键盘</span>
      <h2 class="card__title">云墨 68 键</h2>
      <p class="card__text">
        静音红轴，Gasket 结构，铝合金一体外壳。配重下沉，敲击不晃。
      </p>
      <ul class="card__specs">
        <li><span>轴体</span><b>静音红轴</b></li>
        <li><span>结构</span><b>Gasket</b></li>
        <li><span>键帽</span><b>热升华 PBT</b></li>
      </ul>
    </div>

    <div class="card__foot">
      <span class="card__price">¥1,280</span>
      <button class="action" type="button" id="add">加入清单</button>
    </div>
  </article>

  <p class="hint" id="hint">清单里已有 0 件器材</p>
</main>

<script src="./script.js"></script>
</body>
</html>`,
        css: `:root{
  --paper:#eeebe4;
  --surface:#faf8f3;
  --surface-2:#e7e2d8;
  --line:#dad4c7;
  --line-strong:#c1baa9;
  --ink:#211f1c;
  --ink-2:#56514a;
  --ink-3:#8b857b;
  --accent:#b05f36;
  --accent-deep:#8e4826;
  --accent-soft:#f0e1d6;
  --sans:-apple-system,"Segoe UI","PingFang SC","Microsoft YaHei",sans-serif;
  --mono:ui-monospace,Consolas,monospace;
  --lift:0 1px 1px rgba(33,31,28,.06), 0 14px 28px rgba(33,31,28,.08);
  --bevel:inset 0 1px 0 rgba(255,255,255,.9), inset 0 -1px 0 rgba(33,31,28,.09);
  --inset:inset 0 2px 5px rgba(33,31,28,.16), inset 0 -1px 0 rgba(255,255,255,.5);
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
.stage{width:min(380px,100%);text-align:center}
.card{
  text-align:left;
  background:linear-gradient(180deg,var(--surface),#f2eee5);
  border:1px solid var(--line-strong);
  border-bottom:4px solid #cfc7b5;
  border-radius:10px;
  box-shadow:var(--lift),var(--bevel);
  overflow:hidden;
}
.card__visual{
  padding:26px 22px 20px;
  background:linear-gradient(160deg,#f2ece1,#ddd5c5);
  border-bottom:1px solid var(--line-strong);
  box-shadow:inset 0 1px 0 rgba(255,255,255,.7);
}
.card__visual svg{width:100%;display:block}
.card__body{padding:24px 24px 20px}
.card__kind{font-size:11px;letter-spacing:.12em;color:var(--ink-3)}
.card__title{margin:10px 0 10px;font-size:21px;font-weight:700;letter-spacing:-.01em}
.card__text{margin:0;font-size:14px;line-height:1.75;color:var(--ink-2)}
.card__specs{list-style:none;margin:20px 0 0;padding:0}
.card__specs li{display:flex;justify-content:space-between;padding:9px 0;font-size:13px;border-bottom:1px solid var(--line)}
.card__specs li:last-child{border-bottom:0}
.card__specs span{color:var(--ink-3)}
.card__specs b{font-family:var(--mono);font-weight:600}
.card__foot{
  display:flex;
  align-items:center;
  justify-content:space-between;
  gap:14px;
  padding:18px 24px 22px;
  border-top:1px solid var(--line);
  background:rgba(255,255,255,.4);
}
.card__price{font-family:var(--mono);font-size:19px;font-weight:600}
.action{
  padding:11px 22px;
  font-family:inherit;
  font-size:14px;
  font-weight:600;
  color:#fdfbf6;
  background:linear-gradient(180deg,#bd6a40,var(--accent));
  border:1px solid var(--accent-deep);
  border-radius:7px;
  cursor:pointer;
  box-shadow:inset 0 1px 0 rgba(255,255,255,.32),0 2px 0 var(--accent-deep);
  transition:transform .12s ease,box-shadow .12s ease,background .15s ease;
}
.action:hover{transform:translateY(1px);box-shadow:inset 0 1px 0 rgba(255,255,255,.26),0 1px 0 var(--accent-deep)}
.action:active{transform:translateY(2px);box-shadow:inset 0 2px 4px rgba(0,0,0,.2)}
.action.is-added{
  color:var(--ink);
  background:linear-gradient(180deg,#f4f1ea,#e3ded3);
  border-color:var(--line-strong);
  box-shadow:var(--bevel),0 1px 0 var(--line-strong);
}
.hint{margin:18px 0 0;font-size:13px;color:var(--ink-3)}`,
        js: `/* 加入清单按钮与计数 */
(function () {
  var add = document.getElementById('add');
  var hint = document.getElementById('hint');
  var count = 0;

  add.addEventListener('click', function () {
    var added = add.classList.toggle('is-added');
    count += added ? 1 : -1;
    add.textContent = added ? '已在清单' : '加入清单';
    hint.textContent = '清单里已有 ' + count + ' 件器材';
  });
})();`
      }
    },
    {
      id: 'ui_minimal-skeuomorphism_card_2',
      name: '极简拟物 · 仪表读数卡',
      description: '数据卡：SVG 环形刻度仪表 + 数值单位 + 同比变化，切换指标时指针与读数一起走',
      category: 'card',
      subCategoryId: 'sc_c_data',
      tags: ['skeuomorphism', 'card', 'metric', 'gauge'],
      files: {
        html: `<!DOCTYPE html>
<html lang="zh-CN">
<head>
<meta charset="UTF-8" />
<meta name="viewport" content="width=device-width, initial-scale=1.0" />
<title>仪表读数卡 · 极简拟物</title>
<link rel="stylesheet" href="./style.css" />
</head>
<body>
<main class="stage">
  <article class="card">
    <header class="card__head">
      <span class="card__label" id="label">出厂合格率</span>
      <span class="card__delta up" id="delta">+2.4%</span>
    </header>

    <div class="gauge">
      <svg viewBox="0 0 200 200" class="gauge__svg" aria-hidden="true">
        <circle cx="100" cy="100" r="78" fill="none" stroke="var(--surface-2)" stroke-width="14" />
        <circle cx="100" cy="100" r="78" fill="none" stroke="var(--accent)" stroke-width="14"
                stroke-linecap="round" stroke-dasharray="0 490" transform="rotate(135 100 100)" id="arc" />
        <g stroke="var(--line-strong)" stroke-width="2" stroke-linecap="round">
          <line x1="59.0" y1="59.0" x2="66.1" y2="66.1" />
          <line x1="82.1" y1="44.8" x2="83.9" y2="50.5" />
          <line x1="109.1" y1="42.7" x2="108.1" y2="48.6" />
          <line x1="134.1" y1="53.1" x2="130.6" y2="57.9" />
          <line x1="151.7" y1="73.7" x2="146.3" y2="76.4" />
          <line x1="158.0" y1="100.0" x2="148.0" y2="100.0" />
          <line x1="151.7" y1="126.3" x2="146.3" y2="123.6" />
          <line x1="134.1" y1="146.9" x2="130.6" y2="142.1" />
          <line x1="109.1" y1="157.3" x2="108.1" y2="151.4" />
          <line x1="82.1" y1="155.2" x2="83.9" y2="149.5" />
          <line x1="59.0" y1="141.0" x2="66.1" y2="133.9" />
        </g>
        <g id="needle" transform="rotate(135 100 100)">
          <line x1="100" y1="100" x2="100" y2="46" stroke="var(--ink)" stroke-width="3" stroke-linecap="round" />
        </g>
        <circle cx="100" cy="100" r="9" fill="var(--ink)" />
        <circle cx="100" cy="100" r="3.5" fill="var(--surface)" />
      </svg>
    </div>

    <div class="gauge__readout">
      <strong class="gauge__value" id="value">97.2</strong>
      <span class="gauge__unit" id="unit">%</span>
    </div>

    <div class="card__foot">
      <span class="card__hint">环比上月</span>
      <span class="card__note" id="note">目标 95% · 连续 6 周达标</span>
    </div>

    <div class="tabs" id="tabs">
      <button class="tab is-on" type="button" data-key="pass">合格率</button>
      <button class="tab" type="button" data-key="load">负载</button>
      <button class="tab" type="button" data-key="temp">温度</button>
    </div>
  </article>
</main>

<script src="./script.js"></script>
</body>
</html>`,
        css: `:root{
  --paper:#eeebe4;
  --surface:#faf8f3;
  --surface-2:#e7e2d8;
  --line:#dad4c7;
  --line-strong:#c1baa9;
  --ink:#211f1c;
  --ink-2:#56514a;
  --ink-3:#8b857b;
  --accent:#b05f36;
  --accent-deep:#8e4826;
  --accent-soft:#f0e1d6;
  --sans:-apple-system,"Segoe UI","PingFang SC","Microsoft YaHei",sans-serif;
  --mono:ui-monospace,Consolas,monospace;
  --lift:0 1px 1px rgba(33,31,28,.06), 0 14px 28px rgba(33,31,28,.08);
  --bevel:inset 0 1px 0 rgba(255,255,255,.9), inset 0 -1px 0 rgba(33,31,28,.09);
  --inset:inset 0 2px 5px rgba(33,31,28,.16), inset 0 -1px 0 rgba(255,255,255,.5);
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
.stage{width:min(360px,100%)}
.card{
  padding:24px 24px 22px;
  background:linear-gradient(180deg,var(--surface),#f2eee5);
  border:1px solid var(--line-strong);
  border-bottom:4px solid #cfc7b5;
  border-radius:10px;
  box-shadow:var(--lift),var(--bevel);
}
.card__head{display:flex;align-items:center;justify-content:space-between;gap:12px}
.card__label{font-size:13px;font-weight:600;color:var(--ink-2)}
.card__delta{
  padding:3px 10px;
  font-family:var(--mono);
  font-size:12px;
  border-radius:5px;
  background:var(--accent-soft);
  color:var(--accent-deep);
}
.card__delta.down{background:#e7e4dc;color:var(--ink-2)}
.gauge{position:relative;display:grid;place-items:center;margin:16px 0 0}
.gauge__svg{width:100%;max-width:212px}
.gauge__readout{display:flex;align-items:baseline;justify-content:center;gap:4px;margin-top:-6px}
.gauge__value{font-family:var(--mono);font-size:36px;font-weight:600;letter-spacing:-.02em}
.gauge__unit{font-size:15px;color:var(--ink-3)}
.card__foot{
  display:flex;
  align-items:center;
  justify-content:space-between;
  gap:12px;
  padding:14px 0 18px;
  border-bottom:1px solid var(--line);
}
.card__hint{font-size:12px;color:var(--ink-3)}
.card__note{font-size:12px;color:var(--ink-2)}
.tabs{display:grid;grid-template-columns:repeat(3,1fr);gap:4px;margin-top:16px;padding:4px;background:var(--surface-2);border:1px solid var(--line);border-radius:8px;box-shadow:var(--inset)}
.tab{
  height:34px;
  font-family:inherit;
  font-size:13px;
  color:var(--ink-3);
  background:transparent;
  border:0;
  border-radius:6px;
  cursor:pointer;
  transition:color .15s ease,background .15s ease,box-shadow .15s ease;
}
.tab:hover{color:var(--ink-2)}
.tab.is-on{
  color:var(--ink);
  font-weight:600;
  background:linear-gradient(180deg,#fdfcf8,#eee9de);
  box-shadow:var(--bevel),0 1px 2px rgba(33,31,28,.1);
}`,
        js: `/* 指标切换：环形进度、指针与读数同步 */
(function () {
  var METRICS = {
    pass: { label: '出厂合格率', value: 97.2, unit: '%', delta: '+2.4%', up: true, note: '目标 95% · 连续 6 周达标' },
    load: { label: '平均负载', value: 64.8, unit: '%', delta: '-5.1%', up: false, note: '峰值 91% · 夜间自动降载' },
    temp: { label: '炉温稳定度', value: 88.5, unit: '℃', delta: '+0.6', up: true, note: '波动 ±0.8℃ · 处于标准区间' }
  };

  var label = document.getElementById('label');
  var value = document.getElementById('value');
  var unit = document.getElementById('unit');
  var delta = document.getElementById('delta');
  var note = document.getElementById('note');
  var arc = document.getElementById('arc');
  var needle = document.getElementById('needle');
  var tabs = document.querySelectorAll('.tab');

  function paint(key) {
    var data = METRICS[key];
    var ratio = Math.min(100, Math.max(0, data.value)) / 100;
    label.textContent = data.label;
    value.textContent = data.value.toFixed(1);
    unit.textContent = data.unit;
    delta.textContent = data.delta;
    delta.classList.toggle('up', data.up);
    delta.classList.toggle('down', !data.up);
    note.textContent = data.note;
    arc.setAttribute('stroke-dasharray', (ratio * 367).toFixed(1) + ' 490');
    needle.setAttribute('transform', 'rotate(' + (-135 + ratio * 270).toFixed(1) + ' 100 100)');
  }

  tabs.forEach(function (tab) {
    tab.addEventListener('click', function () {
      tabs.forEach(function (item) { item.classList.remove('is-on'); });
      tab.classList.add('is-on');
      paint(tab.getAttribute('data-key'));
    });
  });

  paint('pass');
})();`
      }
    },
    {
      id: 'ui_minimal-skeuomorphism_card_3',
      name: '极简拟物 · 操作清单卡',
      description: '操作卡：拟物勾选框的步骤清单、带凹槽的进度条与底部行动按钮，勾选后进度实时变化',
      category: 'card',
      subCategoryId: 'sc_c_action',
      tags: ['skeuomorphism', 'card', 'checklist', 'action'],
      files: {
        html: `<!DOCTYPE html>
<html lang="zh-CN">
<head>
<meta charset="UTF-8" />
<meta name="viewport" content="width=device-width, initial-scale=1.0" />
<title>操作清单卡 · 极简拟物</title>
<link rel="stylesheet" href="./style.css" />
</head>
<body>
<main class="stage">
  <article class="card">
    <header class="card__head">
      <h2 class="card__title">开机前检查</h2>
      <span class="card__step" id="stepText">1 / 4 已完成</span>
    </header>

    <ul class="steps" id="steps">
      <li class="step">
        <label class="step__label">
          <input type="checkbox" />
          <span class="step__box" aria-hidden="true"></span>
          <span class="step__text">确认电源线插紧且接地良好</span>
        </label>
      </li>
      <li class="step">
        <label class="step__label">
          <input type="checkbox" />
          <span class="step__box" aria-hidden="true"></span>
          <span class="step__text">机柜四角锁紧，无晃动</span>
        </label>
      </li>
      <li class="step">
        <label class="step__label">
          <input type="checkbox" />
          <span class="step__box" aria-hidden="true"></span>
          <span class="step__text">冷却风道无遮挡，风扇可自由转动</span>
        </label>
      </li>
      <li class="step">
        <label class="step__label">
          <input type="checkbox" />
          <span class="step__box" aria-hidden="true"></span>
          <span class="step__text">信号线缆已按端口标识接好</span>
        </label>
      </li>
    </ul>

    <div class="progress">
      <div class="progress__track"><span class="progress__fill" id="fill"></span></div>
      <span class="progress__text" id="progressText">25%</span>
    </div>

    <button class="action" type="button" id="go">开始自检</button>
  </article>
</main>

<script src="./script.js"></script>
</body>
</html>`,
        css: `:root{
  --paper:#eeebe4;
  --surface:#faf8f3;
  --surface-2:#e7e2d8;
  --line:#dad4c7;
  --line-strong:#c1baa9;
  --ink:#211f1c;
  --ink-2:#56514a;
  --ink-3:#8b857b;
  --accent:#b05f36;
  --accent-deep:#8e4826;
  --accent-soft:#f0e1d6;
  --sans:-apple-system,"Segoe UI","PingFang SC","Microsoft YaHei",sans-serif;
  --mono:ui-monospace,Consolas,monospace;
  --lift:0 1px 1px rgba(33,31,28,.06), 0 14px 28px rgba(33,31,28,.08);
  --bevel:inset 0 1px 0 rgba(255,255,255,.9), inset 0 -1px 0 rgba(33,31,28,.09);
  --inset:inset 0 2px 5px rgba(33,31,28,.16), inset 0 -1px 0 rgba(255,255,255,.5);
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
.stage{width:min(400px,100%)}
.card{
  padding:26px 26px 24px;
  background:linear-gradient(180deg,var(--surface),#f2eee5);
  border:1px solid var(--line-strong);
  border-bottom:4px solid #cfc7b5;
  border-radius:10px;
  box-shadow:var(--lift),var(--bevel);
}
.card__head{display:flex;align-items:center;justify-content:space-between;gap:12px;margin-bottom:20px}
.card__title{margin:0;font-size:19px;font-weight:700}
.card__step{font-family:var(--mono);font-size:12px;color:var(--ink-3)}
.steps{list-style:none;margin:0;padding:0}
.step{border-bottom:1px solid var(--line)}
.step:last-child{border-bottom:0}
.step__label{display:flex;align-items:flex-start;gap:12px;padding:13px 0;cursor:pointer}
.step__label input{position:absolute;opacity:0;width:0;height:0}
.step__box{
  position:relative;
  width:20px;
  height:20px;
  flex:none;
  margin-top:2px;
  border-radius:5px;
  background:var(--surface);
  border:1px solid var(--line-strong);
  box-shadow:var(--inset);
  transition:background .15s ease,border-color .15s ease;
}
.step__box::after{
  content:"";
  position:absolute;
  left:6.5px;
  top:2.5px;
  width:5px;
  height:10px;
  border:solid var(--surface);
  border-width:0 2px 2px 0;
  transform:rotate(45deg) scale(0);
  transition:transform .15s ease;
}
.step__label input:checked + .step__box{background:var(--accent);border-color:var(--accent-deep)}
.step__label input:checked + .step__box::after{transform:rotate(45deg) scale(1)}
.step__label input:focus-visible + .step__box{box-shadow:var(--inset),0 0 0 3px rgba(176,95,54,.2)}
.step__text{font-size:14px;color:var(--ink-2);transition:color .15s ease}
.step__label input:checked ~ .step__text{color:var(--ink-3);text-decoration:line-through}
.progress{display:flex;align-items:center;gap:14px;margin:22px 0 20px}
.progress__track{
  flex:1;
  height:14px;
  border-radius:7px;
  background:var(--surface-2);
  border:1px solid var(--line-strong);
  box-shadow:var(--inset);
  overflow:hidden;
}
.progress__fill{
  display:block;
  height:100%;
  width:0;
  border-radius:6px;
  background:linear-gradient(180deg,#c98055,var(--accent));
  box-shadow:inset 0 1px 0 rgba(255,255,255,.35);
  transition:width .25s ease;
}
.progress__text{font-family:var(--mono);font-size:13px;min-width:42px;text-align:right}
.action{
  width:100%;
  height:46px;
  font-family:inherit;
  font-size:15px;
  font-weight:600;
  color:#fdfbf6;
  background:linear-gradient(180deg,#bd6a40,var(--accent));
  border:1px solid var(--accent-deep);
  border-radius:8px;
  cursor:pointer;
  box-shadow:inset 0 1px 0 rgba(255,255,255,.32),0 2px 0 var(--accent-deep);
  transition:transform .12s ease,box-shadow .12s ease,background .15s ease,color .15s ease;
}
.action:hover{transform:translateY(1px);box-shadow:inset 0 1px 0 rgba(255,255,255,.26),0 1px 0 var(--accent-deep)}
.action:active{transform:translateY(2px);box-shadow:inset 0 2px 4px rgba(0,0,0,.2)}
.action.is-done{
  color:var(--ink);
  background:linear-gradient(180deg,#f4f1ea,#e3ded3);
  border-color:var(--line-strong);
  box-shadow:var(--bevel),0 1px 0 var(--line-strong);
}`,
        js: `/* 勾选步骤联动进度条与按钮状态 */
(function () {
  var boxes = Array.prototype.slice.call(document.querySelectorAll('.step__label input'));
  var fill = document.getElementById('fill');
  var progressText = document.getElementById('progressText');
  var stepText = document.getElementById('stepText');
  var go = document.getElementById('go');

  function sync() {
    var done = boxes.filter(function (box) { return box.checked; }).length;
    var percent = Math.round(done / boxes.length * 100);
    fill.style.width = percent + '%';
    progressText.textContent = percent + '%';
    stepText.textContent = done + ' / ' + boxes.length + ' 已完成';
    if (done === boxes.length) {
      go.textContent = '全部通过，开始运行';
      go.classList.add('is-done');
    } else {
      go.textContent = '开始自检';
      go.classList.remove('is-done');
    }
  }

  boxes.forEach(function (box) {
    box.addEventListener('change', sync);
  });

  go.addEventListener('click', function () {
    if (go.classList.contains('is-done')) {
      go.textContent = '自检通过，设备已启动';
      return;
    }
    go.textContent = '自检中…';
    go.disabled = true;
    setTimeout(function () {
      go.disabled = false;
      go.textContent = '开始自检';
    }, 1300);
  });

  sync();
})();`
      }
    },
    {
      id: 'ui_minimal-skeuomorphism_button_1',
      name: '极简拟物 · 主按钮四态',
      description: '主按钮组：填充、描边、文字、禁用四态，顶边 1px 高光配底部暗边，按下时轻微下沉',
      category: 'button',
      subCategoryId: 'sc_b_primary',
      tags: ['skeuomorphism', 'button', 'primary', 'states'],
      files: {
        html: `<!DOCTYPE html>
<html lang="zh-CN">
<head>
<meta charset="UTF-8" />
<meta name="viewport" content="width=device-width, initial-scale=1.0" />
<title>主按钮四态 · 极简拟物</title>
<link rel="stylesheet" href="./style.css" />
</head>
<body>
<main class="stage">
  <header class="stage__head">
    <h1>主按钮四态</h1>
    <p>每一颗按钮都是一件小器物：顶边高光、底边暗沿，按下去会陷进桌面一点。</p>
  </header>

  <div class="row">
    <button class="btn btn--fill" type="button">确认下单</button>
    <button class="btn btn--fill" type="button">保存草稿</button>
  </div>

  <div class="row">
    <button class="btn btn--outline" type="button">查看条款</button>
    <button class="btn btn--outline" type="button">取消订单</button>
  </div>

  <div class="row">
    <button class="btn btn--text" type="button">了解更多</button>
    <button class="btn btn--text" type="button">跳过这一步</button>
  </div>

  <div class="row">
    <button class="btn btn--fill" type="button" disabled>库存不足</button>
    <button class="btn btn--outline" type="button" disabled>暂不可用</button>
  </div>

  <p class="tip" id="tip">点击任意可用按钮查看反馈</p>
</main>

<script src="./script.js"></script>
</body>
</html>`,
        css: `:root{
  --paper:#eeebe4;
  --surface:#faf8f3;
  --surface-2:#e7e2d8;
  --line:#dad4c7;
  --line-strong:#c1baa9;
  --ink:#211f1c;
  --ink-2:#56514a;
  --ink-3:#8b857b;
  --accent:#b05f36;
  --accent-deep:#8e4826;
  --accent-soft:#f0e1d6;
  --sans:-apple-system,"Segoe UI","PingFang SC","Microsoft YaHei",sans-serif;
  --mono:ui-monospace,Consolas,monospace;
  --bevel:inset 0 1px 0 rgba(255,255,255,.9), inset 0 -1px 0 rgba(33,31,28,.1);
  --inset:inset 0 2px 5px rgba(33,31,28,.16), inset 0 -1px 0 rgba(255,255,255,.5);
}
*{box-sizing:border-box}
body{
  margin:0;
  min-height:100vh;
  display:grid;
  place-items:center;
  padding:52px 16px;
  background:var(--paper);
  color:var(--ink);
  font-family:var(--sans);
  -webkit-font-smoothing:antialiased;
}
.stage{width:min(560px,100%)}
.stage__head{text-align:center;margin-bottom:36px}
.stage__head h1{margin:0 0 10px;font-size:25px;font-weight:700;letter-spacing:-.01em}
.stage__head p{margin:0;font-size:14px;color:var(--ink-2)}
.row{display:flex;flex-wrap:wrap;gap:14px;justify-content:center;margin-bottom:16px}
.btn{
  padding:13px 26px;
  font-family:inherit;
  font-size:15px;
  font-weight:600;
  border-radius:8px;
  cursor:pointer;
  transition:transform .12s ease,box-shadow .12s ease,background .15s ease,color .15s ease;
}
.btn--fill{
  color:#fdfbf6;
  background:linear-gradient(180deg,#bd6a40,var(--accent));
  border:1px solid var(--accent-deep);
  box-shadow:inset 0 1px 0 rgba(255,255,255,.34),0 2px 0 var(--accent-deep);
}
.btn--fill:hover:not(:disabled){transform:translateY(1px);box-shadow:inset 0 1px 0 rgba(255,255,255,.26),0 1px 0 var(--accent-deep)}
.btn--fill:active:not(:disabled){transform:translateY(2px);box-shadow:inset 0 2px 4px rgba(0,0,0,.22)}
.btn--outline{
  color:var(--ink);
  background:linear-gradient(180deg,#fdfcf8,var(--surface-2));
  border:1px solid var(--line-strong);
  box-shadow:inset 0 1px 0 rgba(255,255,255,.92),0 2px 0 var(--line-strong);
}
.btn--outline:hover:not(:disabled){transform:translateY(1px);box-shadow:inset 0 1px 0 rgba(255,255,255,.8),0 1px 0 var(--line-strong)}
.btn--outline:active:not(:disabled){transform:translateY(2px);box-shadow:inset 0 2px 4px rgba(33,31,28,.16)}
.btn--text{
  padding:13px 12px;
  color:var(--ink-2);
  background:transparent;
  border:0;
  border-bottom:1px solid var(--line-strong);
  border-radius:0;
}
.btn--text:hover:not(:disabled){color:var(--accent-deep);border-bottom-color:var(--accent)}
.btn--text:active:not(:disabled){transform:translateY(1px)}
.btn:disabled{
  color:#a9a296;
  background:var(--surface-2);
  border-color:var(--line);
  box-shadow:inset 0 1px 0 rgba(255,255,255,.6);
  cursor:not-allowed;
}
.btn--text:disabled{background:transparent;border-bottom-color:var(--line);box-shadow:none}
.tip{
  margin:28px 0 0;
  text-align:center;
  font-size:13px;
  color:var(--ink-3);
  min-height:22px;
}`,
        js: `/* 点击反馈：按钮文案短暂切换 */
(function () {
  var tip = document.getElementById('tip');
  var buttons = Array.prototype.slice.call(document.querySelectorAll('.btn'));

  buttons.forEach(function (button) {
    if (button.disabled) { return; }
    button.addEventListener('click', function () {
      var label = button.textContent;
      button.textContent = '已触发';
      tip.textContent = '刚刚点击了「' + label + '」';
      setTimeout(function () { button.textContent = label; }, 1200);
    });
  });
})();`
      }
    },
    {
      id: 'ui_minimal-skeuomorphism_button_2',
      name: '极简拟物 · 图标按钮组',
      description: '图标按钮组：圆形、方形与带标签三档，内联 SVG 描边 1.5px，按下时下沉并回弹',
      category: 'button',
      subCategoryId: 'sc_b_icon',
      tags: ['skeuomorphism', 'button', 'icon', 'toolbar'],
      files: {
        html: `<!DOCTYPE html>
<html lang="zh-CN">
<head>
<meta charset="UTF-8" />
<meta name="viewport" content="width=device-width, initial-scale=1.0" />
<title>图标按钮组 · 极简拟物</title>
<link rel="stylesheet" href="./style.css" />
</head>
<body>
<main class="stage">
  <header class="stage__head">
    <h1>图标按钮</h1>
    <p>圆形用于工具条，方形用于面板，带标签的一档更适合新手。</p>
  </header>

  <section class="group">
    <span class="group__label">圆形</span>
    <div class="group__row">
      <button class="ico ico--round is-on" type="button" aria-label="播放">
        <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M8 5.5v13l11-6.5z" /></svg>
      </button>
      <button class="ico ico--round" type="button" aria-label="暂停">
        <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M9 5v14M15 5v14" /></svg>
      </button>
      <button class="ico ico--round" type="button" aria-label="停止">
        <svg viewBox="0 0 24 24" aria-hidden="true"><rect x="6.5" y="6.5" width="11" height="11" rx="1.5" /></svg>
      </button>
      <button class="ico ico--round" type="button" aria-label="录音">
        <svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="12" r="6" /><path d="M12 3v3M12 18v3M3 12h3M18 12h3" /></svg>
      </button>
    </div>
  </section>

  <section class="group">
    <span class="group__label">方形</span>
    <div class="group__row">
      <button class="ico ico--square" type="button" aria-label="撤销">
        <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M9 7 4 12l5 5" /><path d="M4 12h9a6 6 0 0 1 0 12h-1" /></svg>
      </button>
      <button class="ico ico--square" type="button" aria-label="重做">
        <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M15 7l5 5-5 5" /><path d="M20 12h-9a6 6 0 0 0 0 12h1" /></svg>
      </button>
      <button class="ico ico--square" type="button" aria-label="设置">
        <svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="12" r="3.2" /><path d="M12 3v2.5M12 18.5V21M3 12h2.5M18.5 12H21M5.6 5.6l1.8 1.8M16.6 16.6l1.8 1.8M18.4 5.6l-1.8 1.8M7.4 16.6l-1.8 1.8" /></svg>
      </button>
      <button class="ico ico--square" type="button" aria-label="锁定">
        <svg viewBox="0 0 24 24" aria-hidden="true"><rect x="5" y="10" width="14" height="10" rx="2" /><path d="M8 10V7a4 4 0 0 1 8 0v3" /></svg>
      </button>
    </div>
  </section>

  <section class="group">
    <span class="group__label">带标签</span>
    <div class="group__row">
      <button class="ico ico--label" type="button">
        <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M4 16v-5a4 4 0 0 1 4-4h4l5-4v18l-5-4H8a4 4 0 0 0-4 4z" /></svg>
        <span>监听</span>
      </button>
      <button class="ico ico--label" type="button">
        <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 3v12" /><path d="M7 10a7 7 0 1 0 10 0" /></svg>
        <span>待机</span>
      </button>
      <button class="ico ico--label" type="button" disabled>
        <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M5 12h14" /></svg>
        <span>导出</span>
      </button>
    </div>
  </section>

  <p class="tip" id="tip">当前动作：播放</p>
</main>

<script src="./script.js"></script>
</body>
</html>`,
        css: `:root{
  --paper:#eeebe4;
  --surface:#faf8f3;
  --surface-2:#e7e2d8;
  --line:#dad4c7;
  --line-strong:#c1baa9;
  --ink:#211f1c;
  --ink-2:#56514a;
  --ink-3:#8b857b;
  --accent:#b05f36;
  --accent-deep:#8e4826;
  --accent-soft:#f0e1d6;
  --sans:-apple-system,"Segoe UI","PingFang SC","Microsoft YaHei",sans-serif;
  --mono:ui-monospace,Consolas,monospace;
  --bevel:inset 0 1px 0 rgba(255,255,255,.9), inset 0 -1px 0 rgba(33,31,28,.1);
  --inset:inset 0 2px 5px rgba(33,31,28,.16), inset 0 -1px 0 rgba(255,255,255,.5);
}
*{box-sizing:border-box}
body{
  margin:0;
  min-height:100vh;
  display:grid;
  place-items:center;
  padding:52px 16px;
  background:var(--paper);
  color:var(--ink);
  font-family:var(--sans);
  -webkit-font-smoothing:antialiased;
}
.stage{width:min(560px,100%)}
.stage__head{text-align:center;margin-bottom:34px}
.stage__head h1{margin:0 0 10px;font-size:25px;font-weight:700;letter-spacing:-.01em}
.stage__head p{margin:0;font-size:14px;color:var(--ink-2)}
.group{margin-bottom:28px}
.group__label{
  display:block;
  margin-bottom:12px;
  font-size:11px;
  letter-spacing:.14em;
  color:var(--ink-3);
}
.group__row{display:flex;flex-wrap:wrap;gap:14px;align-items:center}
.ico{
  display:inline-flex;
  align-items:center;
  justify-content:center;
  gap:8px;
  font-family:inherit;
  font-size:13px;
  font-weight:600;
  color:var(--ink-2);
  background:linear-gradient(180deg,#fdfcf8,var(--surface-2));
  border:1px solid var(--line-strong);
  cursor:pointer;
  box-shadow:inset 0 1px 0 rgba(255,255,255,.92),0 2px 0 var(--line-strong),0 4px 8px rgba(33,31,28,.08);
  transition:transform .1s ease,box-shadow .1s ease,color .15s ease,background .15s ease;
}
.ico svg{
  width:20px;
  height:20px;
  fill:none;
  stroke:currentColor;
  stroke-width:1.5;
  stroke-linecap:round;
  stroke-linejoin:round;
}
.ico--round{width:44px;height:44px;border-radius:50%}
.ico--square{width:46px;height:46px;border-radius:9px}
.ico--label{height:42px;padding:0 16px;border-radius:8px}
.ico:hover:not(:disabled){transform:translateY(1px);box-shadow:inset 0 1px 0 rgba(255,255,255,.8),0 1px 0 var(--line-strong)}
.ico:active:not(:disabled){transform:translateY(2px);box-shadow:inset 0 2px 4px rgba(33,31,28,.18)}
.ico.is-on{
  color:var(--accent-deep);
  background:linear-gradient(180deg,#f3e4da,#e7cdbd);
  border-color:var(--accent);
  box-shadow:inset 0 1px 0 rgba(255,255,255,.55),0 1px 0 var(--accent-deep);
}
.ico:disabled{color:#aaa396;background:var(--surface-2);box-shadow:inset 0 1px 0 rgba(255,255,255,.6);cursor:not-allowed}
.tip{
  margin:30px 0 0;
  text-align:center;
  font-size:13px;
  color:var(--ink-3);
  min-height:22px;
}`,
        js: `/* 单选状态与动作提示 */
(function () {
  var tip = document.getElementById('tip');
  var buttons = Array.prototype.slice.call(document.querySelectorAll('.ico'));

  buttons.forEach(function (button) {
    if (button.disabled) { return; }
    button.addEventListener('click', function () {
      buttons.forEach(function (item) { item.classList.remove('is-on'); });
      button.classList.add('is-on');
      var label = button.getAttribute('aria-label') || button.textContent.trim();
      tip.textContent = '当前动作：' + label;
    });
  });
})();`
      }
    },
    {
      id: 'ui_minimal-skeuomorphism_button_3',
      name: '极简拟物 · 控制器件',
      description: '控制器件：拨动开关、可拖动旋转的旋钮与带凹槽滑块，纯 CSS 造型加 JS 实时读数',
      category: 'button',
      subCategoryId: 'sc_b_control',
      tags: ['skeuomorphism', 'button', 'control', 'knob'],
      files: {
        html: `<!DOCTYPE html>
<html lang="zh-CN">
<head>
<meta charset="UTF-8" />
<meta name="viewport" content="width=device-width, initial-scale=1.0" />
<title>控制器件 · 极简拟物</title>
<link rel="stylesheet" href="./style.css" />
</head>
<body>
<main class="stage">
  <header class="stage__head">
    <h1>控制器件</h1>
    <p>开关有行程，旋钮有刻度，滑块有凹槽。拖动它们，读数会跟着走。</p>
  </header>

  <div class="panel">
    <div class="panel__row">
      <div class="cell">
        <span class="cell__label">监听开关</span>
        <button class="switch" type="button" id="switch" role="switch" aria-checked="false">
          <span class="switch__track"><span class="switch__cap"></span></span>
          <span class="switch__text" id="switchText">关闭</span>
        </button>
      </div>

      <div class="cell">
        <span class="cell__label">增益旋钮</span>
        <div class="knob" id="knob" role="slider" tabindex="0" aria-label="增益" aria-valuemin="0" aria-valuemax="100" aria-valuenow="55">
          <span class="knob__dial">
            <span class="knob__ticks" aria-hidden="true"></span>
            <span class="knob__mark"></span>
          </span>
          <span class="knob__value" id="knobValue">+5.5 dB</span>
        </div>
      </div>
    </div>

    <div class="panel__row panel__row--stack">
      <div class="cell cell--wide">
        <span class="cell__label">低频量 <b id="bassValue">40%</b></span>
        <input class="slider" type="range" id="bass" min="0" max="100" step="1" value="40" />
        <span class="cell__hint">滑块轨道有凹陷，滑块停在槽里。</span>
      </div>
    </div>

    <p class="readout" id="readout">监听关闭 · 增益 +5.5 dB · 低频 40%</p>
  </div>
</main>

<script src="./script.js"></script>
</body>
</html>`,
        css: `:root{
  --paper:#eeebe4;
  --surface:#faf8f3;
  --surface-2:#e7e2d8;
  --line:#dad4c7;
  --line-strong:#c1baa9;
  --ink:#211f1c;
  --ink-2:#56514a;
  --ink-3:#8b857b;
  --accent:#b05f36;
  --accent-deep:#8e4826;
  --accent-soft:#f0e1d6;
  --sans:-apple-system,"Segoe UI","PingFang SC","Microsoft YaHei",sans-serif;
  --mono:ui-monospace,Consolas,monospace;
  --bevel:inset 0 1px 0 rgba(255,255,255,.9), inset 0 -1px 0 rgba(33,31,28,.1);
  --inset:inset 0 2px 5px rgba(33,31,28,.16), inset 0 -1px 0 rgba(255,255,255,.5);
}
*{box-sizing:border-box}
body{
  margin:0;
  min-height:100vh;
  display:grid;
  place-items:center;
  padding:52px 16px;
  background:var(--paper);
  color:var(--ink);
  font-family:var(--sans);
  -webkit-font-smoothing:antialiased;
}
.stage{width:min(520px,100%)}
.stage__head{text-align:center;margin-bottom:32px}
.stage__head h1{margin:0 0 10px;font-size:25px;font-weight:700;letter-spacing:-.01em}
.stage__head p{margin:0;font-size:14px;color:var(--ink-2)}
.panel{
  padding:28px 28px 24px;
  background:linear-gradient(180deg,var(--surface),#f2eee5);
  border:1px solid var(--line-strong);
  border-bottom:4px solid #cfc7b5;
  border-radius:10px;
  box-shadow:0 1px 1px rgba(33,31,28,.06),0 14px 28px rgba(33,31,28,.08),var(--bevel);
}
.panel__row{display:flex;gap:28px;align-items:flex-start;margin-bottom:28px}
.panel__row--stack{display:block;margin-bottom:22px}
.cell{flex:1;display:flex;flex-direction:column;align-items:center;gap:12px}
.cell--wide{align-items:stretch}
.cell__label{font-size:12px;color:var(--ink-2)}
.cell__label b{font-family:var(--mono);color:var(--ink)}
.cell__hint{font-size:11px;color:var(--ink-3)}
.switch{
  display:inline-flex;
  align-items:center;
  gap:12px;
  padding:9px 16px 9px 10px;
  font-family:inherit;
  font-size:14px;
  font-weight:600;
  color:var(--ink-2);
  background:linear-gradient(180deg,#fdfcf8,var(--surface-2));
  border:1px solid var(--line-strong);
  border-radius:22px;
  cursor:pointer;
  box-shadow:inset 0 1px 0 rgba(255,255,255,.92),0 2px 0 var(--line-strong);
  transition:transform .12s ease,box-shadow .12s ease,color .15s ease;
}
.switch:active{transform:translateY(2px);box-shadow:inset 0 2px 4px rgba(33,31,28,.18)}
.switch__track{
  position:relative;
  width:46px;
  height:24px;
  border-radius:12px;
  background:var(--surface-2);
  border:1px solid var(--line-strong);
  box-shadow:var(--inset);
  transition:background .18s ease,border-color .18s ease;
}
.switch__cap{
  position:absolute;
  top:2px;
  left:2px;
  width:18px;
  height:18px;
  border-radius:50%;
  background:radial-gradient(circle at 34% 28%,#fdfbf7,#d2cbbe);
  border:1px solid var(--line-strong);
  box-shadow:0 2px 4px rgba(33,31,28,.28);
  transition:transform .18s ease;
}
.switch.is-on{color:var(--accent-deep);border-color:var(--accent)}
.switch.is-on .switch__track{background:var(--accent-soft);border-color:var(--accent)}
.switch.is-on .switch__cap{transform:translateX(22px)}
.knob{display:flex;flex-direction:column;align-items:center;gap:12px;cursor:grab}
.knob:active{cursor:grabbing}
.knob:focus-visible{outline:none}
.knob__dial{
  position:relative;
  width:104px;
  height:104px;
  border-radius:50%;
  background:radial-gradient(circle at 34% 26%,#fdfbf7 0%,#ddd6c8 52%,#b4ab9a 100%);
  border:1px solid var(--line-strong);
  box-shadow:0 6px 12px rgba(33,31,28,.24),inset 0 1px 0 rgba(255,255,255,.9);
}
.knob__ticks{
  position:absolute;
  inset:8px;
  border-radius:50%;
  background:
    repeating-conic-gradient(from -135deg,var(--line-strong) 0deg 1.2deg,transparent 1.2deg 27deg);
  mask:radial-gradient(circle,transparent 0 62%,#000 63% 100%);
  -webkit-mask:radial-gradient(circle,transparent 0 62%,#000 63% 100%);
}
.knob__mark{
  position:absolute;
  top:12px;
  left:50%;
  width:3px;
  height:26px;
  margin-left:-1.5px;
  border-radius:2px;
  background:var(--accent);
  transform-origin:50% 40px;
  transform:rotate(-135deg);
  transition:transform .08s linear;
}
.knob:focus-visible .knob__dial{box-shadow:0 6px 12px rgba(33,31,28,.24),0 0 0 3px rgba(176,95,54,.3)}
.knob__value{font-family:var(--mono);font-size:14px;color:var(--ink)}
.slider{
  -webkit-appearance:none;
  appearance:none;
  width:100%;
  height:26px;
  background:transparent;
  cursor:pointer;
}
.slider::-webkit-slider-runnable-track{
  height:12px;
  border-radius:6px;
  background:var(--surface-2);
  border:1px solid var(--line-strong);
  box-shadow:var(--inset);
}
.slider::-webkit-slider-thumb{
  -webkit-appearance:none;
  width:24px;
  height:30px;
  margin-top:-10px;
  border-radius:5px;
  background:linear-gradient(180deg,#fdfcf8,#dcd5c7);
  border:1px solid var(--line-strong);
  box-shadow:0 3px 5px rgba(33,31,28,.26),inset 0 1px 0 rgba(255,255,255,.92);
}
.slider::-moz-range-track{height:12px;border-radius:6px;background:var(--surface-2);border:1px solid var(--line-strong);box-shadow:var(--inset)}
.slider::-moz-range-thumb{width:22px;height:28px;border-radius:5px;background:linear-gradient(180deg,#fdfcf8,#dcd5c7);border:1px solid var(--line-strong)}
.readout{
  margin:0;
  padding:14px 16px;
  text-align:center;
  font-family:var(--mono);
  font-size:13px;
  color:var(--ink-2);
  background:var(--surface-2);
  border:1px solid var(--line-strong);
  border-radius:7px;
  box-shadow:var(--inset);
}`,
        js: `/* 开关行程、旋钮拖动与滑块读数 */
(function () {
  var knob = document.getElementById('knob');
  var knobValue = document.getElementById('knobValue');
  var bass = document.getElementById('bass');
  var bassValue = document.getElementById('bassValue');
  var sw = document.getElementById('switch');
  var swText = document.getElementById('switchText');
  var readout = document.getElementById('readout');
  var gain = 55;
  var on = false;

  function refresh() {
    knobValue.textContent = (gain >= 50 ? '+' : '') + (gain / 10).toFixed(1) + ' dB';
    bassValue.textContent = bass.value + '%';
    readout.textContent = '监听' + (on ? '开启' : '关闭') + ' · 增益 ' +
      (gain >= 50 ? '+' : '') + (gain / 10).toFixed(1) + ' dB · 低频 ' + bass.value + '%';
  }

  sw.addEventListener('click', function () {
    on = !on;
    sw.classList.toggle('is-on', on);
    sw.setAttribute('aria-checked', String(on));
    swText.textContent = on ? '开启' : '关闭';
    refresh();
  });

  var dragging = false;
  var last = 0;

  function angle(event) {
    var box = knob.querySelector('.knob__dial').getBoundingClientRect();
    var cx = box.left + box.width / 2;
    var cy = box.top + box.height / 2;
    return Math.atan2(event.clientY - cy, event.clientX - cx) * 180 / Math.PI;
  }

  knob.addEventListener('mousedown', function (event) {
    dragging = true;
    last = angle(event);
    event.preventDefault();
  });

  window.addEventListener('mousemove', function (event) {
    if (!dragging) { return; }
    var current = angle(event);
    var delta = current - last;
    if (delta > 180) { delta -= 360; }
    if (delta < -180) { delta += 360; }
    last = current;
    gain = Math.min(100, Math.max(0, gain + delta * 0.55));
    knob.setAttribute('aria-valuenow', String(Math.round(gain)));
    knob.querySelector('.knob__mark').style.transform = 'rotate(' + (-135 + gain * 2.7) + 'deg)';
    refresh();
  });

  window.addEventListener('mouseup', function () { dragging = false; });

  knob.addEventListener('keydown', function (event) {
    if (event.key !== 'ArrowUp' && event.key !== 'ArrowDown' &&
        event.key !== 'ArrowRight' && event.key !== 'ArrowLeft') { return; }
    event.preventDefault();
    var step = event.shiftKey ? 10 : 2;
    gain = Math.min(100, Math.max(0, gain + (event.key === 'ArrowUp' || event.key === 'ArrowRight' ? step : -step)));
    knob.setAttribute('aria-valuenow', String(Math.round(gain)));
    knob.querySelector('.knob__mark').style.transform = 'rotate(' + (-135 + gain * 2.7) + 'deg)';
    refresh();
  });

  bass.addEventListener('input', refresh);

  refresh();
})();`
      }
    }
  ]
}
