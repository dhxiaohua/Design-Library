import type { DesignDraft } from './types'

/**
 * 工业 Industrial
 * 视觉规则：混凝土灰面板与机油黑底色配安全黄强调色，双线拼缝分栏、铆钉角标、45° 黄黑斜纹与等宽数字读数，状态一律用绿/黄/红三色灯表达。
 */
export function industrialDrafts(): DesignDraft[] {
  return [
    {
      id: 'ui_industrial_page_1',
      name: '工业 · 车间调度台',
      description: '生产车间调度界面：左侧工位列表、中间产线流程与负载读数、右侧告警面板，点击工位可切换详情，确认告警后计入已处理。',
      category: 'page',
      subCategoryId: 'sc_p_app',
      tags: ['industrial', 'page', 'dispatch', 'workshop'],
      files: {
        html: `<!DOCTYPE html>
<html lang="zh-CN">
<head>
<meta charset="UTF-8" />
<meta name="viewport" content="width=device-width, initial-scale=1.0" />
<title>车间调度台 · Industrial</title>
<link rel="stylesheet" href="./style.css" />
</head>
<body>
<header class="topbar">
  <span class="topbar__brand">华东二厂 · 总装车间</span>
  <span class="topbar__line">LINE-A / 冲压段</span>
  <span class="topbar__right">
    <span class="lamp lamp--green" aria-hidden="true"></span>
    <span class="topbar__shift">白班 B</span>
    <span class="topbar__clock" id="clock">08:00:00</span>
  </span>
</header>

<main class="deck">
  <aside class="panel">
    <div class="panel__head">工位列表 <span id="stCount">08</span></div>
    <ul class="stlist" id="stList">
      <li class="st is-on" data-code="ST-01" data-name="上料辊道" data-rate="92" data-oee="88.4" data-vib="2.1" data-temp="56" data-state="运行">
        <span class="st__code">ST-01</span>
        <span class="st__name">上料辊道</span>
        <span class="lamp lamp--green" aria-hidden="true"></span>
      </li>
      <li class="st" data-code="ST-02" data-name="冲压机 A" data-rate="86" data-oee="91.2" data-vib="1.8" data-temp="61" data-state="运行">
        <span class="st__code">ST-02</span>
        <span class="st__name">冲压机 A</span>
        <span class="lamp lamp--green" aria-hidden="true"></span>
      </li>
      <li class="st" data-code="ST-03" data-name="模具更换台" data-rate="0" data-oee="42.5" data-vib="0.2" data-temp="32" data-state="待机">
        <span class="st__code">ST-03</span>
        <span class="st__name">模具更换台</span>
        <span class="lamp lamp--amber" aria-hidden="true"></span>
      </li>
      <li class="st" data-code="ST-04" data-name="压力机 B" data-rate="84" data-oee="86.7" data-vib="3.4" data-temp="74" data-state="运行">
        <span class="st__code">ST-04</span>
        <span class="st__name">压力机 B</span>
        <span class="lamp lamp--green" aria-hidden="true"></span>
      </li>
      <li class="st" data-code="ST-05" data-name="液压站" data-rate="0" data-oee="18.3" data-vib="0.6" data-temp="88" data-state="故障">
        <span class="st__code">ST-05</span>
        <span class="st__name">液压站</span>
        <span class="lamp lamp--red" aria-hidden="true"></span>
      </li>
      <li class="st" data-code="ST-06" data-name="废料输送" data-rate="90" data-oee="93.8" data-vib="1.2" data-temp="41" data-state="运行">
        <span class="st__code">ST-06</span>
        <span class="st__name">废料输送</span>
        <span class="lamp lamp--green" aria-hidden="true"></span>
      </li>
      <li class="st" data-code="ST-07" data-name="检漏工位" data-rate="0" data-oee="55.1" data-vib="0.4" data-temp="35" data-state="待机">
        <span class="st__code">ST-07</span>
        <span class="st__name">检漏工位</span>
        <span class="lamp lamp--amber" aria-hidden="true"></span>
      </li>
      <li class="st" data-code="ST-08" data-name="码垛区" data-rate="87" data-oee="89.9" data-vib="1.6" data-temp="39" data-state="运行">
        <span class="st__code">ST-08</span>
        <span class="st__name">码垛区</span>
        <span class="lamp lamp--green" aria-hidden="true"></span>
      </li>
    </ul>
    <div class="panel__foot">运行 05 · 待机 02 · 故障 01</div>
  </aside>

  <section class="panel">
    <div class="panel__head">产线状态 <span id="lineState">LINE-A 在线</span></div>
    <div class="line__head">
      <h1 class="line__title" id="stTitle">ST-01 上料辊道</h1>
      <span class="line__badge line__badge--green" id="stState">运行</span>
    </div>

    <div class="readouts">
      <div class="ro"><span class="ro__label">节拍</span><strong class="ro__value" id="rate">92</strong><span class="ro__unit">pcs/min</span></div>
      <div class="ro"><span class="ro__label">稼动率</span><strong class="ro__value" id="oee">88.4</strong><span class="ro__unit">%</span></div>
      <div class="ro"><span class="ro__label">振动</span><strong class="ro__value" id="vib">2.1</strong><span class="ro__unit">mm/s</span></div>
      <div class="ro"><span class="ro__label">油温</span><strong class="ro__value" id="temp">56</strong><span class="ro__unit">℃</span></div>
    </div>

    <div class="gauge">
      <span class="gauge__label">负载</span>
      <span class="gauge__track"><span class="gauge__fill" id="loadFill"></span><span class="gauge__mark" style="left:85%"></span></span>
      <span class="gauge__value" id="loadVal">88%</span>
    </div>

    <svg class="schem" viewBox="0 0 560 132" aria-label="冲压段工位流程示意图">
      <defs>
        <marker id="ind" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
          <path d="M0 0 10 5 0 10z" fill="#4c535e" />
        </marker>
      </defs>
      <g class="schem__flow">
        <line x1="64" y1="45" x2="76" y2="45" marker-end="url(#ind)" />
        <line x1="130" y1="45" x2="142" y2="45" marker-end="url(#ind)" />
        <line x1="196" y1="45" x2="208" y2="45" marker-end="url(#ind)" />
        <line x1="262" y1="45" x2="274" y2="45" marker-end="url(#ind)" />
        <line x1="328" y1="45" x2="340" y2="45" marker-end="url(#ind)" />
        <line x1="394" y1="45" x2="406" y2="45" marker-end="url(#ind)" />
        <line x1="460" y1="45" x2="472" y2="45" marker-end="url(#ind)" />
      </g>
      <g class="node is-on" data-code="ST-01" data-state="运行" transform="translate(12,18)">
        <rect class="node__box" x="0" y="0" width="52" height="54" />
        <circle class="node__lamp" cx="26" cy="13" r="4" />
        <text class="node__code" x="26" y="35" text-anchor="middle">ST-01</text>
        <text class="node__tag" x="26" y="48" text-anchor="middle">上料</text>
      </g>
      <g class="node" data-code="ST-02" data-state="运行" transform="translate(78,18)">
        <rect class="node__box" x="0" y="0" width="52" height="54" />
        <circle class="node__lamp" cx="26" cy="13" r="4" />
        <text class="node__code" x="26" y="35" text-anchor="middle">ST-02</text>
        <text class="node__tag" x="26" y="48" text-anchor="middle">冲压</text>
      </g>
      <g class="node" data-code="ST-03" data-state="待机" transform="translate(144,18)">
        <rect class="node__box" x="0" y="0" width="52" height="54" />
        <circle class="node__lamp" cx="26" cy="13" r="4" />
        <text class="node__code" x="26" y="35" text-anchor="middle">ST-03</text>
        <text class="node__tag" x="26" y="48" text-anchor="middle">换模</text>
      </g>
      <g class="node" data-code="ST-04" data-state="运行" transform="translate(210,18)">
        <rect class="node__box" x="0" y="0" width="52" height="54" />
        <circle class="node__lamp" cx="26" cy="13" r="4" />
        <text class="node__code" x="26" y="35" text-anchor="middle">ST-04</text>
        <text class="node__tag" x="26" y="48" text-anchor="middle">压型</text>
      </g>
      <g class="node" data-code="ST-05" data-state="故障" transform="translate(276,18)">
        <rect class="node__box" x="0" y="0" width="52" height="54" />
        <circle class="node__lamp" cx="26" cy="13" r="4" />
        <text class="node__code" x="26" y="35" text-anchor="middle">ST-05</text>
        <text class="node__tag" x="26" y="48" text-anchor="middle">液压</text>
      </g>
      <g class="node" data-code="ST-06" data-state="运行" transform="translate(342,18)">
        <rect class="node__box" x="0" y="0" width="52" height="54" />
        <circle class="node__lamp" cx="26" cy="13" r="4" />
        <text class="node__code" x="26" y="35" text-anchor="middle">ST-06</text>
        <text class="node__tag" x="26" y="48" text-anchor="middle">废料</text>
      </g>
      <g class="node" data-code="ST-07" data-state="待机" transform="translate(408,18)">
        <rect class="node__box" x="0" y="0" width="52" height="54" />
        <circle class="node__lamp" cx="26" cy="13" r="4" />
        <text class="node__code" x="26" y="35" text-anchor="middle">ST-07</text>
        <text class="node__tag" x="26" y="48" text-anchor="middle">检漏</text>
      </g>
      <g class="node" data-code="ST-08" data-state="运行" transform="translate(474,18)">
        <rect class="node__box" x="0" y="0" width="52" height="54" />
        <circle class="node__lamp" cx="26" cy="13" r="4" />
        <text class="node__code" x="26" y="35" text-anchor="middle">ST-08</text>
        <text class="node__tag" x="26" y="48" text-anchor="middle">码垛</text>
      </g>
      <line class="schem__rail" x1="12" y1="110" x2="526" y2="110" />
      <text class="schem__note" x="12" y="126">LINE-A 冲压段 · 上料至码垛 · 单位 mm</text>
    </svg>
  </section>

  <aside class="panel">
    <div class="panel__head">告警面板 <span id="alCount">04</span></div>
    <div class="hazard" aria-hidden="true"></div>
    <ul class="alarms" id="alList">
      <li class="al al--red" data-id="A-1182">
        <span class="al__tag">故障</span>
        <span class="al__msg">液压站油温超上限 88℃</span>
        <span class="al__time">08:42</span>
        <button class="al__ack" type="button">确认</button>
      </li>
      <li class="al al--red" data-id="A-1176">
        <span class="al__tag">故障</span>
        <span class="al__msg">压力机 B 主轴振动超限</span>
        <span class="al__time">08:17</span>
        <button class="al__ack" type="button">确认</button>
      </li>
      <li class="al al--amber" data-id="A-1170">
        <span class="al__tag">警告</span>
        <span class="al__msg">模具更换台待机超时 25min</span>
        <span class="al__time">07:51</span>
        <button class="al__ack" type="button">确认</button>
      </li>
      <li class="al al--amber" data-id="A-1163">
        <span class="al__tag">警告</span>
        <span class="al__msg">检漏工位耗材余量偏低</span>
        <span class="al__time">07:20</span>
        <button class="al__ack" type="button">确认</button>
      </li>
    </ul>
    <div class="panel__foot" id="alFoot">未处理告警 04 条</div>
  </aside>
</main>

<script src="./script.js"></script>
</body>
</html>`,
        css: `:root{
  --oil:#14161a;
  --oil-2:#1b1e24;
  --oil-3:#23272e;
  --line:#343a43;
  --line-2:#4c535e;
  --rivet:#5b626d;
  --ink:#e6e4dc;
  --ink-2:#a6a49c;
  --ink-3:#75736d;
  --hazard:#f2c200;
  --rust:#a2402a;
  --green:#4aa564;
  --amber:#d9a406;
  --red:#c0392b;
  --sans:-apple-system,"Segoe UI","PingFang SC","Microsoft YaHei",sans-serif;
  --mono:ui-monospace,"Cascadia Code",Consolas,monospace;
}
*{box-sizing:border-box}
body{
  margin:0;
  min-height:100vh;
  background:var(--oil);
  color:var(--ink);
  font-family:var(--sans);
  font-size:14px;
  line-height:1.6;
  -webkit-font-smoothing:antialiased;
}
.topbar{
  display:flex;
  align-items:center;
  gap:24px;
  height:52px;
  padding:0 20px;
  background:var(--oil-2);
  border-bottom:3px double var(--line);
}
.topbar__brand{font-family:var(--mono);font-size:13px;font-weight:700;letter-spacing:.12em}
.topbar__line{font-family:var(--mono);font-size:12px;letter-spacing:.1em;color:var(--ink-3)}
.topbar__right{margin-left:auto;display:flex;align-items:center;gap:16px}
.topbar__shift{font-size:12px;color:var(--ink-2)}
.topbar__clock{font-family:var(--mono);font-size:16px;font-weight:700;color:var(--hazard);letter-spacing:.06em}
.lamp{
  width:9px;
  height:9px;
  border-radius:50%;
  background:var(--ink-3);
  box-shadow:inset 0 0 0 1px rgba(0,0,0,.6);
  flex:none;
}
.lamp--green{background:var(--green);box-shadow:0 0 6px rgba(74,165,100,.6)}
.lamp--amber{background:var(--amber);box-shadow:0 0 6px rgba(217,164,6,.55)}
.lamp--red{background:var(--red);box-shadow:0 0 6px rgba(192,57,43,.6)}
.deck{
  display:grid;
  grid-template-columns:236px minmax(0,1fr) 282px;
  gap:14px;
  padding:14px;
  align-items:start;
}
.panel{
  background:var(--oil-2);
  border:3px double var(--line);
}
.panel__head{
  display:flex;
  align-items:center;
  justify-content:space-between;
  gap:12px;
  padding:10px 14px;
  background:var(--oil-3);
  border-bottom:1px solid var(--line);
  font-family:var(--mono);
  font-size:12px;
  letter-spacing:.14em;
  color:var(--ink-2);
}
.panel__head::before,.panel__head::after{
  content:"";
  width:5px;
  height:5px;
  border-radius:50%;
  background:var(--rivet);
  box-shadow:inset 0 0 0 1px rgba(0,0,0,.6);
  flex:none;
}
.panel__head span{font-family:var(--mono);color:var(--hazard);letter-spacing:.1em}
.panel__foot{
  padding:9px 14px;
  border-top:1px solid var(--line);
  font-family:var(--mono);
  font-size:11px;
  letter-spacing:.06em;
  color:var(--ink-3);
}
.stlist{list-style:none;margin:0;padding:0}
.st{
  display:grid;
  grid-template-columns:58px minmax(0,1fr) 10px;
  align-items:center;
  gap:10px;
  padding:11px 14px;
  border-bottom:1px solid var(--line);
  border-left:3px solid transparent;
  cursor:pointer;
  transition:background .14s ease,border-color .14s ease;
}
.st:hover{background:var(--oil-3)}
.st.is-on{background:var(--oil-3);border-left-color:var(--hazard)}
.st__code{font-family:var(--mono);font-size:12px;color:var(--ink-3);letter-spacing:.06em}
.st.is-on .st__code{color:var(--hazard)}
.st__name{font-size:13px;overflow:hidden;text-overflow:ellipsis;white-space:nowrap}
.line__head{
  display:flex;
  align-items:center;
  justify-content:space-between;
  gap:16px;
  padding:16px 18px 10px;
}
.line__title{margin:0;font-family:var(--mono);font-size:20px;font-weight:700;letter-spacing:.04em}
.line__badge{
  padding:4px 12px;
  font-family:var(--mono);
  font-size:12px;
  letter-spacing:.1em;
  color:#14161a;
  background:var(--ink-3);
}
.line__badge--green{background:var(--green);color:#0d1510}
.line__badge--amber{background:var(--amber);color:#1a1405}
.line__badge--red{background:var(--red);color:#f4ece9}
.readouts{
  display:grid;
  grid-template-columns:repeat(4,1fr);
  gap:1px;
  margin:0 18px;
  background:var(--line);
  border:1px solid var(--line);
}
.ro{
  display:flex;
  flex-direction:column;
  gap:4px;
  padding:12px 14px;
  background:var(--oil-2);
}
.ro__label{font-family:var(--mono);font-size:10px;letter-spacing:.16em;color:var(--ink-3)}
.ro__value{font-family:var(--mono);font-size:28px;font-weight:700;line-height:1;color:var(--ink)}
.ro__unit{font-family:var(--mono);font-size:10px;color:var(--ink-3)}
.gauge{
  display:flex;
  align-items:center;
  gap:12px;
  padding:16px 18px 4px;
}
.gauge__label{font-family:var(--mono);font-size:10px;letter-spacing:.16em;color:var(--ink-3);flex:none}
.gauge__track{
  position:relative;
  flex:1;
  height:14px;
  background:var(--oil-3);
  border:1px solid var(--line);
}
.gauge__fill{
  display:block;
  height:100%;
  width:88%;
  background:repeating-linear-gradient(90deg,var(--green) 0 10px,#3a8350 10px 14px);
}
.gauge__mark{position:absolute;top:-4px;bottom:-4px;width:2px;background:var(--hazard)}
.gauge__value{font-family:var(--mono);font-size:14px;font-weight:700;flex:none;min-width:44px;text-align:right}
.schem{width:100%;height:auto;display:block;padding:10px 18px 18px}
.schem__flow line{stroke:var(--line-2);stroke-width:1.5}
.schem__rail{stroke:var(--line-2);stroke-width:1;stroke-dasharray:4 6}
.schem__note{font-family:var(--mono);font-size:9px;fill:#75736d;letter-spacing:.08em}
.node__box{fill:#20242b;stroke:var(--line-2);stroke-width:1.5}
.node.is-on .node__box{fill:#2d3239;stroke:var(--hazard);stroke-width:2}
.node__lamp{fill:#75736d}
.node[data-state="运行"] .node__lamp{fill:var(--green)}
.node[data-state="待机"] .node__lamp{fill:var(--amber)}
.node[data-state="故障"] .node__lamp{fill:var(--red)}
.node__code{font-family:var(--mono);font-size:11px;fill:#e6e4dc}
.node__tag{font-family:var(--mono);font-size:9px;fill:#75736d}
.hazard{height:9px;background:repeating-linear-gradient(45deg,var(--hazard) 0 9px,#1b1e24 9px 18px)}
.alarms{list-style:none;margin:0;padding:0}
.al{
  display:grid;
  grid-template-columns:auto minmax(0,1fr) auto;
  gap:4px 10px;
  padding:12px 14px;
  border-bottom:1px solid var(--line);
  border-left:3px solid var(--ink-3);
}
.al--red{border-left-color:var(--red)}
.al--amber{border-left-color:var(--amber)}
.al.is-ack{opacity:.45;border-left-color:var(--line-2)}
.al__tag{
  font-family:var(--mono);
  font-size:10px;
  letter-spacing:.1em;
  color:#14161a;
  background:var(--amber);
  padding:1px 6px;
  height:18px;
}
.al--red .al__tag{background:var(--red);color:#f4ece9}
.al__msg{font-size:13px;line-height:1.5}
.al__time{font-family:var(--mono);font-size:11px;color:var(--ink-3)}
.al__ack{
  grid-column:1 / -1;
  justify-self:start;
  margin-top:4px;
  padding:4px 14px;
  font-family:var(--mono);
  font-size:11px;
  letter-spacing:.08em;
  color:var(--ink-2);
  background:transparent;
  border:1px solid var(--line-2);
  border-radius:2px;
  cursor:pointer;
}
.al__ack:hover:not(:disabled){color:var(--hazard);border-color:var(--hazard)}
.al__ack:disabled{cursor:default;color:var(--ink-3)}
@media (max-width:1080px){
  .deck{grid-template-columns:minmax(0,1fr)}
}`,
        js: `/* 工位切换、告警确认与时钟走字 */
(function () {
  var items = document.querySelectorAll('#stList .st');
  var nodes = document.querySelectorAll('.schem .node');
  var title = document.getElementById('stTitle');
  var state = document.getElementById('stState');
  var rate = document.getElementById('rate');
  var oee = document.getElementById('oee');
  var vib = document.getElementById('vib');
  var temp = document.getElementById('temp');
  var fill = document.getElementById('loadFill');
  var loadVal = document.getElementById('loadVal');

  function pad(value) {
    return value < 10 ? '0' + value : String(value);
  }

  function toneOf(kind) {
    if (kind === '运行') { return 'green'; }
    if (kind === '待机') { return 'amber'; }
    return 'red';
  }

  items.forEach(function (item) {
    item.addEventListener('click', function () {
      items.forEach(function (other) { other.classList.remove('is-on'); });
      item.classList.add('is-on');
      title.textContent = item.dataset.code + ' ' + item.dataset.name;
      state.textContent = item.dataset.state;
      state.className = 'line__badge line__badge--' + toneOf(item.dataset.state);
      rate.textContent = item.dataset.rate;
      oee.textContent = item.dataset.oee;
      vib.textContent = item.dataset.vib;
      temp.textContent = item.dataset.temp;
      fill.style.width = item.dataset.oee + '%';
      loadVal.textContent = Math.round(Number(item.dataset.oee)) + '%';
      nodes.forEach(function (node) {
        node.classList.toggle('is-on', node.dataset.code === item.dataset.code);
      });
    });
  });

  var acks = document.querySelectorAll('.al__ack');
  var alCount = document.getElementById('alCount');
  var alFoot = document.getElementById('alFoot');

  acks.forEach(function (btn) {
    btn.addEventListener('click', function () {
      btn.closest('.al').classList.add('is-ack');
      btn.textContent = '已确认';
      btn.disabled = true;
      var open = document.querySelectorAll('.al:not(.is-ack)').length;
      alCount.textContent = pad(open);
      alFoot.textContent = '未处理告警 ' + open + ' 条';
    });
  });

  var clock = document.getElementById('clock');
  function tick() {
    var now = new Date();
    clock.textContent = pad(now.getHours()) + ':' + pad(now.getMinutes()) + ':' + pad(now.getSeconds());
  }
  setInterval(tick, 1000);
  tick();
})();`
      }
    },
    {
      id: 'ui_industrial_page_2',
      name: '工业 · 备件目录',
      description: '备件目录页：尺寸与材质下拉筛选、编号检索、库存状态标签与规格参数表，筛选后实时统计命中条数。',
      category: 'page',
      subCategoryId: 'sc_p_catalog',
      tags: ['industrial', 'page', 'catalog', 'spares'],
      files: {
        html: `<!DOCTYPE html>
<html lang="zh-CN">
<head>
<meta charset="UTF-8" />
<meta name="viewport" content="width=device-width, initial-scale=1.0" />
<title>备件目录 · Industrial</title>
<link rel="stylesheet" href="./style.css" />
</head>
<body>
<header class="bar">
  <span class="bar__brand">备件目录 / SPARES</span>
  <span class="bar__right">
    <span class="bar__rev">REV.C · 2026-12</span>
    <button class="bar__btn" type="button" id="export">导出清单</button>
  </span>
</header>

<main class="wrap">
  <section class="filter">
    <div class="filter__field">
      <label class="filter__label" for="fSize">尺寸</label>
      <select class="select" id="fSize">
        <option value="all">全部尺寸</option>
        <option value="M8">M8</option>
        <option value="M12">M12</option>
        <option value="M16">M16</option>
        <option value="M24">M24</option>
      </select>
    </div>
    <div class="filter__field">
      <label class="filter__label" for="fMat">材质</label>
      <select class="select" id="fMat">
        <option value="all">全部材质</option>
        <option value="45钢">45 钢</option>
        <option value="不锈钢">不锈钢</option>
        <option value="合金钢">合金钢</option>
        <option value="尼龙">尼龙</option>
        <option value="铜">紫铜</option>
      </select>
    </div>
    <div class="filter__field filter__field--grow">
      <label class="filter__label" for="q">检索</label>
      <input class="input" id="q" type="search" placeholder="物料号或名称" autocomplete="off" />
    </div>
    <button class="filter__reset" id="reset" type="button">重置条件</button>
  </section>

  <section class="sheet">
    <header class="sheet__head">
      <span class="sheet__title">备件明细</span>
      <span class="sheet__count" id="count">12 / 12</span>
    </header>
    <div class="sheet__body">
      <table class="tbl">
        <thead>
          <tr>
            <th scope="col">物料号</th>
            <th scope="col">名称</th>
            <th scope="col">规格</th>
            <th scope="col">材质</th>
            <th scope="col">单位</th>
            <th scope="col" class="num">库存</th>
            <th scope="col">状态</th>
            <th scope="col" class="num">单价</th>
          </tr>
        </thead>
        <tbody id="tbody">
          <tr data-size="M12" data-mat="45钢" data-key="CP-2101 深沟球轴承">
            <th scope="row">CP-2101</th>
            <td>深沟球轴承</td>
            <td>6205-2RS / 内径 25mm</td>
            <td>45钢</td>
            <td>件</td>
            <td class="num">128</td>
            <td><span class="tag tag--ok">充足</span></td>
            <td class="num">36.00</td>
          </tr>
          <tr data-size="M16" data-mat="不锈钢" data-key="CP-2104 法兰螺栓">
            <th scope="row">CP-2104</th>
            <td>法兰螺栓</td>
            <td>M16×45 / 8.8 级</td>
            <td>不锈钢</td>
            <td>件</td>
            <td class="num">46</td>
            <td><span class="tag tag--low">低库存</span></td>
            <td class="num">2.40</td>
          </tr>
          <tr data-size="M12" data-mat="尼龙" data-key="CP-2112 尼龙垫片">
            <th scope="row">CP-2112</th>
            <td>尼龙垫片</td>
            <td>M12 / 厚度 2mm</td>
            <td>尼龙</td>
            <td>件</td>
            <td class="num">620</td>
            <td><span class="tag tag--ok">充足</span></td>
            <td class="num">0.85</td>
          </tr>
          <tr data-size="M24" data-mat="合金钢" data-key="HY-3301 液压油管">
            <th scope="row">HY-3301</th>
            <td>液压油管</td>
            <td>M24×900 / 四层钢丝</td>
            <td>合金钢</td>
            <td>根</td>
            <td class="num">0</td>
            <td><span class="tag tag--out">缺货</span></td>
            <td class="num">186.00</td>
          </tr>
          <tr data-size="M16" data-mat="45钢" data-key="HY-3305 密封圈组">
            <th scope="row">HY-3305</th>
            <td>密封圈组</td>
            <td>M16 / 丁腈橡胶</td>
            <td>45钢</td>
            <td>套</td>
            <td class="num">18</td>
            <td><span class="tag tag--ok">充足</span></td>
            <td class="num">24.50</td>
          </tr>
          <tr data-size="M8" data-mat="不锈钢" data-key="EL-4410 接近开关">
            <th scope="row">EL-4410</th>
            <td>接近开关</td>
            <td>M8 / 感应 4mm / NPN</td>
            <td>不锈钢</td>
            <td>只</td>
            <td class="num">7</td>
            <td><span class="tag tag--low">低库存</span></td>
            <td class="num">148.00</td>
          </tr>
          <tr data-size="M12" data-mat="铜" data-key="EL-4418 接线端子">
            <th scope="row">EL-4418</th>
            <td>接线端子</td>
            <td>M12 / 铜镀锡</td>
            <td>紫铜</td>
            <td>只</td>
            <td class="num">940</td>
            <td><span class="tag tag--ok">充足</span></td>
            <td class="num">1.20</td>
          </tr>
          <tr data-size="M24" data-mat="45钢" data-key="MT-5502 传动皮带">
            <th scope="row">MT-5502</th>
            <td>传动皮带</td>
            <td>M24 槽 / 长 1800mm</td>
            <td>45钢</td>
            <td>条</td>
            <td class="num">0</td>
            <td><span class="tag tag--way">在途</span></td>
            <td class="num">96.00</td>
          </tr>
          <tr data-size="M8" data-mat="合金钢" data-key="MT-5509 平键">
            <th scope="row">MT-5509</th>
            <td>平键</td>
            <td>M8×7 / 长度 40mm</td>
            <td>合金钢</td>
            <td>件</td>
            <td class="num">260</td>
            <td><span class="tag tag--ok">充足</span></td>
            <td class="num">4.60</td>
          </tr>
          <tr data-size="M16" data-mat="尼龙" data-key="PK-6604 电缆扎带">
            <th scope="row">PK-6604</th>
            <td>电缆扎带</td>
            <td>M16 宽 / 长 300mm</td>
            <td>尼龙</td>
            <td>包</td>
            <td class="num">12</td>
            <td><span class="tag tag--low">低库存</span></td>
            <td class="num">18.30</td>
          </tr>
          <tr data-size="M12" data-mat="45钢" data-key="PK-6610 联轴器">
            <th scope="row">PK-6610</th>
            <td>弹性联轴器</td>
            <td>M12 / 梅花型 / 扭矩 45N·m</td>
            <td>45钢</td>
            <td>只</td>
            <td class="num">36</td>
            <td><span class="tag tag--ok">充足</span></td>
            <td class="num">212.00</td>
          </tr>
          <tr data-size="M24" data-mat="不锈钢" data-key="FL-7703 过滤网芯">
            <th scope="row">FL-7703</th>
            <td>过滤网芯</td>
            <td>M24 / 80 目 / 不锈钢</td>
            <td>不锈钢</td>
            <td>只</td>
            <td class="num">0</td>
            <td><span class="tag tag--out">缺货</span></td>
            <td class="num">74.50</td>
          </tr>
        </tbody>
      </table>
      <p class="empty" id="empty" hidden>没有符合条件的备件，请调整筛选条件。</p>
    </div>
    <footer class="sheet__foot">
      <span>单价单位：人民币元 / 含税</span>
      <span id="exportNote">导出 12 条</span>
    </footer>
  </section>
</main>

<script src="./script.js"></script>
</body>
</html>`,
        css: `:root{
  --concrete:#d3d0c7;
  --surface:#e6e3da;
  --panel:#dbd8ce;
  --line:#a9a59a;
  --line-2:#8b877d;
  --ink:#191b1f;
  --ink-2:#4c4f55;
  --ink-3:#7d7a72;
  --hazard:#e8b400;
  --rust:#9c3f28;
  --green:#2f7d45;
  --amber:#b07f05;
  --red:#a83224;
  --sans:-apple-system,"Segoe UI","PingFang SC","Microsoft YaHei",sans-serif;
  --mono:ui-monospace,"Cascadia Code",Consolas,monospace;
}
*{box-sizing:border-box}
body{
  margin:0;
  min-height:100vh;
  background:
    repeating-linear-gradient(0deg,rgba(0,0,0,.045) 0 1px,transparent 1px 26px),
    repeating-linear-gradient(90deg,rgba(0,0,0,.045) 0 1px,transparent 1px 26px),
    var(--concrete);
  color:var(--ink);
  font-family:var(--sans);
  font-size:14px;
  line-height:1.6;
  -webkit-font-smoothing:antialiased;
}
.bar{
  display:flex;
  align-items:center;
  justify-content:space-between;
  height:54px;
  padding:0 24px;
  background:var(--ink);
  border-bottom:4px solid var(--hazard);
}
.bar__brand{font-family:var(--mono);font-size:14px;font-weight:700;letter-spacing:.14em;color:var(--hazard)}
.bar__right{display:flex;align-items:center;gap:16px}
.bar__rev{font-family:var(--mono);font-size:12px;color:#8d8a82;letter-spacing:.08em}
.bar__btn{
  padding:7px 18px;
  font-family:var(--mono);
  font-size:12px;
  font-weight:700;
  letter-spacing:.1em;
  color:var(--ink);
  background:var(--hazard);
  border:1px solid #8a6a00;
  border-radius:2px;
  cursor:pointer;
}
.bar__btn:hover{background:#f5c81c}
.wrap{max-width:1180px;margin:0 auto;padding:22px 24px 64px}
.filter{
  display:flex;
  flex-wrap:wrap;
  align-items:flex-end;
  gap:14px;
  padding:16px 18px;
  background:var(--panel);
  border:3px double var(--line-2);
}
.filter__field{display:flex;flex-direction:column;gap:6px}
.filter__field--grow{flex:1;min-width:200px}
.filter__label{font-family:var(--mono);font-size:10px;letter-spacing:.16em;color:var(--ink-3)}
.select,.input{
  height:34px;
  padding:0 10px;
  font-family:var(--mono);
  font-size:13px;
  color:var(--ink);
  background:var(--surface);
  border:1px solid var(--line-2);
  border-radius:2px;
  outline:none;
}
.input{font-family:var(--sans);width:100%}
.select:focus,.input:focus{border-color:var(--ink);box-shadow:inset 0 0 0 1px var(--ink)}
.filter__reset{
  height:34px;
  padding:0 16px;
  font-family:var(--mono);
  font-size:12px;
  letter-spacing:.08em;
  color:var(--ink-2);
  background:transparent;
  border:1px solid var(--line-2);
  border-radius:2px;
  cursor:pointer;
}
.filter__reset:hover{color:var(--ink);border-color:var(--ink);background:var(--surface)}
.sheet{margin-top:18px;background:var(--panel);border:3px double var(--line-2)}
.sheet__head{
  display:flex;
  align-items:center;
  justify-content:space-between;
  padding:11px 18px;
  background:var(--ink);
}
.sheet__title{font-family:var(--mono);font-size:12px;letter-spacing:.16em;color:var(--hazard)}
.sheet__count{font-family:var(--mono);font-size:12px;color:#a7a49c}
.sheet__body{padding:0 18px}
.tbl{width:100%;border-collapse:collapse;font-size:13px}
.tbl th,.tbl td{padding:11px 10px;text-align:left;border-bottom:1px solid var(--line)}
.tbl thead th{
  font-family:var(--mono);
  font-size:10px;
  font-weight:700;
  letter-spacing:.14em;
  color:var(--ink-3);
  background:var(--surface);
  border-bottom:2px solid var(--line-2);
}
.tbl tbody th{font-family:var(--mono);font-weight:700;font-size:12px;letter-spacing:.04em}
.tbl tbody tr:hover{background:var(--surface)}
.tbl tbody tr.is-out{display:none}
.tbl .num{text-align:right;font-family:var(--mono)}
.tag{
  display:inline-block;
  padding:2px 8px;
  font-family:var(--mono);
  font-size:10px;
  letter-spacing:.1em;
  color:var(--surface);
  border-radius:2px;
}
.tag--ok{background:var(--green)}
.tag--low{background:var(--amber)}
.tag--out{background:var(--red)}
.tag--way{background:var(--ink-2)}
.empty{
  margin:0;
  padding:44px 18px;
  text-align:center;
  font-family:var(--mono);
  font-size:13px;
  color:var(--ink-3);
  border-bottom:1px solid var(--line);
}
.sheet__foot{
  display:flex;
  align-items:center;
  justify-content:space-between;
  gap:16px;
  padding:10px 18px;
  font-family:var(--mono);
  font-size:11px;
  color:var(--ink-3);
  border-top:2px solid var(--line-2);
}
@media (max-width:860px){
  .wrap{padding:16px 14px 48px}
  .tbl th:nth-child(4),.tbl td:nth-child(4),.tbl th:nth-child(5),.tbl td:nth-child(5){display:none}
}`,
        js: `/* 备件目录筛选：下拉 + 关键字 + 命中计数 */
(function () {
  var rows = Array.prototype.slice.call(document.querySelectorAll('#tbody tr'));
  var sizeSel = document.getElementById('fSize');
  var matSel = document.getElementById('fMat');
  var search = document.getElementById('q');
  var count = document.getElementById('count');
  var empty = document.getElementById('empty');
  var exportNote = document.getElementById('exportNote');
  var total = rows.length;

  function apply() {
    var size = sizeSel.value;
    var mat = matSel.value;
    var key = search.value.trim().toLowerCase();
    var hit = 0;

    rows.forEach(function (row) {
      var okSize = size === 'all' || row.dataset.size === size;
      var okMat = mat === 'all' || row.dataset.mat === mat;
      var okKey = !key || row.dataset.key.toLowerCase().indexOf(key) > -1;
      var show = okSize && okMat && okKey;
      row.classList.toggle('is-out', !show);
      if (show) { hit += 1; }
    });

    count.textContent = hit + ' / ' + total;
    exportNote.textContent = '导出 ' + hit + ' 条';
    empty.hidden = hit > 0;
  }

  sizeSel.addEventListener('change', apply);
  matSel.addEventListener('change', apply);
  search.addEventListener('input', apply);

  document.getElementById('reset').addEventListener('click', function () {
    sizeSel.value = 'all';
    matSel.value = 'all';
    search.value = '';
    apply();
  });

  document.getElementById('export').addEventListener('click', function () {
    var btn = this;
    btn.textContent = '已导出';
    setTimeout(function () { btn.textContent = '导出清单'; }, 1500);
  });

  apply();
})();`
      }
    },
    {
      id: 'ui_industrial_page_3',
      name: '工业 · 维护手册',
      description: '设备维护手册页：编号条款、注意事项警示块、参数规格表与带尺寸标注的技术插图，支持按章节跳转。',
      category: 'page',
      subCategoryId: 'sc_p_content',
      tags: ['industrial', 'page', 'manual', 'blueprint'],
      files: {
        html: `<!DOCTYPE html>
<html lang="zh-CN">
<head>
<meta charset="UTF-8" />
<meta name="viewport" content="width=device-width, initial-scale=1.0" />
<title>维护手册 · Industrial</title>
<link rel="stylesheet" href="./style.css" />
</head>
<body>
<header class="head">
  <span class="head__code">MT-2024-017</span>
  <span class="head__title">液压启闭机 · 维护保养手册</span>
  <span class="head__rev">REV. B / 2026-11</span>
</header>

<main class="sheet">
  <aside class="toc">
    <span class="toc__label">章节</span>
    <ol class="toc__list">
      <li><a class="is-on" href="#c1">1 安全须知</a></li>
      <li><a href="#c2">2 周期保养</a></li>
      <li><a href="#c3">3 故障诊断</a></li>
      <li><a href="#c4">4 技术参数</a></li>
    </ol>
    <div class="toc__meta">
      <span>机型 HYC-320</span>
      <span>适用吨位 32 t</span>
    </div>
  </aside>

  <article class="doc">
    <section class="clause" id="c1">
      <div class="clause__no">01</div>
      <div class="clause__body">
        <h2 class="clause__title">安全须知</h2>
        <p class="clause__text">
          本机为高压液压驱动设备。检修前必须切断主电源并泄压，确认蓄能器已完全释放后
          方可拆解管路。任何带压拆装都可能造成液压油喷射伤人或部件飞出。
        </p>
        <div class="alert">
          <svg class="alert__icon" viewBox="0 0 24 24" aria-hidden="true">
            <path d="M12 3 22.5 20.5H1.5z" />
            <path d="M12 9v5" />
            <path d="M12 17.2h.01" />
          </svg>
          <div class="alert__text">
            <strong class="alert__title">警告</strong>
            <p>严禁在吊载状态下检修液压缸。必须先放置安全垫并卸载全部载荷。</p>
          </div>
        </div>
        <ul class="notes">
          <li><span class="notes__no">1.1</span>作业人员须佩戴安全帽、护目镜与耐油手套。</li>
          <li><span class="notes__no">1.2</span>每周检查液压油位，油面应位于油标上下限之间。</li>
          <li><span class="notes__no">1.3</span>液压油每 2000 工作小时或 12 个月更换一次。</li>
        </ul>
      </div>
    </section>

    <section class="clause" id="c2">
      <div class="clause__no">02</div>
      <div class="clause__body">
        <h2 class="clause__title">周期保养</h2>
        <p class="clause__text">
          下表列出各保养周期对应的作业项目与判定标准，超过周期未保养时系统将输出提示。
        </p>
        <table class="spec">
          <thead>
            <tr>
              <th scope="col">周期</th>
              <th scope="col">作业项目</th>
              <th scope="col">判定标准</th>
              <th scope="col">用量</th>
            </tr>
          </thead>
          <tbody>
            <tr><td class="mono">日</td><td>检查油位、油管接头</td><td>无渗漏，油位在标线内</td><td class="mono">—</td></tr>
            <tr><td class="mono">周</td><td>润滑铰点、清洁滤芯</td><td>回油畅通，滤芯洁净</td><td class="mono">0.2 kg</td></tr>
            <tr><td class="mono">月</td><td>紧固螺栓、检查磨损</td><td>扭矩 180 N·m 无松动</td><td class="mono">—</td></tr>
            <tr><td class="mono">年</td><td>更换液压油、拆检密封</td><td>油品清洁度 ≤ 18/14</td><td class="mono">120 L</td></tr>
          </tbody>
        </table>
      </div>
    </section>

    <section class="clause" id="c3">
      <div class="clause__no">03</div>
      <div class="clause__body">
        <h2 class="clause__title">故障诊断</h2>
        <p class="clause__text">
          依据现象对照下表定位故障点。液压缸结构与关键尺寸见下方插图，拆检前请核对磨损余量。
        </p>
        <figure class="fig">
          <svg class="fig__draw" viewBox="0 0 460 220" aria-label="液压缸结构剖视图与尺寸标注">
            <defs>
              <pattern id="hatch" width="8" height="8" patternTransform="rotate(45)" patternUnits="userSpaceOnUse">
                <line x1="0" y1="0" x2="0" y2="8" stroke="#9a968c" stroke-width="1" />
              </pattern>
            </defs>
            <rect class="fig__part" x="60" y="70" width="300" height="80" />
            <rect class="fig__part fig__part--hatch" x="60" y="70" width="40" height="80" />
            <rect class="fig__part fig__part--hatch" x="320" y="70" width="40" height="80" />
            <rect class="fig__rod" x="380" y="102" width="60" height="16" />
            <rect class="fig__piston" x="250" y="88" width="22" height="44" />
            <line class="fig__center" x1="20" y1="110" x2="440" y2="110" />
            <g class="fig__dim">
              <line x1="60" y1="186" x2="360" y2="186" />
              <line x1="60" y1="178" x2="60" y2="194" />
              <line x1="360" y1="178" x2="360" y2="194" />
              <text x="210" y="180" text-anchor="middle">300</text>
            </g>
            <g class="fig__dim">
              <line x1="418" y1="70" x2="418" y2="150" />
              <line x1="410" y1="70" x2="426" y2="70" />
              <line x1="410" y1="150" x2="426" y2="150" />
              <text x="428" y="116" text-anchor="middle">Ø80</text>
            </g>
            <text class="fig__lead" x="24" y="60">缸体</text>
            <text class="fig__lead" x="392" y="196">活塞杆</text>
            <text class="fig__lead" x="236" y="212">密封组件</text>
          </svg>
          <figcaption class="fig__cap">图 2-1 液压缸剖视结构与关键尺寸（单位 mm）</figcaption>
        </figure>
      </div>
    </section>

    <section class="clause" id="c4">
      <div class="clause__no">04</div>
      <div class="clause__body">
        <h2 class="clause__title">技术参数</h2>
        <table class="spec spec--wide">
          <thead>
            <tr>
              <th scope="col">参数</th>
              <th scope="col">型号 HYC-320</th>
              <th scope="col">型号 HYC-500</th>
            </tr>
          </thead>
          <tbody>
            <tr><td>额定起重量</td><td class="mono">32 t</td><td class="mono">50 t</td></tr>
            <tr><td>最大工作压力</td><td class="mono">25 MPa</td><td class="mono">25 MPa</td></tr>
            <tr><td>行程</td><td class="mono">800 mm</td><td class="mono">1000 mm</td></tr>
            <tr><td>油缸内径</td><td class="mono">Ø140 mm</td><td class="mono">Ø180 mm</td></tr>
            <tr><td>系统流量</td><td class="mono">120 L/min</td><td class="mono">160 L/min</td></tr>
          </tbody>
        </table>
      </div>
    </section>
  </article>
</main>

<script src="./script.js"></script>
</body>
</html>`,
        css: `:root{
  --paper:#e9e7e0;
  --surface:#f4f2ec;
  --panel:#dcd9d0;
  --line:#b4b0a6;
  --line-2:#8f8b81;
  --ink:#1c1e22;
  --ink-2:#4a4d54;
  --ink-3:#7d7a72;
  --hazard:#e0ac00;
  --hazard-bg:#f6e9c2;
  --rust:#9c3f28;
  --green:#2f7d45;
  --sans:-apple-system,"Segoe UI","PingFang SC","Microsoft YaHei",sans-serif;
  --mono:ui-monospace,"Cascadia Code",Consolas,monospace;
}
*{box-sizing:border-box}
body{
  margin:0;
  min-height:100vh;
  background:
    repeating-linear-gradient(0deg,rgba(0,0,0,.04) 0 1px,transparent 1px 24px),
    repeating-linear-gradient(90deg,rgba(0,0,0,.04) 0 1px,transparent 1px 24px),
    var(--paper);
  color:var(--ink);
  font-family:var(--sans);
  font-size:15px;
  line-height:1.85;
  -webkit-font-smoothing:antialiased;
}
.head{
  display:flex;
  align-items:baseline;
  gap:20px;
  flex-wrap:wrap;
  padding:14px 28px;
  background:var(--ink);
  border-bottom:4px solid var(--hazard);
}
.head__code{font-family:var(--mono);font-size:12px;letter-spacing:.14em;color:var(--hazard)}
.head__title{font-size:16px;font-weight:700;letter-spacing:.02em}
.head__rev{margin-left:auto;font-family:var(--mono);font-size:12px;color:#8f8c85;letter-spacing:.1em}
.sheet{
  display:grid;
  grid-template-columns:210px minmax(0,1fr);
  gap:36px;
  max-width:1080px;
  margin:0 auto;
  padding:36px 28px 88px;
}
.toc{position:sticky;top:28px;align-self:start}
.toc__label{
  display:block;
  padding-bottom:8px;
  border-bottom:2px solid var(--ink);
  font-family:var(--mono);
  font-size:11px;
  letter-spacing:.2em;
  color:var(--ink-3);
}
.toc__list{list-style:none;margin:14px 0 0;padding:0;counter-reset:toc}
.toc__list li{counter-increment:toc;border-left:2px solid var(--line)}
.toc__list a{
  display:block;
  padding:8px 12px;
  font-size:13px;
  color:var(--ink-2);
  text-decoration:none;
  transition:background .15s ease,color .15s ease;
}
.toc__list a::before{content:"0" counter(toc);margin-right:8px;font-family:var(--mono);font-size:11px;color:var(--ink-3)}
.toc__list a:hover{background:var(--panel);color:var(--ink)}
.toc__list a.is-on{background:var(--ink);color:var(--hazard);font-weight:600}
.toc__list a.is-on::before{color:var(--hazard)}
.toc__meta{
  margin-top:22px;
  padding-top:14px;
  border-top:1px solid var(--line);
  display:flex;
  flex-direction:column;
  gap:4px;
  font-family:var(--mono);
  font-size:11px;
  color:var(--ink-3);
}
.clause{display:grid;grid-template-columns:52px minmax(0,1fr);gap:22px;padding-bottom:40px;margin-bottom:40px;border-bottom:2px solid var(--line)}
.clause:last-child{border-bottom:0;margin-bottom:0;padding-bottom:0}
.clause__no{
  font-family:var(--mono);
  font-size:34px;
  font-weight:700;
  line-height:1;
  color:var(--line-2);
  border-right:2px solid var(--line);
  padding-top:2px;
}
.clause__body{min-width:0}
.clause__title{margin:0 0 14px;font-size:23px;font-weight:700;letter-spacing:.01em}
.clause__text{margin:0 0 20px;color:var(--ink-2);max-width:70ch}
.alert{
  display:flex;
  gap:14px;
  padding:16px 18px;
  margin-bottom:22px;
  background:var(--hazard-bg);
  border:2px solid var(--hazard);
  border-left-width:8px;
}
.alert__icon{width:28px;height:28px;flex:none;fill:none;stroke:var(--rust);stroke-width:1.6;stroke-linecap:round;stroke-linejoin:round}
.alert__title{display:block;font-family:var(--mono);font-size:12px;letter-spacing:.18em;color:var(--rust);margin-bottom:4px}
.alert__text p{margin:0;font-size:14px;color:var(--ink);line-height:1.7}
.notes{list-style:none;margin:0;padding:0}
.notes li{
  display:grid;
  grid-template-columns:44px minmax(0,1fr);
  gap:14px;
  padding:10px 0;
  border-bottom:1px solid var(--line);
  font-size:14px;
  color:var(--ink-2);
}
.notes li:last-child{border-bottom:0}
.notes__no{font-family:var(--mono);font-size:12px;color:var(--ink-3);letter-spacing:.06em}
.spec{width:100%;border-collapse:collapse;font-size:13px}
.spec th,.spec td{padding:10px 12px;text-align:left;border:1px solid var(--line)}
.spec thead th{
  font-family:var(--mono);
  font-size:10px;
  font-weight:700;
  letter-spacing:.14em;
  color:var(--ink-2);
  background:var(--panel);
  border-bottom:2px solid var(--line-2);
}
.spec tbody th{font-family:var(--mono);font-weight:700;font-size:12px;background:var(--surface);white-space:nowrap}
.spec tbody tr:nth-child(even) td{background:rgba(255,255,255,.4)}
.spec .mono{font-family:var(--mono);white-space:nowrap}
.spec--wide td{font-family:var(--mono)}
.fig{margin:22px 0 0;padding:20px;background:var(--surface);border:3px double var(--line-2)}
.fig__draw{width:100%;max-width:520px;height:auto;display:block}
.fig__part{fill:var(--panel);stroke:var(--ink);stroke-width:1.6}
.fig__part--hatch{fill:url(#hatch)}
.fig__rod{fill:#b9b5aa;stroke:var(--ink);stroke-width:1.6}
.fig__piston{fill:var(--ink);opacity:.72}
.fig__center{stroke:var(--line-2);stroke-width:1;stroke-dasharray:10 4 2 4}
.fig__dim line{stroke:var(--rust);stroke-width:1}
.fig__dim text{font-family:var(--mono);font-size:11px;fill:var(--rust)}
.fig__lead{font-family:var(--mono);font-size:11px;fill:var(--ink-2)}
.fig__cap{margin:16px 0 0;padding-top:12px;border-top:1px solid var(--line);font-family:var(--mono);font-size:11px;color:var(--ink-3);letter-spacing:.04em}
@media (max-width:820px){
  .sheet{grid-template-columns:minmax(0,1fr);gap:24px;padding:24px 16px 60px}
  .toc{position:static}
  .clause{grid-template-columns:minmax(0,1fr);gap:8px}
  .clause__no{border-right:0;padding-bottom:6px}
}`,
        js: `/* 手册章节跳转高亮 */
(function () {
  var links = Array.prototype.slice.call(document.querySelectorAll('.toc__list a'));
  var clauses = Array.prototype.slice.call(document.querySelectorAll('.clause'));

  function sync() {
    var current = clauses[0];
    clauses.forEach(function (clause) {
      if (clause.getBoundingClientRect().top <= 160) { current = clause; }
    });
    links.forEach(function (link) {
      link.classList.toggle('is-on', current && link.getAttribute('href') === '#' + current.id);
    });
  }

  links.forEach(function (link) {
    link.addEventListener('click', function () {
      links.forEach(function (other) { other.classList.remove('is-on'); });
      link.classList.add('is-on');
    });
  });

  window.addEventListener('scroll', sync, { passive: true });
  sync();
})();`
      }
    },
    {
      id: 'ui_industrial_page_4',
      name: '工业 · 巡检工单',
      description: '设备巡检工单页：检查项清单逐条判定合格或异常、现场照片位、签名板与提交按钮，缺项时给出提示。',
      category: 'page',
      subCategoryId: 'sc_p_form',
      tags: ['industrial', 'page', 'inspection', 'workorder'],
      files: {
        html: `<!DOCTYPE html>
<html lang="zh-CN">
<head>
<meta charset="UTF-8" />
<meta name="viewport" content="width=device-width, initial-scale=1.0" />
<title>巡检工单 · Industrial</title>
<link rel="stylesheet" href="./style.css" />
</head>
<body>
<header class="head">
  <span class="head__brand">设备巡检工单</span>
  <span class="head__id">WI-2026-0418</span>
  <span class="head__right">机台 HB-03 / 夜班</span>
</header>

<main class="wrap">
  <section class="panel">
    <div class="panel__head">检查项清单 <span id="progress">0 / 6 已检</span></div>
    <ul class="checks" id="checks">
      <li class="check" data-no="01">
        <span class="check__no">01</span>
        <span class="check__text">液压油位在标线范围内，油箱无渗漏</span>
        <span class="check__judge">
          <button class="judge judge--ok" type="button">合格</button>
          <button class="judge judge--ng" type="button">异常</button>
        </span>
      </li>
      <li class="check" data-no="02">
        <span class="check__no">02</span>
        <span class="check__text">皮带张紧度合格，无打滑与异常磨损</span>
        <span class="check__judge">
          <button class="judge judge--ok" type="button">合格</button>
          <button class="judge judge--ng" type="button">异常</button>
        </span>
      </li>
      <li class="check" data-no="03">
        <span class="check__no">03</span>
        <span class="check__text">急停按钮回弹正常，动作可靠</span>
        <span class="check__judge">
          <button class="judge judge--ok" type="button">合格</button>
          <button class="judge judge--ng" type="button">异常</button>
        </span>
      </li>
      <li class="check" data-no="04">
        <span class="check__no">04</span>
        <span class="check__text">防护门联锁有效，开门时机台停机</span>
        <span class="check__judge">
          <button class="judge judge--ok" type="button">合格</button>
          <button class="judge judge--ng" type="button">异常</button>
        </span>
      </li>
      <li class="check" data-no="05">
        <span class="check__no">05</span>
        <span class="check__text">各紧固件无松动，底脚地脚螺栓齐全</span>
        <span class="check__judge">
          <button class="judge judge--ok" type="button">合格</button>
          <button class="judge judge--ng" type="button">异常</button>
        </span>
      </li>
      <li class="check" data-no="06">
        <span class="check__no">06</span>
        <span class="check__text">现场噪声与温升在允许范围内</span>
        <span class="check__judge">
          <button class="judge judge--ok" type="button">合格</button>
          <button class="judge judge--ng" type="button">异常</button>
        </span>
      </li>
    </ul>
  </section>

  <section class="panel">
    <div class="panel__head">现场照片 <span id="shotCount">0 / 2</span></div>
    <div class="shots">
      <button class="shot" type="button" data-slot="0">
        <span class="shot__ph" aria-hidden="true">
          <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M3 7h4l2-2h6l2 2h4v12H3z" /><circle cx="12" cy="13" r="3.4" /></svg>
        </span>
        <span class="shot__label">照片位 1</span>
      </button>
      <button class="shot" type="button" data-slot="1">
        <span class="shot__ph" aria-hidden="true">
          <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M3 7h4l2-2h6l2 2h4v12H3z" /><circle cx="12" cy="13" r="3.4" /></svg>
        </span>
        <span class="shot__label">照片位 2</span>
      </button>
    </div>
  </section>

  <section class="panel">
    <div class="panel__head">复核与提交</div>
    <div class="sign">
      <canvas class="sign__pad" id="pad" width="520" height="150" aria-label="签名板"></canvas>
      <div class="sign__side">
        <button class="btn btn--ghost" type="button" id="clear">清除签名</button>
        <p class="sign__state" id="signState">未签名</p>
        <label class="field">
          <span class="field__label">复核人</span>
          <input class="field__input" id="reviewer" type="text" placeholder="输入复核人姓名" />
        </label>
      </div>
    </div>
    <p class="note" id="note">请完成全部检查项判定并签名后提交。</p>
    <button class="btn btn--solid" type="button" id="submit">提交工单</button>
  </section>
</main>

<script src="./script.js"></script>
</body>
</html>`,
        css: `:root{
  --oil:#15171b;
  --oil-2:#1d2025;
  --oil-3:#262a31;
  --line:#363b43;
  --line-2:#525963;
  --rivet:#666d78;
  --ink:#e9e7df;
  --ink-2:#a8a59d;
  --ink-3:#78756f;
  --hazard:#f2c200;
  --rust:#a2402a;
  --green:#4aa564;
  --amber:#d9a406;
  --red:#c0392b;
  --sans:-apple-system,"Segoe UI","PingFang SC","Microsoft YaHei",sans-serif;
  --mono:ui-monospace,"Cascadia Code",Consolas,monospace;
}
*{box-sizing:border-box}
body{
  margin:0;
  min-height:100vh;
  background:
    repeating-linear-gradient(90deg,rgba(255,255,255,.022) 0 1px,transparent 1px 30px),
    var(--oil);
  color:var(--ink);
  font-family:var(--sans);
  font-size:14px;
  line-height:1.6;
  -webkit-font-smoothing:antialiased;
}
.head{
  display:flex;
  align-items:center;
  gap:20px;
  height:56px;
  padding:0 24px;
  background:var(--oil-2);
  border-bottom:3px double var(--line);
}
.head__brand{font-size:15px;font-weight:700;letter-spacing:.06em}
.head__id{font-family:var(--mono);font-size:12px;letter-spacing:.12em;color:var(--hazard)}
.head__right{margin-left:auto;font-family:var(--mono);font-size:12px;color:var(--ink-3)}
.wrap{max-width:900px;margin:0 auto;padding:22px 20px 72px;display:flex;flex-direction:column;gap:18px}
.panel{background:var(--oil-2);border:3px double var(--line)}
.panel__head{
  display:flex;
  align-items:center;
  justify-content:space-between;
  gap:12px;
  padding:11px 16px;
  background:var(--oil-3);
  border-bottom:1px solid var(--line);
  font-family:var(--mono);
  font-size:12px;
  letter-spacing:.16em;
  color:var(--ink-2);
}
.panel__head::before,.panel__head::after{
  content:"";
  width:5px;
  height:5px;
  border-radius:50%;
  background:var(--rivet);
  box-shadow:inset 0 0 0 1px rgba(0,0,0,.6);
  flex:none;
}
.panel__head span{font-family:var(--mono);color:var(--hazard);letter-spacing:.08em}
.checks{list-style:none;margin:0;padding:0}
.check{
  display:grid;
  grid-template-columns:40px minmax(0,1fr) auto;
  align-items:center;
  gap:14px;
  padding:13px 16px;
  border-bottom:1px solid var(--line);
  border-left:3px solid transparent;
}
.check:last-child{border-bottom:0}
.check.is-ok{border-left-color:var(--green)}
.check.is-ng{border-left-color:var(--red);background:rgba(192,57,43,.07)}
.check__no{font-family:var(--mono);font-size:12px;color:var(--ink-3);letter-spacing:.06em}
.check__text{font-size:14px}
.check__judge{display:flex;gap:6px}
.judge{
  padding:6px 14px;
  font-family:var(--mono);
  font-size:12px;
  letter-spacing:.08em;
  color:var(--ink-2);
  background:transparent;
  border:1px solid var(--line-2);
  border-radius:2px;
  cursor:pointer;
  transition:background .14s ease,color .14s ease,border-color .14s ease;
}
.judge--ok:hover{color:var(--green);border-color:var(--green)}
.judge--ng:hover{color:var(--red);border-color:var(--red)}
.judge.is-on{color:#12140f;font-weight:700}
.judge--ok.is-on{background:var(--green);border-color:var(--green)}
.judge--ng.is-on{background:var(--red);border-color:var(--red);color:#f6ece9}
.shots{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:14px;padding:16px}
.shot{
  display:flex;
  flex-direction:column;
  align-items:center;
  gap:10px;
  padding:18px 12px;
  background:var(--oil-3);
  border:2px dashed var(--line-2);
  border-radius:2px;
  cursor:pointer;
  transition:border-color .15s ease,background .15s ease;
}
.shot:hover{border-color:var(--hazard)}
.shot.is-filled{border-style:solid;border-color:var(--green);background:rgba(74,165,100,.08)}
.shot__ph svg{width:34px;height:34px;fill:none;stroke:var(--ink-3);stroke-width:1.5;stroke-linejoin:round}
.shot.is-filled .shot__ph svg{stroke:var(--green)}
.shot__label{font-family:var(--mono);font-size:11px;letter-spacing:.12em;color:var(--ink-3)}
.sign{display:grid;grid-template-columns:minmax(0,1fr) 210px;gap:18px;padding:16px}
.sign__pad{
  width:100%;
  height:auto;
  display:block;
  background:var(--surface,#f2f1ec);
  border:1px solid var(--line-2);
  border-radius:2px;
  cursor:crosshair;
  touch-action:none;
}
.sign__side{display:flex;flex-direction:column;gap:14px}
.sign__state{font-family:var(--mono);font-size:12px;color:var(--ink-3);margin:0}
.sign__state.is-on{color:var(--green)}
.field{display:flex;flex-direction:column;gap:6px}
.field__label{font-family:var(--mono);font-size:10px;letter-spacing:.14em;color:var(--ink-3)}
.field__input{
  height:34px;
  padding:0 10px;
  font-family:var(--sans);
  font-size:13px;
  color:var(--ink);
  background:var(--oil-3);
  border:1px solid var(--line-2);
  border-radius:2px;
  outline:none;
}
.field__input:focus{border-color:var(--hazard)}
.btn{
  font-family:var(--mono);
  font-size:13px;
  font-weight:700;
  letter-spacing:.1em;
  border-radius:2px;
  cursor:pointer;
}
.btn--ghost{
  padding:8px 16px;
  color:var(--ink-2);
  background:transparent;
  border:1px solid var(--line-2);
}
.btn--ghost:hover{color:var(--ink);border-color:var(--ink)}
.btn--solid{
  padding:12px 34px;
  color:#14161a;
  background:var(--hazard);
  border:1px solid #8a6a00;
}
.btn--solid:hover{background:#f7ca1c}
.note{
  margin:0 16px 14px;
  padding:10px 14px;
  font-family:var(--mono);
  font-size:12px;
  color:var(--ink-2);
  background:var(--oil-3);
  border-left:3px solid var(--amber);
}
.note.is-err{border-left-color:var(--red);color:#f0b6ac}
.note.is-ok{border-left-color:var(--green);color:#a6d8b8}
@media (max-width:720px){
  .sign{grid-template-columns:minmax(0,1fr)}
  .check{grid-template-columns:32px minmax(0,1fr)}
  .check__judge{grid-column:1 / -1;justify-content:flex-start}
}`,
        js: `/* 检查项判定、照片位与手写签名 */
(function () {
  var checks = document.querySelectorAll('.check');
  var progress = document.getElementById('progress');
  var note = document.getElementById('note');

  function countJudged() {
    return document.querySelectorAll('.check.is-ok, .check.is-ng').length;
  }

  function syncProgress() {
    var done = countJudged();
    progress.textContent = done + ' / ' + checks.length + ' 已检';
    return done;
  }

  checks.forEach(function (row) {
    var buttons = row.querySelectorAll('.judge');
    buttons.forEach(function (btn) {
      btn.addEventListener('click', function () {
        var isOk = btn.classList.contains('judge--ok');
        buttons.forEach(function (other) { other.classList.remove('is-on'); });
        btn.classList.add('is-on');
        row.classList.remove('is-ok', 'is-ng');
        row.classList.add(isOk ? 'is-ok' : 'is-ng');
        var done = syncProgress();
        note.className = 'note';
        note.textContent = done < checks.length
          ? '已完成 ' + done + ' 项，仍有 ' + (checks.length - done) + ' 项未判定。'
          : '全部检查项已判定，可签名后提交。';
      });
    });
  });

  var shots = document.querySelectorAll('.shot');
  var shotCount = document.getElementById('shotCount');
  shots.forEach(function (shot) {
    shot.addEventListener('click', function () {
      shot.classList.toggle('is-filled');
      var filled = document.querySelectorAll('.shot.is-filled').length;
      shotCount.textContent = filled + ' / ' + shots.length;
    });
  });

  var pad = document.getElementById('pad');
  var ctx = pad.getContext('2d');
  var signState = document.getElementById('signState');
  var drawing = false;

  function pos(event) {
    var rect = pad.getBoundingClientRect();
    return {
      x: (event.clientX - rect.left) * (pad.width / rect.width),
      y: (event.clientY - rect.top) * (pad.height / rect.height)
    };
  }

  function start(event) {
    drawing = true;
    var p = pos(event);
    ctx.beginPath();
    ctx.moveTo(p.x, p.y);
    try {
      pad.setPointerCapture(event.pointerId);
    } catch (error) {
      // 某些环境不支持指针捕获，忽略即可
    }
  }

  function move(event) {
    if (!drawing) { return; }
    var p = pos(event);
    ctx.lineTo(p.x, p.y);
    ctx.stroke();
    signState.textContent = '已签名';
    signState.classList.add('is-on');
  }

  function end() {
    drawing = false;
  }

  ctx.strokeStyle = '#15171b';
  ctx.lineWidth = 2.4;
  ctx.lineCap = 'round';
  ctx.lineJoin = 'round';

  pad.addEventListener('pointerdown', start);
  pad.addEventListener('pointermove', move);
  pad.addEventListener('pointerup', end);
  pad.addEventListener('pointerleave', end);

  document.getElementById('clear').addEventListener('click', function () {
    ctx.clearRect(0, 0, pad.width, pad.height);
    signState.textContent = '未签名';
    signState.classList.remove('is-on');
  });

  document.getElementById('submit').addEventListener('click', function () {
    var done = syncProgress();
    var signed = signState.textContent === '已签名';
    var reviewer = document.getElementById('reviewer').value.trim();

    note.className = 'note';
    if (done < checks.length) {
      note.classList.add('is-err');
      note.textContent = '尚有 ' + (checks.length - done) + ' 项未判定，无法提交。';
      return;
    }
    if (!signed) {
      note.classList.add('is-err');
      note.textContent = '请先在上方签名板完成签名。';
      return;
    }
    if (!reviewer) {
      note.classList.add('is-err');
      note.textContent = '请填写复核人姓名。';
      return;
    }
    note.classList.add('is-ok');
    note.textContent = '工单 ' + 'WI-2026-0418' + ' 已提交，复核人 ' + reviewer + '。';
  });
})();`
      }
    },
    {
      id: 'ui_industrial_card_1',
      name: '工业 · 设备卡',
      description: '设备状态卡：机台编号、型号铭牌、运行状态徽章、四项关键指标与启动停机操作按钮。',
      category: 'card',
      subCategoryId: 'sc_c_display',
      tags: ['industrial', 'card', 'machine', 'status'],
      files: {
        html: `<!DOCTYPE html>
<html lang="zh-CN">
<head>
<meta charset="UTF-8" />
<meta name="viewport" content="width=device-width, initial-scale=1.0" />
<title>设备卡 · Industrial</title>
<link rel="stylesheet" href="./style.css" />
</head>
<body>
<main class="stage">
  <article class="equip">
    <div class="equip__strip" aria-hidden="true"></div>

    <header class="equip__head">
      <div>
        <span class="equip__no">EQ-204</span>
        <span class="equip__model">CNC-850 / 五轴加工中心</span>
      </div>
      <span class="badge badge--run" id="badge">运行中</span>
    </header>

    <div class="equip__plate">
      <svg class="equip__drawing" viewBox="0 0 220 120" aria-label="加工中心主轴示意图">
        <rect class="d__base" x="20" y="96" width="180" height="14" />
        <rect class="d__col" x="34" y="30" width="26" height="66" />
        <rect class="d__arm" x="34" y="26" width="150" height="22" />
        <rect class="d__head" x="160" y="44" width="34" height="30" />
        <rect class="d__tool" x="172" y="74" width="10" height="22" />
        <line class="d__axis" x1="177" y1="10" x2="177" y2="96" />
        <text class="d__label" x="26" y="20">主轴 Z</text>
      </svg>
    </div>

    <dl class="equip__metrics">
      <div><dt>主轴转速</dt><dd id="rpm">3 240</dd><span>r/min</span></div>
      <div><dt>进给倍率</dt><dd id="feed">85</dd><span>%</span></div>
      <div><dt>振动幅值</dt><dd id="vib">1.8</dd><span>mm/s</span></div>
      <div><dt>运行小时</dt><dd id="hours">12 480</dd><span>h</span></div>
    </dl>

    <div class="equip__bar">
      <span class="equip__fill" id="loadFill"></span>
      <span class="equip__target" style="left:88%"></span>
    </div>
    <div class="equip__scale">
      <span>负载</span><span id="loadText">主轴负载 72%</span><span>额定 100%</span>
    </div>

    <footer class="equip__foot">
      <button class="btn btn--danger" type="button" id="stop">停机</button>
      <button class="btn btn--solid" type="button" id="start">启动</button>
      <span class="equip__hint" id="hint">联锁已解除，可远程启动</span>
    </footer>
  </article>
</main>

<script src="./script.js"></script>
</body>
</html>`,
        css: `:root{
  --oil:#15171b;
  --oil-2:#1d2025;
  --oil-3:#262a31;
  --line:#363b43;
  --line-2:#525963;
  --rivet:#666d78;
  --ink:#e9e7df;
  --ink-2:#a8a59d;
  --ink-3:#78756f;
  --hazard:#f2c200;
  --rust:#a2402a;
  --green:#4aa564;
  --amber:#d9a406;
  --red:#c0392b;
  --sans:-apple-system,"Segoe UI","PingFang SC","Microsoft YaHei",sans-serif;
  --mono:ui-monospace,"Cascadia Code",Consolas,monospace;
}
*{box-sizing:border-box}
body{
  margin:0;
  min-height:100vh;
  display:grid;
  place-items:center;
  padding:44px 16px;
  background:
    repeating-linear-gradient(90deg,rgba(255,255,255,.02) 0 1px,transparent 1px 28px),
    var(--oil);
  color:var(--ink);
  font-family:var(--sans);
  font-size:14px;
  line-height:1.6;
  -webkit-font-smoothing:antialiased;
}
.stage{width:min(400px,100%)}
.equip{
  background:var(--oil-2);
  border:3px double var(--line);
}
.equip__strip{
  height:10px;
  background:repeating-linear-gradient(45deg,var(--hazard) 0 10px,#1d2025 10px 20px);
}
.equip__head{
  display:flex;
  align-items:flex-start;
  justify-content:space-between;
  gap:14px;
  padding:16px 18px 12px;
}
.equip__no{
  display:block;
  font-family:var(--mono);
  font-size:22px;
  font-weight:700;
  letter-spacing:.08em;
}
.equip__model{display:block;margin-top:4px;font-size:12px;color:var(--ink-3)}
.badge{
  flex:none;
  padding:4px 10px;
  font-family:var(--mono);
  font-size:11px;
  font-weight:700;
  letter-spacing:.12em;
  color:#12140f;
  background:var(--green);
}
.badge--idle{background:var(--amber);color:#1a1405}
.badge--stop{background:var(--red);color:#f6ece9}
.equip__plate{
  margin:0 18px;
  padding:10px;
  background:var(--oil-3);
  border:1px solid var(--line);
}
.equip__drawing{width:100%;height:auto;display:block}
.d__base{fill:#30353d;stroke:var(--line-2);stroke-width:1.4}
.d__col{fill:#3a4049;stroke:var(--line-2);stroke-width:1.4}
.d__arm{fill:#454c56;stroke:var(--line-2);stroke-width:1.4}
.d__head{fill:#525a65;stroke:var(--line-2);stroke-width:1.4}
.d__tool{fill:var(--hazard);stroke:#8a6a00;stroke-width:1}
.d__axis{stroke:var(--rust);stroke-width:1;stroke-dasharray:6 4}
.d__label{font-family:var(--mono);font-size:9px;fill:var(--ink-3);letter-spacing:.1em}
.equip__metrics{
  display:grid;
  grid-template-columns:repeat(2,1fr);
  gap:1px;
  margin:16px 18px 0;
  background:var(--line);
  border:1px solid var(--line);
}
.equip__metrics div{display:flex;flex-direction:column;gap:3px;padding:11px 13px;background:var(--oil-2)}
.equip__metrics dt{font-family:var(--mono);font-size:10px;letter-spacing:.14em;color:var(--ink-3)}
.equip__metrics dd{margin:0;font-family:var(--mono);font-size:22px;font-weight:700;line-height:1.1}
.equip__metrics span{font-family:var(--mono);font-size:10px;color:var(--ink-3)}
.equip__bar{position:relative;height:14px;margin:16px 18px 0;background:var(--oil-3);border:1px solid var(--line)}
.equip__fill{display:block;height:100%;width:72%;background:repeating-linear-gradient(90deg,var(--hazard) 0 9px,#c99e00 9px 12px)}
.equip__target{position:absolute;top:-4px;bottom:-4px;width:2px;background:var(--rust)}
.equip__scale{
  display:flex;
  justify-content:space-between;
  margin:6px 18px 0;
  font-family:var(--mono);
  font-size:10px;
  letter-spacing:.08em;
  color:var(--ink-3);
}
.equip__foot{
  display:flex;
  align-items:center;
  gap:10px;
  padding:16px 18px 18px;
  margin-top:16px;
  border-top:1px solid var(--line);
}
.btn{
  padding:9px 20px;
  font-family:var(--mono);
  font-size:13px;
  font-weight:700;
  letter-spacing:.1em;
  border-radius:2px;
  cursor:pointer;
}
.btn--solid{color:#14161a;background:var(--hazard);border:1px solid #8a6a00}
.btn--solid:hover{background:#f7ca1c}
.btn--danger{color:#f6ece9;background:var(--rust);border:1px solid #6d2a19}
.btn--danger:hover{background:#b64a31}
.equip__hint{margin-left:auto;font-family:var(--mono);font-size:10px;color:var(--ink-3);text-align:right}`,
        js: `/* 启动与停机：切换状态徽章与读数 */
(function () {
  var badge = document.getElementById('badge');
  var rpm = document.getElementById('rpm');
  var feed = document.getElementById('feed');
  var vib = document.getElementById('vib');
  var hours = document.getElementById('hours');
  var fill = document.getElementById('loadFill');
  var loadText = document.getElementById('loadText');
  var hint = document.getElementById('hint');
  var startBtn = document.getElementById('start');
  var stopBtn = document.getElementById('stop');
  var running = true;
  var ticks = 0;

  function pad(value, size) {
    var text = String(value);
    while (text.length < size) { text = '0' + text; }
    return text;
  }

  function render() {
    if (running) {
      badge.textContent = '运行中';
      badge.className = 'badge badge--run';
      rpm.textContent = '3 ' + pad(240 + ticks, 3);
      feed.textContent = String(80 + (ticks % 8));
      vib.textContent = (1.6 + (ticks % 5) * 0.1).toFixed(1);
      hours.textContent = '12 ' + pad(480 + ticks, 3);
      fill.style.width = '72%';
      loadText.textContent = '主轴负载 72%';
      hint.textContent = '联锁已解除，可远程启动';
      startBtn.disabled = true;
      stopBtn.disabled = false;
    } else {
      badge.textContent = '已停机';
      badge.className = 'badge badge--stop';
      rpm.textContent = '0 000';
      feed.textContent = '0';
      vib.textContent = '0.0';
      fill.style.width = '0%';
      loadText.textContent = '主轴负载 0%';
      hint.textContent = '主轴已停止，冷却中';
      startBtn.disabled = false;
      stopBtn.disabled = true;
    }
  }

  startBtn.addEventListener('click', function () {
    running = true;
    render();
  });

  stopBtn.addEventListener('click', function () {
    running = false;
    render();
  });

  setInterval(function () {
    if (!running) { return; }
    ticks += 1;
    render();
  }, 2000);

  render();
})();`
      }
    },
    {
      id: 'ui_industrial_card_2',
      name: '工业 · 产能卡',
      description: '产能数据卡：内联 SVG 柱状产量图、达成率百分比与同比增减，可按班次切换统计区间。',
      category: 'card',
      subCategoryId: 'sc_c_data',
      tags: ['industrial', 'card', 'output', 'chart'],
      files: {
        html: `<!DOCTYPE html>
<html lang="zh-CN">
<head>
<meta charset="UTF-8" />
<meta name="viewport" content="width=device-width, initial-scale=1.0" />
<title>产能卡 · Industrial</title>
<link rel="stylesheet" href="./style.css" />
</head>
<body>
<main class="stage">
  <article class="cap">
    <header class="cap__head">
      <span class="cap__label">本班产量 / SHIFT OUTPUT</span>
      <span class="cap__delta" id="delta">▲ 6.4%</span>
    </header>

    <div class="cap__figure">
      <strong class="cap__value" id="total">7 480</strong>
      <span class="cap__unit">件 / 班</span>
    </div>

    <svg class="chart" viewBox="0 0 320 130" aria-label="分时段产量柱状图">
      <line class="chart__grid" x1="26" y1="20" x2="312" y2="20" />
      <line class="chart__grid" x1="26" y1="50" x2="312" y2="50" />
      <line class="chart__grid" x1="26" y1="80" x2="312" y2="80" />
      <line class="chart__axis" x1="26" y1="104" x2="312" y2="104" />
      <g class="chart__bars" id="bars">
        <rect class="bar" data-i="0" x="32" y="38" width="26" height="66" />
        <rect class="bar" data-i="1" x="73" y="28" width="26" height="76" />
        <rect class="bar" data-i="2" x="114" y="18" width="26" height="86" />
        <rect class="bar" data-i="3" x="155" y="10" width="26" height="94" />
        <rect class="bar" data-i="4" x="196" y="14" width="26" height="90" />
        <rect class="bar" data-i="5" x="237" y="22" width="26" height="82" />
        <rect class="bar" data-i="6" x="278" y="20" width="26" height="84" />
      </g>
      <g class="chart__ticks" id="ticks">
        <text x="45" y="118" text-anchor="middle">1</text>
        <text x="86" y="118" text-anchor="middle">2</text>
        <text x="127" y="118" text-anchor="middle">3</text>
        <text x="168" y="118" text-anchor="middle">4</text>
        <text x="209" y="118" text-anchor="middle">5</text>
        <text x="250" y="118" text-anchor="middle">6</text>
        <text x="291" y="118" text-anchor="middle">7</text>
      </g>
      <line class="chart__target" x1="26" y1="34" x2="312" y2="34" />
      <rect class="chart__targetBg" x="24" y="17" width="72" height="13" />
      <text class="chart__targetText" x="26" y="27">目标 7 000</text>
    </svg>

    <div class="cap__legend">
      <span><i class="dot dot--now"></i>实际</span>
      <span><i class="dot dot--target"></i>目标</span>
    </div>

    <div class="cap__tabs" id="tabs">
      <button class="tab is-on" type="button" data-span="shift">本班</button>
      <button class="tab" type="button" data-span="day">本日</button>
      <button class="tab" type="button" data-span="week">本周</button>
    </div>

    <dl class="cap__stats">
      <div><dt>达成率</dt><dd id="rate">106.9%</dd></div>
      <div><dt>同比</dt><dd id="yoy">+6.4%</dd></div>
      <div><dt>不良数</dt><dd id="defect">12</dd></div>
    </dl>
  </article>
</main>

<script src="./script.js"></script>
</body>
</html>`,
        css: `:root{
  --oil:#15171b;
  --oil-2:#1d2025;
  --oil-3:#262a31;
  --line:#363b43;
  --line-2:#525963;
  --rivet:#666d78;
  --ink:#e9e7df;
  --ink-2:#a8a59d;
  --ink-3:#78756f;
  --hazard:#f2c200;
  --rust:#a2402a;
  --green:#4aa564;
  --amber:#d9a406;
  --red:#c0392b;
  --sans:-apple-system,"Segoe UI","PingFang SC","Microsoft YaHei",sans-serif;
  --mono:ui-monospace,"Cascadia Code",Consolas,monospace;
}
*{box-sizing:border-box}
body{
  margin:0;
  min-height:100vh;
  display:grid;
  place-items:center;
  padding:44px 16px;
  background:
    repeating-linear-gradient(0deg,rgba(255,255,255,.02) 0 1px,transparent 1px 26px),
    repeating-linear-gradient(90deg,rgba(255,255,255,.02) 0 1px,transparent 1px 26px),
    var(--oil);
  color:var(--ink);
  font-family:var(--sans);
  font-size:14px;
  line-height:1.6;
  -webkit-font-smoothing:antialiased;
}
.stage{width:min(400px,100%)}
.cap{
  padding:20px;
  background:var(--oil-2);
  border:3px double var(--line);
}
.cap__head{
  display:flex;
  align-items:center;
  justify-content:space-between;
  gap:12px;
  padding-bottom:12px;
  border-bottom:1px solid var(--line);
}
.cap__label{font-family:var(--mono);font-size:11px;letter-spacing:.16em;color:var(--ink-3)}
.cap__delta{
  padding:3px 9px;
  font-family:var(--mono);
  font-size:12px;
  font-weight:700;
  color:var(--green);
  border:1px solid var(--green);
}
.cap__delta.is-down{color:var(--red);border-color:var(--red)}
.cap__figure{display:flex;align-items:baseline;gap:8px;margin:16px 0 4px}
.cap__value{font-family:var(--mono);font-size:38px;font-weight:700;line-height:1;color:var(--hazard)}
.cap__unit{font-family:var(--mono);font-size:12px;color:var(--ink-3)}
.chart{width:100%;height:auto;display:block;margin:10px 0 0}
.chart__grid{stroke:var(--line);stroke-width:1}
.chart__axis{stroke:var(--line-2);stroke-width:1.5}
.chart__target{stroke:var(--rust);stroke-width:1.2;stroke-dasharray:6 4}
.chart__targetText{font-family:var(--mono);font-size:9px;fill:var(--rust);letter-spacing:.06em}
.chart__targetBg{fill:#1d2025}
.bar{fill:var(--hazard)}
.bar--miss{fill:#3c424b}
.chart__ticks text{font-family:var(--mono);font-size:9px;fill:#78756f}
.cap__legend{display:flex;gap:16px;margin:6px 0 14px;font-family:var(--mono);font-size:10px;color:var(--ink-3)}
.cap__legend span{display:flex;align-items:center;gap:6px}
.dot{width:9px;height:9px;display:inline-block}
.dot--now{background:var(--hazard)}
.dot--target{background:var(--rust)}
.cap__tabs{display:grid;grid-template-columns:repeat(3,1fr);gap:1px;background:var(--line);border:1px solid var(--line);margin-bottom:16px}
.tab{
  padding:8px 0;
  font-family:var(--mono);
  font-size:12px;
  letter-spacing:.1em;
  color:var(--ink-3);
  background:var(--oil-2);
  border:0;
  cursor:pointer;
}
.tab:hover{color:var(--ink)}
.tab.is-on{color:#14161a;background:var(--hazard);font-weight:700}
.cap__stats{
  display:grid;
  grid-template-columns:repeat(3,1fr);
  gap:12px;
  margin:0;
  padding-top:14px;
  border-top:2px solid var(--line);
}
.cap__stats div{display:flex;flex-direction:column;gap:4px}
.cap__stats dt{font-family:var(--mono);font-size:10px;letter-spacing:.14em;color:var(--ink-3)}
.cap__stats dd{margin:0;font-family:var(--mono);font-size:18px;font-weight:700}
.cap__stats dd.is-down{color:var(--red)}
.cap__stats dd.is-up{color:var(--green)}`,
        js: `/* 产能卡：按区间重绘柱状图与读数 */
(function () {
  var data = {
    shift: { total: '7 480', rate: '106.9%', yoy: '+6.4%', defect: '12', values: [760, 980, 1120, 1240, 1180, 1090, 1110] },
    day: { total: '41 260', rate: '98.4%', yoy: '-2.1%', defect: '46', values: [4200, 6100, 7200, 6800, 7900, 5000, 4060] },
    week: { total: '268 900', rate: '103.2%', yoy: '+4.7%', defect: '158', values: [36400, 38200, 41900, 39100, 40200, 37800, 35300] }
  };

  var svg = document.getElementById('bars');
  var totalEl = document.getElementById('total');
  var deltaEl = document.getElementById('delta');
  var rateEl = document.getElementById('rate');
  var yoyEl = document.getElementById('yoy');
  var defectEl = document.getElementById('defect');
  var tabs = document.querySelectorAll('#tabs .tab');

  function draw(values) {
    var max = 0;
    values.forEach(function (value) { if (value > max) { max = value; } });
    var scale = max ? 92 / max : 0;
    var bars = svg.querySelectorAll('.bar');

    bars.forEach(function (bar, index) {
      var value = values[index] || 0;
      var height = Math.max(2, value * scale);
      bar.setAttribute('y', String(104 - height));
      bar.setAttribute('height', String(height));
      bar.setAttribute('class', value * scale < 72 ? 'bar bar--miss' : 'bar');
    });
  }

  tabs.forEach(function (tab) {
    tab.addEventListener('click', function () {
      tabs.forEach(function (other) { other.classList.remove('is-on'); });
      tab.classList.add('is-on');
      var item = data[tab.dataset.span];
      totalEl.textContent = item.total;
      rateEl.textContent = item.rate;
      yoyEl.textContent = item.yoy;
      defectEl.textContent = item.defect;
      var up = item.yoy.charAt(0) === '+';
      deltaEl.textContent = (up ? '▲ ' : '▼ ') + item.yoy.replace('+', '').replace('-', '');
      deltaEl.classList.toggle('is-down', !up);
      yoyEl.classList.toggle('is-up', up);
      yoyEl.classList.toggle('is-down', !up);
      draw(item.values);
    });
  });

  draw(data.shift.values);
})();`
      }
    },
    {
      id: 'ui_industrial_card_3',
      name: '工业 · 作业卡',
      description: '车间作业卡：工序步骤清单、责任人、标准工时与工时进度，签核按钮可逐步推进下一道工序。',
      category: 'card',
      subCategoryId: 'sc_c_action',
      tags: ['industrial', 'card', 'operation', 'signoff'],
      files: {
        html: `<!DOCTYPE html>
<html lang="zh-CN">
<head>
<meta charset="UTF-8" />
<meta name="viewport" content="width=device-width, initial-scale=1.0" />
<title>作业卡 · Industrial</title>
<link rel="stylesheet" href="./style.css" />
</head>
<body>
<main class="stage">
  <article class="task">
    <header class="task__head">
      <div>
        <span class="task__no">OP-2074</span>
        <h1 class="task__title">机架焊接</h1>
      </div>
      <span class="task__state" id="state">进行中</span>
    </header>

    <div class="task__meta">
      <span>责任人 <strong id="owner">刘建国</strong></span>
      <span>工位 <strong>W-12</strong></span>
      <span>批次 <strong>B-2612</strong></span>
    </div>

    <ol class="steps" id="steps">
      <li class="step is-done">
        <span class="step__no">01</span>
        <span class="step__name">备料与校平</span>
        <span class="step__who">刘建国</span>
        <span class="step__h">25 min</span>
      </li>
      <li class="step is-done">
        <span class="step__no">02</span>
        <span class="step__name">点焊定位</span>
        <span class="step__who">刘建国</span>
        <span class="step__h">40 min</span>
      </li>
      <li class="step is-now">
        <span class="step__no">03</span>
        <span class="step__name">满焊主梁</span>
        <span class="step__who">赵海涛</span>
        <span class="step__h">60 min</span>
      </li>
      <li class="step">
        <span class="step__no">04</span>
        <span class="step__name">焊缝打磨</span>
        <span class="step__who">赵海涛</span>
        <span class="step__h">35 min</span>
      </li>
      <li class="step">
        <span class="step__no">05</span>
        <span class="step__name">探伤检验</span>
        <span class="step__who">质检组</span>
        <span class="step__h">20 min</span>
      </li>
    </ol>

    <div class="task__progress">
      <div class="task__bar"><span class="task__fill" id="fill"></span></div>
      <div class="task__scale">
        <span>已用工时 <strong id="spent">65</strong> min</span>
        <span>标准工时 <strong>180</strong> min</span>
        <span id="pct">36%</span>
      </div>
    </div>

    <footer class="task__foot">
      <button class="btn btn--solid" type="button" id="sign">签核本工序</button>
      <span class="task__hint" id="hint">当前工序：满焊主梁</span>
    </footer>
  </article>
</main>

<script src="./script.js"></script>
</body>
</html>`,
        css: `:root{
  --oil:#15171b;
  --oil-2:#1d2025;
  --oil-3:#262a31;
  --line:#363b43;
  --line-2:#525963;
  --rivet:#666d78;
  --ink:#e9e7df;
  --ink-2:#a8a59d;
  --ink-3:#78756f;
  --hazard:#f2c200;
  --rust:#a2402a;
  --green:#4aa564;
  --amber:#d9a406;
  --red:#c0392b;
  --sans:-apple-system,"Segoe UI","PingFang SC","Microsoft YaHei",sans-serif;
  --mono:ui-monospace,"Cascadia Code",Consolas,monospace;
}
*{box-sizing:border-box}
body{
  margin:0;
  min-height:100vh;
  display:grid;
  place-items:center;
  padding:44px 16px;
  background:
    repeating-linear-gradient(90deg,rgba(255,255,255,.02) 0 1px,transparent 1px 28px),
    var(--oil);
  color:var(--ink);
  font-family:var(--sans);
  font-size:14px;
  line-height:1.6;
  -webkit-font-smoothing:antialiased;
}
.stage{width:min(420px,100%)}
.task{background:var(--oil-2);border:3px double var(--line)}
.task__head{
  display:flex;
  align-items:flex-start;
  justify-content:space-between;
  gap:14px;
  padding:16px 18px 12px;
  border-bottom:3px double var(--line);
}
.task__no{display:block;font-family:var(--mono);font-size:12px;letter-spacing:.14em;color:var(--hazard)}
.task__title{margin:6px 0 0;font-size:20px;font-weight:700;letter-spacing:.02em}
.task__state{
  flex:none;
  padding:4px 10px;
  font-family:var(--mono);
  font-size:11px;
  font-weight:700;
  letter-spacing:.12em;
  color:#12140f;
  background:var(--amber);
}
.task__state.is-done{background:var(--green)}
.task__meta{
  display:flex;
  flex-wrap:wrap;
  gap:8px 22px;
  padding:12px 18px;
  background:var(--oil-3);
  border-bottom:1px solid var(--line);
  font-family:var(--mono);
  font-size:11px;
  color:var(--ink-3);
}
.task__meta strong{color:var(--ink);font-weight:700}
.steps{list-style:none;margin:0;padding:0}
.step{
  display:grid;
  grid-template-columns:34px minmax(0,1fr) 62px 56px;
  align-items:center;
  gap:12px;
  padding:12px 18px;
  border-bottom:1px solid var(--line);
  border-left:3px solid transparent;
}
.step.is-done{border-left-color:var(--green);opacity:.62}
.step.is-now{border-left-color:var(--hazard);background:var(--oil-3)}
.step__no{font-family:var(--mono);font-size:12px;color:var(--ink-3)}
.step.is-now .step__no{color:var(--hazard)}
.step__name{font-size:14px}
.step.is-done .step__name{text-decoration:line-through;text-decoration-color:var(--ink-3)}
.step__who,.step__h{font-family:var(--mono);font-size:11px;color:var(--ink-3);text-align:right}
.step__h{color:var(--ink-2)}
.task__progress{padding:16px 18px 4px}
.task__bar{height:14px;background:var(--oil-3);border:1px solid var(--line)}
.task__fill{display:block;height:100%;width:36%;background:repeating-linear-gradient(90deg,var(--green) 0 10px,#3a8350 10px 14px);transition:width .3s ease}
.task__scale{
  display:flex;
  justify-content:space-between;
  gap:10px;
  margin-top:7px;
  font-family:var(--mono);
  font-size:10px;
  letter-spacing:.06em;
  color:var(--ink-3);
}
.task__scale strong{color:var(--ink-2)}
.task__foot{
  display:flex;
  align-items:center;
  gap:14px;
  padding:16px 18px 18px;
  margin-top:14px;
  border-top:1px solid var(--line);
}
.btn{
  padding:10px 22px;
  font-family:var(--mono);
  font-size:13px;
  font-weight:700;
  letter-spacing:.1em;
  border-radius:2px;
  cursor:pointer;
}
.btn--solid{color:#14161a;background:var(--hazard);border:1px solid #8a6a00}
.btn--solid:hover:not(:disabled){background:#f7ca1c}
.btn--solid:disabled{background:var(--line-2);border-color:var(--line-2);color:var(--ink-3);cursor:not-allowed}
.task__hint{margin-left:auto;font-family:var(--mono);font-size:11px;color:var(--ink-3);text-align:right}`,
        js: `/* 作业卡：逐工序签核并推进 */
(function () {
  var steps = Array.prototype.slice.call(document.querySelectorAll('.step'));
  var owner = document.getElementById('owner');
  var state = document.getElementById('state');
  var hint = document.getElementById('hint');
  var fill = document.getElementById('fill');
  var spent = document.getElementById('spent');
  var pct = document.getElementById('pct');
  var signBtn = document.getElementById('sign');
  var total = 180;
  var used = 65;
  var index = steps.findIndex(function (step) { return step.classList.contains('is-now'); });

  function render() {
    var done = steps.filter(function (step) { return step.classList.contains('is-done'); }).length;
    var ratio = Math.round((used / total) * 100);
    fill.style.width = ratio + '%';
    spent.textContent = String(used);
    pct.textContent = ratio + '%';

    if (index >= steps.length) {
      state.textContent = '已完工';
      state.className = 'task__state is-done';
      hint.textContent = '全部工序已签核，可转入下道流程';
      signBtn.disabled = true;
      signBtn.textContent = '已完工';
      return;
    }

    var current = steps[index];
    owner.textContent = current.querySelector('.step__who').textContent;
    hint.textContent = '当前工序：' + current.querySelector('.step__name').textContent;
    signBtn.textContent = '签核本工序';
  }

  signBtn.addEventListener('click', function () {
    if (index >= steps.length) { return; }
    var current = steps[index];
    current.classList.remove('is-now');
    current.classList.add('is-done');
    used += Number(current.querySelector('.step__h').textContent.replace(/[^0-9]/g, '')) || 0;
    index += 1;
    if (index < steps.length) {
      steps[index].classList.add('is-now');
    }
    render();
  });

  render();
})();`
      }
    },
    {
      id: 'ui_industrial_button_1',
      name: '工业 · 主按钮组',
      description: '工业主按钮四态：粗实心、硬描边、反白与禁用，小圆角重字重，点击后给出操作回执。',
      category: 'button',
      subCategoryId: 'sc_b_primary',
      tags: ['industrial', 'button', 'primary', 'states'],
      files: {
        html: `<!DOCTYPE html>
<html lang="zh-CN">
<head>
<meta charset="UTF-8" />
<meta name="viewport" content="width=device-width, initial-scale=1.0" />
<title>主按钮组 · Industrial</title>
<link rel="stylesheet" href="./style.css" />
</head>
<body>
<main class="stage">
  <header class="stage__head">
    <h1>主按钮组</h1>
    <p>安全黄实心、硬描边、反白与禁用四态，圆角 2–3px，字重 700。</p>
  </header>

  <section class="group">
    <div class="spec">
      <span class="spec__label">实心 / PRIMARY</span>
      <button class="btn btn--solid" type="button">执行作业</button>
    </div>
    <div class="spec">
      <span class="spec__label">描边 / OUTLINE</span>
      <button class="btn btn--outline" type="button">取消</button>
    </div>
    <div class="spec">
      <span class="spec__label">反白 / INVERSE</span>
      <button class="btn btn--inverse" type="button">返回</button>
    </div>
    <div class="spec">
      <span class="spec__label">禁用 / DISABLED</span>
      <button class="btn btn--solid" type="button" disabled>锁定工位</button>
    </div>
  </section>

  <div class="strip" aria-hidden="true"></div>

  <section class="group group--row">
    <button class="btn btn--solid btn--lg" type="button">启动产线</button>
    <button class="btn btn--outline btn--lg" type="button">急停复位</button>
    <button class="btn btn--danger" type="button">报废</button>
  </section>

  <p class="receipt" id="receipt">等待操作…</p>
</main>

<script src="./script.js"></script>
</body>
</html>`,
        css: `:root{
  --oil:#15171b;
  --oil-2:#1d2025;
  --oil-3:#262a31;
  --line:#363b43;
  --line-2:#525963;
  --ink:#e9e7df;
  --ink-2:#a8a59d;
  --ink-3:#78756f;
  --hazard:#f2c200;
  --rust:#a2402a;
  --green:#4aa564;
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
    repeating-linear-gradient(0deg,rgba(255,255,255,.02) 0 1px,transparent 1px 26px),
    repeating-linear-gradient(90deg,rgba(255,255,255,.02) 0 1px,transparent 1px 26px),
    var(--oil);
  color:var(--ink);
  font-family:var(--sans);
  font-size:14px;
  -webkit-font-smoothing:antialiased;
}
.stage{width:min(680px,100%)}
.stage__head{text-align:center;margin-bottom:30px}
.stage__head h1{
  margin:0 0 10px;
  font-size:24px;
  font-weight:700;
  letter-spacing:.04em;
}
.stage__head p{margin:0;font-family:var(--mono);font-size:12px;color:var(--ink-3);letter-spacing:.06em}
.group{
  display:grid;
  grid-template-columns:repeat(2,minmax(0,1fr));
  gap:16px;
}
.group--row{display:flex;flex-wrap:wrap;gap:14px;justify-content:center}
.spec{
  display:flex;
  flex-direction:column;
  align-items:flex-start;
  gap:12px;
  padding:18px;
  background:var(--oil-2);
  border:3px double var(--line);
}
.spec__label{font-family:var(--mono);font-size:10px;letter-spacing:.16em;color:var(--ink-3)}
.btn{
  padding:11px 24px;
  font-family:var(--mono);
  font-size:14px;
  font-weight:700;
  letter-spacing:.1em;
  border-radius:3px;
  border:2px solid transparent;
  cursor:pointer;
  transition:transform .08s ease,filter .14s ease,background .14s ease,color .14s ease;
}
.btn:active:not(:disabled){transform:translateY(1px)}
.btn--lg{padding:14px 30px;font-size:15px}
.btn--solid{color:#14161a;background:var(--hazard);border-color:#8a6a00}
.btn--solid:hover:not(:disabled){background:#f7ca1c}
.btn--outline{color:var(--ink);background:transparent;border-color:var(--line-2)}
.btn--outline:hover:not(:disabled){border-color:var(--hazard);color:var(--hazard)}
.btn--inverse{color:#14161a;background:var(--ink);border-color:var(--ink)}
.btn--inverse:hover:not(:disabled){background:var(--ink-2);border-color:var(--ink-2)}
.btn--danger{color:#f6ece9;background:var(--rust);border-color:#6d2a19}
.btn--danger:hover:not(:disabled){background:#b64a31}
.btn:disabled{
  color:var(--ink-3);
  background:var(--oil-3);
  border-color:var(--line);
  cursor:not-allowed;
}
.strip{
  height:10px;
  margin:22px 0;
  background:repeating-linear-gradient(45deg,var(--hazard) 0 10px,#15171b 10px 20px);
}
.receipt{
  margin:24px 0 0;
  padding:12px 16px;
  font-family:var(--mono);
  font-size:12px;
  letter-spacing:.06em;
  color:var(--ink-2);
  background:var(--oil-2);
  border:2px solid var(--line);
  border-left:4px solid var(--hazard);
}
.receipt.is-on{color:var(--ink);border-left-color:var(--green)}
@media (max-width:560px){
  .group{grid-template-columns:minmax(0,1fr)}
}`,
        js: `/* 点击回执：记录最近一次操作 */
(function () {
  var receipt = document.getElementById('receipt');
  var buttons = document.querySelectorAll('.btn');

  buttons.forEach(function (btn) {
    if (btn.disabled) { return; }
    btn.addEventListener('click', function () {
      receipt.textContent = '已执行：' + btn.textContent.trim() + ' · ' + new Date().toLocaleTimeString();
      receipt.classList.add('is-on');
    });
  });
})();`
      }
    },
    {
      id: 'ui_industrial_button_2',
      name: '工业 · 图标按钮',
      description: '工业图标按钮组：齿轮、扳手、电源与警示三角均为内联 SVG，方形硬边 1.5px 描边，可单选激活。',
      category: 'button',
      subCategoryId: 'sc_b_icon',
      tags: ['industrial', 'button', 'icon', 'toolbar'],
      files: {
        html: `<!DOCTYPE html>
<html lang="zh-CN">
<head>
<meta charset="UTF-8" />
<meta name="viewport" content="width=device-width, initial-scale=1.0" />
<title>图标按钮组 · Industrial</title>
<link rel="stylesheet" href="./style.css" />
</head>
<body>
<main class="stage">
  <header class="stage__head">
    <h1>设备工具栏</h1>
    <p>52 × 52 方形硬边图标按钮，1.5px 描边，单选激活。</p>
  </header>

  <div class="toolbar" id="toolbar">
    <button class="icon is-on" type="button" aria-label="参数设置" data-name="参数设置">
      <svg viewBox="0 0 24 24" aria-hidden="true">
        <circle cx="12" cy="12" r="3.2" />
        <path d="M12 2.8v2.6M12 18.6v2.6M2.8 12h2.6M18.6 12h2.6M5.5 5.5l1.9 1.9M16.6 16.6l1.9 1.9M18.5 5.5l-1.9 1.9M7.4 16.6l-1.9 1.9" />
      </svg>
    </button>
    <button class="icon" type="button" aria-label="维护工具" data-name="维护工具">
      <svg viewBox="0 0 24 24" aria-hidden="true">
        <path d="M14.6 3.4a5.2 5.2 0 0 0-4.6 7.8l-6.4 6.4a2 2 0 0 0 2.8 2.8l6.4-6.4a5.2 5.2 0 0 0 6.6-6.6l-3 3-2.6-.7-.7-2.6z" />
      </svg>
    </button>
    <button class="icon" type="button" aria-label="电源" data-name="电源">
      <svg viewBox="0 0 24 24" aria-hidden="true">
        <path d="M12 3v9" />
        <path d="M7.4 6.6a7 7 0 1 0 9.2 0" />
      </svg>
    </button>
    <button class="icon" type="button" aria-label="安全警示" data-name="安全警示">
      <svg viewBox="0 0 24 24" aria-hidden="true">
        <path d="M12 3.4 22 20.6H2z" />
        <path d="M12 9.4v5" />
        <path d="M12 17.2h.01" />
      </svg>
    </button>
    <span class="toolbar__sep" aria-hidden="true"></span>
    <button class="icon" type="button" aria-label="点检" data-name="点检">
      <svg viewBox="0 0 24 24" aria-hidden="true">
        <rect x="4" y="3.5" width="16" height="17" rx="1.6" />
        <path d="M8.4 8.4h7.2M8.4 12h7.2M8.4 15.6h4" />
      </svg>
    </button>
    <button class="icon" type="button" aria-label="锁定" data-name="锁定" disabled>
      <svg viewBox="0 0 24 24" aria-hidden="true">
        <rect x="5" y="10.5" width="14" height="9.5" rx="1.4" />
        <path d="M8.4 10.5V7.6a3.6 3.6 0 0 1 7.2 0v2.9" />
      </svg>
    </button>
  </div>

  <p class="status">
    <span class="status__lamp" id="lamp" aria-hidden="true"></span>
    <span id="tip">当前工具：参数设置</span>
  </p>
</main>

<script src="./script.js"></script>
</body>
</html>`,
        css: `:root{
  --oil:#15171b;
  --oil-2:#1d2025;
  --oil-3:#262a31;
  --line:#363b43;
  --line-2:#525963;
  --ink:#e9e7df;
  --ink-2:#a8a59d;
  --ink-3:#78756f;
  --hazard:#f2c200;
  --rust:#a2402a;
  --green:#4aa564;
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
    repeating-linear-gradient(90deg,rgba(255,255,255,.02) 0 1px,transparent 1px 28px),
    var(--oil);
  color:var(--ink);
  font-family:var(--sans);
  font-size:14px;
  -webkit-font-smoothing:antialiased;
}
.stage{width:min(560px,100%)}
.stage__head{text-align:center;margin-bottom:30px}
.stage__head h1{margin:0 0 10px;font-size:24px;font-weight:700;letter-spacing:.04em}
.stage__head p{margin:0;font-family:var(--mono);font-size:12px;color:var(--ink-3);letter-spacing:.06em}
.toolbar{
  display:inline-flex;
  align-items:center;
  gap:8px;
  padding:12px;
  background:var(--oil-2);
  border:3px double var(--line);
}
.toolbar__sep{width:1px;height:32px;background:var(--line-2)}
.icon{
  width:52px;
  height:52px;
  display:grid;
  place-items:center;
  color:var(--ink-2);
  background:var(--oil-3);
  border:1.5px solid var(--line-2);
  border-radius:0;
  cursor:pointer;
  transition:color .14s ease,background .14s ease,border-color .14s ease;
}
.icon svg{
  width:24px;
  height:24px;
  fill:none;
  stroke:currentColor;
  stroke-width:1.5;
  stroke-linecap:round;
  stroke-linejoin:round;
}
.icon:hover:not(:disabled){color:var(--hazard);border-color:var(--hazard)}
.icon.is-on{color:#14161a;background:var(--hazard);border-color:#8a6a00}
.icon:disabled{color:#454b54;background:var(--oil-2);border-color:var(--line);cursor:not-allowed}
.status{
  display:flex;
  align-items:center;
  justify-content:center;
  gap:10px;
  margin:26px 0 0;
  font-family:var(--mono);
  font-size:12px;
  letter-spacing:.08em;
  color:var(--ink-2);
}
.status__lamp{
  width:9px;
  height:9px;
  border-radius:50%;
  background:var(--green);
  box-shadow:0 0 6px rgba(74,165,100,.6);
}
@media (max-width:520px){
  .toolbar{flex-wrap:wrap;justify-content:center}
}`,
        js: `/* 图标按钮单选激活并更新状态行 */
(function () {
  var icons = document.querySelectorAll('.icon');
  var tip = document.getElementById('tip');
  var lamp = document.getElementById('lamp');

  icons.forEach(function (icon) {
    if (icon.disabled) { return; }
    icon.addEventListener('click', function () {
      icons.forEach(function (other) { other.classList.remove('is-on'); });
      icon.classList.add('is-on');
      tip.textContent = '当前工具：' + (icon.dataset.name || '');
      lamp.style.background = '#f2c200';
      lamp.style.boxShadow = '0 0 6px rgba(242,194,0,.6)';
    });
  });
})();`
      }
    },
    {
      id: 'ui_industrial_button_3',
      name: '工业 · 控制器件',
      description: '机床控制器件：启停拨杆开关、三档位选择、负载进度条与可拖动旋钮，读数实时联动。',
      category: 'button',
      subCategoryId: 'sc_b_control',
      tags: ['industrial', 'button', 'control', 'panel'],
      files: {
        html: `<!DOCTYPE html>
<html lang="zh-CN">
<head>
<meta charset="UTF-8" />
<meta name="viewport" content="width=device-width, initial-scale=1.0" />
<title>控制器件 · Industrial</title>
<link rel="stylesheet" href="./style.css" />
</head>
<body>
<main class="stage">
  <header class="stage__head">
    <h1>机床控制面板</h1>
    <p>启停开关、档位选择、负载条与旋钮，读数实时联动。</p>
  </header>

  <section class="panel">
    <div class="ctl">
      <span class="ctl__label">启停</span>
      <button class="sw" type="button" id="sw" role="switch" aria-checked="true">
        <span class="sw__body">
          <span class="sw__knob"></span>
        </span>
        <span class="sw__text" id="swText">运行</span>
      </button>
    </div>

    <div class="ctl">
      <span class="ctl__label">档位</span>
      <div class="gears" id="gears">
        <button class="gear is-on" type="button" data-gear="一档">I</button>
        <button class="gear" type="button" data-gear="二档">II</button>
        <button class="gear" type="button" data-gear="三档">III</button>
        <button class="gear" type="button" data-gear="四档">IV</button>
      </div>
    </div>

    <div class="ctl">
      <span class="ctl__label">负载</span>
      <span class="load">
        <span class="load__fill" id="loadFill"></span>
        <span class="load__mark" style="left:85%"></span>
      </span>
      <span class="ctl__value" id="loadVal">54%</span>
    </div>

    <div class="ctl">
      <span class="ctl__label">进给</span>
      <span class="load">
        <span class="load__fill load__fill--rust" id="feedFill"></span>
      </span>
      <span class="ctl__value" id="feedVal">41%</span>
    </div>

    <div class="ctl ctl--knob">
      <span class="ctl__label">倍率</span>
      <span class="knob" id="knob" tabindex="0" role="slider" aria-valuemin="0" aria-valuemax="100" aria-valuenow="50">
        <span class="knob__mark"></span>
      </span>
      <span class="ctl__value ctl__value--big" id="knobVal">50%</span>
    </div>

    <p class="tip" id="tip">运行 · 一档 · 负载 54% · 进给 41%</p>
  </section>
</main>

<script src="./script.js"></script>
</body>
</html>`,
        css: `:root{
  --oil:#15171b;
  --oil-2:#1d2025;
  --oil-3:#262a31;
  --line:#363b43;
  --line-2:#525963;
  --ink:#e9e7df;
  --ink-2:#a8a59d;
  --ink-3:#78756f;
  --hazard:#f2c200;
  --rust:#a2402a;
  --green:#4aa564;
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
    repeating-linear-gradient(90deg,rgba(255,255,255,.02) 0 1px,transparent 1px 28px),
    var(--oil);
  color:var(--ink);
  font-family:var(--sans);
  font-size:14px;
  -webkit-font-smoothing:antialiased;
}
.stage{width:min(560px,100%)}
.stage__head{text-align:center;margin-bottom:30px}
.stage__head h1{margin:0 0 10px;font-size:24px;font-weight:700;letter-spacing:.04em}
.stage__head p{margin:0;font-family:var(--mono);font-size:12px;color:var(--ink-3);letter-spacing:.06em}
.panel{
  padding:20px;
  background:var(--oil-2);
  border:3px double var(--line);
}
.ctl{
  display:flex;
  align-items:center;
  gap:16px;
  padding:14px 0;
  border-bottom:1px solid var(--line);
}
.ctl:last-of-type{border-bottom:0}
.ctl__label{
  flex:none;
  width:52px;
  font-family:var(--mono);
  font-size:11px;
  letter-spacing:.16em;
  color:var(--ink-3);
}
.ctl__value{
  flex:none;
  width:58px;
  text-align:right;
  font-family:var(--mono);
  font-size:14px;
  font-weight:700;
}
.ctl__value--big{font-size:18px;color:var(--hazard)}
.sw{
  display:flex;
  align-items:center;
  gap:12px;
  padding:0;
  background:transparent;
  border:0;
  cursor:pointer;
}
.sw__body{
  position:relative;
  width:58px;
  height:26px;
  background:var(--oil-3);
  border:2px solid var(--line-2);
  border-radius:2px;
}
.sw__knob{
  position:absolute;
  top:2px;
  left:2px;
  width:24px;
  height:18px;
  background:var(--ink-3);
  transition:transform .16s ease,background .16s ease;
}
.sw.is-on .sw__body{border-color:var(--green)}
.sw.is-on .sw__knob{transform:translateX(26px);background:var(--green)}
.sw__text{font-family:var(--mono);font-size:13px;font-weight:700;letter-spacing:.1em;color:var(--ink-3)}
.sw.is-on .sw__text{color:var(--green)}
.gears{display:flex;gap:6px}
.gear{
  width:44px;
  height:34px;
  font-family:var(--mono);
  font-size:13px;
  font-weight:700;
  letter-spacing:.06em;
  color:var(--ink-2);
  background:var(--oil-3);
  border:1.5px solid var(--line-2);
  border-radius:2px;
  cursor:pointer;
  transition:background .14s ease,color .14s ease,border-color .14s ease;
}
.gear:hover{color:var(--ink);border-color:var(--ink-3)}
.gear.is-on{color:#14161a;background:var(--hazard);border-color:#8a6a00}
.load{
  position:relative;
  flex:1;
  height:16px;
  background:var(--oil-3);
  border:1px solid var(--line);
}
.load__fill{display:block;height:100%;width:54%;background:repeating-linear-gradient(90deg,var(--hazard) 0 10px,#c99e00 10px 13px)}
.load__fill--rust{width:41%;background:repeating-linear-gradient(90deg,var(--rust) 0 10px,#7f3321 10px 13px)}
.load__mark{position:absolute;top:-4px;bottom:-4px;width:2px;background:var(--green)}
.ctl--knob{padding:20px 0 16px}
.knob{
  position:relative;
  flex:none;
  width:78px;
  height:78px;
  border-radius:50%;
  background:
    radial-gradient(circle at 38% 32%,#3d434c,#20242b 62%),
    var(--oil-3);
  border:2px solid var(--line-2);
  cursor:grab;
  touch-action:none;
}
.knob:active{cursor:grabbing}
.knob:focus-visible{outline:2px solid var(--hazard);outline-offset:3px}
.knob__mark{
  position:absolute;
  left:50%;
  top:8px;
  width:3px;
  height:22px;
  margin-left:-1.5px;
  background:var(--hazard);
  transform-origin:50% 31px;
  transform:rotate(0deg);
}
.tip{
  margin:16px 0 0;
  padding:10px 14px;
  font-family:var(--mono);
  font-size:12px;
  letter-spacing:.08em;
  color:var(--ink-2);
  background:var(--oil-3);
  border-left:3px solid var(--hazard);
}
@media (max-width:520px){
  .ctl{flex-wrap:wrap}
  .ctl__label{width:auto}
}`,
        js: `/* 控制面板：开关、档位、负载条与旋钮联动 */
(function () {
  var sw = document.getElementById('sw');
  var swText = document.getElementById('swText');
  var gears = document.querySelectorAll('.gear');
  var loadFill = document.getElementById('loadFill');
  var loadVal = document.getElementById('loadVal');
  var feedFill = document.getElementById('feedFill');
  var feedVal = document.getElementById('feedVal');
  var knob = document.getElementById('knob');
  var knobVal = document.getElementById('knobVal');
  var tip = document.getElementById('tip');
  var running = true;
  var gear = '一档';
  var load = 54;
  var feed = 41;
  var ratio = 50;

  function sync() {
    sw.classList.toggle('is-on', running);
    sw.setAttribute('aria-checked', running ? 'true' : 'false');
    swText.textContent = running ? '运行' : '停止';
    swText.style.color = running ? 'var(--green)' : 'var(--ink-3)';

    loadFill.style.width = load + '%';
    loadVal.textContent = load + '%';
    feedFill.style.width = feed + '%';
    feedVal.textContent = feed + '%';

    knobVal.textContent = ratio + '%';
    knob.setAttribute('aria-valuenow', String(ratio));
    knob.querySelector('.knob__mark').style.transform = 'rotate(' + (ratio * 3.6 - 90) + 'deg)';

    tip.textContent = (running ? '运行' : '停止') + ' · ' + gear + ' · 负载 ' + load + '% · 进给 ' + feed + '%';
  }

  sw.addEventListener('click', function () {
    running = !running;
    if (!running) {
      load = 0;
      feed = 0;
    } else {
      load = 54;
      feed = 41;
    }
    sync();
  });

  gears.forEach(function (item) {
    item.addEventListener('click', function () {
      gears.forEach(function (other) { other.classList.remove('is-on'); });
      item.classList.add('is-on');
      gear = item.dataset.gear;
      var step = Array.prototype.indexOf.call(gears, item) + 1;
      load = Math.min(96, 40 + step * 14);
      feed = Math.min(95, 25 + step * 16);
      sync();
    });
  });

  function setRatio(event) {
    var rect = knob.getBoundingClientRect();
    var dx = event.clientX - (rect.left + rect.width / 2);
    var dy = event.clientY - (rect.top + rect.height / 2);
    var angle = Math.atan2(dy, dx) * 180 / Math.PI + 90;
    if (angle < 0) { angle += 360; }
    ratio = Math.round((angle / 360) * 100);
    if (ratio > 80) { ratio = 80; }
    sync();
  }

  knob.addEventListener('pointerdown', function (event) {
    try {
      knob.setPointerCapture(event.pointerId);
    } catch (error) {
      // 某些环境不支持指针捕获，忽略即可
    }
    setRatio(event);
  });
  knob.addEventListener('pointermove', function (event) {
    if (event.buttons === 1) { setRatio(event); }
  });
  knob.addEventListener('keydown', function (event) {
    if (event.key === 'ArrowUp' || event.key === 'ArrowRight') {
      ratio = Math.min(80, ratio + 5);
      sync();
      event.preventDefault();
    }
    if (event.key === 'ArrowDown' || event.key === 'ArrowLeft') {
      ratio = Math.max(0, ratio - 5);
      sync();
      event.preventDefault();
    }
  });

  sync();
})();`
      }
    }
  ]
}
