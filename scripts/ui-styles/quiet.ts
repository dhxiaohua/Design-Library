import type { DesignDraft } from './types'

/**
 * 安静 Quiet
 * 视觉规则：燕麦白底与柔和墨灰之间只用留白和 1px 浅线分块，一个低饱和雾蓝点缀全局；无边框、极少圆角、过渡慢而位移小。
 */
export function quietDrafts(): DesignDraft[] {
  return [
    {
      id: 'ui_quiet_page_1',
      name: '安静 · 纸页阅读',
      description: '极简长文阅读页：单栏窄行宽正文、顶部细进度条，字号可调，此外不放置任何装饰元素。',
      category: 'page',
      subCategoryId: 'sc_p_content',
      tags: ['quiet', 'page', 'reading', 'minimal'],
      files: {
        html: `<!DOCTYPE html>
<html lang="zh-CN">
<head>
<meta charset="UTF-8" />
<meta name="viewport" content="width=device-width, initial-scale=1.0" />
<title>纸页阅读 · 安静</title>
<link rel="stylesheet" href="./style.css" />
</head>
<body>
<div class="progress" aria-hidden="true"><i class="progress__bar" id="progress"></i></div>

<header class="top">
  <span class="top__label">纸上阅读</span>
  <div class="top__size">
    <button class="size" type="button" id="smaller" aria-label="缩小字号">−</button>
    <span class="size__value" id="sizeValue">16</span>
    <button class="size" type="button" id="bigger" aria-label="放大字号">+</button>
  </div>
</header>

<main class="column">
  <article class="text">
    <h1 class="text__title">留白不是空的</h1>
    <p class="text__meta">2026 年 12 月 12 日</p>
    <p class="text__lead">把界面里多余的东西拿走，剩下的那部分，往往就是内容本身。</p>
    <p>
      安静的界面不靠对比说话。它把边界让给空白，把分隔交给一根淡到几乎看不见的线，
      把强调压到最低，于是视线不需要被引导，只会自然地落在该落的地方。
    </p>
    <p>
      这意味着每一个元素都要先回答一个问题：拿掉它，页面会不会变得难懂？
      如果不会，那它多半只是装饰；装饰在安静的语境里是负担，而不是礼貌。
    </p>
    <p>
      于是排版只剩下两件事：合适的位置，和恰当的停顿。字号少上几档，
      行距留住呼吸，颜色不超过两三种，剩下的都交给时间。
    </p>
    <p>
      最后留下的，是一份读完之后的安静。它不需要被记住，只需要刚好不被打扰。
    </p>
  </article>
</main>

<script src="./script.js"></script>
</body>
</html>`,
        css: `:root{
  --paper:#faf9f6;
  --line:#eceae4;
  --ink:#33312e;
  --ink-2:#6d6a63;
  --ink-3:#9b978e;
  --accent:#8ba6ae;
  --fs:16px;
  --sans:-apple-system,"Segoe UI","PingFang SC","Microsoft YaHei",sans-serif;
  --mono:ui-monospace,"Cascadia Code",Consolas,monospace;
}
*{box-sizing:border-box}
body{
  margin:0;
  background:var(--paper);
  color:var(--ink);
  font-family:var(--sans);
  -webkit-font-smoothing:antialiased;
}
.progress{position:fixed;top:0;left:0;right:0;height:2px;z-index:10}
.progress__bar{display:block;height:100%;width:0;background:var(--accent)}
.top{
  display:flex;
  align-items:center;
  justify-content:space-between;
  max-width:720px;
  margin:0 auto;
  padding:30px 24px;
}
.top__label{font-size:12px;letter-spacing:.2em;color:var(--ink-3)}
.top__size{display:flex;align-items:center;gap:14px}
.size{
  width:26px;
  height:26px;
  display:grid;
  place-items:center;
  font-family:inherit;
  font-size:14px;
  line-height:1;
  color:var(--ink-2);
  background:transparent;
  border:1px solid var(--line);
  border-radius:2px;
  cursor:pointer;
  transition:color .35s ease,border-color .35s ease;
}
.size:hover{color:var(--ink);border-color:var(--ink-3)}
.size__value{font-family:var(--mono);font-size:12px;color:var(--ink-3);min-width:18px;text-align:center}
.column{max-width:720px;margin:0 auto;padding:20px 24px 140px}
.text{max-width:36em;font-size:var(--fs);line-height:1.85;color:var(--ink-2)}
.text__title{margin:0 0 14px;font-size:26px;line-height:1.35;font-weight:600;color:var(--ink);letter-spacing:-.01em}
.text__meta{margin:0 0 44px;font-size:12px;letter-spacing:.12em;color:var(--ink-3)}
.text__lead{margin:0 0 34px;font-size:1.06em;line-height:1.8;color:var(--ink)}
.text p{margin:0 0 28px}
@media (max-width:640px){
  .top{padding:24px 18px}
  .column{padding:12px 18px 96px}
  .text__title{font-size:23px}
}`,
        js: `/* 滚动进度与字号调节 */
(function () {
  var progress = document.getElementById('progress');
  var value = document.getElementById('sizeValue');
  var size = 16;

  function sync() {
    var max = document.body.scrollHeight - window.innerHeight;
    var ratio = max > 0 ? window.scrollY / max : 0;
    progress.style.width = (ratio * 100).toFixed(2) + '%';
  }

  function setSize(next) {
    size = Math.min(20, Math.max(13, next));
    document.documentElement.style.setProperty('--fs', size + 'px');
    value.textContent = String(size);
  }

  document.getElementById('smaller').addEventListener('click', function () { setSize(size - 1); });
  document.getElementById('bigger').addEventListener('click', function () { setSize(size + 1); });

  window.addEventListener('scroll', sync, { passive: true });
  window.addEventListener('resize', sync);
  sync();
})();`
      }
    },
    {
      id: 'ui_quiet_page_2',
      name: '安静 · 一屏一件',
      description: '作品集展示页：每屏只放一件作品与一个编号，大片留白配极简导航，通篇不写说明文字。',
      category: 'page',
      subCategoryId: 'sc_p_showcase',
      tags: ['quiet', 'page', 'portfolio', 'showcase'],
      files: {
        html: `<!DOCTYPE html>
<html lang="zh-CN">
<head>
<meta charset="UTF-8" />
<meta name="viewport" content="width=device-width, initial-scale=1.0" />
<title>一屏一件 · 安静</title>
<link rel="stylesheet" href="./style.css" />
</head>
<body>
<nav class="nav" aria-label="作品导航">
  <span class="nav__index" id="index">01</span>
  <ul class="nav__dots" id="dots">
    <li class="nav__dot is-on"><button type="button" data-index="0" aria-label="第一件"></button></li>
    <li class="nav__dot"><button type="button" data-index="1" aria-label="第二件"></button></li>
    <li class="nav__dot"><button type="button" data-index="2" aria-label="第三件"></button></li>
    <li class="nav__dot"><button type="button" data-index="3" aria-label="第四件"></button></li>
  </ul>
</nav>

<main class="wall" id="wall">
  <section class="piece" data-no="01">
    <span class="piece__mark piece__mark--circle" aria-hidden="true"></span>
    <span class="piece__no">01</span>
  </section>
  <section class="piece" data-no="02">
    <span class="piece__mark piece__mark--square" aria-hidden="true"></span>
    <span class="piece__no">02</span>
  </section>
  <section class="piece" data-no="03">
    <span class="piece__mark piece__mark--arc" aria-hidden="true"></span>
    <span class="piece__no">03</span>
  </section>
  <section class="piece" data-no="04">
    <span class="piece__mark piece__mark--dashed" aria-hidden="true"></span>
    <span class="piece__no">04</span>
  </section>
</main>

<script src="./script.js"></script>
</body>
</html>`,
        css: `:root{
  --paper:#faf9f6;
  --line:#eceae4;
  --ink:#33312e;
  --ink-2:#6d6a63;
  --ink-3:#9b978e;
  --accent:#8ba6ae;
  --sans:-apple-system,"Segoe UI","PingFang SC","Microsoft YaHei",sans-serif;
  --mono:ui-monospace,"Cascadia Code",Consolas,monospace;
}
*{box-sizing:border-box}
html{scroll-behavior:smooth}
body{
  margin:0;
  background:var(--paper);
  color:var(--ink);
  font-family:var(--sans);
  -webkit-font-smoothing:antialiased;
}
.nav{
  position:fixed;
  top:0;
  left:0;
  right:0;
  z-index:10;
  display:flex;
  align-items:center;
  justify-content:center;
  gap:26px;
  padding:24px 0;
}
.nav__index{font-family:var(--mono);font-size:12px;color:var(--ink-3);letter-spacing:.1em}
.nav__dots{display:flex;align-items:center;gap:12px;list-style:none;margin:0;padding:0}
.nav__dot button{
  display:block;
  width:16px;
  height:16px;
  padding:0;
  background:transparent;
  border:0;
  cursor:pointer;
}
.nav__dot button::after{
  content:"";
  display:block;
  width:4px;
  height:4px;
  margin:6px auto;
  border-radius:50%;
  background:var(--ink-3);
  opacity:.5;
  transition:opacity .35s ease,transform .35s ease;
}
.nav__dot button:hover::after{opacity:.9}
.nav__dot.is-on button::after{opacity:1;background:var(--accent);transform:scale(1.4)}
.wall{padding:0}
.piece{
  min-height:100vh;
  display:flex;
  flex-direction:column;
  align-items:center;
  justify-content:center;
  gap:44px;
  padding:120px 24px;
}
.piece__mark{
  display:block;
  width:118px;
  height:118px;
  border:1px solid var(--line);
}
.piece__mark--circle{border-radius:50%}
.piece__mark--arc{border-radius:50%;border-top-color:var(--accent)}
.piece__mark--dashed{border-radius:50%;border-style:dashed}
.piece__no{font-family:var(--mono);font-size:12px;letter-spacing:.3em;color:var(--ink-3)}
@media (max-width:640px){
  .piece__mark{width:84px;height:84px}
  .piece{gap:34px}
}`,
        js: `/* 滚动时同步当前作品与导航状态 */
(function () {
  var pieces = Array.prototype.slice.call(document.querySelectorAll('.piece'));
  var dots = Array.prototype.slice.call(document.querySelectorAll('.nav__dot'));
  var index = document.getElementById('index');
  var current = -1;

  function sync() {
    var mid = window.innerHeight / 2;
    var active = 0;
    pieces.forEach(function (piece, i) {
      if (piece.getBoundingClientRect().top <= mid) { active = i; }
    });
    if (active === current) { return; }
    current = active;
    index.textContent = ('0' + (active + 1)).slice(-2);
    dots.forEach(function (dot, i) {
      dot.classList.toggle('is-on', i === active);
    });
  }

  dots.forEach(function (dot, i) {
    dot.querySelector('button').addEventListener('click', function () {
      pieces[i].scrollIntoView({ behavior: 'smooth', block: 'start' });
    });
  });

  window.addEventListener('scroll', sync, { passive: true });
  window.addEventListener('resize', sync);
  sync();
})();`
      }
    },
    {
      id: 'ui_quiet_page_3',
      name: '安静 · 专注计时',
      description: '专注计时器：中央细线圆环显示进度，一行时间数字与开始/暂停按钮，此外不出现任何其他信息。',
      category: 'page',
      subCategoryId: 'sc_p_app',
      tags: ['quiet', 'page', 'timer', 'focus'],
      files: {
        html: `<!DOCTYPE html>
<html lang="zh-CN">
<head>
<meta charset="UTF-8" />
<meta name="viewport" content="width=device-width, initial-scale=1.0" />
<title>专注计时 · 安静</title>
<link rel="stylesheet" href="./style.css" />
</head>
<body>
<main class="stage">
  <div class="timer" id="timer">
    <svg class="ring" viewBox="0 0 200 200" aria-hidden="true">
      <circle class="ring__track" cx="100" cy="100" r="90" />
      <circle class="ring__value" id="ring" cx="100" cy="100" r="90" />
    </svg>
    <span class="timer__time" id="time">25:00</span>
  </div>
  <button class="toggle" id="toggle" type="button">开始</button>
</main>

<script src="./script.js"></script>
</body>
</html>`,
        css: `:root{
  --paper:#faf9f6;
  --line:#eceae4;
  --ink:#33312e;
  --ink-2:#6d6a63;
  --ink-3:#9b978e;
  --accent:#8ba6ae;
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
  -webkit-font-smoothing:antialiased;
}
.stage{
  min-height:100vh;
  display:flex;
  flex-direction:column;
  align-items:center;
  justify-content:center;
  gap:56px;
  padding:48px 24px;
}
.timer{
  position:relative;
  display:grid;
  place-items:center;
  width:min(272px,68vw);
  height:min(272px,68vw);
}
.ring{
  position:absolute;
  top:50%;
  left:50%;
  width:100%;
  height:100%;
  transform:translate(-50%,-50%) rotate(-90deg);
}
.ring__track{fill:none;stroke:var(--line);stroke-width:1.5}
.ring__value{
  fill:none;
  stroke:var(--accent);
  stroke-width:1.5;
  stroke-linecap:round;
  stroke-dasharray:565.5;
  stroke-dashoffset:0;
  transition:stroke-dashoffset .4s linear;
}
.timer__time{
  position:relative;
  font-family:var(--mono);
  font-size:34px;
  letter-spacing:.02em;
  color:var(--ink);
  transition:color .4s ease;
}
.timer.is-paused .timer__time{color:var(--ink-3)}
.toggle{
  min-width:132px;
  padding:11px 28px;
  font-family:inherit;
  font-size:14px;
  letter-spacing:.16em;
  color:var(--ink);
  background:transparent;
  border:1px solid var(--line);
  border-radius:2px;
  cursor:pointer;
  transition:color .35s ease,border-color .35s ease,background .35s ease;
}
.toggle:hover{color:var(--paper);background:var(--accent);border-color:var(--accent)}
.toggle.is-idle{color:var(--ink-3);border-color:var(--line)}
@media (max-width:640px){
  .timer__time{font-size:28px}
  .stage{gap:44px}
}`,
        js: `/* 倒计时与圆环进度同步 */
(function () {
  var CIRCLE = 565.5;
  var TOTAL = 25 * 60;
  var ring = document.getElementById('ring');
  var time = document.getElementById('time');
  var toggle = document.getElementById('toggle');
  var timer = document.getElementById('timer');
  var left = TOTAL;
  var handle = null;

  function render() {
    var m = Math.floor(left / 60);
    var s = left % 60;
    time.textContent = (m < 10 ? '0' : '') + m + ':' + (s < 10 ? '0' : '') + s;
    ring.style.strokeDashoffset = String(CIRCLE * (1 - left / TOTAL));
  }

  function pause() {
    if (handle) { clearInterval(handle); handle = null; }
    timer.classList.add('is-paused');
    toggle.textContent = '继续';
  }

  function play() {
    timer.classList.remove('is-paused');
    toggle.textContent = '暂停';
    handle = setInterval(function () {
      left -= 1;
      if (left <= 0) {
        left = 0;
        render();
        pause();
        toggle.textContent = '再来一次';
        return;
      }
      render();
    }, 1000);
  }

  toggle.addEventListener('click', function () {
    if (handle) { pause(); return; }
    if (left <= 0) { left = TOTAL; }
    play();
    render();
  });

  render();
})();`
      }
    },
    {
      id: 'ui_quiet_page_4',
      name: '安静 · 偏好设置',
      description: '安静的设置页：按组排列的设置行，每行只有标题与开关或选项，靠细线和留白分隔，不加多余装饰。',
      category: 'page',
      subCategoryId: 'sc_p_form',
      tags: ['quiet', 'page', 'settings', 'form'],
      files: {
        html: `<!DOCTYPE html>
<html lang="zh-CN">
<head>
<meta charset="UTF-8" />
<meta name="viewport" content="width=device-width, initial-scale=1.0" />
<title>偏好设置 · 安静</title>
<link rel="stylesheet" href="./style.css" />
</head>
<body>
<main class="wrap">
  <h1 class="wrap__title">偏好</h1>

  <section class="group">
    <h2 class="group__title">显示</h2>
    <div class="group__rows">
      <div class="row">
        <span class="row__label">深色模式</span>
        <button class="switch" type="button" role="switch" aria-checked="false">
          <span class="switch__knob"></span>
        </button>
      </div>
      <div class="row">
        <span class="row__label">界面底色</span>
        <button class="row__option" type="button" data-values="纸白,米灰,暖白">纸白</button>
      </div>
    </div>
  </section>

  <section class="group">
    <h2 class="group__title">提醒</h2>
    <div class="group__rows">
      <div class="row">
        <span class="row__label">允许通知</span>
        <button class="switch is-on" type="button" role="switch" aria-checked="true">
          <span class="switch__knob"></span>
        </button>
      </div>
      <div class="row">
        <span class="row__label">每日提醒时间</span>
        <button class="row__option" type="button" data-values="08:00,12:00,20:00">08:00</button>
      </div>
    </div>
  </section>

  <section class="group">
    <h2 class="group__title">通用</h2>
    <div class="group__rows">
      <div class="row">
        <span class="row__label">自动同步</span>
        <button class="switch" type="button" role="switch" aria-checked="false">
          <span class="switch__knob"></span>
        </button>
      </div>
      <div class="row">
        <span class="row__label">已用空间</span>
        <span class="row__value">1.2 GB</span>
      </div>
    </div>
  </section>
</main>

<script src="./script.js"></script>
</body>
</html>`,
        css: `:root{
  --paper:#faf9f6;
  --line:#eceae4;
  --ink:#33312e;
  --ink-2:#6d6a63;
  --ink-3:#9b978e;
  --accent:#8ba6ae;
  --accent-soft:#e8eef0;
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
  -webkit-font-smoothing:antialiased;
}
.wrap{width:min(560px,100%);margin:0 auto;padding:64px 24px 120px}
.wrap__title{margin:0 0 44px;font-size:26px;font-weight:600;letter-spacing:-.01em}
.group{margin-bottom:44px}
.group__title{
  margin:0 0 14px;
  font-size:11px;
  font-weight:600;
  letter-spacing:.18em;
  color:var(--ink-3);
}
.group__rows{background:transparent}
.row{
  display:flex;
  align-items:center;
  justify-content:space-between;
  gap:24px;
  padding:18px 0;
  border-bottom:1px solid var(--line);
}
.row:first-child{border-top:1px solid var(--line)}
.row__label{font-size:15px;color:var(--ink)}
.row__value{font-family:var(--mono);font-size:13px;color:var(--ink-3)}
.row__option{
  font-family:inherit;
  font-size:13px;
  color:var(--ink-2);
  background:transparent;
  border:0;
  padding:4px 0;
  cursor:pointer;
  border-bottom:1px solid var(--line);
  transition:color .35s ease,border-color .35s ease;
}
.row__option:hover{color:var(--ink);border-bottom-color:var(--ink-3)}
.switch{
  position:relative;
  width:44px;
  height:24px;
  flex:0 0 auto;
  padding:0;
  background:transparent;
  border:1px solid var(--line);
  border-radius:12px;
  cursor:pointer;
  transition:border-color .4s ease,background .4s ease;
}
.switch__knob{
  position:absolute;
  top:50%;
  left:3px;
  width:16px;
  height:16px;
  margin-top:-8px;
  border-radius:50%;
  background:var(--ink-3);
  transition:transform .4s ease,background .4s ease;
}
.switch.is-on{background:var(--accent-soft);border-color:var(--accent)}
.switch.is-on .switch__knob{transform:translateX(20px);background:var(--accent)}
@media (max-width:560px){
  .wrap{padding:40px 20px 88px}
  .row{padding:16px 0}
}`,
        js: `/* 开关切换与选项轮换 */
(function () {
  document.querySelectorAll('.switch').forEach(function (item) {
    item.addEventListener('click', function () {
      var on = item.classList.toggle('is-on');
      item.setAttribute('aria-checked', on ? 'true' : 'false');
    });
  });

  document.querySelectorAll('.row__option').forEach(function (item) {
    var values = item.dataset.values.split(',');
    var at = 0;
    item.addEventListener('click', function () {
      at = (at + 1) % values.length;
      item.textContent = values[at];
    });
  });
})();`
      }
    },
    {
      id: 'ui_quiet_card_1',
      name: '安静 · 引文',
      description: '引用卡：一段话加一行出处，除此之外什么也没有；读入时缓缓浮现，点击可摘录原文。',
      category: 'card',
      subCategoryId: 'sc_c_display',
      tags: ['quiet', 'card', 'quote', 'display'],
      files: {
        html: `<!DOCTYPE html>
<html lang="zh-CN">
<head>
<meta charset="UTF-8" />
<meta name="viewport" content="width=device-width, initial-scale=1.0" />
<title>引文 · 安静</title>
<link rel="stylesheet" href="./style.css" />
</head>
<body>
<main class="stage">
  <figure class="quote" id="quote" tabindex="0">
    <blockquote class="quote__text">设计是把东西变少，而不是把东西变多。</blockquote>
    <figcaption class="quote__source">迪特·拉姆斯</figcaption>
    <span class="quote__note" id="note" role="status">已摘录</span>
  </figure>
</main>

<script src="./script.js"></script>
</body>
</html>`,
        css: `:root{
  --paper:#faf9f6;
  --line:#eceae4;
  --ink:#33312e;
  --ink-2:#6d6a63;
  --ink-3:#9b978e;
  --accent:#8ba6ae;
  --sans:-apple-system,"Segoe UI","PingFang SC","Microsoft YaHei",sans-serif;
  --mono:ui-monospace,"Cascadia Code",Consolas,monospace;
}
*{box-sizing:border-box}
body{
  margin:0;
  min-height:100vh;
  display:grid;
  place-items:center;
  padding:48px 24px;
  background:var(--paper);
  color:var(--ink);
  font-family:var(--sans);
  -webkit-font-smoothing:antialiased;
}
.stage{width:min(440px,100%)}
.quote{
  position:relative;
  margin:0;
  padding:44px 8px 40px;
  outline:none;
  cursor:pointer;
}
.quote__text{
  margin:0;
  font-size:20px;
  line-height:1.7;
  letter-spacing:.01em;
  color:var(--ink);
  opacity:0;
  transform:translateY(6px);
  transition:opacity .8s ease,transform .8s ease;
}
.quote__source{
  display:block;
  margin-top:26px;
  font-size:12px;
  letter-spacing:.16em;
  color:var(--ink-3);
  opacity:0;
  transform:translateY(6px);
  transition:opacity .8s ease .18s,transform .8s ease .18s;
}
.quote__note{
  position:absolute;
  right:8px;
  bottom:16px;
  font-size:11px;
  letter-spacing:.14em;
  color:var(--accent);
  opacity:0;
  transition:opacity .4s ease;
}
.quote.is-in .quote__text{opacity:1;transform:translateY(0)}
.quote.is-in .quote__source{opacity:1;transform:translateY(0)}
.quote.is-copied .quote__note{opacity:1}
@media (max-width:520px){
  .quote__text{font-size:18px}
  .quote{padding:32px 4px 30px}
}`,
        js: `/* 入场淡入与点击摘录 */
(function () {
  var quote = document.getElementById('quote');
  var note = document.getElementById('note');
  var copied = false;

  function copy() {
    var text = quote.querySelector('.quote__text').textContent.trim();
    if (navigator.clipboard && navigator.clipboard.writeText) {
      navigator.clipboard.writeText(text).catch(function () {});
    }
    copied = true;
    quote.classList.add('is-copied');
    setTimeout(function () {
      copied = false;
      quote.classList.remove('is-copied');
    }, 1600);
  }

  quote.addEventListener('click', function () {
    if (!copied) { copy(); }
  });
  quote.addEventListener('keydown', function (event) {
    if (event.key === 'Enter' || event.key === ' ') {
      event.preventDefault();
      copy();
    }
  });

  requestAnimationFrame(function () {
    quote.classList.add('is-in');
  });
})();`
      }
    },
    {
      id: 'ui_quiet_card_2',
      name: '安静 · 一个数字',
      description: '极简数据卡：一个数字、一个单位与一条极小的趋势线，点击可在几组数据之间安静轮换。',
      category: 'card',
      subCategoryId: 'sc_c_data',
      tags: ['quiet', 'card', 'metric', 'data'],
      files: {
        html: `<!DOCTYPE html>
<html lang="zh-CN">
<head>
<meta charset="UTF-8" />
<meta name="viewport" content="width=device-width, initial-scale=1.0" />
<title>一个数字 · 安静</title>
<link rel="stylesheet" href="./style.css" />
</head>
<body>
<main class="stage">
  <article class="metric" id="metric">
    <span class="metric__label">本周活跃</span>
    <p class="metric__value">
      <span class="metric__num" id="num">1,284</span>
      <span class="metric__unit">人</span>
    </p>
    <svg class="metric__spark" viewBox="0 0 132 34" preserveAspectRatio="none" aria-hidden="true">
      <path class="metric__line" id="line" d="M0 26 L24 22 L48 24 L72 15 L96 18 L132 11" />
    </svg>
  </article>
</main>

<script src="./script.js"></script>
</body>
</html>`,
        css: `:root{
  --paper:#faf9f6;
  --line:#eceae4;
  --ink:#33312e;
  --ink-2:#6d6a63;
  --ink-3:#9b978e;
  --accent:#8ba6ae;
  --sans:-apple-system,"Segoe UI","PingFang SC","Microsoft YaHei",sans-serif;
  --mono:ui-monospace,"Cascadia Code",Consolas,monospace;
}
*{box-sizing:border-box}
body{
  margin:0;
  min-height:100vh;
  display:grid;
  place-items:center;
  padding:48px 24px;
  background:var(--paper);
  color:var(--ink);
  font-family:var(--sans);
  -webkit-font-smoothing:antialiased;
}
.stage{width:min(300px,100%)}
.metric{
  padding:32px 8px 30px;
  cursor:pointer;
  outline:none;
  transition:opacity .4s ease;
}
.metric__label{display:block;font-size:12px;letter-spacing:.18em;color:var(--ink-3)}
.metric__value{margin:18px 0 26px;display:flex;align-items:baseline;gap:8px}
.metric__num{
  font-family:var(--mono);
  font-size:40px;
  font-weight:500;
  letter-spacing:-.02em;
  color:var(--ink);
  transition:opacity .4s ease;
}
.metric__unit{font-size:13px;color:var(--ink-3)}
.metric__spark{display:block;width:100%;height:34px}
.metric__line{fill:none;stroke:var(--accent);stroke-width:1;stroke-linecap:round;stroke-linejoin:round}
.metric.is-swap .metric__num{opacity:0}
@media (max-width:480px){
  .metric__num{font-size:34px}
}`,
        js: `/* 点击轮换数据并更新趋势线 */
(function () {
  var SETS = [
    { num: '1,284', d: 'M0 26 L24 22 L48 24 L72 15 L96 18 L132 11' },
    { num: '1,512', d: 'M0 27 L24 25 L48 18 L72 20 L96 12 L132 14' },
    { num: '1,397', d: 'M0 21 L24 23 L48 26 L72 19 L96 21 L132 13' }
  ];
  var metric = document.getElementById('metric');
  var num = document.getElementById('num');
  var line = document.getElementById('line');
  var at = 0;

  metric.addEventListener('click', function () {
    metric.classList.add('is-swap');
    setTimeout(function () {
      at = (at + 1) % SETS.length;
      num.textContent = SETS[at].num;
      line.setAttribute('d', SETS[at].d);
      metric.classList.remove('is-swap');
    }, 400);
  });
})();`
      }
    },
    {
      id: 'ui_quiet_card_3',
      name: '安静 · 订阅',
      description: '订阅卡：只有一个邮箱输入框和一个按钮，不放图也不放图标，提交后只留一行安静的结果提示。',
      category: 'card',
      subCategoryId: 'sc_c_action',
      tags: ['quiet', 'card', 'subscribe', 'form'],
      files: {
        html: `<!DOCTYPE html>
<html lang="zh-CN">
<head>
<meta charset="UTF-8" />
<meta name="viewport" content="width=device-width, initial-scale=1.0" />
<title>订阅 · 安静</title>
<link rel="stylesheet" href="./style.css" />
</head>
<body>
<main class="stage">
  <form class="sub" id="form" novalidate>
    <input class="sub__input" id="email" type="email" name="email" placeholder="name@example.com" autocomplete="email" />
    <button class="sub__btn" type="submit">订阅</button>
    <p class="sub__note" id="note" role="status"></p>
  </form>
</main>

<script src="./script.js"></script>
</body>
</html>`,
        css: `:root{
  --paper:#faf9f6;
  --line:#eceae4;
  --ink:#33312e;
  --ink-2:#6d6a63;
  --ink-3:#9b978e;
  --accent:#8ba6ae;
  --sans:-apple-system,"Segoe UI","PingFang SC","Microsoft YaHei",sans-serif;
  --mono:ui-monospace,"Cascadia Code",Consolas,monospace;
}
*{box-sizing:border-box}
body{
  margin:0;
  min-height:100vh;
  display:grid;
  place-items:center;
  padding:48px 24px;
  background:var(--paper);
  color:var(--ink);
  font-family:var(--sans);
  -webkit-font-smoothing:antialiased;
}
.stage{width:min(360px,100%)}
.sub{display:flex;flex-direction:column;gap:14px}
.sub__input{
  height:44px;
  padding:0 2px;
  font-family:inherit;
  font-size:15px;
  color:var(--ink);
  background:transparent;
  border:0;
  border-bottom:1px solid var(--line);
  border-radius:0;
  outline:none;
  transition:border-color .4s ease;
}
.sub__input::placeholder{color:var(--ink-3)}
.sub__input:focus{border-bottom-color:var(--accent)}
.sub__btn{
  height:44px;
  font-family:inherit;
  font-size:14px;
  letter-spacing:.16em;
  color:var(--ink);
  background:transparent;
  border:1px solid var(--line);
  border-radius:2px;
  cursor:pointer;
  transition:color .35s ease,background .35s ease,border-color .35s ease;
}
.sub__btn:hover{color:var(--paper);background:var(--accent);border-color:var(--accent)}
.sub__btn:disabled{color:var(--ink-3);cursor:default;background:transparent;border-color:var(--line)}
.sub__note{
  margin:0;
  min-height:18px;
  font-size:12px;
  letter-spacing:.06em;
  color:var(--ink-3);
  opacity:0;
  transition:opacity .4s ease;
}
.sub__note.is-on{opacity:1}
.sub__note.is-on[data-state="ok"]{color:var(--accent)}
@media (max-width:480px){
  .stage{width:100%}
}`,
        js: `/* 邮箱格式校验与结果提示 */
(function () {
  var form = document.getElementById('form');
  var input = document.getElementById('email');
  var btn = form.querySelector('.sub__btn');
  var note = document.getElementById('note');
  var pattern = /^[^\\s@]+@[^\\s@]+\\.[^\\s@]{2,}$/;

  function say(text, state) {
    note.textContent = text;
    note.dataset.state = state;
    note.classList.add('is-on');
  }

  form.addEventListener('submit', function (event) {
    event.preventDefault();
    var value = input.value.trim();

    if (!value) {
      say('请填写邮箱地址', 'warn');
      input.focus();
      return;
    }
    if (!pattern.test(value)) {
      say('邮箱格式看起来不太对', 'warn');
      input.focus();
      return;
    }

    btn.disabled = true;
    btn.textContent = '提交中';
    say('正在提交…', 'ok');

    setTimeout(function () {
      btn.disabled = false;
      btn.textContent = '订阅';
      say('已订阅，感谢你', 'ok');
      input.value = '';
    }, 1200);
  });
})();`
      }
    },
    {
      id: 'ui_quiet_button_1',
      name: '安静 · 四态按钮',
      description: '主按钮组：纯文字、细描边、浅底与禁用四态并排，圆角几乎归零，点击后只换一行小字反馈。',
      category: 'button',
      subCategoryId: 'sc_b_primary',
      tags: ['quiet', 'button', 'primary', 'states'],
      files: {
        html: `<!DOCTYPE html>
<html lang="zh-CN">
<head>
<meta charset="UTF-8" />
<meta name="viewport" content="width=device-width, initial-scale=1.0" />
<title>四态按钮 · 安静</title>
<link rel="stylesheet" href="./style.css" />
</head>
<body>
<main class="stage">
  <div class="row">
    <button class="btn btn--text" type="button" data-name="继续">继续</button>
    <button class="btn btn--line" type="button" data-name="重新开始">重新开始</button>
    <button class="btn btn--soft" type="button" data-name="保存">保存</button>
    <button class="btn btn--line" type="button" data-name="暂不可用" disabled>暂不可用</button>
  </div>
  <p class="hint" id="hint">点击任一按钮查看状态</p>
</main>

<script src="./script.js"></script>
</body>
</html>`,
        css: `:root{
  --paper:#faf9f6;
  --soft:#f1efe9;
  --line:#eceae4;
  --ink:#33312e;
  --ink-2:#6d6a63;
  --ink-3:#9b978e;
  --accent:#8ba6ae;
  --sans:-apple-system,"Segoe UI","PingFang SC","Microsoft YaHei",sans-serif;
  --mono:ui-monospace,"Cascadia Code",Consolas,monospace;
}
*{box-sizing:border-box}
body{
  margin:0;
  min-height:100vh;
  display:grid;
  place-items:center;
  padding:48px 24px;
  background:var(--paper);
  color:var(--ink);
  font-family:var(--sans);
  -webkit-font-smoothing:antialiased;
}
.stage{width:min(560px,100%)}
.row{
  display:flex;
  flex-wrap:wrap;
  align-items:center;
  gap:14px 18px;
  padding-bottom:34px;
  border-bottom:1px solid var(--line);
}
.btn{
  padding:11px 22px;
  font-family:inherit;
  font-size:14px;
  letter-spacing:.08em;
  color:var(--ink);
  background:transparent;
  border:1px solid transparent;
  border-radius:1px;
  cursor:pointer;
  transition:color .35s ease,background .35s ease,border-color .35s ease;
}
.btn--text{
  padding:11px 2px;
  color:var(--ink-2);
  border-bottom:1px solid var(--line);
}
.btn--text:hover{color:var(--ink);border-bottom-color:var(--accent)}
.btn--line{color:var(--ink-2);border-color:var(--line)}
.btn--line:hover{color:var(--ink);border-color:var(--ink-3);background:var(--soft)}
.btn--soft{color:var(--ink);background:var(--soft);border-color:var(--soft)}
.btn--soft:hover{background:#eae7df}
.btn:disabled{color:var(--ink-3);background:transparent;border-color:var(--line);cursor:not-allowed}
.hint{
  margin:26px 0 0;
  font-size:12px;
  letter-spacing:.12em;
  color:var(--ink-3);
  transition:color .35s ease;
}
.hint.is-on{color:var(--accent)}
@media (max-width:520px){
  .btn{width:100%}
  .btn--text{width:auto}
}`,
        js: `/* 点击后给出一行轻反馈 */
(function () {
  var hint = document.getElementById('hint');
  var timer = null;

  document.querySelectorAll('.btn').forEach(function (btn) {
    if (btn.disabled) { return; }
    btn.addEventListener('click', function () {
      hint.textContent = '已触发：' + btn.dataset.name;
      hint.classList.add('is-on');
      if (timer) { clearTimeout(timer); }
      timer = setTimeout(function () {
        hint.classList.remove('is-on');
      }, 1800);
    });
  });
})();`
      }
    },
    {
      id: 'ui_quiet_button_2',
      name: '安静 · 悬停才现',
      description: '图标按钮组：一组 1px 线性描边的极简图标，平时隐去，悬停或聚焦时才浮现，选中项保持可见。',
      category: 'button',
      subCategoryId: 'sc_b_icon',
      tags: ['quiet', 'button', 'icon', 'hover'],
      files: {
        html: `<!DOCTYPE html>
<html lang="zh-CN">
<head>
<meta charset="UTF-8" />
<meta name="viewport" content="width=device-width, initial-scale=1.0" />
<title>悬停才现 · 安静</title>
<link rel="stylesheet" href="./style.css" />
</head>
<body>
<main class="stage">
  <div class="tools" id="tools">
    <button class="tool" type="button" data-name="放大" aria-label="放大">
      <svg viewBox="0 0 24 24" aria-hidden="true">
        <circle cx="10.5" cy="10.5" r="6.5" />
        <path d="m15.5 15.5 4.5 4.5M8 10.5h5M10.5 8v5" />
      </svg>
    </button>
    <button class="tool" type="button" data-name="对齐" aria-label="对齐">
      <svg viewBox="0 0 24 24" aria-hidden="true">
        <path d="M4 6h16M4 12h10M4 18h16" />
      </svg>
    </button>
    <button class="tool" type="button" data-name="裁切" aria-label="裁切">
      <svg viewBox="0 0 24 24" aria-hidden="true">
        <path d="M6 2v16h16M2 6h16v16" />
      </svg>
    </button>
    <button class="tool" type="button" data-name="撤销" aria-label="撤销">
      <svg viewBox="0 0 24 24" aria-hidden="true">
        <path d="M9 7 4 12l5 5" />
        <path d="M4 12h9a6 6 0 0 1 0 12h-1" />
      </svg>
    </button>
    <button class="tool" type="button" data-name="删除" aria-label="删除">
      <svg viewBox="0 0 24 24" aria-hidden="true">
        <path d="M4 7h16M9 7V5h6v2M6 7l1 13h10l1-13" />
      </svg>
    </button>
  </div>
  <p class="hint" id="hint">悬停查看图标</p>
</main>

<script src="./script.js"></script>
</body>
</html>`,
        css: `:root{
  --paper:#faf9f6;
  --line:#eceae4;
  --ink:#33312e;
  --ink-2:#6d6a63;
  --ink-3:#9b978e;
  --accent:#8ba6ae;
  --sans:-apple-system,"Segoe UI","PingFang SC","Microsoft YaHei",sans-serif;
  --mono:ui-monospace,"Cascadia Code",Consolas,monospace;
}
*{box-sizing:border-box}
body{
  margin:0;
  min-height:100vh;
  display:grid;
  place-items:center;
  padding:48px 24px;
  background:var(--paper);
  color:var(--ink);
  font-family:var(--sans);
  -webkit-font-smoothing:antialiased;
}
.stage{width:min(420px,100%)}
.tools{
  display:flex;
  align-items:center;
  justify-content:center;
  gap:6px;
  padding-bottom:34px;
  border-bottom:1px solid var(--line);
}
.tool{
  width:44px;
  height:44px;
  display:grid;
  place-items:center;
  padding:0;
  background:transparent;
  border:1px solid transparent;
  border-radius:2px;
  cursor:pointer;
  transition:border-color .4s ease;
}
.tool svg{
  width:20px;
  height:20px;
  fill:none;
  stroke:var(--ink);
  stroke-width:1;
  stroke-linecap:round;
  stroke-linejoin:round;
  opacity:0;
  transform:translateY(2px);
  transition:opacity .4s ease,transform .4s ease;
}
.tool:hover svg,.tool:focus-visible svg{opacity:.85;transform:translateY(0)}
.tool.is-on svg{opacity:1;transform:translateY(0)}
.tool.is-on{border-color:var(--line)}
.tool:focus-visible{outline:none;border-color:var(--accent)}
.hint{
  margin:26px 0 0;
  text-align:center;
  font-size:12px;
  letter-spacing:.12em;
  color:var(--ink-3);
  transition:color .35s ease;
}
.hint.is-on{color:var(--accent)}
@media (max-width:480px){
  .tools{flex-wrap:wrap}
}`,
        js: `/* 单选图标与名称提示 */
(function () {
  var tools = Array.prototype.slice.call(document.querySelectorAll('.tool'));
  var hint = document.getElementById('hint');

  tools.forEach(function (tool) {
    tool.addEventListener('click', function () {
      var on = tool.classList.contains('is-on');
      tools.forEach(function (item) { item.classList.remove('is-on'); });
      if (!on) {
        tool.classList.add('is-on');
        hint.textContent = '当前：' + tool.dataset.name;
        hint.classList.add('is-on');
      } else {
        hint.textContent = '悬停查看图标';
        hint.classList.remove('is-on');
      }
    });
  });
})();`
      }
    },
    {
      id: 'ui_quiet_button_3',
      name: '安静 · 细线控件',
      description: '控制器件：一根细线滑块、一个开关和一个步进器，状态变化缓慢过渡，没有跳动与弹跳。',
      category: 'button',
      subCategoryId: 'sc_b_control',
      tags: ['quiet', 'button', 'control', 'slider'],
      files: {
        html: `<!DOCTYPE html>
<html lang="zh-CN">
<head>
<meta charset="UTF-8" />
<meta name="viewport" content="width=device-width, initial-scale=1.0" />
<title>细线控件 · 安静</title>
<link rel="stylesheet" href="./style.css" />
</head>
<body>
<main class="stage">
  <div class="ctrl">
    <span class="ctrl__label">亮度</span>
    <input class="ctrl__range" id="range" type="range" min="0" max="100" value="42" aria-label="亮度" />
    <span class="ctrl__value" id="value">42</span>
  </div>

  <div class="ctrl">
    <span class="ctrl__label">静音</span>
    <button class="switch" type="button" role="switch" aria-checked="false" id="switch">
      <span class="switch__knob"></span>
    </button>
  </div>

  <div class="ctrl">
    <span class="ctrl__label">间隔</span>
    <span class="stepper">
      <button class="stepper__btn" type="button" id="minus" aria-label="减少">−</button>
      <span class="stepper__value" id="step">5</span>
      <button class="stepper__btn" type="button" id="plus" aria-label="增加">+</button>
    </span>
  </div>
</main>

<script src="./script.js"></script>
</body>
</html>`,
        css: `:root{
  --paper:#faf9f6;
  --line:#eceae4;
  --line-2:#dcd9d1;
  --ink:#33312e;
  --ink-2:#6d6a63;
  --ink-3:#9b978e;
  --accent:#8ba6ae;
  --sans:-apple-system,"Segoe UI","PingFang SC","Microsoft YaHei",sans-serif;
  --mono:ui-monospace,"Cascadia Code",Consolas,monospace;
}
*{box-sizing:border-box}
body{
  margin:0;
  min-height:100vh;
  display:grid;
  place-items:center;
  padding:48px 24px;
  background:var(--paper);
  color:var(--ink);
  font-family:var(--sans);
  -webkit-font-smoothing:antialiased;
}
.stage{width:min(420px,100%)}
.ctrl{
  display:grid;
  grid-template-columns:76px minmax(0,1fr) 52px;
  align-items:center;
  gap:20px;
  padding:22px 0;
  border-bottom:1px solid var(--line);
}
.ctrl:last-child{border-bottom:0}
.ctrl__label{font-size:14px;color:var(--ink-2)}
.ctrl__value{font-family:var(--mono);font-size:12px;color:var(--ink-3);text-align:right}
.ctrl__range{
  -webkit-appearance:none;
  appearance:none;
  width:100%;
  height:16px;
  background:transparent;
  cursor:pointer;
}
.ctrl__range::-webkit-slider-runnable-track{height:1px;background:var(--line-2)}
.ctrl__range::-webkit-slider-thumb{
  -webkit-appearance:none;
  width:12px;
  height:12px;
  margin-top:-5.5px;
  border:1px solid var(--ink-3);
  border-radius:50%;
  background:var(--paper);
  transition:border-color .4s ease;
}
.ctrl__range:hover::-webkit-slider-thumb{border-color:var(--accent)}
.ctrl__range::-moz-range-track{height:1px;background:var(--line-2)}
.ctrl__range::-moz-range-thumb{
  width:12px;
  height:12px;
  border:1px solid var(--ink-3);
  border-radius:50%;
  background:var(--paper);
}
.switch{
  position:relative;
  width:44px;
  height:24px;
  padding:0;
  background:transparent;
  border:1px solid var(--line-2);
  border-radius:12px;
  cursor:pointer;
  transition:border-color .45s ease,background .45s ease;
}
.switch__knob{
  position:absolute;
  top:50%;
  left:3px;
  width:16px;
  height:16px;
  margin-top:-8px;
  border-radius:50%;
  background:var(--ink-3);
  transition:transform .45s ease,background .45s ease;
}
.switch.is-on{background:rgba(139,166,174,.16);border-color:var(--accent)}
.switch.is-on .switch__knob{transform:translateX(20px);background:var(--accent)}
.stepper{display:inline-flex;align-items:center;gap:12px;justify-self:start}
.stepper__btn{
  width:28px;
  height:28px;
  padding:0;
  font-family:inherit;
  font-size:15px;
  line-height:1;
  color:var(--ink-2);
  background:transparent;
  border:1px solid var(--line);
  border-radius:2px;
  cursor:pointer;
  transition:color .4s ease,border-color .4s ease;
}
.stepper__btn:hover{color:var(--ink);border-color:var(--ink-3)}
.stepper__btn:disabled{color:var(--line-2);cursor:not-allowed}
.stepper__value{font-family:var(--mono);font-size:13px;color:var(--ink);min-width:20px;text-align:center}
@media (max-width:520px){
  .ctrl{grid-template-columns:64px minmax(0,1fr) 44px;gap:14px}
}`,
        js: `/* 滑块、开关与步进器 */
(function () {
  var range = document.getElementById('range');
  var value = document.getElementById('value');
  var toggle = document.getElementById('switch');
  var step = document.getElementById('step');
  var minus = document.getElementById('minus');
  var plus = document.getElementById('plus');
  var amount = 5;

  range.addEventListener('input', function () {
    value.textContent = range.value;
  });

  toggle.addEventListener('click', function () {
    var on = toggle.classList.toggle('is-on');
    toggle.setAttribute('aria-checked', on ? 'true' : 'false');
  });

  function setAmount(next) {
    amount = Math.min(60, Math.max(1, next));
    step.textContent = String(amount);
    minus.disabled = amount <= 1;
    plus.disabled = amount >= 60;
  }

  minus.addEventListener('click', function () { setAmount(amount - 1); });
  plus.addEventListener('click', function () { setAmount(amount + 1); });
  setAmount(amount);
})();`
      }
    }
  ]
}
