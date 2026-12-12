import type { DesignDraft } from './types'

/**
 * 软甜梦幻 Soft Dream
 * 视觉规则：粉紫天蓝的低饱和渐变打底，大圆角与无描边造型，柔光斑漂浮，暖粉淡紫阴影。
 */
export function softDreamDrafts(): DesignDraft[] {
  return [
    {
      id: 'ui_soft-dream_page_1',
      name: '软甜梦幻 · 睡前放松',
      description: '睡眠冥想 App 展示页：渐变夜空、漂浮光斑与呼吸圆环，点「开始放松」进入倒计时引导',
      category: 'page',
      subCategoryId: 'sc_p_showcase',
      tags: ['soft-dream', 'page', 'meditation', 'sleep'],
      files: {
        html: `<!DOCTYPE html>
<html lang="zh-CN">
<head>
<meta charset="UTF-8" />
<meta name="viewport" content="width=device-width, initial-scale=1.0" />
<title>睡前放松 · 软甜梦幻</title>
<link rel="stylesheet" href="./style.css" />
</head>
<body>
<div class="sky" aria-hidden="true">
  <span class="blob blob--a"></span>
  <span class="blob blob--b"></span>
  <span class="blob blob--c"></span>
  <span class="blob blob--d"></span>
  <span class="dust dust--1"></span>
  <span class="dust dust--2"></span>
  <span class="dust dust--3"></span>
</div>

<nav class="nav">
  <span class="nav__brand"><span class="nav__moon" aria-hidden="true"></span>月眠</span>
  <div class="nav__links">
    <a class="nav__link is-on" href="#">今晚</a>
    <a class="nav__link" href="#">声景</a>
    <a class="nav__link" href="#">睡眠报告</a>
  </div>
  <button class="nav__avatar" type="button" aria-label="个人中心">眠</button>
</nav>

<main class="hero">
  <div class="hero__copy">
    <span class="hero__eyebrow">12 月 12 日 · 21:40</span>
    <h1 class="hero__title">把今天慢慢放下，<br />交给一场好眠</h1>
    <p class="hero__text">跟着圆环的节奏呼吸，把灯光调暗，把还没说完的话交给云。12 分钟的睡前引导，让身体先于大脑安静下来。</p>
    <div class="hero__actions">
      <button class="btn btn--primary" id="start" type="button">开始放松</button>
      <button class="btn btn--ghost" id="sound" type="button">试听雨声</button>
    </div>
    <ul class="hero__meta">
      <li><strong>12 分钟</strong><span>引导时长</span></li>
      <li><strong>4-7-8</strong><span>呼吸节奏</span></li>
      <li><strong>3,284</strong><span>今夜一起入睡</span></li>
    </ul>
  </div>

  <div class="stage">
    <div class="orb" aria-hidden="true">
      <span class="orb__core"></span>
      <span class="orb__ring orb__ring--1"></span>
      <span class="orb__ring orb__ring--2"></span>
      <span class="orb__ring orb__ring--3"></span>
    </div>
    <p class="stage__hint" id="hint">点一下「开始放松」，跟随圆环的节奏呼吸</p>
    <div class="stage__chips">
      <span class="chip chip--time"><span id="clock">12:00</span> 剩余</span>
      <span class="chip">场景：<span id="sceneName">雨落屋檐</span></span>
    </div>
  </div>
</main>

<section class="scenes">
  <h2 class="scenes__title">今晚挑一个场景</h2>
  <div class="scenes__grid" id="scenes">
    <button class="scene is-on" type="button" data-scene="雨落屋檐">
      <span class="scene__dot scene__dot--rain"></span>
      <span class="scene__name">雨落屋檐</span>
      <span class="scene__note">细雨敲窗，适合浅眠</span>
    </button>
    <button class="scene" type="button" data-scene="暖炉木柴">
      <span class="scene__dot scene__dot--fire"></span>
      <span class="scene__name">暖炉木柴</span>
      <span class="scene__note">噼啪声与松木香</span>
    </button>
    <button class="scene" type="button" data-scene="潮汐退去">
      <span class="scene__dot scene__dot--sea"></span>
      <span class="scene__name">潮汐退去</span>
      <span class="scene__note">远处浪声缓慢呼吸</span>
    </button>
    <button class="scene" type="button" data-scene="雪落无声">
      <span class="scene__dot scene__dot--snow"></span>
      <span class="scene__name">雪落无声</span>
      <span class="scene__note">几乎只剩心跳</span>
    </button>
  </div>
</section>

<script src="./script.js"></script>
</body>
</html>`,
        css: `:root{
  --ink:#3d3550;
  --ink-2:#5d5478;
  --ink-3:#8d84a8;
  --cream:#fffaf6;
  --card:rgba(255,255,255,.68);
  --line:rgba(255,255,255,.9);
  --accent:#8b74e2;
  --accent-2:#ef9fc4;
  --accent-3:#6fb9e6;
  --shadow:0 22px 48px rgba(176,138,190,.22);
  --shadow-soft:0 10px 26px rgba(176,138,190,.16);
  --sans:-apple-system,"Segoe UI","PingFang SC","Microsoft YaHei",sans-serif;
  --mono:ui-monospace,"Cascadia Code",Consolas,monospace;
}
*{box-sizing:border-box}
body{
  margin:0;
  min-height:100vh;
  color:var(--ink);
  font-family:var(--sans);
  background:
    radial-gradient(760px 520px at 10% -10%,rgba(246,201,218,.55),transparent 62%),
    radial-gradient(700px 480px at 92% 2%,rgba(211,194,245,.52),transparent 60%),
    radial-gradient(880px 620px at 58% 110%,rgba(179,220,245,.48),transparent 64%),
    linear-gradient(168deg,#fdf1f7 0%,#f4eefb 52%,#eaf4fb 100%);
  background-attachment:fixed;
  -webkit-font-smoothing:antialiased;
}
.sky{position:fixed;inset:0;z-index:0;overflow:hidden;pointer-events:none}
.blob{position:absolute;border-radius:50%;filter:blur(74px);opacity:.62}
.blob--a{width:430px;height:430px;left:-100px;top:-120px;background:radial-gradient(circle,rgba(246,201,218,.95),transparent 70%)}
.blob--b{width:470px;height:470px;right:-130px;top:-70px;background:radial-gradient(circle,rgba(211,194,245,.92),transparent 70%)}
.blob--c{width:390px;height:390px;left:24%;bottom:-150px;background:radial-gradient(circle,rgba(179,220,245,.9),transparent 70%)}
.blob--d{width:300px;height:300px;right:14%;top:40%;background:radial-gradient(circle,rgba(255,233,184,.82),transparent 70%)}
.dust{position:absolute;border-radius:50%;background:rgba(255,255,255,.72);filter:blur(8px);animation:float 12s ease-in-out infinite}
.dust--1{width:22px;height:22px;left:18%;top:32%}
.dust--2{width:14px;height:14px;left:62%;top:22%;animation-delay:2.4s}
.dust--3{width:18px;height:18px;right:26%;bottom:18%;animation-delay:4.8s}
@keyframes float{0%,100%{transform:translateY(0);opacity:.5}50%{transform:translateY(-26px);opacity:.9}}
.nav,.hero,.scenes{position:relative;z-index:1}
.nav{
  display:flex;
  align-items:center;
  gap:26px;
  width:min(1080px,calc(100% - 40px));
  margin:20px auto 0;
  padding:10px 12px 10px 20px;
  background:rgba(255,255,255,.56);
  border:1px solid rgba(255,255,255,.85);
  border-radius:999px;
  box-shadow:var(--shadow-soft);
  backdrop-filter:blur(16px);
}
.nav__brand{display:flex;align-items:center;gap:9px;font-size:15px;font-weight:600;letter-spacing:.04em}
.nav__moon{
  width:20px;
  height:20px;
  border-radius:50%;
  background:linear-gradient(135deg,#ffe6f1,#cdbcf6);
  box-shadow:inset -4px -2px 0 rgba(255,255,255,.75);
}
.nav__links{display:flex;gap:4px;margin-left:12px}
.nav__link{
  padding:7px 15px;
  font-size:13px;
  color:var(--ink-2);
  text-decoration:none;
  border-radius:999px;
  transition:background .18s ease,color .18s ease;
}
.nav__link:hover{color:var(--ink);background:rgba(255,255,255,.72)}
.nav__link.is-on{color:var(--ink);background:rgba(255,255,255,.92);font-weight:600}
.nav__avatar{
  width:36px;
  height:36px;
  margin-left:auto;
  font-family:inherit;
  font-size:13px;
  color:var(--ink);
  background:linear-gradient(140deg,#f6c9da,#c9b6f2);
  border:0;
  border-radius:50%;
  cursor:pointer;
}
.hero{
  display:grid;
  grid-template-columns:minmax(0,1.05fr) minmax(0,.95fr);
  align-items:center;
  gap:48px;
  width:min(1080px,calc(100% - 40px));
  margin:0 auto;
  padding:64px 0 40px;
}
.hero__eyebrow{font-size:12px;letter-spacing:.16em;color:var(--ink-3)}
.hero__title{margin:16px 0 20px;font-size:44px;line-height:1.32;font-weight:500;letter-spacing:-.01em}
.hero__text{margin:0;font-size:16px;line-height:1.9;color:var(--ink-2)}
.hero__actions{display:flex;flex-wrap:wrap;gap:14px;margin-top:32px}
.btn{
  padding:13px 30px;
  font-family:inherit;
  font-size:15px;
  font-weight:600;
  border:0;
  border-radius:999px;
  cursor:pointer;
  transition:transform .18s ease,box-shadow .18s ease,background .18s ease;
}
.btn--primary{
  color:#fff;
  background:linear-gradient(120deg,#f3a9c8 0%,#a98cf0 52%,#7cc3ee 100%);
  box-shadow:0 14px 30px rgba(180,140,210,.32);
}
.btn--primary:hover{transform:translateY(-2px);box-shadow:0 20px 38px rgba(180,140,210,.38)}
.btn--primary.is-on{background:linear-gradient(120deg,#c8b5f0,#8f9ae8)}
.btn--ghost{
  color:var(--ink-2);
  background:rgba(255,255,255,.7);
  border:1px solid rgba(255,255,255,.95);
  box-shadow:var(--shadow-soft);
}
.btn--ghost:hover{transform:translateY(-2px);color:var(--ink)}
.hero__meta{
  display:flex;
  flex-wrap:wrap;
  gap:38px;
  margin:44px 0 0;
  padding:0;
  list-style:none;
}
.hero__meta li{display:flex;flex-direction:column;gap:5px}
.hero__meta strong{font-family:var(--mono);font-size:22px;font-weight:600;color:var(--ink)}
.hero__meta span{font-size:12px;color:var(--ink-3)}
.stage{display:flex;flex-direction:column;align-items:center;gap:22px}
.orb{position:relative;width:280px;height:280px;display:grid;place-items:center}
.orb__core{
  width:92px;
  height:92px;
  border-radius:50%;
  background:radial-gradient(circle at 34% 28%,#fffdfd 0%,#f7c8d8 44%,#c9b6f2 100%);
  box-shadow:0 0 44px rgba(246,201,218,.9);
}
.orb__ring{position:absolute;border-radius:50%;border:1px solid rgba(255,255,255,.8);opacity:.55}
.orb__ring--1{width:148px;height:148px}
.orb__ring--2{width:208px;height:208px}
.orb__ring--3{width:266px;height:266px}
body.is-playing .orb__ring{animation:breathe 7.8s ease-in-out infinite}
body.is-playing .orb__ring--2{animation-delay:1.3s}
body.is-playing .orb__ring--3{animation-delay:2.6s}
@keyframes breathe{0%{transform:scale(.86);opacity:.85}42%{transform:scale(1.07);opacity:.32}100%{transform:scale(.86);opacity:.85}}
.stage__hint{margin:0;font-size:13px;color:var(--ink-2)}
.stage__chips{display:flex;gap:10px}
.chip{
  padding:6px 16px;
  font-size:12px;
  color:var(--ink-2);
  background:rgba(255,255,255,.7);
  border-radius:999px;
  box-shadow:0 4px 14px rgba(176,138,190,.12);
}
.chip--time{font-family:var(--mono);color:var(--ink)}
.scenes{width:min(1080px,calc(100% - 40px));margin:0 auto;padding:16px 0 80px}
.scenes__title{margin:0 0 20px;font-size:20px;font-weight:500;letter-spacing:.02em}
.scenes__grid{display:grid;grid-template-columns:repeat(4,minmax(0,1fr));gap:16px}
.scene{
  display:flex;
  flex-direction:column;
  gap:8px;
  padding:20px 20px 22px;
  font-family:inherit;
  text-align:left;
  color:var(--ink);
  background:var(--card);
  border:1px solid var(--line);
  border-radius:22px;
  box-shadow:var(--shadow-soft);
  cursor:pointer;
  transition:transform .18s ease,box-shadow .18s ease,background .18s ease;
}
.scene:hover{transform:translateY(-3px);box-shadow:var(--shadow)}
.scene.is-on{background:rgba(255,255,255,.9);box-shadow:var(--shadow)}
.scene__dot{width:34px;height:34px;border-radius:50%;filter:blur(2px)}
.scene__dot--rain{background:linear-gradient(140deg,#b7dcf4,#a9b8ef)}
.scene__dot--fire{background:linear-gradient(140deg,#ffd9a8,#f3a9c8)}
.scene__dot--sea{background:linear-gradient(140deg,#b6e6d5,#a9d8f2)}
.scene__dot--snow{background:linear-gradient(140deg,#e7e2fb,#f6c9da)}
.scene__name{font-size:15px;font-weight:600}
.scene__note{font-size:12px;line-height:1.6;color:var(--ink-3)}
@media (max-width:900px){
  .hero{grid-template-columns:minmax(0,1fr);gap:36px;padding-top:44px}
  .hero__title{font-size:32px}
  .scenes__grid{grid-template-columns:repeat(2,minmax(0,1fr))}
}
@media (max-width:620px){
  .nav__links{display:none}
}`,
        js: `/* 开始放松：呼吸圆环动画 + 倒计时 + 场景切换 */
(function () {
  var start = document.getElementById('start');
  var sound = document.getElementById('sound');
  var hint = document.getElementById('hint');
  var clock = document.getElementById('clock');
  var sceneName = document.getElementById('sceneName');
  var scenes = Array.prototype.slice.call(document.querySelectorAll('.scene'));
  var phases = ['吸气 4 秒', '屏息 7 秒', '呼气 8 秒'];
  var phase = 0;
  var left = 720;
  var timer = null;

  function render() {
    var m = Math.floor(left / 60);
    var s = left % 60;
    clock.textContent = m + ':' + (s < 10 ? '0' + s : s);
  }

  function stop() {
    if (timer) { clearInterval(timer); timer = null; }
    document.body.classList.remove('is-playing');
    start.textContent = '开始放松';
    start.classList.remove('is-on');
  }

  function tick() {
    left = left - 1;
    if (left <= 0) {
      stop();
      hint.textContent = '这一夜很温柔，晚安。';
      return;
    }
    render();
    phase = (phase + 1) % phases.length;
    hint.textContent = phases[phase];
  }

  start.addEventListener('click', function () {
    if (timer) {
      stop();
      hint.textContent = '已暂停，随时可以继续';
      return;
    }
    document.body.classList.add('is-playing');
    start.textContent = '暂停';
    start.classList.add('is-on');
    hint.textContent = phases[0];
    render();
    timer = setInterval(tick, 1000);
  });

  sound.addEventListener('click', function () {
    var on = sound.classList.toggle('is-on');
    sound.textContent = on ? '正在播放雨声' : '试听雨声';
  });

  scenes.forEach(function (scene) {
    scene.addEventListener('click', function () {
      scenes.forEach(function (item) { item.classList.remove('is-on'); });
      scene.classList.add('is-on');
      sceneName.textContent = scene.dataset.scene;
    });
  });

  render();
})();`
      }
    },
    {
      id: 'ui_soft-dream_page_2',
      name: '软甜梦幻 · 情绪日记',
      description: '情绪日记内容页：文章卡、每日心情色块与温柔时间线，可切换心情并展开旧记录',
      category: 'page',
      subCategoryId: 'sc_p_content',
      tags: ['soft-dream', 'page', 'journal', 'diary'],
      files: {
        html: `<!DOCTYPE html>
<html lang="zh-CN">
<head>
<meta charset="UTF-8" />
<meta name="viewport" content="width=device-width, initial-scale=1.0" />
<title>情绪日记 · 软甜梦幻</title>
<link rel="stylesheet" href="./style.css" />
</head>
<body>
<div class="glow" aria-hidden="true">
  <span class="glow__blob glow__blob--a"></span>
  <span class="glow__blob glow__blob--b"></span>
  <span class="glow__blob glow__blob--c"></span>
</div>

<header class="top">
  <span class="top__brand">慢慢记</span>
  <span class="top__date">12 月 12 日 · 周六 · 第 218 天</span>
</header>

<main class="sheet">
  <section class="mood">
    <div class="mood__head">
      <h1 class="mood__title">今天的心情</h1>
      <span class="mood__summary" id="summary">平静 · 适合独处与散步</span>
    </div>
    <div class="mood__row" id="moodRow">
      <button class="mood__item" type="button" data-mood="雀跃" data-note="雀跃 · 适合出门走走">
        <span class="mood__dot" style="--c:#f6b9d0"></span>
        <span class="mood__name">雀跃</span>
      </button>
      <button class="mood__item is-on" type="button" data-mood="平静" data-note="平静 · 适合独处与散步">
        <span class="mood__dot" style="--c:#c9b6f2"></span>
        <span class="mood__name">平静</span>
      </button>
      <button class="mood__item" type="button" data-mood="温柔" data-note="温柔 · 想和人说说话">
        <span class="mood__dot" style="--c:#f8d7a8"></span>
        <span class="mood__name">温柔</span>
      </button>
      <button class="mood__item" type="button" data-mood="低落" data-note="低落 · 给自己一段空白">
        <span class="mood__dot" style="--c:#a9c8ea"></span>
        <span class="mood__name">低落</span>
      </button>
      <button class="mood__item" type="button" data-mood="疲惫" data-note="疲惫 · 早点休息就好">
        <span class="mood__dot" style="--c:#b6d9cd"></span>
        <span class="mood__name">疲惫</span>
      </button>
    </div>
  </section>

  <article class="entry">
    <header class="entry__head">
      <span class="entry__tag">随笔</span>
      <h2 class="entry__title">把下午的光线留在窗台</h2>
      <span class="entry__meta">12 月 12 日 · 21:07 · 写了 3 分钟</span>
    </header>
    <p class="entry__text">四点半的时候光线斜着进来，落在窗台上刚好一小块。我把杯子挪过去，让它替我晒一会儿太阳。这样的时刻不必被记住什么，只要待着就好。</p>
    <p class="entry__text">晚上整理桌面，把白天的琐碎一层层收好。忽然觉得，情绪也是这样的：不需要解决它，只需要给它一个位置安放。</p>
    <footer class="entry__foot">
      <span class="entry__chip">#发呆</span>
      <span class="entry__chip">#周末</span>
      <button class="entry__like" id="like" type="button">♡ 12</button>
    </footer>
  </article>

  <section class="timeline">
    <h2 class="timeline__title">这一周</h2>
    <ol class="timeline__list" id="timeline">
      <li class="moment">
        <span class="moment__dot"></span>
        <div class="moment__body">
          <span class="moment__date">12 月 11 日</span>
          <p class="moment__text">加班到很晚，回家路上买了一个热豆浆，握着手心忽然就暖了。</p>
        </div>
      </li>
      <li class="moment">
        <span class="moment__dot"></span>
        <div class="moment__body">
          <span class="moment__date">12 月 10 日</span>
          <p class="moment__text">和朋友散步两小时，聊了很多没用的事，却比开会轻松太多。</p>
        </div>
      </li>
      <li class="moment is-hidden">
        <span class="moment__dot"></span>
        <div class="moment__body">
          <span class="moment__date">12 月 09 日</span>
          <p class="moment__text">把冬天的被子换上了，晒过太阳的绒毛有一点点甜味。</p>
        </div>
      </li>
      <li class="moment is-hidden">
        <span class="moment__dot"></span>
        <div class="moment__body">
          <span class="moment__date">12 月 08 日</span>
          <p class="moment__text">很久没写字了，写了两行就卡住，但没关系，先记下来。</p>
        </div>
      </li>
    </ol>
    <button class="timeline__more" id="more" type="button">展开更早的记录</button>
  </section>
</main>

<script src="./script.js"></script>
</body>
</html>`,
        css: `:root{
  --ink:#3d3550;
  --ink-2:#5d5478;
  --ink-3:#8d84a8;
  --card:rgba(255,255,255,.7);
  --line:rgba(255,255,255,.9);
  --accent:#8b74e2;
  --accent-2:#ef9fc4;
  --shadow:0 20px 44px rgba(176,138,190,.20);
  --shadow-soft:0 8px 22px rgba(176,138,190,.14);
  --sans:-apple-system,"Segoe UI","PingFang SC","Microsoft YaHei",sans-serif;
  --mono:ui-monospace,"Cascadia Code",Consolas,monospace;
}
*{box-sizing:border-box}
body{
  margin:0;
  min-height:100vh;
  color:var(--ink);
  font-family:var(--sans);
  background:
    radial-gradient(700px 480px at 6% -6%,rgba(246,201,218,.5),transparent 62%),
    radial-gradient(640px 460px at 96% 8%,rgba(211,194,245,.46),transparent 60%),
    linear-gradient(170deg,#fdf2f8 0%,#f5effb 58%,#ecf5fb 100%);
  background-attachment:fixed;
  -webkit-font-smoothing:antialiased;
}
.glow{position:fixed;inset:0;z-index:0;overflow:hidden;pointer-events:none}
.glow__blob{position:absolute;border-radius:50%;filter:blur(70px);opacity:.55}
.glow__blob--a{width:380px;height:380px;left:-80px;top:18%;background:radial-gradient(circle,rgba(246,201,218,.9),transparent 70%)}
.glow__blob--b{width:420px;height:420px;right:-110px;top:42%;background:radial-gradient(circle,rgba(179,220,245,.85),transparent 70%)}
.glow__blob--c{width:300px;height:300px;left:42%;bottom:-120px;background:radial-gradient(circle,rgba(255,233,184,.7),transparent 70%)}
.top,.sheet{position:relative;z-index:1}
.top{
  display:flex;
  align-items:center;
  justify-content:space-between;
  padding:26px 32px 0;
}
.top__brand{font-size:16px;font-weight:600;letter-spacing:.1em}
.top__date{font-family:var(--mono);font-size:12px;color:var(--ink-3)}
.sheet{width:min(760px,calc(100% - 40px));margin:0 auto;padding:34px 0 90px}
.mood{
  padding:26px 28px 28px;
  background:var(--card);
  border:1px solid var(--line);
  border-radius:26px;
  box-shadow:var(--shadow);
  backdrop-filter:blur(14px);
}
.mood__head{display:flex;align-items:baseline;justify-content:space-between;gap:16px;flex-wrap:wrap}
.mood__title{margin:0;font-size:21px;font-weight:500}
.mood__summary{font-size:13px;color:var(--accent)}
.mood__row{display:flex;flex-wrap:wrap;gap:14px;margin-top:22px}
.mood__item{
  display:flex;
  flex-direction:column;
  align-items:center;
  gap:8px;
  padding:12px 18px 14px;
  font-family:inherit;
  color:var(--ink-2);
  background:rgba(255,255,255,.5);
  border:1px solid transparent;
  border-radius:20px;
  cursor:pointer;
  transition:transform .18s ease,background .18s ease,border-color .18s ease,color .18s ease;
}
.mood__item:hover{transform:translateY(-2px);background:rgba(255,255,255,.85)}
.mood__item.is-on{color:var(--ink);background:rgba(255,255,255,.95);border-color:rgba(255,255,255,.95);box-shadow:var(--shadow-soft)}
.mood__dot{width:30px;height:30px;border-radius:50%;background:var(--c);box-shadow:0 6px 14px rgba(176,138,190,.24)}
.mood__item.is-on .mood__dot{transform:scale(1.12)}
.mood__name{font-size:12px}
.entry{
  margin-top:22px;
  padding:32px 30px 26px;
  background:rgba(255,255,255,.78);
  border:1px solid var(--line);
  border-radius:26px;
  box-shadow:var(--shadow);
  backdrop-filter:blur(14px);
}
.entry__head{display:flex;flex-direction:column;gap:9px}
.entry__tag{
  align-self:flex-start;
  padding:3px 12px;
  font-size:11px;
  letter-spacing:.1em;
  color:var(--accent);
  background:rgba(139,116,226,.1);
  border-radius:999px;
}
.entry__title{margin:0;font-size:26px;font-weight:500;line-height:1.5}
.entry__meta{font-family:var(--mono);font-size:11px;color:var(--ink-3)}
.entry__text{margin:20px 0 0;font-size:15px;line-height:2;color:var(--ink-2)}
.entry__foot{
  display:flex;
  align-items:center;
  gap:10px;
  margin-top:26px;
  padding-top:20px;
  border-top:1px solid rgba(141,132,168,.14);
}
.entry__chip{
  padding:4px 12px;
  font-size:12px;
  color:var(--ink-2);
  background:rgba(246,201,218,.34);
  border-radius:999px;
}
.entry__like{
  margin-left:auto;
  padding:6px 16px;
  font-family:inherit;
  font-size:13px;
  color:var(--ink-2);
  background:transparent;
  border:1px solid rgba(141,132,168,.2);
  border-radius:999px;
  cursor:pointer;
  transition:color .18s ease,background .18s ease,border-color .18s ease;
}
.entry__like:hover{color:var(--ink);background:rgba(255,255,255,.9)}
.entry__like.is-on{color:#d9608f;border-color:rgba(217,96,143,.35);background:rgba(246,201,218,.4)}
.timeline{margin-top:34px;padding:0 4px}
.timeline__title{margin:0 0 20px;font-size:18px;font-weight:500}
.timeline__list{margin:0;padding:0 0 0 26px;list-style:none;border-left:1px dashed rgba(141,132,168,.28)}
.moment{position:relative;padding:0 0 26px 8px}
.moment__dot{
  position:absolute;
  left:-31px;
  top:5px;
  width:10px;
  height:10px;
  border-radius:50%;
  background:linear-gradient(140deg,#f6c9da,#c9b6f2);
  box-shadow:0 0 0 4px rgba(255,255,255,.8);
}
.moment__date{font-family:var(--mono);font-size:11px;color:var(--ink-3)}
.moment__text{margin:7px 0 0;font-size:14px;line-height:1.9;color:var(--ink-2)}
.moment.is-hidden{display:none}
.timeline__more{
  padding:10px 24px;
  font-family:inherit;
  font-size:13px;
  color:var(--ink-2);
  background:rgba(255,255,255,.72);
  border:1px solid var(--line);
  border-radius:999px;
  box-shadow:var(--shadow-soft);
  cursor:pointer;
  transition:transform .18s ease,color .18s ease;
}
.timeline__more:hover{transform:translateY(-2px);color:var(--ink)}
@media (max-width:640px){
  .top{padding:22px 20px 0}
  .sheet{width:min(760px,calc(100% - 28px));padding:24px 0 64px}
  .entry{padding:26px 22px 22px}
  .entry__title{font-size:21px}
}`,
        js: `/* 心情切换、点赞与时间线展开 */
(function () {
  var summary = document.getElementById('summary');
  var moods = Array.prototype.slice.call(document.querySelectorAll('.mood__item'));
  var like = document.getElementById('like');
  var more = document.getElementById('more');
  var hidden = Array.prototype.slice.call(document.querySelectorAll('.moment.is-hidden'));

  moods.forEach(function (item) {
    item.addEventListener('click', function () {
      moods.forEach(function (other) { other.classList.remove('is-on'); });
      item.classList.add('is-on');
      summary.textContent = item.dataset.note;
    });
  });

  like.addEventListener('click', function () {
    var on = like.classList.toggle('is-on');
    var count = like.classList.contains('is-on') ? 13 : 12;
    like.textContent = (on ? '♥ ' : '♡ ') + count;
  });

  more.addEventListener('click', function () {
    var expanded = more.classList.toggle('is-on');
    hidden.forEach(function (moment) { moment.classList.toggle('is-hidden', !expanded); });
    more.textContent = expanded ? '收起更早的记录' : '展开更早的记录';
  });
})();`
      }
    },
    {
      id: 'ui_soft-dream_page_3',
      name: '软甜梦幻 · 会员订阅',
      description: '会员订阅定价页：三档柔和定价卡，中档渐变高亮，档位之间挂优惠标签并可切换月付年付',
      category: 'page',
      subCategoryId: 'sc_p_pricing',
      tags: ['soft-dream', 'page', 'pricing', 'membership'],
      files: {
        html: `<!DOCTYPE html>
<html lang="zh-CN">
<head>
<meta charset="UTF-8" />
<meta name="viewport" content="width=device-width, initial-scale=1.0" />
<title>会员订阅 · 软甜梦幻</title>
<link rel="stylesheet" href="./style.css" />
</head>
<body>
<div class="wash" aria-hidden="true">
  <span class="wash__blob wash__blob--a"></span>
  <span class="wash__blob wash__blob--b"></span>
  <span class="wash__blob wash__blob--c"></span>
</div>

<main class="wrap">
  <header class="hero">
    <span class="hero__eyebrow">慢慢记 · 会员</span>
    <h1 class="hero__title">给心情留一处更柔软的地方</h1>
    <p class="hero__text">会员解锁全部声音、无限次回顾与专属的深夜来信。任何一档都可以随时停下来，不勉强，不催促。</p>
    <div class="cycle" id="cycle">
      <span class="cycle__thumb" id="thumb" aria-hidden="true"></span>
      <button class="cycle__btn is-on" type="button" data-cycle="month">按月</button>
      <button class="cycle__btn" type="button" data-cycle="year">按年</button>
    </div>
  </header>

  <div class="pricing">
    <span class="promo" id="promo">连续 3 个月赠 1 个月</span>

    <article class="plan">
      <header class="plan__head">
        <span class="plan__name">初见</span>
        <span class="plan__price" data-month="18" data-year="168"><b>¥18</b><em>/月</em></span>
        <p class="plan__desc">刚开始记录，先把习惯养起来。</p>
      </header>
      <ul class="plan__list">
        <li>30 段助眠引导</li>
        <li>每日心情回顾</li>
        <li>基础睡眠报告</li>
      </ul>
      <button class="btn btn--line" type="button">选择初见</button>
    </article>

    <article class="plan plan--star">
      <span class="plan__flag">最受偏爱</span>
      <header class="plan__head">
        <span class="plan__name">微光</span>
        <span class="plan__price" data-month="36" data-year="336"><b>¥36</b><em>/月</em></span>
        <p class="plan__desc">完整声音库与每周一次回顾信。</p>
      </header>
      <ul class="plan__list">
        <li>全部 240 段声音</li>
        <li>每周专属回顾信</li>
        <li>离线下载与多设备同步</li>
        <li>家人共享 3 个座位</li>
      </ul>
      <button class="btn btn--primary" type="button">选择微光</button>
    </article>

    <article class="plan">
      <header class="plan__head">
        <span class="plan__name">长夜</span>
        <span class="plan__price" data-month="68" data-year="648"><b>¥68</b><em>/月</em></span>
        <p class="plan__desc">给睡得少、想被好好照顾的你。</p>
      </header>
      <ul class="plan__list">
        <li>微光全部权益</li>
        <li>一对一助眠咨询</li>
        <li>定制化呼吸引导</li>
      </ul>
      <button class="btn btn--line" type="button">选择长夜</button>
    </article>
  </div>

  <p class="picked" id="picked">尚未选择方案</p>

  <ul class="notes">
    <li>随时可取消，不设自动续费陷阱</li>
    <li>学生与照护者认证可再减 30%</li>
    <li>所有价格均含税</li>
  </ul>
</main>

<script src="./script.js"></script>
</body>
</html>`,
        css: `:root{
  --ink:#3d3550;
  --ink-2:#5d5478;
  --ink-3:#8d84a8;
  --card:rgba(255,255,255,.72);
  --line:rgba(255,255,255,.9);
  --accent:#8b74e2;
  --accent-2:#ef9fc4;
  --accent-3:#6fb9e6;
  --shadow:0 22px 48px rgba(176,138,190,.22);
  --shadow-soft:0 8px 22px rgba(176,138,190,.14);
  --sans:-apple-system,"Segoe UI","PingFang SC","Microsoft YaHei",sans-serif;
  --mono:ui-monospace,"Cascadia Code",Consolas,monospace;
}
*{box-sizing:border-box}
body{
  margin:0;
  min-height:100vh;
  color:var(--ink);
  font-family:var(--sans);
  background:
    radial-gradient(760px 520px at 14% -8%,rgba(246,201,218,.5),transparent 62%),
    radial-gradient(680px 480px at 88% 0%,rgba(211,194,245,.48),transparent 60%),
    radial-gradient(820px 560px at 50% 108%,rgba(179,220,245,.44),transparent 64%),
    linear-gradient(168deg,#fdf1f7 0%,#f4eefb 52%,#eaf4fb 100%);
  background-attachment:fixed;
  -webkit-font-smoothing:antialiased;
}
.wash{position:fixed;inset:0;z-index:0;overflow:hidden;pointer-events:none}
.wash__blob{position:absolute;border-radius:50%;filter:blur(76px);opacity:.55}
.wash__blob--a{width:420px;height:420px;left:-110px;top:-100px;background:radial-gradient(circle,rgba(246,201,218,.92),transparent 70%)}
.wash__blob--b{width:460px;height:460px;right:-120px;top:8%;background:radial-gradient(circle,rgba(211,194,245,.9),transparent 70%)}
.wash__blob--c{width:340px;height:340px;left:40%;bottom:-140px;background:radial-gradient(circle,rgba(179,220,245,.85),transparent 70%)}
.wrap{position:relative;z-index:1;width:min(1060px,calc(100% - 40px));margin:0 auto;padding:64px 0 88px}
.hero{text-align:center;max-width:640px;margin:0 auto}
.hero__eyebrow{font-size:12px;letter-spacing:.18em;color:var(--ink-3)}
.hero__title{margin:16px 0 18px;font-size:38px;line-height:1.4;font-weight:500;letter-spacing:-.01em}
.hero__text{margin:0;font-size:15px;line-height:1.9;color:var(--ink-2)}
.cycle{
  position:relative;
  display:inline-grid;
  grid-template-columns:1fr 1fr;
  gap:0;
  margin-top:30px;
  padding:4px;
  background:rgba(255,255,255,.62);
  border:1px solid var(--line);
  border-radius:999px;
  box-shadow:var(--shadow-soft);
}
.cycle__thumb{
  position:absolute;
  top:4px;
  bottom:4px;
  left:4px;
  width:calc((100% - 8px) / 2);
  border-radius:999px;
  background:linear-gradient(120deg,#f3a9c8,#a98cf0);
  box-shadow:0 8px 20px rgba(180,140,210,.35);
  transition:transform .22s ease;
}
.cycle__btn{
  position:relative;
  z-index:1;
  width:118px;
  height:38px;
  font-family:inherit;
  font-size:14px;
  color:var(--ink-2);
  background:transparent;
  border:0;
  border-radius:999px;
  cursor:pointer;
  transition:color .2s ease;
}
.cycle__btn.is-on{color:#fff}
.pricing{position:relative;display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:20px;margin-top:56px}
.promo{
  position:absolute;
  left:33.333%;
  top:-13px;
  z-index:2;
  transform:translateX(-50%);
  padding:6px 14px;
  font-size:11px;
  color:#8a5f7d;
  background:linear-gradient(120deg,#fde3ef,#e6dcff);
  border-radius:999px;
  box-shadow:0 8px 20px rgba(176,138,190,.22);
  white-space:nowrap;
}
.plan{
  display:flex;
  flex-direction:column;
  padding:32px 28px 28px;
  background:var(--card);
  border:1px solid var(--line);
  border-radius:28px;
  box-shadow:var(--shadow-soft);
  backdrop-filter:blur(14px);
  transition:transform .2s ease,box-shadow .2s ease;
}
.plan:hover{transform:translateY(-4px);box-shadow:var(--shadow)}
.plan--star{
  position:relative;
  background:linear-gradient(160deg,rgba(246,201,218,.86) 0%,rgba(211,194,245,.82) 46%,rgba(179,220,245,.82) 100%);
  border-color:rgba(255,255,255,.95);
  box-shadow:0 26px 54px rgba(180,140,210,.32);
}
.plan__flag{
  position:absolute;
  top:-15px;
  left:50%;
  transform:translateX(-50%);
  padding:5px 16px;
  font-size:11px;
  letter-spacing:.08em;
  color:#fff;
  background:linear-gradient(120deg,#f3a9c8,#a98cf0);
  border-radius:999px;
  box-shadow:0 8px 18px rgba(180,140,210,.34);
}
.plan__head{display:flex;flex-direction:column;gap:11px;padding-bottom:22px}
.plan__name{font-size:14px;font-weight:600;letter-spacing:.14em;color:var(--ink-2)}
.plan__price{font-family:var(--mono);font-size:34px;font-weight:600;letter-spacing:-.02em}
.plan__price em{font-style:normal;font-size:13px;color:var(--ink-3);margin-left:4px}
.plan__desc{margin:0;font-size:13px;line-height:1.7;color:var(--ink-2)}
.plan__list{flex:1;list-style:none;margin:0 0 26px;padding:0;display:flex;flex-direction:column;gap:11px}
.plan__list li{position:relative;padding-left:24px;font-size:14px;color:var(--ink-2)}
.plan__list li::before{
  content:"";
  position:absolute;
  left:0;
  top:8px;
  width:11px;
  height:6px;
  border-left:2px solid rgba(139,116,226,.6);
  border-bottom:2px solid rgba(139,116,226,.6);
  transform:rotate(-45deg);
}
.btn{
  height:46px;
  font-family:inherit;
  font-size:14px;
  font-weight:600;
  border:1px solid transparent;
  border-radius:999px;
  cursor:pointer;
  transition:transform .18s ease,box-shadow .18s ease,background .18s ease;
}
.btn--primary{color:#fff;background:linear-gradient(120deg,#f3a9c8,#a98cf0 58%,#7cc3ee);box-shadow:0 14px 30px rgba(180,140,210,.34)}
.btn--primary:hover{transform:translateY(-2px)}
.btn--line{color:var(--ink-2);background:rgba(255,255,255,.78);border-color:rgba(141,132,168,.22)}
.btn--line:hover{transform:translateY(-2px);color:var(--ink)}
.picked{
  margin:26px 0 0;
  text-align:center;
  font-size:13px;
  color:var(--ink-2);
}
.notes{
  display:flex;
  flex-wrap:wrap;
  justify-content:center;
  gap:14px 34px;
  margin:44px 0 0;
  padding:24px 0 0;
  list-style:none;
  border-top:1px solid rgba(141,132,168,.14);
}
.notes li{position:relative;padding-left:18px;font-size:12px;color:var(--ink-3)}
.notes li::before{content:"";position:absolute;left:0;top:7px;width:7px;height:7px;border-radius:50%;background:linear-gradient(140deg,#f6c9da,#c9b6f2)}
@media (max-width:860px){
  .hero__title{font-size:28px}
  .pricing{grid-template-columns:minmax(0,1fr);margin-top:64px}
  .promo{left:auto;right:20px;top:-14px;transform:none}
}`,
        js: `/* 月付年付切换、价格更新与选档反馈 */
(function () {
  var cycle = document.getElementById('cycle');
  var thumb = document.getElementById('thumb');
  var promo = document.getElementById('promo');
  var picked = document.getElementById('picked');
  var btns = Array.prototype.slice.call(cycle.querySelectorAll('.cycle__btn'));
  var prices = Array.prototype.slice.call(document.querySelectorAll('.plan__price'));
  var mode = 'month';

  function apply(next) {
    mode = next;
    btns.forEach(function (btn) { btn.classList.toggle('is-on', btn.dataset.cycle === mode); });
    thumb.style.transform = mode === 'year' ? 'translateX(100%)' : 'translateX(0)';
    prices.forEach(function (price) {
      var amount = mode === 'year' ? price.dataset.year : price.dataset.month;
      price.querySelector('b').textContent = '¥' + amount;
      price.querySelector('em').textContent = mode === 'year' ? '/年' : '/月';
    });
    promo.textContent = mode === 'year' ? '年付立省 2 个月' : '连续 3 个月赠 1 个月';
  }

  btns.forEach(function (btn) {
    btn.addEventListener('click', function () { apply(btn.dataset.cycle); });
  });

  document.querySelectorAll('.plan .btn').forEach(function (btn) {
    btn.addEventListener('click', function () {
      var name = btn.closest('.plan').querySelector('.plan__name').textContent;
      var price = btn.closest('.plan').querySelector('.plan__price b').textContent;
      picked.textContent = '已选择「' + name + '」· ' + price + (mode === 'year' ? ' / 年' : ' / 月');
    });
  });

  apply('month');
})();`
      }
    },
    {
      id: 'ui_soft-dream_page_4',
      name: '软甜梦幻 · 甜品工坊',
      description: '手作甜品品牌落地页：马卡龙色块拼贴、SVG 甜品插画、可筛选菜单与门店信息',
      category: 'page',
      subCategoryId: 'sc_p_landing',
      tags: ['soft-dream', 'page', 'dessert', 'brand'],
      files: {
        html: `<!DOCTYPE html>
<html lang="zh-CN">
<head>
<meta charset="UTF-8" />
<meta name="viewport" content="width=device-width, initial-scale=1.0" />
<title>甜梦工坊 · 软甜梦幻</title>
<link rel="stylesheet" href="./style.css" />
</head>
<body>
<div class="wash" aria-hidden="true">
  <span class="wash__blob wash__blob--a"></span>
  <span class="wash__blob wash__blob--b"></span>
  <span class="wash__blob wash__blob--c"></span>
</div>

<header class="nav">
  <span class="nav__brand"><span class="nav__dot" aria-hidden="true"></span>甜梦工坊</span>
  <nav class="nav__menu">
    <a class="nav__link is-on" href="#menu">菜单</a>
    <a class="nav__link" href="#store">门店</a>
    <a class="nav__link" href="#">关于</a>
  </nav>
  <button class="nav__order" id="order" type="button">预约取货</button>
</header>

<main>
  <section class="collage">
    <div class="collage__copy">
      <span class="collage__eyebrow">每日现做 · 手工甜品</span>
      <h1 class="collage__title">把下午的颜色<br />做成一块马卡龙</h1>
      <p class="collage__text">我们只用当季的果泥和进口杏仁粉，每天早上八点开始烤第一批。没有香精，没有隔夜，售完就等明天。</p>
      <div class="collage__actions">
        <button class="btn btn--primary" id="cta" type="button">看看今日甜点</button>
        <span class="collage__note">营业中 · 今日剩余 32 份</span>
      </div>
    </div>

    <div class="collage__art" aria-hidden="true">
      <span class="tile tile--pink"></span>
      <span class="tile tile--lilac"></span>
      <span class="tile tile--sky"></span>
      <span class="tile tile--butter"></span>
      <svg class="dessert dessert--macaron" viewBox="0 0 120 120">
        <ellipse cx="60" cy="38" rx="36" ry="27" fill="#f7cede" />
        <ellipse cx="60" cy="38" rx="26" ry="19" fill="#fbe4ee" opacity=".75" />
        <ellipse cx="60" cy="62" rx="36" ry="11" fill="#fff6f9" />
        <ellipse cx="60" cy="84" rx="36" ry="27" fill="#f4c3d8" />
      </svg>
      <svg class="dessert dessert--cake" viewBox="0 0 120 120">
        <path d="M26 92V56l34-22 34 22v36z" fill="#fde2c4" />
        <path d="M26 56l34 22 34-22-34-22z" fill="#fff0dc" />
        <path d="M60 78v34l34-22V56z" fill="#f6c9da" />
        <path d="M60 34v44l34-22V56z" fill="#e9b9cf" />
        <circle cx="60" cy="22" r="7" fill="#ef9fc4" />
      </svg>
    </div>
  </section>

  <section class="menu" id="menu">
    <div class="menu__head">
      <h2 class="menu__title" id="menuTitle">今日菜单</h2>
      <div class="menu__tabs" id="tabs">
        <button class="menu__tab is-on" type="button" data-kind="all">全部</button>
        <button class="menu__tab" type="button" data-kind="macaron">马卡龙</button>
        <button class="menu__tab" type="button" data-kind="cake">蛋糕</button>
        <button class="menu__tab" type="button" data-kind="drink">饮品</button>
      </div>
    </div>
    <ul class="menu__list" id="list">
      <li class="dish" data-kind="macaron">
        <div class="dish__row">
          <span class="dish__name">玫瑰荔枝马卡龙</span>
          <span class="dish__price">¥18</span>
        </div>
        <p class="dish__note">今早现烤的外壳，夹心是微微酸的荔枝果泥</p>
      </li>
      <li class="dish" data-kind="macaron">
        <div class="dish__row">
          <span class="dish__name">海盐开心果</span>
          <span class="dish__price">¥22</span>
        </div>
        <p class="dish__note">撒一层海盐，甜度刚刚好</p>
      </li>
      <li class="dish" data-kind="cake">
        <div class="dish__row">
          <span class="dish__name">焦糖海盐芝士</span>
          <span class="dish__price">¥36</span>
        </div>
        <p class="dish__note">六寸，需提前一天预订</p>
      </li>
      <li class="dish" data-kind="cake">
        <div class="dish__row">
          <span class="dish__name">栗子奶油卷</span>
          <span class="dish__price">¥28</span>
        </div>
        <p class="dish__note">秋天的栗子，藏在奶油里</p>
      </li>
      <li class="dish" data-kind="drink">
        <div class="dish__row">
          <span class="dish__name">桂花米酿拿铁</span>
          <span class="dish__price">¥26</span>
        </div>
        <p class="dish__note">温热的那杯，下午喝最好</p>
      </li>
      <li class="dish" data-kind="drink">
        <div class="dish__row">
          <span class="dish__name">紫苏气泡饮</span>
          <span class="dish__price">¥19</span>
        </div>
        <p class="dish__note">带一点草本香，冰镇后更好喝</p>
      </li>
    </ul>
  </section>

  <section class="store" id="store">
    <h2 class="store__title">门店与时间</h2>
    <div class="store__grid">
      <div class="store__item">
        <span class="store__label">地址</span>
        <p class="store__value">杭州市西湖区南山路 18 号 甜梦工坊 1F</p>
      </div>
      <div class="store__item">
        <span class="store__label">营业时间</span>
        <p class="store__value">周一至周五 10:00 – 20:30<br />周六日 09:00 – 21:00</p>
      </div>
      <div class="store__item">
        <span class="store__label">联系方式</span>
        <p class="store__value">0571-8800 2266<br />hello@tianmeng.works</p>
      </div>
    </div>
  </section>
</main>

<script src="./script.js"></script>
</body>
</html>`,
        css: `:root{
  --ink:#3d3550;
  --ink-2:#5d5478;
  --ink-3:#8d84a8;
  --card:rgba(255,255,255,.72);
  --line:rgba(255,255,255,.9);
  --accent:#8b74e2;
  --accent-2:#ef9fc4;
  --accent-3:#6fb9e6;
  --shadow:0 22px 48px rgba(176,138,190,.22);
  --shadow-soft:0 8px 22px rgba(176,138,190,.14);
  --sans:-apple-system,"Segoe UI","PingFang SC","Microsoft YaHei",sans-serif;
  --mono:ui-monospace,"Cascadia Code",Consolas,monospace;
}
*{box-sizing:border-box}
body{
  margin:0;
  min-height:100vh;
  color:var(--ink);
  font-family:var(--sans);
  background:
    radial-gradient(740px 500px at 8% -8%,rgba(246,201,218,.5),transparent 62%),
    radial-gradient(660px 460px at 94% 6%,rgba(211,194,245,.46),transparent 60%),
    linear-gradient(168deg,#fdf2f7 0%,#f6effb 56%,#ecf4fa 100%);
  background-attachment:fixed;
  -webkit-font-smoothing:antialiased;
}
.wash{position:fixed;inset:0;z-index:0;overflow:hidden;pointer-events:none}
.wash__blob{position:absolute;border-radius:50%;filter:blur(72px);opacity:.55}
.wash__blob--a{width:420px;height:420px;left:-100px;top:-110px;background:radial-gradient(circle,rgba(246,201,218,.92),transparent 70%)}
.wash__blob--b{width:440px;height:440px;right:-110px;top:22%;background:radial-gradient(circle,rgba(211,194,245,.88),transparent 70%)}
.wash__blob--c{width:320px;height:320px;left:38%;bottom:-130px;background:radial-gradient(circle,rgba(179,220,245,.8),transparent 70%)}
.nav,main{position:relative;z-index:1}
.nav{
  display:flex;
  align-items:center;
  gap:28px;
  width:min(1120px,calc(100% - 40px));
  margin:22px auto 0;
  padding:12px 14px 12px 22px;
  background:rgba(255,255,255,.58);
  border:1px solid rgba(255,255,255,.86);
  border-radius:999px;
  box-shadow:var(--shadow-soft);
  backdrop-filter:blur(16px);
}
.nav__brand{display:flex;align-items:center;gap:9px;font-size:15px;font-weight:600;letter-spacing:.06em}
.nav__dot{width:18px;height:18px;border-radius:50%;background:linear-gradient(140deg,#f6c9da,#c9b6f2);box-shadow:0 0 0 4px rgba(255,255,255,.7)}
.nav__menu{display:flex;gap:4px}
.nav__link{padding:7px 15px;font-size:13px;color:var(--ink-2);text-decoration:none;border-radius:999px;transition:background .18s ease,color .18s ease}
.nav__link:hover{color:var(--ink);background:rgba(255,255,255,.74)}
.nav__link.is-on{color:var(--ink);background:rgba(255,255,255,.94);font-weight:600}
.nav__order{
  margin-left:auto;
  padding:9px 22px;
  font-family:inherit;
  font-size:13px;
  font-weight:600;
  color:#fff;
  background:linear-gradient(120deg,#f3a9c8,#a98cf0);
  border:0;
  border-radius:999px;
  box-shadow:0 10px 24px rgba(180,140,210,.32);
  cursor:pointer;
  transition:transform .18s ease,filter .18s ease;
}
.nav__order:hover{transform:translateY(-2px)}
.nav__order.is-on{filter:saturate(.7)}
.collage{
  display:grid;
  grid-template-columns:minmax(0,1fr) minmax(0,1fr);
  align-items:center;
  gap:44px;
  width:min(1120px,calc(100% - 40px));
  margin:0 auto;
  padding:70px 0 60px;
}
.collage__eyebrow{font-size:12px;letter-spacing:.18em;color:var(--ink-3)}
.collage__title{margin:16px 0 20px;font-size:42px;line-height:1.34;font-weight:500;letter-spacing:-.01em}
.collage__text{margin:0;font-size:16px;line-height:1.95;color:var(--ink-2)}
.collage__actions{display:flex;align-items:center;gap:18px;flex-wrap:wrap;margin-top:32px}
.collage__note{font-size:12px;color:var(--ink-3)}
.btn{
  padding:13px 30px;
  font-family:inherit;
  font-size:15px;
  font-weight:600;
  color:#fff;
  background:linear-gradient(120deg,#f3a9c8 0%,#a98cf0 56%,#7cc3ee 100%);
  border:0;
  border-radius:999px;
  box-shadow:0 14px 30px rgba(180,140,210,.32);
  cursor:pointer;
  transition:transform .18s ease,box-shadow .18s ease;
}
.btn:hover{transform:translateY(-2px);box-shadow:0 20px 38px rgba(180,140,210,.38)}
.collage__art{position:relative;height:380px}
.tile{position:absolute;border-radius:34px;filter:blur(.4px)}
.tile--pink{width:180px;height:180px;left:2%;top:6%;background:linear-gradient(140deg,#f9d6e4,#f3b6cf);box-shadow:0 22px 40px rgba(216,150,180,.24)}
.tile--lilac{width:210px;height:210px;right:4%;top:0;background:linear-gradient(140deg,#e2d6fa,#cbb6f0);box-shadow:0 24px 44px rgba(170,150,215,.24)}
.tile--sky{width:170px;height:170px;left:16%;bottom:0;background:linear-gradient(140deg,#d8ecfb,#b3dcf5);box-shadow:0 22px 40px rgba(150,195,225,.24)}
.tile--butter{width:130px;height:130px;right:16%;bottom:4%;background:linear-gradient(140deg,#ffeec9,#f9dcab);box-shadow:0 18px 34px rgba(220,195,145,.24)}
.dessert{position:absolute;filter:drop-shadow(0 16px 26px rgba(170,130,170,.28))}
.dessert--macaron{width:190px;height:190px;left:26%;top:24%}
.dessert--cake{width:132px;height:132px;right:6%;bottom:8%}
.menu{width:min(1120px,calc(100% - 40px));margin:0 auto;padding:20px 0 70px}
.menu__head{display:flex;align-items:center;justify-content:space-between;gap:20px;flex-wrap:wrap;margin-bottom:24px}
.menu__title{margin:0;font-size:24px;font-weight:500}
.menu__tabs{display:flex;gap:6px;padding:4px;background:rgba(255,255,255,.6);border:1px solid var(--line);border-radius:999px;box-shadow:var(--shadow-soft)}
.menu__tab{
  padding:7px 18px;
  font-family:inherit;
  font-size:13px;
  color:var(--ink-2);
  background:transparent;
  border:0;
  border-radius:999px;
  cursor:pointer;
  transition:background .18s ease,color .18s ease;
}
.menu__tab:hover{color:var(--ink)}
.menu__tab.is-on{color:#fff;background:linear-gradient(120deg,#f3a9c8,#a98cf0)}
.menu__list{
  list-style:none;
  margin:0;
  padding:0;
  display:grid;
  grid-template-columns:repeat(2,minmax(0,1fr));
  gap:14px;
}
.dish{
  padding:22px 24px;
  background:var(--card);
  border:1px solid var(--line);
  border-radius:24px;
  box-shadow:var(--shadow-soft);
  backdrop-filter:blur(14px);
  transition:transform .18s ease,box-shadow .18s ease;
}
.dish:hover{transform:translateY(-3px);box-shadow:var(--shadow)}
.dish.is-hidden{display:none}
.dish__row{display:flex;align-items:baseline;justify-content:space-between;gap:16px}
.dish__name{font-size:16px;font-weight:600}
.dish__price{font-family:var(--mono);font-size:15px;color:var(--accent)}
.dish__note{margin:8px 0 0;font-size:13px;line-height:1.7;color:var(--ink-3)}
.store{width:min(1120px,calc(100% - 40px));margin:0 auto;padding:10px 0 90px}
.store__title{margin:0 0 22px;font-size:24px;font-weight:500}
.store__grid{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:16px}
.store__item{padding:24px 24px 26px;background:rgba(255,255,255,.66);border:1px solid var(--line);border-radius:24px;box-shadow:var(--shadow-soft)}
.store__label{font-size:11px;letter-spacing:.16em;color:var(--ink-3)}
.store__value{margin:10px 0 0;font-size:14px;line-height:1.9;color:var(--ink-2)}
@media (max-width:900px){
  .collage{grid-template-columns:minmax(0,1fr);padding-top:46px}
  .collage__title{font-size:30px}
  .collage__art{height:300px}
}
@media (max-width:720px){
  .menu__list,.store__grid{grid-template-columns:minmax(0,1fr)}
}
@media (max-width:620px){
  .nav__menu{display:none}
}`,
        js: `/* 菜单分类筛选、预约按钮反馈 */
(function () {
  var tabs = Array.prototype.slice.call(document.querySelectorAll('.menu__tab'));
  var dishes = Array.prototype.slice.call(document.querySelectorAll('.dish'));
  var title = document.getElementById('menuTitle');
  var order = document.getElementById('order');
  var cta = document.getElementById('cta');
  var names = { all: '今日菜单', macaron: '马卡龙', cake: '蛋糕', drink: '饮品' };

  tabs.forEach(function (tab) {
    tab.addEventListener('click', function () {
      tabs.forEach(function (other) { other.classList.remove('is-on'); });
      tab.classList.add('is-on');
      var kind = tab.dataset.kind;
      title.textContent = names[kind];
      dishes.forEach(function (dish) {
        dish.classList.toggle('is-hidden', kind !== 'all' && dish.dataset.kind !== kind);
      });
    });
  });

  order.addEventListener('click', function () {
    var on = order.classList.toggle('is-on');
    order.textContent = on ? '已收到预约' : '预约取货';
  });

  cta.addEventListener('click', function () {
    var tab = document.querySelector('.menu__tab[data-kind="all"]');
    tab.click();
    title.textContent = '今日甜点 · 现烤现卖';
  });
})();`
      }
    },
    {
      id: 'ui_soft-dream_card_1',
      name: '软甜梦幻 · 冥想引导卡',
      description: '课程引导展示卡：柔和渐变封面、时长与难度标签、播放按钮与进度条',
      category: 'card',
      subCategoryId: 'sc_c_display',
      tags: ['soft-dream', 'card', 'course', 'play'],
      files: {
        html: `<!DOCTYPE html>
<html lang="zh-CN">
<head>
<meta charset="UTF-8" />
<meta name="viewport" content="width=device-width, initial-scale=1.0" />
<title>冥想引导卡 · 软甜梦幻</title>
<link rel="stylesheet" href="./style.css" />
</head>
<body>
<div class="wash" aria-hidden="true">
  <span class="wash__blob wash__blob--a"></span>
  <span class="wash__blob wash__blob--b"></span>
</div>

<main class="stage">
  <article class="course">
    <div class="course__cover">
      <svg class="cover" viewBox="0 0 320 168" preserveAspectRatio="none" aria-hidden="true">
        <defs>
          <linearGradient id="sdCover" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" stop-color="#cdbbf5" />
            <stop offset="52%" stop-color="#f5bed8" />
            <stop offset="100%" stop-color="#abd9f4" />
          </linearGradient>
        </defs>
        <rect width="320" height="168" fill="url(#sdCover)" />
        <circle cx="236" cy="56" r="27" fill="#fff7fb" fill-opacity=".95" />
        <circle cx="248" cy="49" r="22" fill="url(#sdCover)" />
        <circle cx="62" cy="42" r="3" fill="#fff" fill-opacity=".9" />
        <circle cx="128" cy="28" r="2.4" fill="#fff" fill-opacity=".75" />
        <circle cx="182" cy="60" r="2" fill="#fff" fill-opacity=".65" />
        <circle cx="98" cy="88" r="2.2" fill="#fff" fill-opacity=".55" />
        <path d="M0 140 Q70 116 148 134 T320 122 L320 168 L0 168Z" fill="#ffffff" fill-opacity=".28" />
        <path d="M0 152 Q86 132 170 148 T320 140 L320 168 L0 168Z" fill="#ffffff" fill-opacity=".22" />
      </svg>
      <span class="course__badge">助眠</span>
      <button class="play" id="play" type="button" aria-label="播放引导">
        <svg class="play__icon" viewBox="0 0 24 24" aria-hidden="true">
          <path class="play__tri" d="M9 7.2v9.6L17.4 12z" />
          <path class="play__pause" d="M8 6h3.4v12H8zM13 6h3.4v12H13z" />
        </svg>
      </button>
      <div class="course__progress"><i id="bar"></i></div>
    </div>

    <div class="course__body">
      <h2 class="course__title">月光落在海面上</h2>
      <p class="course__text">跟着潮汐的节奏呼吸，海浪会在每次呼气时退远一点。适合刚躺下、还没真正入睡的那段时间。</p>
      <div class="course__tags">
        <span class="tag tag--level">入门</span>
        <span class="tag">12 分钟</span>
        <span class="tag">海浪白噪音</span>
      </div>
      <div class="course__foot">
        <span class="course__state" id="state">准备好后按下播放</span>
        <button class="btn btn--soft" id="save" type="button">收藏</button>
      </div>
    </div>
  </article>
</main>

<script src="./script.js"></script>
</body>
</html>`,
        css: `:root{
  --ink:#3d3550;
  --ink-2:#5d5478;
  --ink-3:#8d84a8;
  --card:rgba(255,255,255,.74);
  --line:rgba(255,255,255,.92);
  --accent:#8b74e2;
  --accent-2:#ef9fc4;
  --shadow:0 24px 52px rgba(176,138,190,.24);
  --shadow-soft:0 10px 26px rgba(176,138,190,.16);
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
  color:var(--ink);
  font-family:var(--sans);
  background:
    radial-gradient(680px 460px at 12% -6%,rgba(246,201,218,.5),transparent 62%),
    radial-gradient(620px 440px at 92% 6%,rgba(211,194,245,.46),transparent 60%),
    linear-gradient(168deg,#fdf2f8 0%,#f4eefb 56%,#eaf4fb 100%);
  -webkit-font-smoothing:antialiased;
}
.wash{position:fixed;inset:0;z-index:0;overflow:hidden;pointer-events:none}
.wash__blob{position:absolute;border-radius:50%;filter:blur(72px);opacity:.5}
.wash__blob--a{width:400px;height:400px;left:-90px;top:-90px;background:radial-gradient(circle,rgba(246,201,218,.9),transparent 70%)}
.wash__blob--b{width:420px;height:420px;right:-100px;bottom:-110px;background:radial-gradient(circle,rgba(179,220,245,.85),transparent 70%)}
.stage{position:relative;z-index:1;width:min(380px,100%)}
.course{
  overflow:hidden;
  background:var(--card);
  border:1px solid var(--line);
  border-radius:28px;
  box-shadow:var(--shadow);
  backdrop-filter:blur(16px);
  transition:transform .2s ease;
}
.course:hover{transform:translateY(-4px)}
.course__cover{position:relative;height:186px}
.cover{position:absolute;inset:0;width:100%;height:100%;display:block}
.course__badge{
  position:absolute;
  top:16px;
  left:16px;
  padding:5px 14px;
  font-size:11px;
  letter-spacing:.08em;
  color:#fff;
  background:rgba(255,255,255,.34);
  border:1px solid rgba(255,255,255,.7);
  border-radius:999px;
  backdrop-filter:blur(6px);
}
.play{
  position:absolute;
  left:50%;
  top:50%;
  transform:translate(-50%,-50%);
  width:62px;
  height:62px;
  display:grid;
  place-items:center;
  color:#8a5f7d;
  background:rgba(255,255,255,.9);
  border:0;
  border-radius:50%;
  box-shadow:0 12px 28px rgba(170,120,170,.3);
  cursor:pointer;
  transition:transform .2s ease,box-shadow .2s ease;
}
.play:hover{transform:translate(-50%,-50%) scale(1.06)}
.play.is-on{background:linear-gradient(140deg,#f7c8d8,#c9b6f2)}
.play__icon{width:26px;height:26px;fill:currentColor}
.play__pause{display:none}
.play.is-on .play__tri{display:none}
.play.is-on .play__pause{display:block}
.course__progress{position:absolute;left:16px;right:16px;bottom:14px;height:5px;background:rgba(255,255,255,.5);border-radius:999px;overflow:hidden}
.course__progress i{display:block;width:0;height:100%;background:linear-gradient(90deg,#f3a9c8,#a98cf0);border-radius:999px;transition:width .3s linear}
.course__body{padding:24px 24px 22px}
.course__title{margin:0 0 10px;font-size:21px;font-weight:500;line-height:1.5}
.course__text{margin:0;font-size:14px;line-height:1.9;color:var(--ink-2)}
.course__tags{display:flex;flex-wrap:wrap;gap:8px;margin-top:18px}
.tag{padding:4px 12px;font-size:11px;color:var(--ink-2);background:rgba(255,255,255,.72);border-radius:999px}
.tag--level{color:#8a5f7d;background:linear-gradient(120deg,#fde3ef,#e6dcff)}
.course__foot{display:flex;align-items:center;gap:14px;margin-top:22px;padding-top:18px;border-top:1px solid rgba(141,132,168,.14)}
.course__state{flex:1;font-size:12px;color:var(--ink-3)}
.btn{
  padding:8px 20px;
  font-family:inherit;
  font-size:13px;
  font-weight:600;
  color:var(--ink-2);
  background:rgba(255,255,255,.8);
  border:1px solid rgba(141,132,168,.2);
  border-radius:999px;
  cursor:pointer;
  transition:color .18s ease,background .18s ease,border-color .18s ease;
}
.btn:hover{color:var(--ink);background:#fff}
.btn.is-on{color:#fff;background:linear-gradient(120deg,#f3a9c8,#a98cf0);border-color:transparent}`,
        js: `/* 播放/暂停与进度条、收藏按钮 */
(function () {
  var play = document.getElementById('play');
  var bar = document.getElementById('bar');
  var state = document.getElementById('state');
  var save = document.getElementById('save');
  var progress = 0;
  var timer = null;

  function stop() {
    if (timer) { clearInterval(timer); timer = null; }
    play.classList.remove('is-on');
    state.textContent = '已暂停 · ' + Math.round(progress) + '%';
  }

  play.addEventListener('click', function () {
    if (timer) {
      stop();
      return;
    }
    play.classList.add('is-on');
    timer = setInterval(function () {
      progress = progress + 1.4;
      if (progress >= 100) {
        progress = 100;
        stop();
        state.textContent = '这一节结束了，晚安';
        bar.style.width = '100%';
        return;
      }
      bar.style.width = progress + '%';
      state.textContent = '正在引导 · ' + Math.round(progress) + '%';
    }, 120);
  });

  save.addEventListener('click', function () {
    var on = save.classList.toggle('is-on');
    save.textContent = on ? '已收藏' : '收藏';
  });
})();`
      }
    },
    {
      id: 'ui_soft-dream_card_2',
      name: '软甜梦幻 · 会员卡',
      description: '会员卡：圆角渐变面、头像圆、积分与等级进度条，附续费操作与积分反馈',
      category: 'card',
      subCategoryId: 'sc_c_member',
      tags: ['soft-dream', 'card', 'member', 'loyalty'],
      files: {
        html: `<!DOCTYPE html>
<html lang="zh-CN">
<head>
<meta charset="UTF-8" />
<meta name="viewport" content="width=device-width, initial-scale=1.0" />
<title>会员卡 · 软甜梦幻</title>
<link rel="stylesheet" href="./style.css" />
</head>
<body>
<div class="wash" aria-hidden="true">
  <span class="wash__blob wash__blob--a"></span>
  <span class="wash__blob wash__blob--b"></span>
</div>

<main class="stage">
  <article class="vip">
    <span class="vip__glow" aria-hidden="true"></span>
    <header class="vip__head">
      <span class="vip__brand">慢慢记</span>
      <span class="vip__level" id="level">雾银会员</span>
    </header>

    <div class="vip__body">
      <span class="vip__avatar" aria-hidden="true">林</span>
      <div class="vip__id">
        <span class="vip__name">林知夏</span>
        <span class="vip__since">加入于 2024 年 3 月</span>
      </div>
    </div>

    <dl class="vip__stats">
      <div><dt>积分</dt><dd id="points">2,480</dd></div>
      <div><dt>连续记录</dt><dd>128 天</dd></div>
      <div><dt>距下一级</dt><dd id="gap">520</dd></div>
    </dl>

    <div class="vip__progress"><i id="fill" style="width:72%"></i></div>
    <p class="vip__hint" id="hint">再攒 520 积分，即可升级为晨曦会员</p>

    <footer class="vip__foot">
      <span class="vip__note">会员有效期至 2027 年 3 月</span>
      <button class="btn btn--primary" id="renew" type="button">续费一年</button>
    </footer>
  </article>
</main>

<script src="./script.js"></script>
</body>
</html>`,
        css: `:root{
  --ink:#3d3550;
  --ink-2:#5d5478;
  --ink-3:#8d84a8;
  --card:rgba(255,255,255,.74);
  --line:rgba(255,255,255,.92);
  --accent:#8b74e2;
  --accent-2:#ef9fc4;
  --shadow:0 26px 56px rgba(176,138,190,.26);
  --shadow-soft:0 10px 26px rgba(176,138,190,.16);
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
  color:var(--ink);
  font-family:var(--sans);
  background:
    radial-gradient(700px 480px at 10% -6%,rgba(246,201,218,.5),transparent 62%),
    radial-gradient(640px 460px at 94% 8%,rgba(211,194,245,.48),transparent 60%),
    linear-gradient(168deg,#fdf2f8 0%,#f4eefb 56%,#eaf4fb 100%);
  -webkit-font-smoothing:antialiased;
}
.wash{position:fixed;inset:0;z-index:0;overflow:hidden;pointer-events:none}
.wash__blob{position:absolute;border-radius:50%;filter:blur(74px);opacity:.5}
.wash__blob--a{width:400px;height:400px;left:-90px;top:-90px;background:radial-gradient(circle,rgba(246,201,218,.9),transparent 70%)}
.wash__blob--b{width:420px;height:420px;right:-100px;bottom:-110px;background:radial-gradient(circle,rgba(179,220,245,.85),transparent 70%)}
.stage{position:relative;z-index:1;width:min(380px,100%)}
.vip{
  position:relative;
  overflow:hidden;
  padding:26px 26px 24px;
  background:linear-gradient(158deg,rgba(246,201,218,.92) 0%,rgba(211,194,245,.88) 48%,rgba(179,220,245,.9) 100%);
  border:1px solid rgba(255,255,255,.95);
  border-radius:28px;
  box-shadow:var(--shadow);
}
.vip__glow{
  position:absolute;
  top:-70px;
  right:-50px;
  width:190px;
  height:190px;
  border-radius:50%;
  background:radial-gradient(circle,rgba(255,255,255,.7),transparent 68%);
  filter:blur(8px);
}
.vip__head{position:relative;display:flex;align-items:center;justify-content:space-between;gap:12px}
.vip__brand{font-size:13px;font-weight:600;letter-spacing:.16em;color:#7d5f86}
.vip__level{padding:5px 14px;font-size:11px;color:#fff;background:linear-gradient(120deg,#ef9fc4,#8b74e2);border-radius:999px;box-shadow:0 6px 14px rgba(150,110,180,.3)}
.vip__body{position:relative;display:flex;align-items:center;gap:14px;margin-top:26px}
.vip__avatar{
  width:58px;
  height:58px;
  display:grid;
  place-items:center;
  font-size:22px;
  color:#fff;
  background:linear-gradient(140deg,#f3a9c8,#8b74e2);
  border-radius:50%;
  box-shadow:0 10px 22px rgba(140,110,190,.32);
}
.vip__id{display:flex;flex-direction:column;gap:4px}
.vip__name{font-size:19px;font-weight:600}
.vip__since{font-size:12px;color:#7d6b8c}
.vip__stats{display:flex;gap:26px;margin:26px 0 0;padding:18px 0 0;border-top:1px solid rgba(255,255,255,.6)}
.vip__stats div{display:flex;flex-direction:column;gap:5px}
.vip__stats dt{font-size:11px;letter-spacing:.1em;color:#7d6b8c}
.vip__stats dd{margin:0;font-family:var(--mono);font-size:18px;font-weight:600}
.vip__progress{height:8px;margin-top:20px;background:rgba(255,255,255,.6);border-radius:999px;overflow:hidden}
.vip__progress i{display:block;height:100%;background:linear-gradient(90deg,#fff,#f3a9c8);border-radius:999px;transition:width .4s ease}
.vip__hint{margin:10px 0 0;font-size:12px;color:#7d6b8c}
.vip__foot{position:relative;display:flex;align-items:center;justify-content:space-between;gap:14px;margin-top:24px}
.vip__note{font-size:11px;color:#7d6b8c}
.btn{
  padding:11px 24px;
  font-family:inherit;
  font-size:14px;
  font-weight:600;
  color:#fff;
  background:linear-gradient(120deg,#ef9fc4,#8b74e2 62%,#6fb9e6);
  border:0;
  border-radius:999px;
  box-shadow:0 12px 26px rgba(150,110,180,.32);
  cursor:pointer;
  transition:transform .18s ease,box-shadow .18s ease;
}
.btn:hover{transform:translateY(-2px);box-shadow:0 18px 32px rgba(150,110,180,.38)}
.btn.is-on{background:linear-gradient(120deg,#b7a6ee,#8fb7e8)}
.btn:disabled{opacity:.55;cursor:default;transform:none}`,
        js: `/* 续费后积分与进度更新 */
(function () {
  var renew = document.getElementById('renew');
  var points = document.getElementById('points');
  var gap = document.getElementById('gap');
  var fill = document.getElementById('fill');
  var hint = document.getElementById('hint');
  var level = document.getElementById('level');
  var value = 2480;
  var remaining = 520;

  renew.addEventListener('click', function () {
    if (renew.classList.contains('is-on')) { return; }
    renew.classList.add('is-on');
    renew.disabled = true;
    renew.textContent = '续费成功';
    value = value + 200;
    remaining = remaining > 200 ? remaining - 200 : 0;
    points.textContent = value.toLocaleString('en-US');
    gap.textContent = remaining;
    fill.style.width = Math.min(100, Math.round((value / 3000) * 100)) + '%';
    if (remaining === 0) {
      level.textContent = '晨曦会员';
      hint.textContent = '恭喜升级为晨曦会员，解锁了新的声音';
    } else {
      hint.textContent = '续费赠送 200 积分，还差 ' + remaining + ' 积分升级';
    }
  });
})();`
      }
    },
    {
      id: 'ui_soft-dream_card_3',
      name: '软甜梦幻 · 习惯打卡卡',
      description: '习惯打卡操作卡：勾选圈、连续天数圆点与随打卡变化的鼓励文案',
      category: 'card',
      subCategoryId: 'sc_c_action',
      tags: ['soft-dream', 'card', 'habit', 'checkin'],
      files: {
        html: `<!DOCTYPE html>
<html lang="zh-CN">
<head>
<meta charset="UTF-8" />
<meta name="viewport" content="width=device-width, initial-scale=1.0" />
<title>习惯打卡卡 · 软甜梦幻</title>
<link rel="stylesheet" href="./style.css" />
</head>
<body>
<div class="wash" aria-hidden="true">
  <span class="wash__blob wash__blob--a"></span>
  <span class="wash__blob wash__blob--b"></span>
</div>

<main class="stage">
  <article class="habit">
    <header class="habit__head">
      <span class="habit__label">今日习惯</span>
      <span class="habit__count" id="count">连续 12 天</span>
    </header>

    <h2 class="habit__title">喝一杯温水</h2>
    <p class="habit__text" id="text">今天还没打卡。喝一杯水，给身体一个轻轻的开始就好。</p>

    <div class="habit__dots" id="dots" aria-label="最近七天打卡">
      <span class="dot is-on"></span>
      <span class="dot is-on"></span>
      <span class="dot is-on"></span>
      <span class="dot is-on"></span>
      <span class="dot is-on"></span>
      <span class="dot is-on"></span>
      <span class="dot"></span>
    </div>

    <button class="check" id="check" type="button" aria-pressed="false">
      <span class="check__ring">
        <svg viewBox="0 0 24 24" aria-hidden="true"><path d="m6.5 12.5 3.6 3.8 7.4-8.6" /></svg>
      </span>
      <span class="check__text" id="checkText">打卡</span>
    </button>
  </article>
</main>

<script src="./script.js"></script>
</body>
</html>`,
        css: `:root{
  --ink:#3d3550;
  --ink-2:#5d5478;
  --ink-3:#8d84a8;
  --card:rgba(255,255,255,.74);
  --line:rgba(255,255,255,.92);
  --accent:#8b74e2;
  --accent-2:#ef9fc4;
  --accent-3:#6fb9e6;
  --shadow:0 24px 52px rgba(176,138,190,.24);
  --shadow-soft:0 10px 26px rgba(176,138,190,.16);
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
  color:var(--ink);
  font-family:var(--sans);
  background:
    radial-gradient(680px 460px at 10% -6%,rgba(246,201,218,.5),transparent 62%),
    radial-gradient(620px 440px at 94% 8%,rgba(211,194,245,.46),transparent 60%),
    linear-gradient(168deg,#fdf2f8 0%,#f4eefb 56%,#eaf4fb 100%);
  -webkit-font-smoothing:antialiased;
}
.wash{position:fixed;inset:0;z-index:0;overflow:hidden;pointer-events:none}
.wash__blob{position:absolute;border-radius:50%;filter:blur(72px);opacity:.5}
.wash__blob--a{width:400px;height:400px;left:-90px;top:-90px;background:radial-gradient(circle,rgba(246,201,218,.9),transparent 70%)}
.wash__blob--b{width:420px;height:420px;right:-100px;bottom:-110px;background:radial-gradient(circle,rgba(179,220,245,.85),transparent 70%)}
.stage{position:relative;z-index:1;width:min(360px,100%)}
.habit{
  padding:28px 26px 26px;
  background:var(--card);
  border:1px solid var(--line);
  border-radius:28px;
  box-shadow:var(--shadow);
  backdrop-filter:blur(16px);
}
.habit__head{display:flex;align-items:center;justify-content:space-between;gap:12px}
.habit__label{font-size:11px;letter-spacing:.18em;color:var(--ink-3)}
.habit__count{font-family:var(--mono);font-size:12px;color:var(--accent)}
.habit__title{margin:20px 0 10px;font-size:22px;font-weight:500}
.habit__text{margin:0;font-size:14px;line-height:1.9;color:var(--ink-2);min-height:54px}
.habit__dots{display:flex;gap:8px;margin:22px 0 26px}
.dot{
  width:14px;
  height:14px;
  border-radius:50%;
  background:rgba(141,132,168,.18);
  transition:background .2s ease,transform .2s ease;
}
.dot.is-on{background:linear-gradient(140deg,#f6c9da,#c9b6f2);box-shadow:0 4px 10px rgba(176,138,190,.3)}
.dot.is-on:last-child{transform:scale(1.15)}
.check{
  width:100%;
  display:flex;
  align-items:center;
  justify-content:center;
  gap:12px;
  height:52px;
  font-family:inherit;
  font-size:15px;
  font-weight:600;
  color:var(--ink-2);
  background:rgba(255,255,255,.78);
  border:1px solid rgba(141,132,168,.18);
  border-radius:999px;
  cursor:pointer;
  transition:background .2s ease,color .2s ease,border-color .2s ease,transform .18s ease;
}
.check:hover{transform:translateY(-2px);border-color:rgba(141,132,168,.32)}
.check__ring{
  width:26px;
  height:26px;
  display:grid;
  place-items:center;
  border:1.5px solid rgba(141,132,168,.4);
  border-radius:50%;
  transition:background .2s ease,border-color .2s ease;
}
.check__ring svg{width:15px;height:15px;fill:none;stroke:#fff;stroke-width:2.4;stroke-linecap:round;stroke-linejoin:round;opacity:0;transition:opacity .2s ease}
.check.is-on{
  color:#fff;
  background:linear-gradient(120deg,#f3a9c8,#a98cf0 62%,#7cc3ee);
  border-color:transparent;
  box-shadow:0 14px 30px rgba(180,140,210,.32);
}
.check.is-on .check__ring{background:rgba(255,255,255,.28);border-color:rgba(255,255,255,.6)}
.check.is-on .check__ring svg{opacity:1}`,
        js: `/* 打卡与取消：连续天数、圆点与鼓励文案同步 */
(function () {
  var check = document.getElementById('check');
  var checkText = document.getElementById('checkText');
  var count = document.getElementById('count');
  var text = document.getElementById('text');
  var dots = Array.prototype.slice.call(document.querySelectorAll('.dot'));
  var days = 12;
  var done = false;

  function praise() {
    return '连续 ' + days + ' 天了。你正在把「照顾自己」变成习惯。';
  }

  check.addEventListener('click', function () {
    done = !done;
    check.classList.toggle('is-on', done);
    check.setAttribute('aria-pressed', done ? 'true' : 'false');
    checkText.textContent = done ? '已完成' : '打卡';
    if (done) {
      days = days + 1;
      count.textContent = '连续 ' + days + ' 天';
      dots[dots.length - 1].classList.add('is-on');
      text.textContent = praise();
    } else {
      days = days - 1;
      count.textContent = '连续 ' + days + ' 天';
      dots[dots.length - 1].classList.remove('is-on');
      text.textContent = '今天还没打卡。喝一杯水，给身体一个轻轻的开始就好。';
    }
  });
})();`
      }
    },
    {
      id: 'ui_soft-dream_button_1',
      name: '软甜梦幻 · 主按钮组',
      description: '主按钮组：渐变填充、柔和描边与药丸形四态，大圆角且悬停轻微上浮',
      category: 'button',
      subCategoryId: 'sc_b_primary',
      tags: ['soft-dream', 'button', 'primary', 'pill'],
      files: {
        html: `<!DOCTYPE html>
<html lang="zh-CN">
<head>
<meta charset="UTF-8" />
<meta name="viewport" content="width=device-width, initial-scale=1.0" />
<title>主按钮组 · 软甜梦幻</title>
<link rel="stylesheet" href="./style.css" />
</head>
<body>
<div class="wash" aria-hidden="true">
  <span class="wash__blob wash__blob--a"></span>
  <span class="wash__blob wash__blob--b"></span>
</div>

<main class="stage">
  <header class="stage__head">
    <h1>主按钮</h1>
    <p>大圆角药丸形，没有硬描边，悬停时轻轻浮起一点。</p>
  </header>

  <div class="group">
    <button class="btn btn--fill" type="button">保存这份心情</button>
    <button class="btn btn--soft" type="button">稍后再记</button>
    <button class="btn btn--line" type="button">看看别人的日记</button>
  </div>

  <div class="group">
    <button class="btn btn--fill" type="button" disabled>解锁回忆相册</button>
    <button class="btn btn--soft" type="button" disabled>导出语音日记</button>
    <button class="btn btn--line" type="button" disabled>同步到设备</button>
  </div>

  <p class="tip" id="tip">点击任意可用按钮看看反馈</p>
</main>

<script src="./script.js"></script>
</body>
</html>`,
        css: `:root{
  --ink:#3d3550;
  --ink-2:#5d5478;
  --ink-3:#8d84a8;
  --accent:#8b74e2;
  --accent-2:#ef9fc4;
  --accent-3:#6fb9e6;
  --shadow:0 24px 52px rgba(176,138,190,.24);
  --shadow-soft:0 10px 26px rgba(176,138,190,.16);
  --sans:-apple-system,"Segoe UI","PingFang SC","Microsoft YaHei",sans-serif;
  --mono:ui-monospace,"Cascadia Code",Consolas,monospace;
}
*{box-sizing:border-box}
body{
  margin:0;
  min-height:100vh;
  display:grid;
  place-items:center;
  padding:56px 16px;
  color:var(--ink);
  font-family:var(--sans);
  background:
    radial-gradient(700px 480px at 12% -6%,rgba(246,201,218,.5),transparent 62%),
    radial-gradient(640px 460px at 94% 8%,rgba(211,194,245,.46),transparent 60%),
    linear-gradient(168deg,#fdf2f8 0%,#f4eefb 56%,#eaf4fb 100%);
  -webkit-font-smoothing:antialiased;
}
.wash{position:fixed;inset:0;z-index:0;overflow:hidden;pointer-events:none}
.wash__blob{position:absolute;border-radius:50%;filter:blur(72px);opacity:.5}
.wash__blob--a{width:400px;height:400px;left:-90px;top:-90px;background:radial-gradient(circle,rgba(246,201,218,.9),transparent 70%)}
.wash__blob--b{width:420px;height:420px;right:-100px;bottom:-110px;background:radial-gradient(circle,rgba(179,220,245,.85),transparent 70%)}
.stage{position:relative;z-index:1;width:min(640px,100%);text-align:center}
.stage__head{margin-bottom:38px}
.stage__head h1{margin:0 0 12px;font-size:28px;font-weight:500;letter-spacing:.02em}
.stage__head p{margin:0;font-size:14px;color:var(--ink-3)}
.group{display:flex;flex-wrap:wrap;gap:14px;justify-content:center;margin-bottom:18px}
.btn{
  padding:14px 32px;
  font-family:inherit;
  font-size:15px;
  font-weight:600;
  border:1px solid transparent;
  border-radius:999px;
  cursor:pointer;
  transition:transform .18s ease,box-shadow .18s ease,background .18s ease,color .18s ease;
}
.btn--fill{
  color:#fff;
  background:linear-gradient(120deg,#f3a9c8 0%,#a98cf0 54%,#7cc3ee 100%);
  box-shadow:0 16px 32px rgba(180,140,210,.32);
}
.btn--fill:hover:not(:disabled){transform:translateY(-3px);box-shadow:0 24px 44px rgba(180,140,210,.4)}
.btn--soft{
  color:var(--ink);
  background:rgba(255,255,255,.82);
  box-shadow:var(--shadow-soft);
}
.btn--soft:hover:not(:disabled){transform:translateY(-3px);box-shadow:var(--shadow)}
.btn--line{
  color:var(--ink-2);
  background:transparent;
  border-color:rgba(141,132,168,.28);
}
.btn--line:hover:not(:disabled){transform:translateY(-3px);color:var(--ink);border-color:rgba(141,132,168,.5);background:rgba(255,255,255,.6)}
.btn:active:not(:disabled){transform:translateY(0)}
.btn:disabled{
  opacity:.5;
  cursor:not-allowed;
  box-shadow:none;
  color:var(--ink-3);
  background:rgba(255,255,255,.6);
  border-color:rgba(141,132,168,.16);
  filter:grayscale(.75);
}
.tip{
  margin:34px 0 0;
  font-size:13px;
  color:var(--ink-2);
  transition:color .18s ease;
}`,
        js: `/* 点击反馈：提示文案与按钮状态 */
(function () {
  var tip = document.getElementById('tip');
  var buttons = Array.prototype.slice.call(document.querySelectorAll('.btn'));

  buttons.forEach(function (btn) {
    if (btn.disabled) { return; }
    btn.addEventListener('click', function () {
      var label = btn.textContent.trim();
      tip.textContent = '已点击：' + label + '（这会是一个温柔的动作）';
      tip.style.color = '#8b74e2';
      btn.classList.add('is-on');
      setTimeout(function () { btn.classList.remove('is-on'); }, 420);
    });
  });
})();`
      }
    },
    {
      id: 'ui_soft-dream_button_2',
      name: '软甜梦幻 · 图标按钮',
      description: '圆形图标按钮组：心形、铃铛、星标与分享内联 SVG，悬停带呼吸光晕',
      category: 'button',
      subCategoryId: 'sc_b_icon',
      tags: ['soft-dream', 'button', 'icon', 'toolbar'],
      files: {
        html: `<!DOCTYPE html>
<html lang="zh-CN">
<head>
<meta charset="UTF-8" />
<meta name="viewport" content="width=device-width, initial-scale=1.0" />
<title>图标按钮 · 软甜梦幻</title>
<link rel="stylesheet" href="./style.css" />
</head>
<body>
<div class="wash" aria-hidden="true">
  <span class="wash__blob wash__blob--a"></span>
  <span class="wash__blob wash__blob--b"></span>
</div>

<main class="stage">
  <header class="stage__head">
    <h1>图标按钮</h1>
    <p>圆形柔光按钮，悬停时有呼吸般的光晕扩散。</p>
  </header>

  <div class="icons">
    <button class="icon icon--heart" type="button" data-label="喜欢" aria-label="喜欢">
      <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 20.4s-7.6-4.7-7.6-9.6A4.2 4.2 0 0 1 12 8.1a4.2 4.2 0 0 1 7.6 2.7c0 4.9-7.6 9.6-7.6 9.6z" /></svg>
    </button>
    <button class="icon icon--bell" type="button" data-label="提醒" aria-label="提醒">
      <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M18 16.4H6c1.2-1.6 1.7-3.3 1.7-5.4A4.3 4.3 0 0 1 12 6.7a4.3 4.3 0 0 1 4.3 4.3c0 2.1.5 3.8 1.7 5.4z" /><path d="M10.2 19.2a2 2 0 0 0 3.6 0" /></svg>
    </button>
    <button class="icon icon--star" type="button" data-label="收藏" aria-label="收藏">
      <svg viewBox="0 0 24 24" aria-hidden="true"><path d="m12 4 2.5 5 5.5.8-4 3.9.9 5.5-4.9-2.6-4.9 2.6.9-5.5-4-3.9 5.5-.8z" /></svg>
    </button>
    <button class="icon icon--share" type="button" data-label="分享" aria-label="分享">
      <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 15.2V4.4" /><path d="m8.2 8.2 3.8-3.8 3.8 3.8" /><path d="M5.2 13.6v4.8a2 2 0 0 0 2 2h9.6a2 2 0 0 0 2-2v-4.8" /></svg>
    </button>
    <button class="icon icon--moon" type="button" data-label="夜间模式" aria-label="夜间模式">
      <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M19.4 14.6A7.8 7.8 0 0 1 9.4 4.6a8.2 8.2 0 1 0 10 10z" /></svg>
    </button>
    <button class="icon icon--lock" type="button" data-label="隐私空间" aria-label="隐私空间" disabled>
      <svg viewBox="0 0 24 24" aria-hidden="true"><rect x="5" y="10.4" width="14" height="9.6" rx="2.4" /><path d="M8.2 10.4V7.6a3.8 3.8 0 0 1 7.6 0v2.8" /></svg>
    </button>
  </div>

  <p class="tip" id="tip">当前操作：暂无</p>
</main>

<script src="./script.js"></script>
</body>
</html>`,
        css: `:root{
  --ink:#3d3550;
  --ink-2:#5d5478;
  --ink-3:#8d84a8;
  --accent:#8b74e2;
  --accent-2:#ef9fc4;
  --accent-3:#6fb9e6;
  --shadow:0 24px 52px rgba(176,138,190,.24);
  --shadow-soft:0 10px 26px rgba(176,138,190,.16);
  --sans:-apple-system,"Segoe UI","PingFang SC","Microsoft YaHei",sans-serif;
  --mono:ui-monospace,"Cascadia Code",Consolas,monospace;
}
*{box-sizing:border-box}
body{
  margin:0;
  min-height:100vh;
  display:grid;
  place-items:center;
  padding:56px 16px;
  color:var(--ink);
  font-family:var(--sans);
  background:
    radial-gradient(700px 480px at 12% -6%,rgba(246,201,218,.5),transparent 62%),
    radial-gradient(640px 460px at 94% 8%,rgba(211,194,245,.46),transparent 60%),
    linear-gradient(168deg,#fdf2f8 0%,#f4eefb 56%,#eaf4fb 100%);
  -webkit-font-smoothing:antialiased;
}
.wash{position:fixed;inset:0;z-index:0;overflow:hidden;pointer-events:none}
.wash__blob{position:absolute;border-radius:50%;filter:blur(72px);opacity:.5}
.wash__blob--a{width:400px;height:400px;left:-90px;top:-90px;background:radial-gradient(circle,rgba(246,201,218,.9),transparent 70%)}
.wash__blob--b{width:420px;height:420px;right:-100px;bottom:-110px;background:radial-gradient(circle,rgba(179,220,245,.85),transparent 70%)}
.stage{position:relative;z-index:1;width:min(560px,100%);text-align:center}
.stage__head{margin-bottom:38px}
.stage__head h1{margin:0 0 12px;font-size:28px;font-weight:500;letter-spacing:.02em}
.stage__head p{margin:0;font-size:14px;color:var(--ink-3)}
.icons{
  display:flex;
  flex-wrap:wrap;
  gap:22px;
  justify-content:center;
  padding:30px 26px;
  background:rgba(255,255,255,.56);
  border:1px solid rgba(255,255,255,.88);
  border-radius:32px;
  box-shadow:var(--shadow-soft);
  backdrop-filter:blur(16px);
}
.icon{
  position:relative;
  width:58px;
  height:58px;
  display:grid;
  place-items:center;
  color:var(--ink-2);
  background:rgba(255,255,255,.86);
  border:1px solid rgba(255,255,255,.95);
  border-radius:50%;
  box-shadow:0 8px 20px rgba(176,138,190,.18);
  cursor:pointer;
  transition:transform .2s ease,color .2s ease,background .2s ease;
}
.icon svg{width:24px;height:24px;fill:none;stroke:currentColor;stroke-width:1.7;stroke-linecap:round;stroke-linejoin:round}
.icon::after{
  content:"";
  position:absolute;
  inset:-6px;
  border-radius:50%;
  background:radial-gradient(circle,rgba(243,169,200,.55),transparent 68%);
  opacity:0;
  transition:opacity .24s ease;
}
.icon:hover:not(:disabled){transform:translateY(-3px);color:var(--ink)}
.icon:hover:not(:disabled)::after{opacity:1;animation:halo 2.4s ease-in-out infinite}
@keyframes halo{0%,100%{transform:scale(.92);opacity:.55}50%{transform:scale(1.06);opacity:.2}}
.icon.is-on{color:#fff;background:linear-gradient(140deg,#f3a9c8,#a98cf0)}
.icon.is-on svg{fill:currentColor;stroke:currentColor}
.icon--share.is-on svg{fill:none;stroke:currentColor}
.icon--moon.is-on svg{fill:currentColor;stroke:currentColor}
.icon:disabled{opacity:.38;cursor:not-allowed}
.tip{margin:30px 0 0;font-size:13px;color:var(--ink-2);transition:color .18s ease}`,
        js: `/* 图标按钮：选中态与操作提示 */
(function () {
  var tip = document.getElementById('tip');
  var icons = Array.prototype.slice.call(document.querySelectorAll('.icon'));

  icons.forEach(function (icon) {
    if (icon.disabled) { return; }
    icon.addEventListener('click', function () {
      var on = icon.classList.toggle('is-on');
      tip.textContent = '当前操作：' + icon.dataset.label + (on ? '（已开启）' : '（已关闭）');
      tip.style.color = on ? '#8b74e2' : '#5d5478';
    });
  });
})();`
      }
    },
    {
      id: 'ui_soft-dream_button_3',
      name: '软甜梦幻 · 控制器件',
      description: '控制器件：胶囊分段切换带滑块、圆形开关与日历选择胶囊，点击均有反馈',
      category: 'button',
      subCategoryId: 'sc_b_control',
      tags: ['soft-dream', 'button', 'control', 'segmented'],
      files: {
        html: `<!DOCTYPE html>
<html lang="zh-CN">
<head>
<meta charset="UTF-8" />
<meta name="viewport" content="width=device-width, initial-scale=1.0" />
<title>控制器件 · 软甜梦幻</title>
<link rel="stylesheet" href="./style.css" />
</head>
<body>
<div class="wash" aria-hidden="true">
  <span class="wash__blob wash__blob--a"></span>
  <span class="wash__blob wash__blob--b"></span>
</div>

<main class="stage">
  <header class="stage__head">
    <h1>控制器件</h1>
    <p>分段滑块、圆形开关与日期胶囊，都是软软的圆。</p>
  </header>

  <section class="block">
    <span class="block__label">视图切换</span>
    <div class="seg" id="seg">
      <span class="seg__thumb" id="thumb" aria-hidden="true"></span>
      <button class="seg__item is-on" type="button">日</button>
      <button class="seg__item" type="button">周</button>
      <button class="seg__item" type="button">月</button>
    </div>
    <p class="block__note" id="note">当前视图：日</p>
  </section>

  <section class="block">
    <span class="block__label">每日提醒</span>
    <div class="switch-row">
      <span class="switch-row__text">22:30 推送一条温柔提醒</span>
      <button class="switch is-on" id="sw" type="button" role="switch" aria-checked="true" aria-label="每日提醒开关">
        <span class="switch__knob"></span>
      </button>
    </div>
  </section>

  <section class="block">
    <span class="block__label">选择日期</span>
    <div class="dates" id="dates">
      <button class="date is-on" type="button" data-day="12 日">
        <b>12</b><em>今天</em>
      </button>
      <button class="date" type="button" data-day="13 日">
        <b>13</b><em>周六</em>
      </button>
      <button class="date" type="button" data-day="14 日">
        <b>14</b><em>周日</em>
      </button>
      <button class="date" type="button" data-day="15 日">
        <b>15</b><em>周一</em>
      </button>
    </div>
    <p class="block__note" id="dateNote">已选择：12 日（今天）</p>
  </section>
</main>

<script src="./script.js"></script>
</body>
</html>`,
        css: `:root{
  --ink:#3d3550;
  --ink-2:#5d5478;
  --ink-3:#8d84a8;
  --card:rgba(255,255,255,.68);
  --line:rgba(255,255,255,.9);
  --accent:#8b74e2;
  --accent-2:#ef9fc4;
  --accent-3:#6fb9e6;
  --shadow:0 24px 52px rgba(176,138,190,.24);
  --shadow-soft:0 10px 26px rgba(176,138,190,.16);
  --sans:-apple-system,"Segoe UI","PingFang SC","Microsoft YaHei",sans-serif;
  --mono:ui-monospace,"Cascadia Code",Consolas,monospace;
}
*{box-sizing:border-box}
body{
  margin:0;
  min-height:100vh;
  display:grid;
  place-items:center;
  padding:56px 16px;
  color:var(--ink);
  font-family:var(--sans);
  background:
    radial-gradient(700px 480px at 12% -6%,rgba(246,201,218,.5),transparent 62%),
    radial-gradient(640px 460px at 94% 8%,rgba(211,194,245,.46),transparent 60%),
    linear-gradient(168deg,#fdf2f8 0%,#f4eefb 56%,#eaf4fb 100%);
  -webkit-font-smoothing:antialiased;
}
.wash{position:fixed;inset:0;z-index:0;overflow:hidden;pointer-events:none}
.wash__blob{position:absolute;border-radius:50%;filter:blur(72px);opacity:.5}
.wash__blob--a{width:400px;height:400px;left:-90px;top:-90px;background:radial-gradient(circle,rgba(246,201,218,.9),transparent 70%)}
.wash__blob--b{width:420px;height:420px;right:-100px;bottom:-110px;background:radial-gradient(circle,rgba(179,220,245,.85),transparent 70%)}
.stage{position:relative;z-index:1;width:min(560px,100%)}
.stage__head{text-align:center;margin-bottom:34px}
.stage__head h1{margin:0 0 12px;font-size:28px;font-weight:500;letter-spacing:.02em}
.stage__head p{margin:0;font-size:14px;color:var(--ink-3)}
.block{
  margin-bottom:18px;
  padding:22px 24px 24px;
  background:var(--card);
  border:1px solid var(--line);
  border-radius:26px;
  box-shadow:var(--shadow-soft);
  backdrop-filter:blur(14px);
}
.block__label{display:block;margin-bottom:14px;font-size:11px;letter-spacing:.16em;color:var(--ink-3)}
.block__note{margin:14px 0 0;font-size:13px;color:var(--ink-2)}
.seg{
  position:relative;
  display:grid;
  grid-template-columns:repeat(3,1fr);
  padding:5px;
  background:rgba(255,255,255,.62);
  border:1px solid rgba(255,255,255,.9);
  border-radius:999px;
}
.seg__thumb{
  position:absolute;
  top:5px;
  bottom:5px;
  left:5px;
  width:calc((100% - 10px) / 3);
  border-radius:999px;
  background:linear-gradient(120deg,#f3a9c8,#a98cf0);
  box-shadow:0 10px 22px rgba(180,140,210,.34);
  transition:transform .24s ease;
}
.seg__item{
  position:relative;
  z-index:1;
  height:40px;
  font-family:inherit;
  font-size:14px;
  color:var(--ink-2);
  background:transparent;
  border:0;
  border-radius:999px;
  cursor:pointer;
  transition:color .2s ease;
}
.seg__item:hover{color:var(--ink)}
.seg__item.is-on{color:#fff;font-weight:600}
.switch-row{display:flex;align-items:center;justify-content:space-between;gap:16px}
.switch-row__text{font-size:14px;color:var(--ink-2)}
.switch{
  position:relative;
  width:56px;
  height:30px;
  flex:none;
  padding:0;
  background:rgba(141,132,168,.22);
  border:0;
  border-radius:999px;
  cursor:pointer;
  transition:background .24s ease;
}
.switch.is-on{background:linear-gradient(120deg,#f3a9c8,#a98cf0)}
.switch__knob{
  position:absolute;
  top:3px;
  left:3px;
  width:24px;
  height:24px;
  border-radius:50%;
  background:#fff;
  box-shadow:0 4px 10px rgba(150,120,170,.34);
  transition:transform .24s ease;
}
.switch.is-on .switch__knob{transform:translateX(26px)}
.dates{display:flex;flex-wrap:wrap;gap:10px}
.date{
  width:68px;
  padding:10px 0 12px;
  font-family:inherit;
  color:var(--ink-2);
  background:rgba(255,255,255,.72);
  border:1px solid transparent;
  border-radius:999px;
  cursor:pointer;
  transition:transform .18s ease,color .2s ease,background .2s ease,border-color .2s ease;
}
.date:hover{transform:translateY(-2px)}
.date b{display:block;font-family:var(--mono);font-size:17px;font-weight:600}
.date em{display:block;margin-top:3px;font-style:normal;font-size:11px;color:var(--ink-3)}
.date.is-on{
  color:#fff;
  background:linear-gradient(120deg,#f3a9c8,#a98cf0);
  border-color:transparent;
  box-shadow:0 10px 22px rgba(180,140,210,.32);
}
.date.is-on em{color:rgba(255,255,255,.85)}`,
        js: `/* 分段滑块、圆形开关与日期选择 */
(function () {
  var seg = document.getElementById('seg');
  var thumb = document.getElementById('thumb');
  var note = document.getElementById('note');
  var items = Array.prototype.slice.call(seg.querySelectorAll('.seg__item'));
  var sw = document.getElementById('sw');
  var dates = Array.prototype.slice.call(document.querySelectorAll('.date'));
  var dateNote = document.getElementById('dateNote');

  function select(index) {
    items.forEach(function (item, i) { item.classList.toggle('is-on', i === index); });
    thumb.style.transform = 'translateX(' + index * 100 + '%)';
    note.textContent = '当前视图：' + items[index].textContent.trim();
  }

  items.forEach(function (item, index) {
    item.addEventListener('click', function () { select(index); });
  });

  sw.addEventListener('click', function () {
    var on = sw.classList.toggle('is-on');
    sw.setAttribute('aria-checked', on ? 'true' : 'false');
    note.textContent = on ? '当前视图：日（提醒已开启）' : '当前视图：日（提醒已关闭）';
  });

  dates.forEach(function (date) {
    date.addEventListener('click', function () {
      dates.forEach(function (other) { other.classList.remove('is-on'); });
      date.classList.add('is-on');
      dateNote.textContent = '已选择：' + date.dataset.day + '（' + date.querySelector('em').textContent + '）';
    });
  });
})();`
      }
    }
  ]
}
