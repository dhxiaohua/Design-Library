import type { DesignDraft } from './types'

/**
 * 蒸汽波 Vaporwave
 * 视觉规则：洋红粉与青蓝在深夜紫黑底上对撞，透视网格地面、CRT 扫描线、Win95 立体边框与等宽标题共同构成 80/90 年代消费电子的梦幻混搭。
 */
export function vaporwaveDrafts(): DesignDraft[] {
  return [
    {
      id: 'ui_vaporwave_page_1',
      name: '蒸汽波 · 午夜电台',
      description: '粉紫渐变夜空配透视网格地面，中间是带色散故障效果的大标题与收听按钮，底部固定播放控制条展示当前曲目与进度。',
      category: 'page',
      subCategoryId: 'sc_p_content',
      tags: ['vaporwave', 'page', 'radio', 'midnight'],
      files: {
        html: `<!DOCTYPE html>
<html lang="zh-CN">
<head>
<meta charset="UTF-8" />
<meta name="viewport" content="width=device-width, initial-scale=1.0" />
<title>午夜电台 · Vaporwave</title>
<link rel="stylesheet" href="./style.css" />
</head>
<body>
<div class="sky" aria-hidden="true">
  <span class="sky__sun"></span>
  <span class="sky__star sky__star--a"></span>
  <span class="sky__star sky__star--b"></span>
  <span class="sky__star sky__star--c"></span>
  <span class="sky__star sky__star--d"></span>
  <span class="sky__ripple sky__ripple--1"></span>
  <span class="sky__ripple sky__ripple--2"></span>
</div>
<div class="grid-floor" aria-hidden="true"></div>
<div class="scanline" aria-hidden="true"></div>

<header class="topbar">
  <span class="brand">MIDNIGHT RADIO</span>
  <span class="brand__jp">ミッドナイト</span>
  <span class="topbar__right"><span class="clock" id="clock">00:00:00</span></span>
</header>

<main class="stage">
  <section class="hero">
    <p class="hero__kicker">FLUORESCENT · EST. 1987</p>
    <h1 class="hero__title" data-text="MIDNIGHT">MIDNIGHT</h1>
    <h2 class="hero__title hero__title--sub" data-text="AQUA">AQUA</h2>
    <p class="hero__lead">深夜电子频道 · 每晚 22:00 — 04:00 循环播放</p>
    <div class="hero__actions">
      <button class="btn btn--primary" id="playBtn" type="button">▶ 收听直播</button>
      <button class="btn" id="favBtn" type="button">☆ 收藏频道</button>
    </div>
  </section>

  <section class="schedule">
    <h3 class="schedule__title">节目单 <span>_SCHEDULE_</span></h3>
    <ul class="schedule__list" id="scheduleList">
      <li class="slot is-on" data-title="Neon Sunset Drive" data-artist="Mariko Vhs" data-len="204">
        <span class="slot__time">22:00</span>
        <span class="slot__name">Neon Sunset Drive</span>
        <span class="slot__artist">Mariko Vhs</span>
      </li>
      <li class="slot" data-title="Palm Mall After Rain" data-artist="Glass Taxi" data-len="257">
        <span class="slot__time">22:30</span>
        <span class="slot__name">Palm Mall After Rain</span>
        <span class="slot__artist">Glass Taxi</span>
      </li>
      <li class="slot" data-title="VHS Rainbow Memory" data-artist="Cassette Ghost" data-len="191">
        <span class="slot__time">23:10</span>
        <span class="slot__name">VHS Rainbow Memory</span>
        <span class="slot__artist">Cassette Ghost</span>
      </li>
      <li class="slot" data-title="Strawberry Soda" data-artist="Mariko Vhs" data-len="223">
        <span class="slot__time">23:50</span>
        <span class="slot__name">Strawberry Soda</span>
        <span class="slot__artist">Mariko Vhs</span>
      </li>
      <li class="slot" data-title="Orbital Elevator" data-artist="Yuu Kansai" data-len="238">
        <span class="slot__time">00:30</span>
        <span class="slot__name">Orbital Elevator</span>
        <span class="slot__artist">Yuu Kansai</span>
      </li>
    </ul>
  </section>
</main>

<section class="deck">
  <div class="deck__now">
    <span class="deck__label">正在播放</span>
    <strong class="deck__title" id="nowTitle">Neon Sunset Drive</strong>
    <span class="deck__artist" id="nowArtist">Mariko Vhs</span>
  </div>
  <div class="deck__bar"><span class="deck__fill" id="progress"></span></div>
  <div class="deck__ctrl">
    <button class="icon" id="prevBtn" type="button" aria-label="上一首">◀◀</button>
    <button class="icon icon--main" id="toggleBtn" type="button" aria-label="播放或暂停">▶</button>
    <button class="icon" id="nextBtn" type="button" aria-label="下一首">▶▶</button>
    <span class="deck__time" id="timeText">0:00 / 3:24</span>
  </div>
</section>

<script src="./script.js"></script>
</body>
</html>`,
        css: `:root{
  --night:#1a0a2e;
  --violet:#7b2ff7;
  --pink:#ff2e9a;
  --pink-2:#ff9ad5;
  --cyan:#05d9e8;
  --cyan-2:#8bf3ff;
  --gold:#ffd36b;
  --ink:#f7e9ff;
  --ink-dim:#c0a2dd;
  --panel:rgba(32,13,56,.66);
  --line:rgba(255,46,154,.38);
  --sans:-apple-system,"Segoe UI","PingFang SC","Microsoft YaHei",sans-serif;
  --mono:ui-monospace,"Cascadia Code",Consolas,monospace;
}
*{box-sizing:border-box}
body{
  margin:0;
  min-height:100vh;
  padding-bottom:190px;
  overflow-x:hidden;
  background:
    radial-gradient(1100px 620px at 50% 116%,rgba(5,217,232,.24),transparent 62%),
    radial-gradient(760px 420px at 12% 6%,rgba(255,46,154,.26),transparent 60%),
    linear-gradient(180deg,#421063 0%,#5a1a6d 26%,#230c3c 62%,#150823 100%);
  color:var(--ink);
  font-family:var(--sans);
  -webkit-font-smoothing:antialiased;
}
.sky{position:fixed;inset:0;z-index:0;pointer-events:none;overflow:hidden}
.sky__sun{
  position:absolute;
  left:50%;top:14%;
  width:min(44vw,400px);
  aspect-ratio:1;
  transform:translateX(-50%);
  border-radius:50%;
  background:linear-gradient(180deg,#ffe37a 0%,#ff6bb5 46%,#a63bd6 100%);
  box-shadow:0 0 110px rgba(255,107,181,.4);
}
.sky__sun::after{
  content:"";
  position:absolute;
  inset:0;
  border-radius:50%;
  background:repeating-linear-gradient(180deg,rgba(26,10,46,.9) 0 3px,transparent 3px 10px);
  -webkit-mask-image:linear-gradient(180deg,transparent 44%,#000 54%);
  mask-image:linear-gradient(180deg,transparent 44%,#000 54%);
}
.sky__star{position:absolute;width:5px;height:5px;border-radius:50%;background:var(--cyan-2);box-shadow:0 0 12px var(--cyan)}
.sky__star--a{left:16%;top:22%;animation:twinkle 3.2s ease-in-out infinite}
.sky__star--b{left:78%;top:16%;width:7px;height:7px;background:var(--pink-2);box-shadow:0 0 14px var(--pink);animation:twinkle 4.1s ease-in-out .6s infinite}
.sky__star--c{left:66%;top:38%;width:4px;height:4px;animation:twinkle 2.6s ease-in-out 1.1s infinite}
.sky__star--d{left:26%;top:9%;width:4px;height:4px;background:#fff;box-shadow:0 0 10px #fff;animation:twinkle 3.7s ease-in-out .3s infinite}
@keyframes twinkle{0%,100%{opacity:1;transform:scale(1)}50%{opacity:.25;transform:scale(.6)}}
.sky__ripple{
  position:absolute;
  left:50%;top:38%;
  width:520px;height:520px;
  margin-left:-260px;
  border:1px solid rgba(139,243,255,.22);
  border-radius:50%;
  animation:ripple 6s linear infinite;
}
.sky__ripple--2{animation-delay:-3s;width:700px;height:700px;margin-left:-350px}
@keyframes ripple{0%{transform:scale(.6);opacity:.55}100%{transform:scale(1.25);opacity:0}}
.grid-floor{
  position:fixed;
  left:-60%;right:-60%;bottom:-34vh;
  height:78vh;
  z-index:0;
  pointer-events:none;
  background-image:
    linear-gradient(rgba(255,46,154,.55) 1px,transparent 1px),
    linear-gradient(90deg,rgba(5,217,232,.42) 1px,transparent 1px);
  background-size:64px 64px;
  transform:perspective(340px) rotateX(72deg);
  transform-origin:50% 0;
  animation:gridrun 1.5s linear infinite;
}
@keyframes gridrun{from{background-position:0 0,0 0}to{background-position:0 64px,0 0}}
.scanline{
  position:fixed;
  inset:0;
  z-index:6;
  pointer-events:none;
  background:repeating-linear-gradient(180deg,rgba(255,255,255,.05) 0 1px,transparent 1px 3px);
}
.topbar{
  position:relative;
  z-index:3;
  display:flex;
  align-items:center;
  gap:18px;
  padding:20px 32px;
  border-bottom:1px solid var(--line);
}
.brand{
  font-family:var(--mono);
  font-size:15px;
  font-weight:700;
  letter-spacing:.24em;
  color:var(--cyan);
  text-shadow:0 0 14px rgba(5,217,232,.6);
}
.brand__jp{
  padding:2px 10px;
  font-size:12px;
  letter-spacing:.3em;
  color:var(--pink-2);
  border:1px solid var(--line);
}
.topbar__right{margin-left:auto}
.clock{font-family:var(--mono);font-size:14px;letter-spacing:.14em;color:var(--gold)}
.stage{position:relative;z-index:2;max-width:1080px;margin:0 auto;padding:70px 32px 40px}
.hero{text-align:center;padding-bottom:56px}
.hero__kicker{
  margin:0 0 22px;
  font-family:var(--mono);
  font-size:12px;
  letter-spacing:.42em;
  color:#ffc8e8;
  text-shadow:0 2px 10px rgba(20,4,40,.95);
}
.hero__title{
  position:relative;
  display:block;
  width:fit-content;
  margin:0 auto;
  font-family:var(--mono);
  font-size:clamp(44px,9vw,108px);
  font-weight:700;
  line-height:1.02;
  letter-spacing:.06em;
  color:#fff;
  text-shadow:3px 0 var(--pink),-3px 0 var(--cyan);
}
.hero__title--sub{
  margin-top:-.06em;
  color:transparent;
  -webkit-text-stroke:2px var(--pink);
  text-shadow:none;
}
.hero__title::before,.hero__title::after{
  content:attr(data-text);
  position:absolute;
  inset:0;
  pointer-events:none;
}
.hero__title::before{color:var(--cyan);transform:translate(-4px,0);clip-path:inset(0 0 58% 0);animation:glitchA 3.2s steps(2,end) infinite}
.hero__title::after{color:var(--pink);transform:translate(4px,0);clip-path:inset(56% 0 0 0);animation:glitchB 2.7s steps(2,end) infinite}
@keyframes glitchA{0%,86%,100%{transform:translate(-4px,0)}91%{transform:translate(-16px,3px)}95%{transform:translate(7px,-2px)}}
@keyframes glitchB{0%,84%,100%{transform:translate(4px,0)}89%{transform:translate(15px,-3px)}94%{transform:translate(-7px,2px)}}
.hero__lead{
  margin:26px auto 0;
  max-width:520px;
  font-size:15px;
  line-height:1.9;
  color:#f2e2ff;
  text-shadow:0 2px 12px rgba(20,4,40,.95),0 0 26px rgba(20,4,40,.8);
}
.hero__actions{display:flex;justify-content:center;gap:14px;flex-wrap:wrap;margin-top:34px}
.btn{
  padding:12px 26px;
  font-family:var(--mono);
  font-size:13px;
  letter-spacing:.14em;
  color:var(--ink);
  background:rgba(123,47,247,.18);
  border:2px solid var(--pink);
  border-radius:2px;
  cursor:pointer;
  box-shadow:4px 4px 0 rgba(255,46,154,.25);
  transition:transform .12s ease,box-shadow .12s ease,background .18s ease;
}
.btn:hover{background:rgba(255,46,154,.24)}
.btn:active{transform:translate(4px,4px);box-shadow:0 0 0 rgba(0,0,0,0)}
.btn--primary{
  color:#1a0a2e;
  background:linear-gradient(120deg,var(--pink),var(--cyan));
  border-color:var(--cyan-2);
  text-shadow:0 1px 0 rgba(255,255,255,.35);
}
.btn--primary:hover{filter:brightness(1.08)}
.btn.is-on{color:var(--gold);border-color:var(--gold)}
.schedule{max-width:760px;margin:0 auto}
.schedule__title{
  margin:0 0 16px;
  font-family:var(--mono);
  font-size:13px;
  letter-spacing:.3em;
  color:var(--cyan);
}
.schedule__title span{color:var(--pink-2);letter-spacing:.16em;margin-left:8px}
.schedule__list{
  list-style:none;
  margin:0;
  padding:0;
  border:1px solid var(--line);
  background:var(--panel);
  backdrop-filter:blur(6px);
}
.slot{
  display:grid;
  grid-template-columns:70px minmax(0,1fr) auto;
  align-items:center;
  gap:18px;
  padding:16px 22px;
  border-bottom:1px solid rgba(255,46,154,.16);
  cursor:pointer;
  transition:background .16s ease;
}
.slot:last-child{border-bottom:0}
.slot:hover{background:rgba(255,46,154,.1)}
.slot.is-on{background:rgba(5,217,232,.12);box-shadow:inset 3px 0 0 var(--cyan)}
.slot__time{font-family:var(--mono);font-size:13px;color:var(--gold);letter-spacing:.08em}
.slot__name{font-size:15px;font-weight:600}
.slot.is-on .slot__name{color:var(--cyan-2)}
.slot__artist{font-family:var(--mono);font-size:12px;color:var(--ink-dim)}
.deck{
  position:fixed;
  left:0;right:0;bottom:0;
  z-index:4;
  display:grid;
  grid-template-columns:minmax(0,1fr) minmax(180px,.7fr) auto;
  align-items:center;
  gap:26px;
  padding:18px 32px;
  background:linear-gradient(180deg,rgba(26,10,46,.2),rgba(20,8,38,.95));
  border-top:1px solid var(--line);
  backdrop-filter:blur(10px);
}
.deck__now{display:flex;flex-direction:column;gap:3px;min-width:0}
.deck__label{font-family:var(--mono);font-size:10px;letter-spacing:.3em;color:var(--pink-2)}
.deck__title{font-size:18px;font-weight:700;color:var(--ink)}
.deck__artist{font-family:var(--mono);font-size:12px;color:var(--ink-dim)}
.deck__bar{height:8px;background:rgba(255,255,255,.1);border:1px solid rgba(139,243,255,.3)}
.deck__fill{display:block;height:100%;width:0;background:linear-gradient(90deg,var(--pink),var(--cyan));box-shadow:0 0 14px rgba(255,46,154,.7);transition:width .3s linear}
.deck__ctrl{display:flex;align-items:center;gap:12px}
.icon{
  width:40px;height:40px;
  display:grid;place-items:center;
  font-size:13px;
  color:var(--cyan-2);
  background:transparent;
  border:1px solid rgba(139,243,255,.35);
  border-radius:50%;
  cursor:pointer;
  transition:color .16s ease,border-color .16s ease,box-shadow .16s ease;
}
.icon:hover{color:var(--pink-2);border-color:var(--pink);box-shadow:0 0 16px rgba(255,46,154,.5)}
.icon--main{
  width:48px;height:48px;
  font-size:17px;
  color:#1a0a2e;
  background:linear-gradient(140deg,var(--pink),var(--cyan));
  border-color:transparent;
}
.icon--main:hover{color:#1a0a2e;box-shadow:0 0 22px rgba(255,46,154,.7)}
.deck__time{font-family:var(--mono);font-size:12px;color:var(--ink-dim);letter-spacing:.08em}
body.is-playing .deck__label{color:var(--cyan-2)}
@media (max-width:760px){
  .topbar{padding:16px 18px;gap:12px}
  .brand__jp{display:none}
  .stage{padding:44px 18px 30px}
  .deck{grid-template-columns:1fr;gap:14px;padding:16px 18px}
  .deck__ctrl{justify-content:flex-start}
  .slot{grid-template-columns:56px minmax(0,1fr);gap:10px}
  .slot__artist{grid-column:2}
}`,
        js: `/* 电台控制条：播放进度推进、节目单切换、频道收藏 */
(function () {
  var slots = Array.prototype.slice.call(document.querySelectorAll('#scheduleList .slot'));
  var titleEl = document.getElementById('nowTitle');
  var artistEl = document.getElementById('nowArtist');
  var fillEl = document.getElementById('progress');
  var timeEl = document.getElementById('timeText');
  var toggleBtn = document.getElementById('toggleBtn');
  var playBtn = document.getElementById('playBtn');
  var favBtn = document.getElementById('favBtn');
  var clock = document.getElementById('clock');
  var timer = null;
  var seconds = 0;
  var total = 204;

  function pad(n) { return n < 10 ? '0' + n : '' + n; }

  function format(s) {
    var m = Math.floor(s / 60);
    var r = Math.floor(s % 60);
    return m + ':' + pad(r);
  }

  function render() {
    fillEl.style.width = (seconds / total * 100).toFixed(2) + '%';
    timeEl.textContent = format(seconds) + ' / ' + format(total);
  }

  function start() {
    if (timer) { return; }
    timer = setInterval(function () {
      seconds += 1;
      if (seconds >= total) { seconds = 0; }
      render();
    }, 1000);
    toggleBtn.textContent = '❚❚';
    document.body.classList.add('is-playing');
  }

  function stop() {
    if (timer) { clearInterval(timer); }
    timer = null;
    toggleBtn.textContent = '▶';
    document.body.classList.remove('is-playing');
  }

  function pick(item) {
    slots.forEach(function (slot) { slot.classList.toggle('is-on', slot === item); });
    titleEl.textContent = item.dataset.title;
    artistEl.textContent = item.dataset.artist;
    total = Number(item.dataset.len);
    seconds = 0;
    render();
  }

  function step(dir) {
    var index = slots.findIndex(function (slot) { return slot.classList.contains('is-on'); });
    if (index < 0) { index = 0; }
    var next = (index + dir + slots.length) % slots.length;
    pick(slots[next]);
  }

  toggleBtn.addEventListener('click', function () {
    if (timer) { stop(); } else { start(); }
  });

  playBtn.addEventListener('click', function () {
    if (timer) { stop(); } else { start(); }
    playBtn.textContent = timer ? '❚❚ 正在收听' : '▶ 收听直播';
  });

  favBtn.addEventListener('click', function () {
    var on = favBtn.classList.toggle('is-on');
    favBtn.textContent = on ? '★ 已收藏频道' : '☆ 收藏频道';
  });

  document.getElementById('prevBtn').addEventListener('click', function () { step(-1); });
  document.getElementById('nextBtn').addEventListener('click', function () { step(1); });

  slots.forEach(function (slot) {
    slot.addEventListener('click', function () { pick(slot); });
  });

  function tick() {
    var d = new Date();
    clock.textContent = pad(d.getHours()) + ':' + pad(d.getMinutes()) + ':' + pad(d.getSeconds());
  }

  tick();
  setInterval(tick, 1000);
  render();
})();`
      }
    },
    {
      id: 'ui_vaporwave_page_2',
      name: '蒸汽波 · 终端播放器',
      description: '复古终端窗口样式的播放器应用，CRT 边框内含实时频谱柱、播放状态灯与可点选切换的播放列表。',
      category: 'page',
      subCategoryId: 'sc_p_app',
      tags: ['vaporwave', 'page', 'player', 'terminal'],
      files: {
        html: `<!DOCTYPE html>
<html lang="zh-CN">
<head>
<meta charset="UTF-8" />
<meta name="viewport" content="width=device-width, initial-scale=1.0" />
<title>终端播放器 · Vaporwave</title>
<link rel="stylesheet" href="./style.css" />
</head>
<body>
<div class="scanline" aria-hidden="true"></div>

<main class="stage">
  <section class="crt">
    <header class="crt__bar">
      <span class="crt__dot crt__dot--r"></span>
      <span class="crt__dot crt__dot--y"></span>
      <span class="crt__dot crt__dot--g"></span>
      <span class="crt__title">AQUA_PLAYER.EXE</span>
      <span class="crt__led" id="led" aria-hidden="true"></span>
    </header>

    <div class="crt__body">
      <section class="scope">
        <div class="scope__screen">
          <div class="scope__wave" id="wave" aria-hidden="true"></div>
          <div class="scope__info">
            <span class="scope__label">NOW PLAYING</span>
            <strong class="scope__title" id="npTitle">Neon Sunset Drive</strong>
            <span class="scope__meta" id="npMeta">Mariko Vhs · 3:24</span>
          </div>
        </div>
        <div class="scope__ctrl">
          <button class="key" id="ppBtn" type="button">▶ / ❚❚</button>
          <button class="key" id="loopBtn" type="button">LOOP</button>
          <span class="scope__vol"><span class="scope__volfill" id="volFill"></span></span>
          <span class="scope__voltext" id="volText">VOL 80</span>
        </div>
      </section>

      <aside class="playlist">
        <h3 class="playlist__title">PLAYLIST <span>01-05</span></h3>
        <ol class="playlist__list" id="plist">
          <li class="pl is-on" data-title="Neon Sunset Drive" data-artist="Mariko Vhs" data-len="3:24">
            <span class="pl__no">01</span><span class="pl__name">Neon Sunset Drive</span><span class="pl__len">3:24</span>
          </li>
          <li class="pl" data-title="Palm Mall After Rain" data-artist="Glass Taxi" data-len="4:17">
            <span class="pl__no">02</span><span class="pl__name">Palm Mall After Rain</span><span class="pl__len">4:17</span>
          </li>
          <li class="pl" data-title="VHS Rainbow Memory" data-artist="Cassette Ghost" data-len="3:11">
            <span class="pl__no">03</span><span class="pl__name">VHS Rainbow Memory</span><span class="pl__len">3:11</span>
          </li>
          <li class="pl" data-title="Strawberry Soda" data-artist="Mariko Vhs" data-len="3:43">
            <span class="pl__no">04</span><span class="pl__name">Strawberry Soda</span><span class="pl__len">3:43</span>
          </li>
          <li class="pl" data-title="Orbital Elevator" data-artist="Yuu Kansai" data-len="3:58">
            <span class="pl__no">05</span><span class="pl__name">Orbital Elevator</span><span class="pl__len">3:58</span>
          </li>
        </ol>
        <p class="playlist__foot" id="status">READY.</p>
      </aside>
    </div>

    <footer class="crt__foot">
      <span class="crt__jp">オーディオ装置</span>
      <span>48.0 kHz · STEREO · 24BIT</span>
    </footer>
  </section>
</main>

<script src="./script.js"></script>
</body>
</html>`,
        css: `:root{
  --night:#150a26;
  --violet:#7b2ff7;
  --pink:#ff2e9a;
  --pink-2:#ff9ad5;
  --cyan:#05d9e8;
  --cyan-2:#8bf3ff;
  --gold:#ffd36b;
  --ink:#f2e6ff;
  --ink-dim:#a98fd0;
  --bezel:#2a1642;
  --line:rgba(5,217,232,.3);
  --sans:-apple-system,"Segoe UI","PingFang SC","Microsoft YaHei",sans-serif;
  --mono:ui-monospace,"Cascadia Code",Consolas,monospace;
}
*{box-sizing:border-box}
body{
  margin:0;
  min-height:100vh;
  display:grid;
  place-items:center;
  padding:40px 18px;
  background:
    radial-gradient(800px 460px at 50% 0%,rgba(255,46,154,.22),transparent 62%),
    radial-gradient(700px 420px at 14% 100%,rgba(5,217,232,.18),transparent 64%),
    linear-gradient(180deg,#2b0f4a,#120723);
  color:var(--ink);
  font-family:var(--sans);
  -webkit-font-smoothing:antialiased;
}
.scanline{
  position:fixed;
  inset:0;
  z-index:9;
  pointer-events:none;
  background:repeating-linear-gradient(180deg,rgba(0,0,0,.24) 0 1px,transparent 1px 3px);
}
.stage{width:min(960px,100%)}
.crt{
  border:12px solid var(--bezel);
  border-radius:20px;
  background:#0d0519;
  box-shadow:0 0 0 2px rgba(139,77,255,.5),0 30px 70px rgba(0,0,0,.6),inset 0 0 60px rgba(255,46,154,.1);
}
.crt__bar{
  display:flex;
  align-items:center;
  gap:9px;
  padding:10px 16px;
  background:linear-gradient(90deg,var(--violet),var(--pink));
}
.crt__dot{width:11px;height:11px;border-radius:50%;background:#2a1642}
.crt__dot--r{background:#ff5f6d}
.crt__dot--y{background:var(--gold)}
.crt__dot--g{background:#5ff2a0}
.crt__title{
  margin-left:10px;
  font-family:var(--mono);
  font-size:12px;
  letter-spacing:.22em;
  color:#1c0733;
  font-weight:700;
}
.crt__led{
  margin-left:auto;
  width:9px;height:9px;
  border-radius:50%;
  background:#3a2050;
}
.crt__led.is-on{background:#5ff2a0;box-shadow:0 0 12px #5ff2a0}
.crt__body{display:grid;grid-template-columns:minmax(0,1.25fr) minmax(240px,.75fr);gap:18px;padding:20px}
.scope__screen{
  padding:16px 18px 20px;
  background:radial-gradient(120% 120% at 50% 0%,#1e0c34,#0a0316 70%);
  border:1px solid var(--line);
  border-radius:4px;
  box-shadow:inset 0 0 40px rgba(5,217,232,.1);
}
.scope__wave{display:flex;align-items:flex-end;gap:3px;height:96px;padding:0 2px}
.scope__wave i{
  flex:1;
  min-width:2px;
  height:12%;
  background:linear-gradient(180deg,var(--cyan-2),var(--cyan) 40%,var(--pink));
  box-shadow:0 0 7px rgba(5,217,232,.55);
  transition:height .1s linear;
}
.scope__info{display:flex;flex-direction:column;gap:5px;margin-top:18px;padding-top:14px;border-top:1px dashed rgba(5,217,232,.28)}
.scope__label{font-family:var(--mono);font-size:10px;letter-spacing:.32em;color:var(--pink-2)}
.scope__title{font-size:21px;font-weight:700;color:var(--cyan-2);text-shadow:0 0 16px rgba(139,243,255,.5)}
.scope__meta{font-family:var(--mono);font-size:12px;color:var(--ink-dim)}
.scope__ctrl{display:flex;align-items:center;gap:12px;margin-top:16px;flex-wrap:wrap}
.key{
  padding:9px 16px;
  font-family:var(--mono);
  font-size:12px;
  letter-spacing:.14em;
  color:var(--cyan);
  background:linear-gradient(180deg,#31195a,#1d0c38);
  border:2px solid #0d0519;
  box-shadow:inset 1px 1px 0 rgba(139,243,255,.4),inset -1px -1px 0 rgba(5,217,232,.3),3px 3px 0 rgba(5,217,232,.25);
  cursor:pointer;
}
.key:hover{color:var(--pink-2);box-shadow:inset 1px 1px 0 rgba(255,154,213,.5),inset -1px -1px 0 rgba(255,46,154,.35),3px 3px 0 rgba(255,46,154,.3)}
.key:active{transform:translate(3px,3px);box-shadow:inset 1px 1px 0 rgba(255,154,213,.4),0 0 0 rgba(0,0,0,0)}
.key.is-on{color:#1c0733;background:linear-gradient(180deg,var(--pink-2),var(--pink));border-color:var(--pink)}
.scope__vol{flex:1;min-width:80px;height:8px;background:rgba(255,255,255,.08);border:1px solid rgba(5,217,232,.28)}
.scope__volfill{display:block;height:100%;width:80%;background:linear-gradient(90deg,var(--cyan),var(--pink));transition:width .2s ease}
.scope__voltext{font-family:var(--mono);font-size:11px;color:var(--ink-dim);letter-spacing:.1em}
.playlist{display:flex;flex-direction:column;border:1px solid var(--line);background:rgba(14,5,28,.8);border-radius:4px}
.playlist__title{
  margin:0;
  padding:12px 16px;
  font-family:var(--mono);
  font-size:12px;
  letter-spacing:.24em;
  color:var(--gold);
  border-bottom:1px solid var(--line);
}
.playlist__title span{float:right;color:var(--ink-dim);letter-spacing:.12em}
.playlist__list{list-style:none;margin:0;padding:0;flex:1}
.pl{
  display:grid;
  grid-template-columns:30px minmax(0,1fr) auto;
  align-items:center;
  gap:10px;
  padding:11px 16px;
  border-bottom:1px solid rgba(5,217,232,.12);
  cursor:pointer;
  font-size:13px;
  transition:background .15s ease;
}
.pl:hover{background:rgba(255,46,154,.1)}
.pl.is-on{background:rgba(5,217,232,.12);box-shadow:inset 3px 0 0 var(--pink)}
.pl__no{font-family:var(--mono);font-size:11px;color:var(--pink-2)}
.pl__name{overflow:hidden;text-overflow:ellipsis;white-space:nowrap}
.pl.is-on .pl__name{color:var(--cyan-2)}
.pl__len{font-family:var(--mono);font-size:11px;color:var(--ink-dim)}
.playlist__foot{
  margin:0;
  padding:10px 16px;
  font-family:var(--mono);
  font-size:11px;
  letter-spacing:.12em;
  color:var(--cyan);
  border-top:1px solid var(--line);
  background:rgba(5,217,232,.06);
}
.crt__foot{
  display:flex;
  justify-content:space-between;
  gap:16px;
  padding:9px 18px;
  font-family:var(--mono);
  font-size:11px;
  letter-spacing:.14em;
  color:var(--ink-dim);
  background:#0d0519;
  border-top:1px solid var(--line);
}
.crt__jp{color:var(--pink-2);letter-spacing:.3em}
@media (max-width:820px){
  .crt__body{grid-template-columns:1fr}
  body{padding:20px 12px}
  .crt{border-width:8px}
}`,
        js: `/* 终端播放器：频谱柱驱动、播放状态与列表切换 */
(function () {
  var wave = document.getElementById('wave');
  var bars = [];
  var i;
  for (i = 0; i < 28; i += 1) {
    var bar = document.createElement('i');
    bar.style.height = '12%';
    wave.appendChild(bar);
    bars.push(bar);
  }

  var rows = Array.prototype.slice.call(document.querySelectorAll('#plist .pl'));
  var npTitle = document.getElementById('npTitle');
  var npMeta = document.getElementById('npMeta');
  var statusEl = document.getElementById('status');
  var led = document.getElementById('led');
  var ppBtn = document.getElementById('ppBtn');
  var loopBtn = document.getElementById('loopBtn');
  var volFill = document.getElementById('volFill');
  var volText = document.getElementById('volText');
  var timer = null;
  var volume = 80;

  function paint() {
    for (var n = 0; n < bars.length; n += 1) {
      var base = 14 + Math.abs(Math.sin(n * 0.7 + Date.now() / 260)) * 78;
      bars[n].style.height = base.toFixed(1) + '%';
    }
  }

  function start() {
    if (timer) { return; }
    timer = setInterval(paint, 110);
    led.classList.add('is-on');
    statusEl.textContent = 'PLAYING.';
    ppBtn.classList.add('is-on');
  }

  function stop() {
    if (timer) { clearInterval(timer); }
    timer = null;
    for (var n = 0; n < bars.length; n += 1) { bars[n].style.height = '10%'; }
    led.classList.remove('is-on');
    statusEl.textContent = 'PAUSED.';
    ppBtn.classList.remove('is-on');
  }

  function select(row) {
    rows.forEach(function (item) { item.classList.toggle('is-on', item === row); });
    npTitle.textContent = row.dataset.title;
    npMeta.textContent = row.dataset.artist + ' · ' + row.dataset.len;
    statusEl.textContent = 'LOADING ' + row.dataset.title + ' ...';
    if (!timer) { start(); }
  }

  ppBtn.addEventListener('click', function () {
    if (timer) { stop(); } else { start(); }
  });

  loopBtn.addEventListener('click', function () {
    var on = loopBtn.classList.toggle('is-on');
    statusEl.textContent = on ? 'LOOP ON.' : 'LOOP OFF.';
  });

  volFill.parentNode.addEventListener('click', function (event) {
    var box = volFill.parentNode.getBoundingClientRect();
    volume = Math.round(Math.min(100, Math.max(0, (event.clientX - box.left) / box.width * 100)));
    volFill.style.width = volume + '%';
    volText.textContent = 'VOL ' + volume;
  });

  rows.forEach(function (row) {
    row.addEventListener('click', function () { select(row); });
  });

  paint();
})();`
      }
    },
    {
      id: 'ui_vaporwave_page_3',
      name: '蒸汽波 · 数字商店',
      description: 'Windows 95 风格的立体窗口列出数字商品，缩略图用渐变方块绘制，支持分类筛选与加入清单统计。',
      category: 'page',
      subCategoryId: 'sc_p_catalog',
      tags: ['vaporwave', 'page', 'catalog', 'win95'],
      files: {
        html: `<!DOCTYPE html>
<html lang="zh-CN">
<head>
<meta charset="UTF-8" />
<meta name="viewport" content="width=device-width, initial-scale=1.0" />
<title>数字商店 · Vaporwave</title>
<link rel="stylesheet" href="./style.css" />
</head>
<body>
<div class="desktop">
  <section class="win">
    <header class="win__titlebar">
      <span class="win__icon" aria-hidden="true"></span>
      <span class="win__name">AQUA_MALL.EXE</span>
      <span class="win__ctrls">
        <button type="button" aria-label="最小化">_</button>
        <button type="button" aria-label="最大化">□</button>
        <button type="button" aria-label="关闭">×</button>
      </span>
    </header>

    <nav class="win__menubar">
      <span>文件</span><span>编辑</span><span>视图</span><span>帮助</span>
    </nav>

    <div class="win__toolbar">
      <span class="tool__label">分类</span>
      <button class="tool is-on" type="button" data-filter="all">全部</button>
      <button class="tool" type="button" data-filter="tape">磁带</button>
      <button class="tool" type="button" data-filter="loop">循环音</button>
      <button class="tool" type="button" data-filter="pack">素材包</button>
    </div>

    <ul class="goods" id="goods">
      <li class="good" data-kind="tape">
        <span class="good__thumb good__thumb--1" aria-hidden="true"></span>
        <span class="good__info">
          <strong class="good__name">城市黎明 · 磁带版</strong>
          <span class="good__meta">MK-1988 · 全新 · 限量 300 盘</span>
        </span>
        <span class="good__price">¥ 128</span>
        <button class="good__buy" type="button">加入</button>
      </li>
      <li class="good" data-kind="loop">
        <span class="good__thumb good__thumb--2" aria-hidden="true"></span>
        <span class="good__info">
          <strong class="good__name">Strawberry Soda · 循环音</strong>
          <span class="good__meta">LP-014 · 无限循环 · 320kbps</span>
        </span>
        <span class="good__price">¥ 24</span>
        <button class="good__buy" type="button">加入</button>
      </li>
      <li class="good" data-kind="pack">
        <span class="good__thumb good__thumb--3" aria-hidden="true"></span>
        <span class="good__info">
          <strong class="good__name">粉色雨季 · 素材包</strong>
          <span class="good__meta">PK-207 · 含 48 张扫描图与配色文件</span>
        </span>
        <span class="good__price">¥ 89</span>
        <button class="good__buy" type="button">加入</button>
      </li>
      <li class="good" data-kind="tape">
        <span class="good__thumb good__thumb--4" aria-hidden="true"></span>
        <span class="good__info">
          <strong class="good__name">商场闭店之后 · 磁带版</strong>
          <span class="good__meta">MK-1991 · 二手 · 含原带盒</span>
        </span>
        <span class="good__price">¥ 66</span>
        <button class="good__buy" type="button">加入</button>
      </li>
      <li class="good" data-kind="loop">
        <span class="good__thumb good__thumb--5" aria-hidden="true"></span>
        <span class="good__info">
          <strong class="good__name">VHS Rainbow Memory · 循环音</strong>
          <span class="good__meta">LP-032 · 含磁带噪声采样</span>
        </span>
        <span class="good__price">¥ 32</span>
        <button class="good__buy" type="button">加入</button>
      </li>
      <li class="good" data-kind="pack">
        <span class="good__thumb good__thumb--6" aria-hidden="true"></span>
        <span class="good__info">
          <strong class="good__name">霓虹招牌 · 素材包</strong>
          <span class="good__meta">PK-311 · 含 16 个矢量招牌与字体</span>
        </span>
        <span class="good__price">¥ 45</span>
        <button class="good__buy" type="button">加入</button>
      </li>
    </ul>

    <footer class="win__statusbar">
      <span id="status">已载入 6 件商品</span>
      <span class="win__status--right" id="sum">清单合计 ¥ 0</span>
    </footer>
  </section>
</div>

<script src="./script.js"></script>
</body>
</html>`,
        css: `:root{
  --face:#b7a4cd;
  --face-hi:#e9e0f7;
  --face-lo:#2c1a44;
  --panel:#c9b8dc;
  --ink:#221033;
  --ink-dim:#5a4374;
  --pink:#ff2e9a;
  --cyan:#05d9e8;
  --violet:#7b2ff7;
  --gold:#ffd36b;
  --sans:-apple-system,"Segoe UI","PingFang SC","Microsoft YaHei",sans-serif;
  --mono:ui-monospace,"Cascadia Code",Consolas,monospace;
}
*{box-sizing:border-box}
body{
  margin:0;
  min-height:100vh;
  padding:36px 16px;
  background:
    radial-gradient(700px 420px at 24% 4%,rgba(255,46,154,.24),transparent 62%),
    radial-gradient(620px 400px at 86% 96%,rgba(5,217,232,.2),transparent 62%),
    linear-gradient(160deg,#3a1160,#1b0a32);
  color:var(--ink);
  font-family:var(--sans);
  -webkit-font-smoothing:antialiased;
}
.desktop{display:grid;place-items:center;min-height:calc(100vh - 72px)}
.win{
  width:min(880px,100%);
  background:var(--panel);
  border:2px solid;
  border-color:var(--face-hi) var(--face-lo) var(--face-lo) var(--face-hi);
  box-shadow:6px 6px 0 rgba(20,8,40,.5);
}
.win__titlebar{
  display:flex;
  align-items:center;
  gap:9px;
  padding:5px 6px 5px 8px;
  background:linear-gradient(90deg,var(--violet),var(--pink) 70%,var(--cyan));
  color:#fff;
}
.win__icon{
  width:16px;height:14px;
  background:linear-gradient(135deg,var(--gold),var(--pink));
  border:1px solid var(--face-lo);
}
.win__name{font-family:var(--mono);font-size:12px;font-weight:700;letter-spacing:.06em}
.win__ctrls{margin-left:auto;display:flex;gap:3px}
.win__ctrls button{
  width:22px;height:18px;
  font-family:var(--mono);
  font-size:11px;
  line-height:1;
  color:var(--ink);
  background:var(--face);
  border:2px solid;
  border-color:var(--face-hi) var(--face-lo) var(--face-lo) var(--face-hi);
  cursor:pointer;
}
.win__ctrls button:active{border-color:var(--face-lo) var(--face-hi) var(--face-hi) var(--face-lo)}
.win__menubar{
  display:flex;
  gap:2px;
  padding:4px 8px;
  background:var(--face);
  border-bottom:1px solid var(--face-lo);
}
.win__menubar span{
  padding:3px 10px;
  font-size:12px;
  color:var(--ink);
  cursor:pointer;
}
.win__menubar span:hover{background:var(--violet);color:#fff}
.win__toolbar{
  display:flex;
  align-items:center;
  gap:8px;
  flex-wrap:wrap;
  padding:9px 10px;
  background:var(--face);
  border-bottom:2px solid;
  border-color:var(--face-lo) var(--face-hi) var(--face-hi) var(--face-lo);
}
.tool__label{font-size:12px;color:var(--ink-dim)}
.tool{
  padding:5px 14px;
  font-family:var(--sans);
  font-size:12px;
  color:var(--ink);
  background:var(--face);
  border:2px solid;
  border-color:var(--face-hi) var(--face-lo) var(--face-lo) var(--face-hi);
  cursor:pointer;
}
.tool:active{border-color:var(--face-lo) var(--face-hi) var(--face-hi) var(--face-lo)}
.tool.is-on{background:linear-gradient(120deg,var(--pink),var(--violet));color:#fff}
.goods{
  list-style:none;
  margin:0;
  padding:10px;
  display:grid;
  gap:10px;
  background:var(--face);
  max-height:52vh;
  overflow:auto;
}
.good{
  display:grid;
  grid-template-columns:52px minmax(0,1fr) auto auto;
  align-items:center;
  gap:14px;
  padding:10px 12px;
  background:var(--panel);
  border:2px solid;
  border-color:var(--face-hi) var(--face-lo) var(--face-lo) var(--face-hi);
}
.good.is-hidden{display:none}
.good__thumb{
  width:52px;height:52px;
  border:2px solid;
  border-color:var(--face-hi) var(--face-lo) var(--face-lo) var(--face-hi);
}
.good__thumb--1{background:linear-gradient(135deg,var(--pink),var(--violet))}
.good__thumb--2{background:linear-gradient(135deg,var(--cyan),var(--pink))}
.good__thumb--3{background:linear-gradient(135deg,var(--gold),var(--pink))}
.good__thumb--4{background:linear-gradient(135deg,var(--violet),var(--cyan))}
.good__thumb--5{background:linear-gradient(135deg,#ff8ad0,var(--cyan))}
.good__thumb--6{background:linear-gradient(135deg,var(--gold),var(--cyan))}
.good__info{display:flex;flex-direction:column;gap:5px;min-width:0}
.good__name{font-size:14px}
.good__meta{font-family:var(--mono);font-size:11px;color:var(--ink-dim)}
.good__price{font-family:var(--mono);font-size:14px;font-weight:700;color:var(--violet)}
.good__buy{
  padding:6px 14px;
  font-family:var(--sans);
  font-size:12px;
  color:var(--ink);
  background:var(--face);
  border:2px solid;
  border-color:var(--face-hi) var(--face-lo) var(--face-lo) var(--face-hi);
  cursor:pointer;
}
.good__buy:active{border-color:var(--face-lo) var(--face-hi) var(--face-hi) var(--face-lo)}
.good__buy.is-on{background:linear-gradient(120deg,var(--cyan),var(--violet));color:#fff}
.win__statusbar{
  display:flex;
  justify-content:space-between;
  gap:12px;
  padding:6px 10px;
  font-family:var(--mono);
  font-size:11px;
  color:var(--ink);
  background:var(--face);
  border-top:2px solid;
  border-color:var(--face-hi) var(--face-lo) var(--face-lo) var(--face-hi);
}
.win__status--right{color:var(--violet)}
@media (max-width:680px){
  .good{grid-template-columns:44px minmax(0,1fr);gap:10px}
  .good__thumb{width:44px;height:44px}
  .good__price,.good__buy{grid-column:2;justify-self:start}
}`,
        js: `/* 商店：分类筛选与加入清单统计 */
(function () {
  var goods = Array.prototype.slice.call(document.querySelectorAll('#goods .good'));
  var tools = Array.prototype.slice.call(document.querySelectorAll('.tool'));
  var statusEl = document.getElementById('status');
  var sumEl = document.getElementById('sum');
  var sum = 0;
  var count = 0;

  tools.forEach(function (tool) {
    tool.addEventListener('click', function () {
      tools.forEach(function (t) { t.classList.toggle('is-on', t === tool); });
      var kind = tool.dataset.filter;
      var visible = 0;
      goods.forEach(function (good) {
        var show = kind === 'all' || good.dataset.kind === kind;
        good.classList.toggle('is-hidden', !show);
        if (show) { visible += 1; }
      });
      statusEl.textContent = '显示 ' + visible + ' 件商品';
    });
  });

  goods.forEach(function (good) {
    var btn = good.querySelector('.good__buy');
    var price = Number(good.querySelector('.good__price').textContent.replace(/[^0-9]/g, ''));
    btn.addEventListener('click', function () {
      var on = btn.classList.toggle('is-on');
      if (on) {
        sum += price;
        count += 1;
        btn.textContent = '已加入';
      } else {
        sum -= price;
        count -= 1;
        btn.textContent = '加入';
      }
      sumEl.textContent = '清单合计 ¥ ' + sum + '（' + count + ' 件）';
      statusEl.textContent = on ? '已加入 ' + good.querySelector('.good__name').textContent : '已移除商品';
    });
  });
})();`
      }
    },
    {
      id: 'ui_vaporwave_page_4',
      name: '蒸汽波 · 会员登记',
      description: '紫色星云背景上的会员登记表，输入框以洋红辉光描边，提交后给出成功或缺失字段提示。',
      category: 'page',
      subCategoryId: 'sc_p_form',
      tags: ['vaporwave', 'page', 'signup', 'nebula'],
      files: {
        html: `<!DOCTYPE html>
<html lang="zh-CN">
<head>
<meta charset="UTF-8" />
<meta name="viewport" content="width=device-width, initial-scale=1.0" />
<title>会员登记 · Vaporwave</title>
<link rel="stylesheet" href="./style.css" />
</head>
<body>
<div class="nebula" aria-hidden="true">
  <span class="nebula__blob nebula__blob--a"></span>
  <span class="nebula__blob nebula__blob--b"></span>
  <span class="nebula__blob nebula__blob--c"></span>
  <span class="nebula__star nebula__star--a"></span>
  <span class="nebula__star nebula__star--b"></span>
  <span class="nebula__star nebula__star--c"></span>
</div>
<div class="scanline" aria-hidden="true"></div>

<main class="stage">
  <section class="form-card">
    <header class="form-card__head">
      <span class="form-card__jp">会員登録</span>
      <h1 class="form-card__title">加入我们的频道</h1>
      <p class="form-card__lead">填写以下资料，即可获取完整曲库与每周精选磁带档案。</p>
    </header>

    <form class="form" id="form" novalidate>
      <label class="field">
        <span class="field__label">用户名 <em>NICKNAME</em></span>
        <input class="field__input" type="text" name="nick" placeholder="night_rider" autocomplete="off" />
      </label>

      <label class="field">
        <span class="field__label">电子邮箱 <em>MAIL</em></span>
        <input class="field__input" type="email" name="mail" placeholder="you@example.com" autocomplete="off" />
      </label>

      <label class="field">
        <span class="field__label">密码 <em>PASSWORD</em></span>
        <input class="field__input" type="password" name="pass" placeholder="至少 8 位" autocomplete="off" />
      </label>

      <div class="field">
        <span class="field__label">订阅套餐 <em>PLAN</em></span>
        <div class="plans" id="plans">
          <label class="plan"><input type="radio" name="plan" value="磁带邮寄" checked /><span>磁带邮寄</span></label>
          <label class="plan"><input type="radio" name="plan" value="数字流媒体" /><span>数字流媒体</span></label>
        </div>
      </div>

      <p class="error" id="error" hidden>请完整填写用户名与邮箱</p>
      <p class="ok" id="ok" hidden></p>

      <button class="submit" type="submit">加入频道</button>

      <p class="form__note">提交即表示同意《会员条款》与《隐私说明》。数据仅保存在本地演示中。</p>
    </form>
  </section>
</main>

<script src="./script.js"></script>
</body>
</html>`,
        css: `:root{
  --night:#1d0b33;
  --violet:#7b2ff7;
  --pink:#ff2e9a;
  --pink-2:#ff9ad5;
  --cyan:#05d9e8;
  --cyan-2:#8bf3ff;
  --gold:#ffd36b;
  --ink:#f6ecff;
  --ink-dim:#c2a6e6;
  --line:rgba(255,46,154,.42);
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
  overflow-x:hidden;
  background:
    radial-gradient(900px 520px at 76% 6%,rgba(255,46,154,.28),transparent 62%),
    radial-gradient(820px 500px at 18% 96%,rgba(5,217,232,.22),transparent 62%),
    linear-gradient(170deg,#3b1064,#1c0934 62%,#150623);
  color:var(--ink);
  font-family:var(--sans);
  -webkit-font-smoothing:antialiased;
}
.nebula{position:fixed;inset:0;z-index:0;pointer-events:none;overflow:hidden}
.nebula__blob{
  position:absolute;
  border-radius:50%;
  filter:blur(60px);
  opacity:.6;
  animation:float 14s ease-in-out infinite;
}
.nebula__blob--a{width:420px;height:420px;left:-8%;top:6%;background:rgba(255,46,154,.55)}
.nebula__blob--b{width:360px;height:360px;right:-4%;bottom:4%;background:rgba(5,217,232,.42);animation-delay:-5s}
.nebula__blob--c{width:300px;height:300px;left:44%;top:52%;background:rgba(123,47,247,.5);animation-delay:-9s}
@keyframes float{0%,100%{transform:translateY(0) scale(1)}50%{transform:translateY(-26px) scale(1.08)}}
.nebula__star{position:absolute;width:4px;height:4px;border-radius:50%;background:#fff;box-shadow:0 0 10px #fff}
.nebula__star--a{left:18%;top:22%}
.nebula__star--b{left:72%;top:16%;width:6px;height:6px}
.nebula__star--c{left:62%;top:78%}
.scanline{
  position:fixed;
  inset:0;
  z-index:5;
  pointer-events:none;
  background:repeating-linear-gradient(180deg,rgba(255,255,255,.045) 0 1px,transparent 1px 3px);
}
.stage{position:relative;z-index:2;width:min(500px,100%)}
.form-card{
  padding:38px 36px 30px;
  background:rgba(28,10,48,.72);
  border:1px solid var(--line);
  border-radius:6px;
  box-shadow:0 0 50px rgba(255,46,154,.18),0 26px 70px rgba(0,0,0,.5);
  backdrop-filter:blur(8px);
}
.form-card__head{text-align:center;margin-bottom:30px}
.form-card__jp{
  display:inline-block;
  padding:3px 12px;
  font-size:12px;
  letter-spacing:.4em;
  color:var(--pink-2);
  border:1px solid var(--line);
}
.form-card__title{margin:18px 0 10px;font-size:26px;font-weight:700;letter-spacing:.04em}
.form-card__lead{margin:0;font-size:13px;line-height:1.8;color:var(--ink-dim)}
.form{display:flex;flex-direction:column;gap:20px}
.field{display:flex;flex-direction:column;gap:8px}
.field__label{font-family:var(--mono);font-size:11px;letter-spacing:.2em;color:var(--cyan)}
.field__label em{font-style:normal;color:var(--ink-dim);margin-left:8px;letter-spacing:.14em}
.field__input{
  height:44px;
  padding:0 14px;
  font-family:var(--mono);
  font-size:14px;
  color:var(--ink);
  background:rgba(10,4,22,.6);
  border:1px solid rgba(255,46,154,.5);
  border-radius:3px;
  outline:none;
  transition:border-color .16s ease,box-shadow .16s ease;
}
.field__input::placeholder{color:rgba(194,166,230,.45)}
.field__input:focus{
  border-color:var(--cyan);
  box-shadow:0 0 0 1px var(--cyan),0 0 20px rgba(5,217,232,.45);
}
.field__input.is-bad{border-color:#ff5f6d;box-shadow:0 0 14px rgba(255,95,109,.4)}
.plans{display:flex;gap:10px;flex-wrap:wrap}
.plan{position:relative}
.plan input{position:absolute;opacity:0;pointer-events:none}
.plan span{
  display:inline-block;
  padding:8px 18px;
  font-size:13px;
  color:var(--ink-dim);
  border:1px solid rgba(255,46,154,.35);
  border-radius:3px;
  cursor:pointer;
  transition:color .16s ease,border-color .16s ease,background .16s ease;
}
.plan input:checked + span{
  color:var(--ink);
  border-color:var(--cyan);
  background:rgba(5,217,232,.14);
  box-shadow:0 0 16px rgba(5,217,232,.25);
}
.error,.ok{margin:0;font-size:13px}
.error{color:#ff8f9c;padding-left:14px;border-left:2px solid #ff5f6d}
.ok{color:var(--cyan-2);padding-left:14px;border-left:2px solid var(--cyan)}
.submit{
  height:48px;
  font-family:var(--mono);
  font-size:13px;
  font-weight:700;
  letter-spacing:.2em;
  color:#1a0a2e;
  background:linear-gradient(120deg,var(--pink),var(--violet) 50%,var(--cyan));
  border:2px solid var(--pink-2);
  border-radius:3px;
  cursor:pointer;
  box-shadow:4px 4px 0 rgba(255,46,154,.35);
  transition:transform .12s ease,box-shadow .12s ease,filter .18s ease;
}
.submit:hover{filter:brightness(1.1)}
.submit:active{transform:translate(4px,4px);box-shadow:0 0 0 rgba(0,0,0,0)}
.submit[disabled]{opacity:.6;cursor:wait}
.form__note{margin:0;font-size:11px;line-height:1.8;color:var(--ink-dim);text-align:center}
@media (max-width:520px){
  .form-card{padding:28px 22px 24px}
  .form-card__title{font-size:22px}
}`,
        js: `/* 登记表：字段校验与提交反馈 */
(function () {
  var form = document.getElementById('form');
  var errorEl = document.getElementById('error');
  var okEl = document.getElementById('ok');
  var submit = form.querySelector('.submit');

  form.addEventListener('submit', function (event) {
    event.preventDefault();
    var nick = form.elements.nick;
    var mail = form.elements.mail;
    var pass = form.elements.pass;
    var bad = [];

    if (!nick.value.trim()) { bad.push(nick); }
    if (!mail.value.trim() || mail.value.indexOf('@') < 0) { bad.push(mail); }
    if (pass.value.length < 8) { bad.push(pass); }

    [nick, mail, pass].forEach(function (input) {
      input.classList.remove('is-bad');
    });

    if (bad.length) {
      bad.forEach(function (input) { input.classList.add('is-bad'); });
      errorEl.textContent = '请填写用户名、正确的邮箱，并设置至少 8 位密码';
      errorEl.hidden = false;
      okEl.hidden = true;
      return;
    }

    errorEl.hidden = true;
    var plan = form.querySelector('input[name="plan"]:checked');
    okEl.textContent = '注册成功，欢迎加入 ' + (plan ? plan.value : '会员') + ' 计划，编号 #' + nick.value.trim().toUpperCase();
    okEl.hidden = false;
    submit.disabled = true;
    submit.textContent = '已提交';
    setTimeout(function () {
      submit.disabled = false;
      submit.textContent = '加入频道';
    }, 1800);
  });
})();`
      }
    },
    {
      id: 'ui_vaporwave_card_1',
      name: '蒸汽波 · 专辑卡',
      description: '渐变封面的歌单展示卡，含曲名、艺人、时长与一枚可点亮的播放小按钮。',
      category: 'card',
      subCategoryId: 'sc_c_display',
      tags: ['vaporwave', 'card', 'album', 'music'],
      files: {
        html: `<!DOCTYPE html>
<html lang="zh-CN">
<head>
<meta charset="UTF-8" />
<meta name="viewport" content="width=device-width, initial-scale=1.0" />
<title>专辑卡 · Vaporwave</title>
<link rel="stylesheet" href="./style.css" />
</head>
<body>
<div class="scanline" aria-hidden="true"></div>

<main class="stage">
  <article class="album" id="album">
    <div class="album__cover">
      <span class="album__disc" aria-hidden="true"></span>
      <span class="album__sheen" aria-hidden="true"></span>
      <button class="album__play" id="play" type="button" aria-label="播放">
        <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M8 5 19 12 8 19z" /></svg>
      </button>
    </div>

    <div class="album__body">
      <span class="album__kicker">精选歌单 · 04</span>
      <h2 class="album__title">Neon Sunset Drive</h2>
      <p class="album__artist">Mariko Vhs</p>

      <ul class="album__tracks">
        <li><span class="album__no">01</span><span class="album__track">Strawberry Soda</span><span class="album__len">3:43</span></li>
        <li><span class="album__no">02</span><span class="album__track">Palm Mall After Rain</span><span class="album__len">4:17</span></li>
        <li><span class="album__no">03</span><span class="album__track">VHS Rainbow Memory</span><span class="album__len">3:11</span></li>
      </ul>

      <footer class="album__foot">
        <span class="album__meta">1988 · 合成器流行 · 12 首</span>
        <span class="album__state" id="state">未播放</span>
      </footer>
    </div>
  </article>
</main>

<script src="./script.js"></script>
</body>
</html>`,
        css: `:root{
  --night:#1a0a2e;
  --violet:#7b2ff7;
  --pink:#ff2e9a;
  --pink-2:#ff9ad5;
  --cyan:#05d9e8;
  --cyan-2:#8bf3ff;
  --gold:#ffd36b;
  --ink:#f6ecff;
  --ink-dim:#c2a6e6;
  --line:rgba(255,46,154,.34);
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
    radial-gradient(680px 420px at 78% 4%,rgba(255,46,154,.26),transparent 62%),
    radial-gradient(600px 380px at 12% 96%,rgba(5,217,232,.22),transparent 62%),
    linear-gradient(165deg,#37105c,#170828);
  color:var(--ink);
  font-family:var(--sans);
  -webkit-font-smoothing:antialiased;
}
.scanline{
  position:fixed;
  inset:0;
  z-index:5;
  pointer-events:none;
  background:repeating-linear-gradient(180deg,rgba(255,255,255,.045) 0 1px,transparent 1px 3px);
}
.stage{width:min(400px,100%)}
.album{
  display:flex;
  flex-direction:column;
  background:rgba(26,10,46,.76);
  border:1px solid var(--line);
  border-radius:8px;
  overflow:hidden;
  box-shadow:0 0 46px rgba(255,46,154,.2),0 24px 60px rgba(0,0,0,.5);
  transition:box-shadow .25s ease,transform .25s ease;
}
.album.is-playing{box-shadow:0 0 60px rgba(5,217,232,.34),0 24px 60px rgba(0,0,0,.5);transform:translateY(-3px)}
.album__cover{
  position:relative;
  aspect-ratio:1;
  overflow:hidden;
  background:
    radial-gradient(120% 90% at 22% 12%,rgba(255,255,255,.35),transparent 55%),
    linear-gradient(150deg,var(--pink) 0%,var(--violet) 52%,var(--cyan) 100%);
}
.album__disc{
  position:absolute;
  left:50%;top:50%;
  width:56%;aspect-ratio:1;
  transform:translate(-50%,-50%);
  border-radius:50%;
  background:
    repeating-radial-gradient(circle at 50% 50%,rgba(255,255,255,.14) 0 2px,transparent 2px 6px),
    radial-gradient(circle at 50% 50%,#fff 0 14%,#1b0830 15% 100%);
  box-shadow:0 0 30px rgba(5,217,232,.5);
  transition:transform .6s ease;
}
.album.is-playing .album__disc{animation:spin 6s linear infinite}
@keyframes spin{to{transform:translate(-50%,-50%) rotate(360deg)}}
.album__sheen{
  position:absolute;
  inset:0;
  background:repeating-linear-gradient(180deg,rgba(255,255,255,.05) 0 1px,transparent 1px 4px);
}
.album__play{
  position:absolute;
  right:18px;bottom:18px;
  width:52px;height:52px;
  display:grid;
  place-items:center;
  color:#1a0a2e;
  background:linear-gradient(140deg,var(--cyan-2),var(--cyan));
  border:2px solid #fff;
  border-radius:50%;
  cursor:pointer;
  box-shadow:0 0 22px rgba(139,243,255,.6);
  transition:transform .16s ease,background .18s ease;
}
.album__play:hover{transform:scale(1.08)}
.album__play:active{transform:scale(.94)}
.album__play svg{width:22px;height:22px;fill:currentColor}
.album.is-playing .album__play{background:linear-gradient(140deg,var(--pink),var(--pink-2))}
.album__body{padding:22px 24px 20px}
.album__kicker{font-family:var(--mono);font-size:10px;letter-spacing:.3em;color:var(--pink-2)}
.album__title{margin:10px 0 6px;font-size:21px;font-weight:700;letter-spacing:.01em}
.album.is-playing .album__title{color:var(--cyan-2)}
.album__artist{margin:0;font-family:var(--mono);font-size:13px;color:var(--ink-dim)}
.album__tracks{list-style:none;margin:18px 0 0;padding:14px 0 0;border-top:1px solid var(--line)}
.album__tracks li{
  display:grid;
  grid-template-columns:26px minmax(0,1fr) auto;
  align-items:center;
  gap:10px;
  padding:8px 0;
  font-size:13px;
}
.album__no{font-family:var(--mono);font-size:11px;color:var(--violet)}
.album__track{overflow:hidden;text-overflow:ellipsis;white-space:nowrap}
.album__len{font-family:var(--mono);font-size:11px;color:var(--ink-dim)}
.album__foot{
  display:flex;
  align-items:center;
  justify-content:space-between;
  gap:12px;
  margin-top:16px;
  padding-top:14px;
  border-top:1px solid var(--line);
}
.album__meta{font-family:var(--mono);font-size:11px;color:var(--ink-dim);letter-spacing:.06em}
.album__state{
  padding:3px 10px;
  font-family:var(--mono);
  font-size:11px;
  color:var(--gold);
  border:1px solid rgba(255,211,107,.45);
}
.album.is-playing .album__state{color:var(--cyan-2);border-color:rgba(139,243,255,.55)}`,
        js: `/* 专辑卡：播放按钮切换播放态 */
(function () {
  var album = document.getElementById('album');
  var play = document.getElementById('play');
  var state = document.getElementById('state');

  play.addEventListener('click', function () {
    var on = album.classList.toggle('is-playing');
    state.textContent = on ? '播放中' : '未播放';
    play.setAttribute('aria-label', on ? '暂停' : '播放');
  });
})();`
      }
    },
    {
      id: 'ui_vaporwave_card_2',
      name: '蒸汽波 · 数据仪表',
      description: '青洋红霓虹数字的数据卡，背景铺细网格线，内嵌迷你折线图并可切换统计周期。',
      category: 'card',
      subCategoryId: 'sc_c_data',
      tags: ['vaporwave', 'card', 'metric', 'chart'],
      files: {
        html: `<!DOCTYPE html>
<html lang="zh-CN">
<head>
<meta charset="UTF-8" />
<meta name="viewport" content="width=device-width, initial-scale=1.0" />
<title>数据仪表 · Vaporwave</title>
<link rel="stylesheet" href="./style.css" />
</head>
<body>
<div class="scanline" aria-hidden="true"></div>

<main class="stage">
  <article class="metric">
    <header class="metric__head">
      <div>
        <span class="metric__label">本月收听时长</span>
        <strong class="metric__value" id="value">42.8<em>小时</em></strong>
      </div>
      <span class="metric__delta" id="delta">▲ 18.4%</span>
    </header>

    <div class="metric__grid" aria-hidden="true"></div>

    <svg class="spark" viewBox="0 0 320 96" preserveAspectRatio="none" aria-label="收听时长趋势">
      <defs>
        <linearGradient id="sparkFill" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stop-color="#05d9e8" stop-opacity=".45" />
          <stop offset="100%" stop-color="#ff2e9a" stop-opacity="0" />
        </linearGradient>
      </defs>
      <path class="spark__area" id="area" d="M0 78 L40 70 L80 74 L120 54 L160 60 L200 40 L240 48 L280 26 L320 32 L320 96 L0 96 Z" />
      <path class="spark__line" id="line" d="M0 78 L40 70 L80 74 L120 54 L160 60 L200 40 L240 48 L280 26 L320 32" />
      <circle class="spark__dot" id="dot" cx="320" cy="32" r="4" />
    </svg>

    <div class="metric__tabs" id="tabs">
      <button class="tab is-on" type="button" data-range="week">周</button>
      <button class="tab" type="button" data-range="month">月</button>
      <button class="tab" type="button" data-range="year">年</button>
    </div>

    <ul class="metric__stats">
      <li><span>峰值时段</span><strong id="peak">02:00</strong></li>
      <li><span>收藏曲目</span><strong id="fav">18</strong></li>
      <li><span>连续天数</span><strong id="days">27</strong></li>
    </ul>
  </article>
</main>

<script src="./script.js"></script>
</body>
</html>`,
        css: `:root{
  --night:#160829;
  --violet:#7b2ff7;
  --pink:#ff2e9a;
  --pink-2:#ff9ad5;
  --cyan:#05d9e8;
  --cyan-2:#8bf3ff;
  --gold:#ffd36b;
  --ink:#f4eaff;
  --ink-dim:#a98fd0;
  --line:rgba(5,217,232,.28);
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
    radial-gradient(640px 400px at 26% 2%,rgba(255,46,154,.24),transparent 62%),
    linear-gradient(165deg,#2f0d54,#120622);
  color:var(--ink);
  font-family:var(--sans);
  -webkit-font-smoothing:antialiased;
}
.scanline{
  position:fixed;
  inset:0;
  z-index:5;
  pointer-events:none;
  background:repeating-linear-gradient(180deg,rgba(255,255,255,.04) 0 1px,transparent 1px 3px);
}
.stage{width:min(420px,100%)}
.metric{
  position:relative;
  padding:24px;
  overflow:hidden;
  background:linear-gradient(165deg,rgba(38,14,66,.9),rgba(18,6,34,.94));
  border:1px solid var(--line);
  border-radius:8px;
  box-shadow:0 0 44px rgba(5,217,232,.16),0 22px 56px rgba(0,0,0,.5);
}
.metric__grid{
  position:absolute;
  inset:0;
  pointer-events:none;
  background-image:
    linear-gradient(rgba(5,217,232,.13) 1px,transparent 1px),
    linear-gradient(90deg,rgba(255,46,154,.13) 1px,transparent 1px);
  background-size:26px 26px;
  mask-image:linear-gradient(180deg,#000 0%,rgba(0,0,0,.25) 62%,transparent 88%);
  -webkit-mask-image:linear-gradient(180deg,#000 0%,rgba(0,0,0,.25) 62%,transparent 88%);
}
.metric__head{
  position:relative;
  display:flex;
  align-items:flex-start;
  justify-content:space-between;
  gap:16px;
}
.metric__label{display:block;font-family:var(--mono);font-size:11px;letter-spacing:.2em;color:var(--ink-dim)}
.metric__value{
  display:block;
  margin-top:10px;
  font-family:var(--mono);
  font-size:38px;
  font-weight:700;
  line-height:1;
  color:var(--cyan-2);
  text-shadow:0 0 16px rgba(5,217,232,.6),2px 0 0 rgba(255,46,154,.55);
}
.metric__value em{font-style:normal;font-size:13px;margin-left:6px;color:var(--pink-2);text-shadow:none}
.metric__delta{
  padding:4px 10px;
  font-family:var(--mono);
  font-size:12px;
  color:var(--pink-2);
  border:1px solid rgba(255,154,213,.4);
  background:rgba(255,46,154,.1);
}
.spark{position:relative;width:100%;height:96px;margin:22px 0 6px;display:block}
.spark__area{fill:url(#sparkFill)}
.spark__line{fill:none;stroke:var(--cyan);stroke-width:2;stroke-linecap:round;stroke-linejoin:round;filter:drop-shadow(0 0 6px rgba(5,217,232,.7))}
.spark__dot{fill:var(--pink);filter:drop-shadow(0 0 9px rgba(255,46,154,.9))}
.metric__tabs{position:relative;display:flex;gap:6px;margin:14px 0 18px}
.tab{
  padding:6px 16px;
  font-family:var(--mono);
  font-size:12px;
  letter-spacing:.12em;
  color:var(--ink-dim);
  background:transparent;
  border:1px solid var(--line);
  cursor:pointer;
  transition:color .16s ease,background .16s ease,border-color .16s ease;
}
.tab:hover{color:var(--ink)}
.tab.is-on{
  color:#120622;
  background:linear-gradient(120deg,var(--cyan),var(--pink));
  border-color:transparent;
}
.metric__stats{
  position:relative;
  list-style:none;
  margin:0;
  padding:16px 0 0;
  border-top:1px solid var(--line);
  display:grid;
  grid-template-columns:repeat(3,1fr);
  gap:10px;
}
.metric__stats li{display:flex;flex-direction:column;gap:6px}
.metric__stats span{font-family:var(--mono);font-size:10px;letter-spacing:.12em;color:var(--ink-dim)}
.metric__stats strong{font-family:var(--mono);font-size:16px;color:var(--gold)}`,
        js: `/* 数据卡：切换统计周期并更新折线 */
(function () {
  var data = {
    week: {
      value: '42.8', unit: '小时', delta: '▲ 18.4%',
      peak: '02:00', fav: '18', days: '27',
      line: 'M0 78 L40 70 L80 74 L120 54 L160 60 L200 40 L240 48 L280 26 L320 32',
      area: 'M0 78 L40 70 L80 74 L120 54 L160 60 L200 40 L240 48 L280 26 L320 32 L320 96 L0 96 Z'
    },
    month: {
      value: '168.4', unit: '小时', delta: '▲ 6.2%',
      peak: '01:30', fav: '63', days: '90',
      line: 'M0 84 L40 78 L80 66 L120 72 L160 52 L200 58 L240 34 L280 40 L320 20',
      area: 'M0 84 L40 78 L80 66 L120 72 L160 52 L200 58 L240 34 L280 40 L320 20 L320 96 L0 96 Z'
    },
    year: {
      value: '1420.9', unit: '小时', delta: '▼ 2.8%',
      peak: '03:10', fav: '241', days: '365',
      line: 'M0 60 L40 68 L80 50 L120 58 L160 44 L200 62 L240 36 L280 44 L320 28',
      area: 'M0 60 L40 68 L80 50 L120 58 L160 44 L200 62 L240 36 L280 44 L320 28 L320 96 L0 96 Z'
    }
  };

  var tabs = document.querySelectorAll('#tabs .tab');
  var valueEl = document.getElementById('value');
  var deltaEl = document.getElementById('delta');
  var lineEl = document.getElementById('line');
  var areaEl = document.getElementById('area');
  var dotEl = document.getElementById('dot');
  var statEls = document.querySelectorAll('.metric__stats strong');

  tabs.forEach(function (tab) {
    tab.addEventListener('click', function () {
      tabs.forEach(function (t) { t.classList.toggle('is-on', t === tab); });
      var item = data[tab.dataset.range];
      if (!item) { return; }
      valueEl.innerHTML = item.value + '<em>' + item.unit + '</em>';
      deltaEl.textContent = item.delta;
      deltaEl.style.color = item.delta.charAt(0) === '▼' ? '#8bf3ff' : '#ff9ad5';
      lineEl.setAttribute('d', item.line);
      areaEl.setAttribute('d', item.area);
      var last = item.line.split('L').pop().trim().split(' ');
      dotEl.setAttribute('cx', last[0]);
      dotEl.setAttribute('cy', last[1]);
      statEls[0].textContent = item.peak;
      statEls[1].textContent = item.fav;
      statEls[2].textContent = item.days;
    });
  });
})();`
      }
    },
    {
      id: 'ui_vaporwave_card_3',
      name: '蒸汽波 · 会员卡',
      description: '深紫渐变底的会员卡，烫金文字显示卡号、等级与有效期，右下角压一枚浮雕徽记。',
      category: 'card',
      subCategoryId: 'sc_c_member',
      tags: ['vaporwave', 'card', 'member', 'gold'],
      files: {
        html: `<!DOCTYPE html>
<html lang="zh-CN">
<head>
<meta charset="UTF-8" />
<meta name="viewport" content="width=device-width, initial-scale=1.0" />
<title>会员卡 · Vaporwave</title>
<link rel="stylesheet" href="./style.css" />
</head>
<body>
<div class="scanline" aria-hidden="true"></div>

<main class="stage">
  <article class="vip">
    <span class="vip__jp" aria-hidden="true">会員証</span>
    <span class="vip__sheen" aria-hidden="true"></span>

    <header class="vip__head">
      <span class="vip__brand">AQUA FM</span>
      <span class="vip__tier">GOLD</span>
    </header>

    <div class="vip__chip" aria-hidden="true">
      <span></span><span></span><span></span><span></span>
    </div>

    <strong class="vip__number" id="number">4820 9917 3306 5524</strong>

    <footer class="vip__foot">
      <span class="vip__holder">夜行骑手 / NIGHT RIDER</span>
      <span class="vip__exp">VALID 2026.12 — 2027.12</span>
    </footer>

    <span class="vip__seal" aria-hidden="true">
      <svg viewBox="0 0 64 64">
        <circle cx="32" cy="32" r="27" />
        <circle class="vip__seal-inner" cx="32" cy="32" r="20" />
        <path class="vip__seal-mark" d="M22 33l7 7 14-15" />
      </svg>
    </span>
  </article>

  <p class="tip" id="tip">点击卡号可切换显示状态</p>
</main>

<script src="./script.js"></script>
</body>
</html>`,
        css: `:root{
  --night:#14062a;
  --violet:#7b2ff7;
  --pink:#ff2e9a;
  --cyan:#05d9e8;
  --gold:#ffd98a;
  --gold-2:#c69a3c;
  --ink:#f6ecff;
  --sans:-apple-system,"Segoe UI","PingFang SC","Microsoft YaHei",sans-serif;
  --mono:ui-monospace,"Cascadia Code",Consolas,monospace;
}
*{box-sizing:border-box}
body{
  margin:0;
  min-height:100vh;
  display:grid;
  place-items:center;
  gap:22px;
  padding:44px 16px;
  background:
    radial-gradient(700px 420px at 70% 6%,rgba(255,46,154,.24),transparent 62%),
    radial-gradient(600px 380px at 16% 92%,rgba(123,47,247,.28),transparent 62%),
    linear-gradient(165deg,#2c0c4e,#100520);
  color:var(--ink);
  font-family:var(--sans);
  -webkit-font-smoothing:antialiased;
}
.scanline{
  position:fixed;
  inset:0;
  z-index:5;
  pointer-events:none;
  background:repeating-linear-gradient(180deg,rgba(255,255,255,.04) 0 1px,transparent 1px 3px);
}
.stage{display:grid;gap:18px;justify-items:center;width:min(380px,100%)}
.vip{
  position:relative;
  width:100%;
  aspect-ratio:1.586;
  padding:24px 26px;
  display:flex;
  flex-direction:column;
  justify-content:space-between;
  overflow:hidden;
  background:
    radial-gradient(90% 70% at 84% 6%,rgba(255,46,154,.4),transparent 62%),
    linear-gradient(145deg,#3a1168 0%,#1d0938 52%,#2a0d4d 100%);
  border:1px solid rgba(255,217,138,.4);
  border-radius:14px;
  box-shadow:0 0 44px rgba(123,47,247,.4),0 22px 56px rgba(0,0,0,.55),inset 0 1px 0 rgba(255,255,255,.12);
}
.vip__jp{
  position:absolute;
  right:-18px;top:6px;
  font-family:var(--mono);
  font-size:58px;
  letter-spacing:.1em;
  color:rgba(255,217,138,.12);
  transform:rotate(90deg);
  pointer-events:none;
}
.vip__sheen{
  position:absolute;
  inset:0;
  background:linear-gradient(120deg,transparent 38%,rgba(255,255,255,.14) 48%,transparent 58%);
  transform:translateX(-60%);
  transition:transform .7s ease;
  pointer-events:none;
}
.vip:hover .vip__sheen{transform:translateX(60%)}
.vip__head{position:relative;display:flex;align-items:center;justify-content:space-between;gap:12px}
.vip__brand{
  font-family:var(--mono);
  font-size:15px;
  font-weight:700;
  letter-spacing:.24em;
  color:var(--gold);
  text-shadow:0 0 14px rgba(255,217,138,.45);
}
.vip__tier{
  padding:3px 12px;
  font-family:var(--mono);
  font-size:11px;
  letter-spacing:.24em;
  color:#2a0d4d;
  background:linear-gradient(120deg,var(--gold),var(--gold-2));
  border-radius:2px;
}
.vip__chip{
  position:relative;
  width:46px;height:34px;
  border-radius:6px;
  background:linear-gradient(135deg,var(--gold),var(--gold-2));
  display:grid;
  grid-template-columns:1fr 1fr;
  gap:2px;
  padding:4px;
}
.vip__chip span{background:rgba(42,13,77,.55);border-radius:1px}
.vip__number{
  position:relative;
  font-family:var(--mono);
  font-size:20px;
  font-weight:600;
  letter-spacing:.14em;
  color:var(--gold);
  text-shadow:0 1px 0 rgba(0,0,0,.5);
  cursor:pointer;
}
.vip__number.is-masked{letter-spacing:.3em;color:var(--pink-2)}
.vip__foot{position:relative;display:flex;flex-direction:column;gap:6px;padding-right:60px}
.vip__holder{font-family:var(--mono);font-size:11px;letter-spacing:.08em;color:#f0dcff;white-space:nowrap}
.vip__exp{font-family:var(--mono);font-size:10px;letter-spacing:.1em;color:rgba(240,220,255,.6);white-space:nowrap}
.vip__seal{position:absolute;right:24px;bottom:26px;width:42px;opacity:.9}
.vip__seal svg{width:100%;display:block}
.vip__seal circle{fill:none;stroke:var(--gold);stroke-width:2;opacity:.75}
.vip__seal-inner{stroke:var(--cyan)!important;stroke-width:1.4!important;opacity:.6!important}
.vip__seal-mark{fill:none;stroke:var(--gold);stroke-width:3;stroke-linecap:round;stroke-linejoin:round}
.tip{margin:0;font-family:var(--mono);font-size:12px;letter-spacing:.1em;color:var(--ink-dim)}
@media (max-width:420px){
  .vip{padding:20px}
  .vip__number{font-size:16px}
}`,
        js: `/* 会员卡：卡号显示与隐藏切换 */
(function () {
  var number = document.getElementById('number');
  var tip = document.getElementById('tip');
  var raw = number.textContent;
  var hidden = false;

  number.addEventListener('click', function () {
    hidden = !hidden;
    if (hidden) {
      number.textContent = '**** **** **** ' + raw.slice(-4);
      number.classList.add('is-masked');
      tip.textContent = '卡号已隐藏，点击可再次显示';
    } else {
      number.textContent = raw;
      number.classList.remove('is-masked');
      tip.textContent = '点击卡号可切换显示状态';
    }
  });
})();`
      }
    },
    {
      id: 'ui_vaporwave_button_1',
      name: '蒸汽波 · 主按钮组',
      description: '洋红到青的渐变填充主按钮，带立体按下边框、描边反色与禁用态共四种状态。',
      category: 'button',
      subCategoryId: 'sc_b_primary',
      tags: ['vaporwave', 'button', 'primary', 'gradient'],
      files: {
        html: `<!DOCTYPE html>
<html lang="zh-CN">
<head>
<meta charset="UTF-8" />
<meta name="viewport" content="width=device-width, initial-scale=1.0" />
<title>主按钮组 · Vaporwave</title>
<link rel="stylesheet" href="./style.css" />
</head>
<body>
<div class="scanline" aria-hidden="true"></div>

<main class="stage">
  <header class="stage__head">
    <h1>主按钮组</h1>
    <p>四种状态：渐变实心、描边、立体按下、禁用。</p>
  </header>

  <div class="row">
    <button class="btn btn--fill" type="button" data-state="渐变实心">收听直播</button>
    <button class="btn btn--outline" type="button" data-state="描边">查看节目单</button>
    <button class="btn btn--solid" type="button" data-state="立体按下">加入清单</button>
    <button class="btn btn--fill" type="button" disabled data-state="渐变实心">会员专享</button>
  </div>

  <div class="row">
    <button class="btn btn--fill btn--wide" type="button" id="play" data-state="渐变实心">▶ 开始播放</button>
  </div>

  <p class="tip" id="tip">等待操作</p>
</main>

<script src="./script.js"></script>
</body>
</html>`,
        css: `:root{
  --night:#1a0a2e;
  --violet:#7b2ff7;
  --pink:#ff2e9a;
  --pink-2:#ff9ad5;
  --cyan:#05d9e8;
  --cyan-2:#8bf3ff;
  --gold:#ffd36b;
  --ink:#f6ecff;
  --ink-dim:#b79ad0;
  --line:rgba(255,46,154,.38);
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
    radial-gradient(720px 440px at 78% 4%,rgba(255,46,154,.26),transparent 62%),
    radial-gradient(620px 400px at 12% 94%,rgba(5,217,232,.2),transparent 62%),
    linear-gradient(165deg,#37105c,#170828);
  color:var(--ink);
  font-family:var(--sans);
  -webkit-font-smoothing:antialiased;
}
.scanline{
  position:fixed;
  inset:0;
  z-index:5;
  pointer-events:none;
  background:repeating-linear-gradient(180deg,rgba(255,255,255,.045) 0 1px,transparent 1px 3px);
}
.stage{width:min(680px,100%)}
.stage__head{text-align:center;margin-bottom:34px}
.stage__head h1{
  margin:0 0 12px;
  font-family:var(--mono);
  font-size:24px;
  font-weight:700;
  letter-spacing:.18em;
  text-shadow:3px 0 var(--pink),-3px 0 var(--cyan);
}
.stage__head p{margin:0;font-size:13px;color:var(--ink-dim)}
.row{display:flex;flex-wrap:wrap;gap:16px;justify-content:center;margin-bottom:20px}
.btn{
  position:relative;
  padding:13px 28px;
  font-family:var(--mono);
  font-size:13px;
  font-weight:700;
  letter-spacing:.14em;
  color:var(--ink);
  background:transparent;
  border:2px solid var(--pink);
  border-radius:2px;
  cursor:pointer;
  transition:transform .1s ease,box-shadow .1s ease,filter .18s ease,background .18s ease,color .18s ease;
}
.btn--fill{
  color:#1a0a2e;
  background:linear-gradient(120deg,var(--pink) 0%,var(--violet) 52%,var(--cyan) 100%);
  border-color:var(--pink-2);
  box-shadow:4px 4px 0 rgba(255,46,154,.35),0 0 22px rgba(255,46,154,.28);
}
.btn--fill:hover:not(:disabled){filter:brightness(1.1)}
.btn--fill:active:not(:disabled){transform:translate(4px,4px);box-shadow:0 0 0 rgba(0,0,0,0)}
.btn--outline{color:var(--pink-2);border-color:var(--pink);background:rgba(255,46,154,.06)}
.btn--outline:hover:not(:disabled){background:var(--pink);color:#1a0a2e;box-shadow:0 0 20px rgba(255,46,154,.45)}
.btn--outline:active:not(:disabled){transform:translate(2px,2px);background:var(--violet);color:#fff}
.btn--solid{
  color:var(--cyan-2);
  background:linear-gradient(180deg,#2a1148,#170828);
  border-color:var(--cyan);
  box-shadow:inset 1px 1px 0 rgba(139,243,255,.45),inset -1px -1px 0 rgba(5,217,232,.35),4px 4px 0 rgba(5,217,232,.28);
}
.btn--solid:hover:not(:disabled){color:#fff;box-shadow:inset 1px 1px 0 rgba(255,154,213,.5),inset -1px -1px 0 rgba(255,46,154,.4),4px 4px 0 rgba(255,46,154,.32)}
.btn--solid:active:not(:disabled){transform:translate(4px,4px);box-shadow:inset 1px 1px 0 rgba(255,154,213,.45),0 0 0 rgba(0,0,0,0)}
.btn--wide{min-width:280px}
.btn:disabled{
  color:#7d6a94;
  background:rgba(255,255,255,.05);
  border-color:rgba(125,106,148,.5);
  box-shadow:none;
  cursor:not-allowed;
}
.btn:focus-visible{outline:2px dashed var(--gold);outline-offset:4px}
.tip{
  margin:28px 0 0;
  padding:12px 18px;
  font-family:var(--mono);
  font-size:12px;
  letter-spacing:.12em;
  color:var(--cyan);
  text-align:center;
  border:1px dashed var(--line);
  background:rgba(5,217,232,.05);
}`,
        js: `/* 按钮组：点击反馈与播放按钮状态切换 */
(function () {
  var tip = document.getElementById('tip');
  var play = document.getElementById('play');

  document.querySelectorAll('.btn').forEach(function (btn) {
    if (btn.disabled) { return; }
    btn.addEventListener('click', function () {
      tip.textContent = '已触发：' + (btn.dataset.state || '') + ' — ' + btn.textContent.trim();
      tip.style.color = 'var(--cyan-2)';
    });
  });

  play.addEventListener('click', function () {
    var on = play.classList.toggle('is-on');
    play.textContent = on ? '❚❚ 正在播放' : '▶ 开始播放';
    play.style.filter = on ? 'hue-rotate(50deg)' : '';
  });
})();`
      }
    },
    {
      id: 'ui_vaporwave_button_2',
      name: '蒸汽波 · 图标按钮',
      description: '圆形霓虹描边图标按钮组，播放、暂停、收藏与音量图标全部使用内联 SVG 绘制。',
      category: 'button',
      subCategoryId: 'sc_b_icon',
      tags: ['vaporwave', 'button', 'icon', 'toolbar'],
      files: {
        html: `<!DOCTYPE html>
<html lang="zh-CN">
<head>
<meta charset="UTF-8" />
<meta name="viewport" content="width=device-width, initial-scale=1.0" />
<title>图标按钮 · Vaporwave</title>
<link rel="stylesheet" href="./style.css" />
</head>
<body>
<div class="scanline" aria-hidden="true"></div>

<main class="stage">
  <header class="stage__head">
    <h1>ICON BAR</h1>
    <p>56 × 56 圆形霓虹描边按钮，图标为内联 SVG。</p>
  </header>

  <div class="bar" id="bar">
    <button class="ico" type="button" aria-label="上一首" data-label="上一首">
      <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M18 5 8 12l10 7z" /><path d="M6 5v14" /></svg>
    </button>
    <button class="ico ico--play is-on" type="button" aria-label="播放" data-label="播放">
      <svg class="ico__play" viewBox="0 0 24 24" aria-hidden="true"><path d="M7 4 20 12 7 20z" /></svg>
      <svg class="ico__pause" viewBox="0 0 24 24" aria-hidden="true"><path d="M7 4h4v16H7zM13 4h4v16h-4z" /></svg>
    </button>
    <button class="ico" type="button" aria-label="下一首" data-label="下一首">
      <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M6 5l10 7-10 7z" /><path d="M18 5v14" /></svg>
    </button>
    <button class="ico" type="button" aria-label="收藏" data-label="收藏">
      <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 20s-7-4.4-7-9a4 4 0 0 1 7-2.6A4 4 0 0 1 19 11c0 4.6-7 9-7 9z" /></svg>
    </button>
    <button class="ico" type="button" aria-label="音量" data-label="音量">
      <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M4 9h3l5-4v14l-5-4H4z" /><path d="M15.5 9a4 4 0 0 1 0 6" /><path d="M18 6.5a8 8 0 0 1 0 11" /></svg>
    </button>
    <button class="ico" type="button" aria-label="循环" data-label="循环">
      <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M4 11a8 8 0 0 1 14-4" /><path d="M20 13a8 8 0 0 1-14 4" /><path d="M18 3v4h-4" /><path d="M6 21v-4h4" /></svg>
    </button>
    <button class="ico" type="button" aria-label="锁定" data-label="锁定" disabled>
      <svg viewBox="0 0 24 24" aria-hidden="true"><rect x="5" y="10" width="14" height="10" rx="2" /><path d="M8 10V7a4 4 0 0 1 8 0v3" /></svg>
    </button>
  </div>

  <p class="tip" id="tip">当前状态：播放</p>
</main>

<script src="./script.js"></script>
</body>
</html>`,
        css: `:root{
  --night:#1a0a2e;
  --violet:#7b2ff7;
  --pink:#ff2e9a;
  --pink-2:#ff9ad5;
  --cyan:#05d9e8;
  --cyan-2:#8bf3ff;
  --gold:#ffd36b;
  --ink:#f6ecff;
  --ink-dim:#b79ad0;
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
    radial-gradient(700px 420px at 76% 6%,rgba(255,46,154,.24),transparent 62%),
    linear-gradient(165deg,#34105a,#160726);
  color:var(--ink);
  font-family:var(--sans);
  -webkit-font-smoothing:antialiased;
}
.scanline{
  position:fixed;
  inset:0;
  z-index:5;
  pointer-events:none;
  background:repeating-linear-gradient(180deg,rgba(255,255,255,.045) 0 1px,transparent 1px 3px);
}
.stage{width:min(620px,100%)}
.stage__head{text-align:center;margin-bottom:34px}
.stage__head h1{
  margin:0 0 12px;
  font-family:var(--mono);
  font-size:22px;
  font-weight:700;
  letter-spacing:.3em;
  color:var(--cyan);
  text-shadow:0 0 16px rgba(5,217,232,.6);
}
.stage__head p{margin:0;font-size:13px;color:var(--ink-dim)}
.bar{display:flex;flex-wrap:wrap;gap:18px;justify-content:center;padding:22px;background:rgba(26,10,46,.6);border:1px solid rgba(255,46,154,.28);border-radius:40px}
.ico{
  position:relative;
  width:56px;height:56px;
  display:grid;
  place-items:center;
  color:var(--cyan-2);
  background:rgba(5,217,232,.05);
  border:2px solid rgba(5,217,232,.5);
  border-radius:50%;
  cursor:pointer;
  transition:color .16s ease,border-color .16s ease,box-shadow .16s ease,transform .12s ease,background .16s ease;
}
.ico svg{width:24px;height:24px;fill:none;stroke:currentColor;stroke-width:1.7;stroke-linecap:round;stroke-linejoin:round}
.ico--play svg{fill:currentColor;stroke:none}
.ico__pause{display:none}
.ico--play.is-playing .ico__play{display:none}
.ico--play.is-playing .ico__pause{display:block}
.ico:hover:not(:disabled){
  color:var(--pink-2);
  border-color:var(--pink);
  box-shadow:0 0 24px rgba(255,46,154,.5),inset 0 0 18px rgba(255,46,154,.18);
}
.ico:active:not(:disabled){transform:scale(.92)}
.ico.is-on{
  color:#1a0a2e;
  background:linear-gradient(140deg,var(--cyan),var(--pink));
  border-color:var(--pink-2);
  box-shadow:0 0 26px rgba(255,46,154,.55);
}
.ico.is-fav svg{fill:var(--pink);stroke:var(--pink)}
.ico:disabled{color:#6d5c85;border-color:rgba(109,92,133,.45);background:transparent;cursor:not-allowed}
.tip{
  margin:30px 0 0;
  text-align:center;
  font-family:var(--mono);
  font-size:12px;
  letter-spacing:.14em;
  color:var(--gold);
}
@media (max-width:520px){
  .bar{gap:12px;padding:16px;border-radius:28px}
  .ico{width:50px;height:50px}
}`,
        js: `/* 图标按钮：播放态、收藏态与状态提示 */
(function () {
  var tip = document.getElementById('tip');
  var play = document.querySelector('.ico--play');
  var fav = document.querySelectorAll('.ico')[3];

  play.addEventListener('click', function () {
    var on = play.classList.toggle('is-playing');
    play.classList.toggle('is-on', on);
    tip.textContent = '当前状态：' + (on ? '播放' : '暂停');
    tip.style.color = on ? 'var(--cyan-2)' : 'var(--gold)';
  });

  fav.addEventListener('click', function () {
    var on = fav.classList.toggle('is-fav');
    tip.textContent = on ? '已加入收藏' : '已取消收藏';
    tip.style.color = on ? 'var(--pink-2)' : 'var(--gold)';
  });

  document.querySelectorAll('.ico').forEach(function (ico) {
    if (ico.disabled || ico === play || ico === fav) { return; }
    ico.addEventListener('click', function () {
      tip.textContent = '已触发：' + (ico.dataset.label || '');
      tip.style.color = 'var(--cyan-2)';
    });
  });
})();`
      }
    },
    {
      id: 'ui_vaporwave_button_3',
      name: '蒸汽波 · 控制器件',
      description: '胶囊式频道切换、CRT 扫描线开关与可拖动进度滑块组成的复古播放器控制面板。',
      category: 'button',
      subCategoryId: 'sc_b_control',
      tags: ['vaporwave', 'button', 'control', 'slider'],
      files: {
        html: `<!DOCTYPE html>
<html lang="zh-CN">
<head>
<meta charset="UTF-8" />
<meta name="viewport" content="width=device-width, initial-scale=1.0" />
<title>控制器件 · Vaporwave</title>
<link rel="stylesheet" href="./style.css" />
</head>
<body>
<div class="scanline" id="scan" aria-hidden="true"></div>

<main class="stage">
  <header class="stage__head">
    <h1>CONTROL DECK</h1>
    <p>频道胶囊、扫描线开关与可拖动的进度滑块。</p>
  </header>

  <section class="panel">
    <div class="panel__label">CHANNEL</div>
    <div class="capsule" id="capsule">
      <span class="capsule__thumb" id="thumb" aria-hidden="true"></span>
      <button class="capsule__item is-on" type="button" data-name="MIDNIGHT AQUA">Aqua</button>
      <button class="capsule__item" type="button" data-name="MALL WALK FM">Mall</button>
      <button class="capsule__item" type="button" data-name="VHS CHANNEL 3">VHS</button>
    </div>

    <div class="panel__label">SCANLINE</div>
    <div class="switch" id="switch" role="switch" aria-checked="true" tabindex="0">
      <span class="switch__track"><span class="switch__knob"></span></span>
      <span class="switch__text" id="switchText">扫描线：开</span>
    </div>

    <div class="panel__label">SEEK</div>
    <div class="seek" id="seek">
      <span class="seek__fill" id="fill"></span>
      <span class="seek__knob" id="knob"></span>
    </div>
    <div class="seek__meta">
      <span id="cur">1:12</span>
      <span id="total">3:24</span>
    </div>

    <p class="tip" id="tip">频道：MIDNIGHT AQUA</p>
  </section>
</main>

<script src="./script.js"></script>
</body>
</html>`,
        css: `:root{
  --night:#1a0a2e;
  --violet:#7b2ff7;
  --pink:#ff2e9a;
  --pink-2:#ff9ad5;
  --cyan:#05d9e8;
  --cyan-2:#8bf3ff;
  --gold:#ffd36b;
  --ink:#f6ecff;
  --ink-dim:#b79ad0;
  --line:rgba(255,46,154,.34);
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
    radial-gradient(720px 440px at 80% 4%,rgba(255,46,154,.24),transparent 62%),
    radial-gradient(600px 380px at 10% 96%,rgba(5,217,232,.2),transparent 62%),
    linear-gradient(165deg,#35105b,#160727);
  color:var(--ink);
  font-family:var(--sans);
  -webkit-font-smoothing:antialiased;
}
.scanline{
  position:fixed;
  inset:0;
  z-index:8;
  pointer-events:none;
  background:repeating-linear-gradient(180deg,rgba(0,0,0,.32) 0 1px,transparent 1px 3px);
}
.scanline.is-off{display:none}
.stage{width:min(620px,100%)}
.stage__head{text-align:center;margin-bottom:32px}
.stage__head h1{
  margin:0 0 12px;
  font-family:var(--mono);
  font-size:22px;
  font-weight:700;
  letter-spacing:.3em;
  color:var(--pink-2);
  text-shadow:0 0 16px rgba(255,46,154,.6);
}
.stage__head p{margin:0;font-size:13px;color:var(--ink-dim)}
.panel{
  padding:28px 30px 24px;
  background:rgba(26,10,46,.72);
  border:1px solid var(--line);
  border-radius:10px;
  box-shadow:0 0 44px rgba(255,46,154,.16),0 22px 56px rgba(0,0,0,.5);
}
.panel__label{
  margin:0 0 12px;
  font-family:var(--mono);
  font-size:10px;
  letter-spacing:.32em;
  color:var(--cyan);
}
.panel__label:not(:first-child){margin-top:28px}
.capsule{
  position:relative;
  display:grid;
  grid-template-columns:repeat(3,1fr);
  padding:4px;
  background:rgba(5,217,232,.07);
  border:1px solid rgba(5,217,232,.28);
  border-radius:22px;
}
.capsule__thumb{
  position:absolute;
  top:4px;bottom:4px;left:4px;
  width:calc((100% - 8px) / 3);
  border-radius:18px;
  background:linear-gradient(120deg,var(--pink),var(--violet));
  box-shadow:0 0 20px rgba(255,46,154,.45);
  transition:transform .22s ease;
}
.capsule__item{
  position:relative;
  z-index:1;
  height:40px;
  font-family:var(--mono);
  font-size:12px;
  letter-spacing:.14em;
  color:var(--ink-dim);
  background:transparent;
  border:0;
  cursor:pointer;
  transition:color .18s ease;
}
.capsule__item:hover{color:var(--ink)}
.capsule__item.is-on{color:#fff;font-weight:700}
.switch{display:flex;align-items:center;gap:14px;cursor:pointer;user-select:none}
.switch:focus-visible{outline:2px dashed var(--gold);outline-offset:4px}
.switch__track{
  position:relative;
  width:64px;height:30px;
  border-radius:16px;
  background:rgba(255,46,154,.22);
  border:1px solid rgba(255,46,154,.5);
  transition:background .2s ease,border-color .2s ease;
}
.switch__knob{
  position:absolute;
  top:3px;left:3px;
  width:22px;height:22px;
  border-radius:50%;
  background:linear-gradient(140deg,var(--pink-2),var(--pink));
  box-shadow:0 0 12px rgba(255,46,154,.8);
  transition:transform .2s ease;
}
.switch.is-off .switch__track{background:rgba(255,255,255,.06);border-color:rgba(255,255,255,.2)}
.switch.is-off .switch__knob{transform:translateX(34px);background:#6d5c85;box-shadow:none}
.switch__text{font-family:var(--mono);font-size:12px;letter-spacing:.1em;color:var(--ink-dim)}
.seek{
  position:relative;
  height:12px;
  margin-top:6px;
  background:rgba(255,255,255,.08);
  border:1px solid rgba(5,217,232,.3);
  border-radius:6px;
  cursor:pointer;
}
.seek__fill{
  display:block;
  height:100%;
  width:34%;
  border-radius:6px;
  background:linear-gradient(90deg,var(--pink),var(--cyan));
  box-shadow:0 0 14px rgba(255,46,154,.55);
}
.seek__knob{
  position:absolute;
  top:50%;left:34%;
  width:18px;height:18px;
  margin:-9px 0 0 -9px;
  border-radius:50%;
  background:#fff;
  box-shadow:0 0 14px var(--cyan);
  pointer-events:none;
}
.seek__meta{display:flex;justify-content:space-between;margin-top:10px;font-family:var(--mono);font-size:12px;color:var(--ink-dim)}
.tip{
  margin:24px 0 0;
  padding-top:18px;
  border-top:1px dashed var(--line);
  text-align:center;
  font-family:var(--mono);
  font-size:12px;
  letter-spacing:.12em;
  color:var(--gold);
}`,
        js: `/* 控制面板：频道切换、扫描线开关与进度拖动 */
(function () {
  var items = Array.prototype.slice.call(document.querySelectorAll('.capsule__item'));
  var thumb = document.getElementById('thumb');
  var tip = document.getElementById('tip');
  var scan = document.getElementById('scan');
  var sw = document.getElementById('switch');
  var swText = document.getElementById('switchText');
  var seek = document.getElementById('seek');
  var fill = document.getElementById('fill');
  var knob = document.getElementById('knob');
  var cur = document.getElementById('cur');
  var total = 204;
  var dragging = false;

  function selectChannel(index) {
    items.forEach(function (item, i) { item.classList.toggle('is-on', i === index); });
    thumb.style.transform = 'translateX(' + index * 100 + '%)';
    tip.textContent = '频道：' + items[index].dataset.name;
  }

  items.forEach(function (item, index) {
    item.addEventListener('click', function () { selectChannel(index); });
  });

  function toggleScan() {
    var off = sw.classList.toggle('is-off');
    scan.classList.toggle('is-off', off);
    sw.setAttribute('aria-checked', String(!off));
    swText.textContent = '扫描线：' + (off ? '关' : '开');
    tip.textContent = off ? '扫描线已关闭' : '扫描线已开启';
  }

  sw.addEventListener('click', toggleScan);
  sw.addEventListener('keydown', function (event) {
    if (event.key === ' ' || event.key === 'Enter') {
      event.preventDefault();
      toggleScan();
    }
  });

  function format(s) {
    var m = Math.floor(s / 60);
    var r = Math.floor(s % 60);
    return m + ':' + (r < 10 ? '0' + r : r);
  }

  function move(clientX) {
    var box = seek.getBoundingClientRect();
    var ratio = Math.min(1, Math.max(0, (clientX - box.left) / box.width));
    var pct = ratio * 100;
    fill.style.width = pct + '%';
    knob.style.left = pct + '%';
    cur.textContent = format(Math.round(ratio * total));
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
      tip.textContent = '进度：' + cur.textContent + ' / ' + format(total);
    }
  });

  selectChannel(0);
})();`
      }
    }
  ]
}
