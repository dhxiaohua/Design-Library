import type { DesignDraft } from './types'

/**
 * 全息渐变 Holographic Gradient
 * 视觉规则：深靛底承载青→紫→粉→橙的彩虹渐变，渐变只落在 hero、封面、按钮、进度环等焦点处，其余以半透明玻璃层承载内容。
 */
export function holographicDrafts(): DesignDraft[] {
  return [
    {
      id: 'ui_holographic_page_1',
      name: '全息渐变 · 智核引擎',
      description: '深靛底上的 AI 产品落地页：全息渐变大标题、半透明玻璃特性卡与发光按钮，顶部色相切换可整体旋转整套渐变。',
      category: 'page',
      subCategoryId: 'sc_p_landing',
      tags: ['holographic', 'page', 'landing', 'aurora'],
      files: {
        html: `<!DOCTYPE html>
<html lang="zh-CN">
<head>
<meta charset="UTF-8" />
<meta name="viewport" content="width=device-width, initial-scale=1.0" />
<title>智核引擎 · Holographic</title>
<link rel="stylesheet" href="./style.css" />
</head>
<body>
<div class="aura" aria-hidden="true">
  <span class="aura__blob aura__blob--a"></span>
  <span class="aura__blob aura__blob--b"></span>
  <span class="aura__blob aura__blob--c"></span>
</div>

<header class="nav">
  <span class="nav__brand">NOVA<em>CORE</em></span>
  <nav class="nav__links">
    <a href="#">能力</a>
    <a href="#">方案</a>
    <a href="#">文档</a>
  </nav>
  <button class="nav__cta" type="button" id="trial">免费试用</button>
</header>

<main class="hero">
  <span class="hero__badge" id="badge">多模态推理 · 青蓝主题</span>
  <h1 class="hero__title">让每一次<span class="hero__grad">推理</span>都自带光</h1>
  <p class="hero__lead">
    智核引擎把视觉、文本与语音模型收进同一条流水线，毫秒级返回结构化结果，
    开发者只需要一个端点，其余交给流式管线。
  </p>
  <div class="hero__actions">
    <button class="btn btn--fill" type="button" id="start">立即开始</button>
    <button class="btn btn--glass" type="button">观看演示</button>
  </div>
  <div class="chips" id="chips">
    <button class="chip is-on" type="button" data-hue="190">青蓝</button>
    <button class="chip" type="button" data-hue="265">紫罗兰</button>
    <button class="chip" type="button" data-hue="330">品红</button>
    <button class="chip" type="button" data-hue="35">琥珀</button>
  </div>
</main>

<section class="feats">
  <article class="feat">
    <span class="feat__icon" aria-hidden="true">
      <svg viewBox="0 0 24 24"><path d="M13 3 4 14h6l-1 7 9-11h-6z" /></svg>
    </span>
    <h3 class="feat__title">流式响应</h3>
    <p class="feat__text">首字延迟压到 120ms，长文本边生成边渲染，界面不再等待整段结果。</p>
  </article>
  <article class="feat">
    <span class="feat__icon" aria-hidden="true">
      <svg viewBox="0 0 24 24"><path d="M12 3 3 19h18L12 3z" /><path d="M12 10v4" /></svg>
    </span>
    <h3 class="feat__title">统一结构</h3>
    <p class="feat__text">所有模态输出同一套 schema，解析层只需写一次，业务侧直接消费字段。</p>
  </article>
  <article class="feat">
    <span class="feat__icon" aria-hidden="true">
      <svg viewBox="0 0 24 24"><circle cx="12" cy="12" r="8" /><path d="M12 4v16M4 12h16" /></svg>
    </span>
    <h3 class="feat__title">弹性配额</h3>
    <p class="feat__text">按秒计费并自动扩缩，高峰期并行度上调无需人工干预。</p>
  </article>
</section>

<section class="stats">
  <div class="stat">
    <strong class="stat__value">120<em>ms</em></strong>
    <span class="stat__label">首字延迟</span>
  </div>
  <div class="stat">
    <strong class="stat__value">98.4<em>%</em></strong>
    <span class="stat__label">解析成功率</span>
  </div>
  <div class="stat">
    <strong class="stat__value">12<em>万</em></strong>
    <span class="stat__label">日均调用</span>
  </div>
  <div class="stat">
    <strong class="stat__value">42<em>ms</em></strong>
    <span class="stat__label">端到端耗时</span>
  </div>
</section>

<section class="cta">
  <h2 class="cta__title">今天就把模型接进你的产品</h2>
  <p class="cta__text">注册即可获得 100 万次免费额度，无需绑定支付方式。</p>
  <button class="btn btn--fill btn--wide" type="button" id="ctaBtn">开始免费试用</button>
</section>

<script src="./script.js"></script>
</body>
</html>`,
        css: `:root{
  --void:#0a0522;
  --void-2:#150a35;
  --ink:#f4efff;
  --ink-dim:#b6a4e4;
  --h1:190;
  --h2:252;
  --h3:314;
  --h4:16;
  --glass:rgba(255,255,255,.06);
  --line:rgba(255,255,255,.14);
  --sans:-apple-system,"Segoe UI","PingFang SC","Microsoft YaHei",sans-serif;
  --mono:ui-monospace,"Cascadia Code",Consolas,monospace;
}
*{box-sizing:border-box}
body{
  margin:0;
  min-height:100vh;
  overflow-x:hidden;
  background:
    radial-gradient(900px 520px at 16% -8%,hsla(var(--h1),92%,58%,.32),transparent 62%),
    radial-gradient(760px 480px at 94% 10%,hsla(var(--h3),88%,58%,.26),transparent 60%),
    linear-gradient(180deg,var(--void) 0%,var(--void-2) 100%);
  color:var(--ink);
  font-family:var(--sans);
  -webkit-font-smoothing:antialiased;
}
.aura{position:fixed;inset:0;z-index:0;pointer-events:none;overflow:hidden}
.aura__blob{position:absolute;border-radius:50%;filter:blur(72px);opacity:.4;animation:drift 18s ease-in-out infinite}
.aura__blob--a{width:420px;height:420px;left:-6%;top:4%;background:hsl(var(--h1),92%,58%)}
.aura__blob--b{width:360px;height:360px;right:-4%;top:22%;background:hsl(var(--h3),88%,58%);animation-delay:-6s}
.aura__blob--c{width:480px;height:480px;left:38%;bottom:-16%;background:hsl(var(--h2),86%,54%);animation-delay:-11s}
@keyframes drift{0%,100%{transform:translate3d(0,0,0) scale(1)}50%{transform:translate3d(0,-28px,0) scale(1.08)}}
.nav,.hero,.feats,.stats,.cta{position:relative;z-index:1}
.nav{
  display:flex;
  align-items:center;
  gap:34px;
  padding:20px 36px;
  border-bottom:1px solid var(--line);
  background:rgba(10,5,34,.6);
  backdrop-filter:blur(14px);
}
.nav__brand{font-size:16px;font-weight:700;letter-spacing:.14em}
.nav__brand em{
  font-style:normal;
  background:linear-gradient(100deg,hsl(var(--h1),92%,64%),hsl(var(--h3),88%,64%));
  -webkit-background-clip:text;
  background-clip:text;
  color:transparent;
}
.nav__links{display:flex;gap:26px;font-size:14px;color:var(--ink-dim)}
.nav__links a{color:inherit;text-decoration:none;transition:color .15s ease}
.nav__links a:hover{color:var(--ink)}
.nav__cta{
  margin-left:auto;
  padding:9px 20px;
  font-family:inherit;
  font-size:13px;
  font-weight:600;
  color:var(--void);
  background:linear-gradient(100deg,hsl(var(--h1),92%,62%),hsl(var(--h2),90%,66%));
  border:0;
  border-radius:20px;
  cursor:pointer;
  box-shadow:0 0 22px hsla(var(--h1),92%,60%,.45);
  transition:filter .18s ease,transform .12s ease;
}
.nav__cta:hover{filter:brightness(1.1)}
.nav__cta:active{transform:translateY(1px)}
.hero{max-width:1080px;margin:0 auto;padding:96px 32px 72px;text-align:center}
.hero__badge{
  display:inline-block;
  padding:5px 16px;
  font-size:12px;
  letter-spacing:.08em;
  color:var(--ink-dim);
  background:var(--glass);
  border:1px solid var(--line);
  border-radius:20px;
  backdrop-filter:blur(10px);
}
.hero__title{
  margin:26px 0 20px;
  font-size:clamp(38px,6.4vw,76px);
  font-weight:700;
  line-height:1.12;
  letter-spacing:-.02em;
}
.hero__grad{
  background:linear-gradient(100deg,hsl(var(--h1),92%,64%),hsl(var(--h2),90%,68%),hsl(var(--h3),88%,64%),hsl(var(--h4),92%,66%));
  background-size:300% 300%;
  -webkit-background-clip:text;
  background-clip:text;
  color:transparent;
  animation:shimmer 9s ease-in-out infinite;
}
@keyframes shimmer{0%,100%{background-position:0% 50%}50%{background-position:100% 50%}}
.hero__lead{max-width:560px;margin:0 auto;font-size:15px;line-height:1.9;color:var(--ink-dim)}
.hero__actions{display:flex;justify-content:center;gap:14px;flex-wrap:wrap;margin-top:34px}
.btn{
  padding:13px 30px;
  font-family:inherit;
  font-size:14px;
  font-weight:600;
  color:var(--ink);
  background:var(--glass);
  border:1px solid var(--line);
  border-radius:24px;
  cursor:pointer;
  backdrop-filter:blur(10px);
  transition:transform .12s ease,filter .18s ease,box-shadow .18s ease;
}
.btn:active{transform:translateY(1px)}
.btn--fill{
  color:var(--void);
  background:linear-gradient(100deg,hsl(var(--h1),92%,62%),hsl(var(--h2),90%,66%),hsl(var(--h3),88%,62%));
  background-size:220% 220%;
  border-color:transparent;
  box-shadow:0 0 26px hsla(var(--h1),92%,58%,.42);
  animation:shimmer 9s ease-in-out infinite;
}
.btn--fill:hover{filter:brightness(1.08)}
.btn--glass:hover{box-shadow:0 0 22px hsla(var(--h2),90%,60%,.35)}
.btn--wide{padding-inline:44px}
.chips{display:flex;justify-content:center;gap:10px;flex-wrap:wrap;margin-top:36px}
.chip{
  padding:6px 16px;
  font-family:inherit;
  font-size:12px;
  color:var(--ink-dim);
  background:transparent;
  border:1px solid var(--line);
  border-radius:16px;
  cursor:pointer;
  transition:color .15s ease,border-color .15s ease,background .15s ease;
}
.chip:hover{color:var(--ink)}
.chip.is-on{
  color:var(--ink);
  background:hsla(var(--h1),92%,60%,.16);
  border-color:hsla(var(--h1),92%,62%,.6);
}
.feats{
  max-width:1080px;
  margin:0 auto;
  padding:0 32px 72px;
  display:grid;
  grid-template-columns:repeat(auto-fit,minmax(250px,1fr));
  gap:20px;
}
.feat{
  position:relative;
  padding:28px 24px 26px;
  background:var(--glass);
  border:1px solid var(--line);
  border-radius:16px;
  backdrop-filter:blur(14px);
  box-shadow:inset 0 1px 0 rgba(255,255,255,.2);
  transition:transform .2s ease,border-color .2s ease;
}
.feat::before{
  content:"";
  position:absolute;
  inset:0;
  border-radius:inherit;
  padding:1px;
  background:linear-gradient(120deg,hsl(var(--h1),92%,64%),hsl(var(--h2),90%,66%),hsl(var(--h3),88%,64%),hsl(var(--h4),92%,66%));
  -webkit-mask:linear-gradient(#000 0 0) content-box,linear-gradient(#000 0 0);
  -webkit-mask-composite:xor;
  mask:linear-gradient(#000 0 0) content-box,linear-gradient(#000 0 0);
  mask-composite:exclude;
  opacity:0;
  transition:opacity .25s ease;
  pointer-events:none;
}
.feat:hover{transform:translateY(-4px)}
.feat:hover::before{opacity:1}
.feat__icon{
  display:grid;
  place-items:center;
  width:44px;height:44px;
  margin-bottom:18px;
  border-radius:12px;
  background:linear-gradient(140deg,hsla(var(--h1),92%,60%,.28),hsla(var(--h3),88%,60%,.28));
  border:1px solid var(--line);
}
.feat__icon svg{width:22px;height:22px;fill:none;stroke:hsl(var(--h1),92%,72%);stroke-width:1.7;stroke-linecap:round;stroke-linejoin:round}
.feat__title{margin:0 0 10px;font-size:17px;font-weight:700}
.feat__text{margin:0;font-size:13px;line-height:1.85;color:var(--ink-dim)}
.stats{
  max-width:1080px;
  margin:0 auto;
  padding:0 32px 72px;
  display:grid;
  grid-template-columns:repeat(auto-fit,minmax(150px,1fr));
  gap:16px;
}
.stat{
  display:flex;
  flex-direction:column;
  gap:6px;
  padding:22px 20px;
  background:var(--glass);
  border:1px solid var(--line);
  border-radius:14px;
  backdrop-filter:blur(12px);
}
.stat__value{
  font-family:var(--mono);
  font-size:30px;
  font-weight:600;
  line-height:1;
  background:linear-gradient(100deg,hsl(var(--h1),92%,66%),hsl(var(--h3),88%,66%));
  -webkit-background-clip:text;
  background-clip:text;
  color:transparent;
}
.stat__value em{font-style:normal;font-size:13px;margin-left:3px}
.stat__label{font-size:12px;letter-spacing:.06em;color:var(--ink-dim)}
.cta{
  max-width:1080px;
  margin:0 auto;
  padding:56px 32px 96px;
  text-align:center;
}
.cta__title{margin:0 0 12px;font-size:30px;font-weight:700;letter-spacing:-.01em}
.cta__text{margin:0 0 26px;font-size:14px;color:var(--ink-dim)}
@media (max-width:720px){
  .nav{padding:14px 18px;gap:18px}
  .nav__links{display:none}
  .hero{padding:60px 18px 48px}
  .feats,.stats,.cta{padding-left:18px;padding-right:18px}
  .cta__title{font-size:24px}
}`,
        js: `/* 色相主题切换：整体渐变随选中的色相旋转 */
(function () {
  var root = document.documentElement;
  var chips = document.querySelectorAll('.chip');
  var badge = document.getElementById('badge');
  var start = document.getElementById('start');
  var names = { '190': '青蓝', '265': '紫罗兰', '330': '品红', '35': '琥珀' };

  function apply(base) {
    root.style.setProperty('--h1', base);
    root.style.setProperty('--h2', (base + 62) % 360);
    root.style.setProperty('--h3', (base + 124) % 360);
    root.style.setProperty('--h4', (base + 186) % 360);
    badge.textContent = '多模态推理 · ' + names[String(base)] + '主题';
  }

  chips.forEach(function (chip) {
    chip.addEventListener('click', function () {
      chips.forEach(function (c) { c.classList.toggle('is-on', c === chip); });
      apply(Number(chip.dataset.hue));
    });
  });

  start.addEventListener('click', function () {
    start.textContent = '正在创建…';
    start.disabled = true;
    setTimeout(function () {
      start.textContent = '立即开始';
      start.disabled = false;
    }, 1400);
  });
})();`
      }
    },
    {
      id: 'ui_holographic_page_2',
      name: '全息渐变 · 棱镜画廊',
      description: '渐变网格铺满的作品集展示墙，卡片封面用多层 radial-gradient 绘制彩色流体，悬停时渐变加速流动并可分类筛选。',
      category: 'page',
      subCategoryId: 'sc_p_showcase',
      tags: ['holographic', 'page', 'showcase', 'prism'],
      files: {
        html: `<!DOCTYPE html>
<html lang="zh-CN">
<head>
<meta charset="UTF-8" />
<meta name="viewport" content="width=device-width, initial-scale=1.0" />
<title>棱镜画廊 · Holographic</title>
<link rel="stylesheet" href="./style.css" />
</head>
<body>
<header class="bar">
  <span class="bar__brand">PRISM WORKS</span>
  <span class="bar__count" id="count">8 件作品</span>
</header>

<main class="wrap">
  <nav class="filters" id="filters">
    <button class="filter is-on" type="button" data-kind="all">全部</button>
    <button class="filter" type="button" data-kind="ui">界面</button>
    <button class="filter" type="button" data-kind="brand">品牌</button>
    <button class="filter" type="button" data-kind="motion">动效</button>
  </nav>

  <ul class="grid" id="grid">
    <li class="work" data-kind="ui">
      <span class="work__cover" style="--c1:#4be3ff;--c2:#a86bff;--c3:#ff5ec4" aria-hidden="true"></span>
      <span class="work__body">
        <strong class="work__title">棱镜导航</strong>
        <span class="work__meta">界面系统 · 2026</span>
      </span>
      <span class="work__tag">UI</span>
    </li>
    <li class="work" data-kind="brand">
      <span class="work__cover" style="--c1:#ff9f43;--c2:#ff5ec4;--c3:#a86bff" aria-hidden="true"></span>
      <span class="work__body">
        <strong class="work__title">溢光标识</strong>
        <span class="work__meta">品牌视觉 · 2026</span>
      </span>
      <span class="work__tag">BR</span>
    </li>
    <li class="work" data-kind="motion">
      <span class="work__cover" style="--c1:#7df9a0;--c2:#4be3ff;--c3:#a86bff" aria-hidden="true"></span>
      <span class="work__body">
        <strong class="work__title">流光片头</strong>
        <span class="work__meta">动效设计 · 2026</span>
      </span>
      <span class="work__tag">MO</span>
    </li>
    <li class="work" data-kind="ui">
      <span class="work__cover" style="--c1:#4be3ff;--c2:#ff9f43;--c3:#a86bff" aria-hidden="true"></span>
      <span class="work__body">
        <strong class="work__title">光谱控制台</strong>
        <span class="work__meta">界面系统 · 2025</span>
      </span>
      <span class="work__tag">UI</span>
    </li>
    <li class="work" data-kind="brand">
      <span class="work__cover" style="--c1:#ff5ec4;--c2:#a86bff;--c3:#4be3ff" aria-hidden="true"></span>
      <span class="work__body">
        <strong class="work__title">虹彩包装</strong>
        <span class="work__meta">品牌视觉 · 2025</span>
      </span>
      <span class="work__tag">BR</span>
    </li>
    <li class="work" data-kind="motion">
      <span class="work__cover" style="--c1:#a86bff;--c2:#7df9a0;--c3:#4be3ff" aria-hidden="true"></span>
      <span class="work__body">
        <strong class="work__title">光栅转场</strong>
        <span class="work__meta">动效设计 · 2025</span>
      </span>
      <span class="work__tag">MO</span>
    </li>
    <li class="work" data-kind="ui">
      <span class="work__cover" style="--c1:#ff9f43;--c2:#7df9a0;--c3:#4be3ff" aria-hidden="true"></span>
      <span class="work__body">
        <strong class="work__title">玻璃工作台</strong>
        <span class="work__meta">界面系统 · 2025</span>
      </span>
      <span class="work__tag">UI</span>
    </li>
    <li class="work" data-kind="brand">
      <span class="work__cover" style="--c1:#4be3ff;--c2:#ff5ec4;--c3:#ff9f43" aria-hidden="true"></span>
      <span class="work__body">
        <strong class="work__title">极光字体</strong>
        <span class="work__meta">品牌视觉 · 2024</span>
      </span>
      <span class="work__tag">BR</span>
    </li>
  </ul>

  <p class="empty" id="empty" hidden>该分类下暂无作品</p>
</main>

<aside class="spot" id="spot" hidden>
  <div class="spot__head">
    <span class="spot__label">当前选中</span>
    <button class="spot__close" type="button" id="close">收起</button>
  </div>
  <strong class="spot__title" id="spotTitle">棱镜导航</strong>
  <p class="spot__text" id="spotText">界面系统 · 2026</p>
</aside>

<script src="./script.js"></script>
</body>
</html>`,
        css: `:root{
  --void:#080420;
  --void-2:#130a33;
  --ink:#f3eeff;
  --ink-dim:#a99ad4;
  --glass:rgba(255,255,255,.055);
  --line:rgba(255,255,255,.14);
  --sans:-apple-system,"Segoe UI","PingFang SC","Microsoft YaHei",sans-serif;
  --mono:ui-monospace,"Cascadia Code",Consolas,monospace;
}
*{box-sizing:border-box}
body{
  margin:0;
  min-height:100vh;
  background:
    radial-gradient(860px 480px at 12% -10%,rgba(75,227,255,.22),transparent 62%),
    radial-gradient(760px 460px at 92% 14%,rgba(255,94,196,.20),transparent 60%),
    linear-gradient(180deg,var(--void) 0%,var(--void-2) 100%);
  color:var(--ink);
  font-family:var(--sans);
  -webkit-font-smoothing:antialiased;
}
.bar{
  display:flex;
  align-items:center;
  justify-content:space-between;
  height:64px;
  padding:0 34px;
  border-bottom:1px solid var(--line);
  background:rgba(8,4,32,.6);
  backdrop-filter:blur(14px);
}
.bar__brand{font-size:14px;font-weight:700;letter-spacing:.28em}
.bar__count{font-family:var(--mono);font-size:12px;letter-spacing:.1em;color:var(--ink-dim)}
.wrap{max-width:1180px;margin:0 auto;padding:36px 32px 120px}
.filters{display:flex;gap:8px;flex-wrap:wrap;margin-bottom:28px}
.filter{
  padding:7px 18px;
  font-family:inherit;
  font-size:13px;
  color:var(--ink-dim);
  background:transparent;
  border:1px solid var(--line);
  border-radius:18px;
  cursor:pointer;
  transition:color .15s ease,border-color .15s ease,background .15s ease,box-shadow .15s ease;
}
.filter:hover{color:var(--ink)}
.filter.is-on{
  color:var(--void);
  background:linear-gradient(100deg,#4be3ff,#a86bff 55%,#ff5ec4);
  border-color:transparent;
  box-shadow:0 0 20px rgba(168,107,255,.4);
}
.grid{
  list-style:none;
  margin:0;
  padding:0;
  display:grid;
  grid-template-columns:repeat(auto-fill,minmax(250px,1fr));
  gap:20px;
}
.work{
  position:relative;
  overflow:hidden;
  background:var(--glass);
  border:1px solid var(--line);
  border-radius:16px;
  backdrop-filter:blur(12px);
  cursor:pointer;
  transition:transform .22s ease,border-color .22s ease,box-shadow .22s ease;
}
.work:hover{transform:translateY(-5px);border-color:rgba(255,255,255,.3);box-shadow:0 18px 44px rgba(0,0,0,.42)}
.work.is-hidden{display:none}
.work__cover{
  display:block;
  height:150px;
  background:
    radial-gradient(70% 62% at 18% 18%,var(--c1),transparent 72%),
    radial-gradient(66% 58% at 84% 28%,var(--c2),transparent 70%),
    radial-gradient(78% 74% at 48% 104%,var(--c3),transparent 68%),
    linear-gradient(150deg,rgba(255,255,255,.14),rgba(255,255,255,.04));
  background-size:180% 180%;
  animation:flow 11s ease-in-out infinite;
  transition:transform .3s ease;
}
.work:hover .work__cover{animation-duration:3.2s;transform:scale(1.04)}
@keyframes flow{
  0%,100%{background-position:0% 18%,0% 28%,0% 8%,0 0}
  50%{background-position:100% 82%,100% 72%,100% 92%,0 0}
}
.work__body{display:flex;flex-direction:column;gap:6px;padding:16px 18px 18px}
.work__title{font-size:16px;font-weight:700;letter-spacing:-.005em}
.work__meta{font-family:var(--mono);font-size:11px;color:var(--ink-dim)}
.work__tag{
  position:absolute;
  left:14px;top:14px;
  padding:3px 10px;
  font-family:var(--mono);
  font-size:10px;
  letter-spacing:.14em;
  color:var(--ink);
  background:rgba(8,4,32,.42);
  border:1px solid rgba(255,255,255,.26);
  border-radius:12px;
  backdrop-filter:blur(8px);
}
.empty{
  margin:0;
  padding:56px;
  text-align:center;
  color:var(--ink-dim);
  border:1px dashed var(--line);
  border-radius:16px;
}
.spot{
  position:fixed;
  left:0;right:0;bottom:0;
  z-index:5;
  display:flex;
  flex-direction:column;
  gap:6px;
  padding:18px 34px;
  background:linear-gradient(100deg,rgba(75,227,255,.14),rgba(168,107,255,.14) 50%,rgba(255,94,196,.14));
  border-top:1px solid var(--line);
  backdrop-filter:blur(16px);
}
.spot[hidden]{display:none}
.spot__head{display:flex;align-items:center;justify-content:space-between}
.spot__label{font-size:11px;letter-spacing:.18em;color:var(--ink-dim)}
.spot__close{
  padding:4px 12px;
  font-family:inherit;
  font-size:12px;
  color:var(--ink-dim);
  background:transparent;
  border:1px solid var(--line);
  border-radius:14px;
  cursor:pointer;
}
.spot__close:hover{color:var(--ink)}
.spot__title{font-size:18px;font-weight:700}
.spot__text{margin:0;font-family:var(--mono);font-size:12px;color:var(--ink-dim)}
@media (max-width:640px){
  .bar{padding:0 18px}
  .wrap{padding:24px 16px 140px}
  .spot{padding:14px 18px}
}`,
        js: `/* 分类筛选与作品选中 */
(function () {
  var filters = document.querySelectorAll('.filter');
  var works = document.querySelectorAll('.work');
  var empty = document.getElementById('empty');
  var count = document.getElementById('count');
  var spot = document.getElementById('spot');
  var spotTitle = document.getElementById('spotTitle');
  var spotText = document.getElementById('spotText');

  filters.forEach(function (filter) {
    filter.addEventListener('click', function () {
      filters.forEach(function (f) { f.classList.toggle('is-on', f === filter); });
      var kind = filter.dataset.kind;
      var visible = 0;
      works.forEach(function (work) {
        var show = kind === 'all' || work.dataset.kind === kind;
        work.classList.toggle('is-hidden', !show);
        if (show) { visible += 1; }
      });
      count.textContent = visible + ' 件作品';
      empty.hidden = visible > 0;
    });
  });

  works.forEach(function (work) {
    work.addEventListener('click', function () {
      works.forEach(function (w) { w.style.borderColor = ''; });
      work.style.borderColor = 'rgba(255,255,255,.45)';
      spotTitle.textContent = work.querySelector('.work__title').textContent;
      spotText.textContent = work.querySelector('.work__meta').textContent;
      spot.hidden = false;
    });
  });

  document.getElementById('close').addEventListener('click', function () {
    spot.hidden = true;
    works.forEach(function (w) { w.style.borderColor = ''; });
  });
})();`
      }
    },
    {
      id: 'ui_holographic_page_3',
      name: '全息渐变 · 频谱控制台',
      description: '多色渐变侧栏加半透明面板的应用控制台，含彩色数据条与内联 SVG 趋势图，切换模块时读数与柱条重新动画。',
      category: 'page',
      subCategoryId: 'sc_p_app',
      tags: ['holographic', 'page', 'console', 'dashboard'],
      files: {
        html: `<!DOCTYPE html>
<html lang="zh-CN">
<head>
<meta charset="UTF-8" />
<meta name="viewport" content="width=device-width, initial-scale=1.0" />
<title>频谱控制台 · Holographic</title>
<link rel="stylesheet" href="./style.css" />
</head>
<body>
<div class="shell">
  <aside class="side">
    <span class="side__brand">SPECTRA</span>
    <nav class="side__nav" id="nav">
      <button class="side__item is-on" type="button" data-view="overview">总览</button>
      <button class="side__item" type="button" data-view="queue">任务队列</button>
      <button class="side__item" type="button" data-view="team">成员负载</button>
    </nav>
    <div class="side__foot">
      <span class="side__dot"></span>
      <span>集群在线</span>
    </div>
  </aside>

  <main class="main">
    <header class="main__head">
      <div>
        <h1 class="main__title" id="viewTitle">总览</h1>
        <span class="main__hint" id="viewHint">最近 24 小时的推理吞吐</span>
      </div>
      <span class="main__badge" id="viewBadge">实时</span>
    </header>

    <section class="panel is-on" data-view="overview">
      <div class="tiles">
        <article class="tile">
          <span class="tile__label">今日调用</span>
          <strong class="tile__value">128<em>万</em></strong>
          <span class="tile__delta">▲ 18.2%</span>
        </article>
        <article class="tile">
          <span class="tile__label">平均耗时</span>
          <strong class="tile__value">42<em>ms</em></strong>
          <span class="tile__delta">▼ 3.4%</span>
        </article>
        <article class="tile">
          <span class="tile__label">错误率</span>
          <strong class="tile__value">0.16<em>%</em></strong>
          <span class="tile__delta">▲ 0.02%</span>
        </article>
        <article class="tile">
          <span class="tile__label">并发峰值</span>
          <strong class="tile__value">9.4<em>k</em></strong>
          <span class="tile__delta">▲ 6.1%</span>
        </article>
      </div>

      <div class="chart">
        <header class="chart__head">
          <span class="chart__title">吞吐趋势</span>
          <span class="chart__legend">单位：千次 / 分钟</span>
        </header>
        <svg class="spark" viewBox="0 0 640 180" preserveAspectRatio="none" aria-label="吞吐趋势">
          <defs>
            <linearGradient id="areaFill" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stop-color="#4be3ff" stop-opacity=".45" />
              <stop offset="55%" stop-color="#a86bff" stop-opacity=".18" />
              <stop offset="100%" stop-color="#ff5ec4" stop-opacity="0" />
            </linearGradient>
            <linearGradient id="lineGrad" x1="0" y1="0" x2="1" y2="0">
              <stop offset="0%" stop-color="#4be3ff" />
              <stop offset="50%" stop-color="#a86bff" />
              <stop offset="100%" stop-color="#ff5ec4" />
            </linearGradient>
          </defs>
          <path class="spark__area" d="M0 138 L64 120 L128 128 L192 96 L256 104 L320 72 L384 84 L448 52 L512 64 L576 34 L640 44 L640 180 L0 180 Z" />
          <path class="spark__line" d="M0 138 L64 120 L128 128 L192 96 L256 104 L320 72 L384 84 L448 52 L512 64 L576 34 L640 44" />
          <circle class="spark__dot" cx="640" cy="44" r="5" />
        </svg>
      </div>
    </section>

    <section class="panel" data-view="queue">
      <header class="chart__head">
        <span class="chart__title">任务队列</span>
        <span class="chart__legend" id="queueCount">4 项待处理</span>
      </header>
      <ul class="rows" id="queueList">
        <li class="row"><span class="row__name">向量重建</span><span class="row__bar"><i style="--w:72%"></i></span><span class="row__num">72%</span></li>
        <li class="row"><span class="row__name">图文对齐</span><span class="row__bar"><i style="--w:54%"></i></span><span class="row__num">54%</span></li>
        <li class="row"><span class="row__name">长文摘要</span><span class="row__bar"><i style="--w:88%"></i></span><span class="row__num">88%</span></li>
        <li class="row"><span class="row__name">实时字幕</span><span class="row__bar"><i style="--w:31%"></i></span><span class="row__num">31%</span></li>
      </ul>
    </section>

    <section class="panel" data-view="team">
      <header class="chart__head">
        <span class="chart__title">成员负载</span>
        <span class="chart__legend">共 6 人在线</span>
      </header>
      <ul class="rows" id="teamList">
        <li class="row"><span class="row__name">周砚</span><span class="row__bar"><i style="--w:64%"></i></span><span class="row__num">64%</span></li>
        <li class="row"><span class="row__name">林可</span><span class="row__bar"><i style="--w:91%"></i></span><span class="row__num">91%</span></li>
        <li class="row"><span class="row__name">沈牧</span><span class="row__bar"><i style="--w:47%"></i></span><span class="row__num">47%</span></li>
        <li class="row"><span class="row__name">苏迟</span><span class="row__bar"><i style="--w:76%"></i></span><span class="row__num">76%</span></li>
      </ul>
    </section>
  </main>
</div>

<script src="./script.js"></script>
</body>
</html>`,
        css: `:root{
  --void:#07031c;
  --void-2:#120a2e;
  --ink:#f2edff;
  --ink-dim:#a294d0;
  --c1:#4be3ff;
  --c2:#a86bff;
  --c3:#ff5ec4;
  --c4:#ff9f43;
  --glass:rgba(255,255,255,.055);
  --line:rgba(255,255,255,.14);
  --sans:-apple-system,"Segoe UI","PingFang SC","Microsoft YaHei",sans-serif;
  --mono:ui-monospace,"Cascadia Code",Consolas,monospace;
}
*{box-sizing:border-box}
body{
  margin:0;
  min-height:100vh;
  background:
    radial-gradient(820px 460px at 88% -8%,rgba(168,107,255,.24),transparent 62%),
    linear-gradient(180deg,var(--void) 0%,var(--void-2) 100%);
  color:var(--ink);
  font-family:var(--sans);
  -webkit-font-smoothing:antialiased;
}
.shell{display:grid;grid-template-columns:236px minmax(0,1fr);min-height:100vh}
.side{
  display:flex;
  flex-direction:column;
  gap:28px;
  padding:28px 20px;
  background:
    linear-gradient(180deg,rgba(7,3,28,.62),rgba(7,3,28,.76)),
    linear-gradient(180deg,var(--c1) 0%,var(--c2) 38%,var(--c3) 72%,var(--c4) 100%);
  border-right:1px solid var(--line);
}
.side__brand{
  font-size:14px;
  font-weight:700;
  letter-spacing:.3em;
  color:#fff;
  text-shadow:0 0 16px rgba(0,0,0,.6);
}
.side__nav{display:flex;flex-direction:column;gap:6px}
.side__item{
  padding:10px 16px;
  font-family:inherit;
  font-size:14px;
  text-align:left;
  color:rgba(255,255,255,.78);
  background:transparent;
  border:1px solid transparent;
  border-radius:10px;
  cursor:pointer;
  transition:background .15s ease,color .15s ease,border-color .15s ease;
}
.side__item:hover{background:rgba(255,255,255,.12);color:#fff}
.side__item.is-on{
  color:#0a0522;
  background:rgba(255,255,255,.9);
  border-color:transparent;
  font-weight:600;
}
.side__foot{
  margin-top:auto;
  display:flex;
  align-items:center;
  gap:9px;
  font-size:12px;
  color:rgba(255,255,255,.8);
}
.side__dot{
  width:8px;height:8px;
  border-radius:50%;
  background:#7df9a0;
  box-shadow:0 0 10px #7df9a0;
  animation:blink 1.8s ease-in-out infinite;
}
@keyframes blink{0%,100%{opacity:1}50%{opacity:.3}}
.main{padding:32px 34px 56px;min-width:0}
.main__head{
  display:flex;
  align-items:flex-start;
  justify-content:space-between;
  gap:18px;
  margin-bottom:26px;
}
.main__title{margin:0 0 6px;font-size:24px;font-weight:700;letter-spacing:-.01em}
.main__hint{font-size:13px;color:var(--ink-dim)}
.main__badge{
  padding:5px 14px;
  font-family:var(--mono);
  font-size:11px;
  letter-spacing:.12em;
  color:var(--ink);
  background:linear-gradient(100deg,rgba(75,227,255,.26),rgba(255,94,196,.26));
  border:1px solid var(--line);
  border-radius:14px;
}
.panel{display:none}
.panel.is-on{display:block}
.tiles{
  display:grid;
  grid-template-columns:repeat(auto-fit,minmax(180px,1fr));
  gap:16px;
  margin-bottom:22px;
}
.tile{
  display:flex;
  flex-direction:column;
  gap:8px;
  padding:20px 18px;
  background:var(--glass);
  border:1px solid var(--line);
  border-radius:14px;
  backdrop-filter:blur(14px);
  box-shadow:inset 0 1px 0 rgba(255,255,255,.18);
}
.tile__label{font-size:12px;letter-spacing:.06em;color:var(--ink-dim)}
.tile__value{font-family:var(--mono);font-size:28px;font-weight:600;line-height:1}
.tile__value em{font-style:normal;font-size:13px;margin-left:3px;color:var(--ink-dim)}
.tile__delta{font-family:var(--mono);font-size:11px;color:var(--c1)}
.chart,.rows{
  padding:20px 22px;
  background:var(--glass);
  border:1px solid var(--line);
  border-radius:16px;
  backdrop-filter:blur(14px);
}
.chart__head{display:flex;align-items:baseline;justify-content:space-between;gap:14px;margin-bottom:16px}
.chart__title{font-size:14px;font-weight:700}
.chart__legend{font-family:var(--mono);font-size:11px;color:var(--ink-dim)}
.spark{width:100%;height:180px;display:block}
.spark__area{fill:url(#areaFill)}
.spark__line{fill:none;stroke:url(#lineGrad);stroke-width:2.5;stroke-linecap:round;stroke-linejoin:round;filter:drop-shadow(0 0 8px rgba(168,107,255,.6))}
.spark__dot{fill:#ff5ec4;filter:drop-shadow(0 0 10px rgba(255,94,196,.9))}
.rows{list-style:none;margin:0;padding:20px 22px;display:flex;flex-direction:column;gap:16px}
.row{display:grid;grid-template-columns:88px minmax(0,1fr) 46px;align-items:center;gap:14px}
.row__name{font-size:13px}
.row__bar{
  height:8px;
  background:rgba(255,255,255,.08);
  border-radius:4px;
  overflow:hidden;
}
.row__bar i{
  display:block;
  height:100%;
  width:0;
  border-radius:4px;
  background:linear-gradient(90deg,var(--c1),var(--c2) 55%,var(--c3));
  box-shadow:0 0 12px rgba(168,107,255,.55);
  transition:width .7s cubic-bezier(.22,1,.36,1);
}
.row__num{font-family:var(--mono);font-size:12px;text-align:right;color:var(--ink-dim)}
@media (max-width:860px){
  .shell{grid-template-columns:1fr}
  .side{flex-direction:row;align-items:center;gap:16px;padding:16px}
  .side__nav{flex-direction:row;flex-wrap:wrap}
  .side__foot{margin-top:0}
  .main{padding:20px 16px 40px}
}`,
        js: `/* 模块切换：面板显隐、数据条重绘与读数更新 */
(function () {
  var items = document.querySelectorAll('.side__item');
  var panels = document.querySelectorAll('.panel');
  var title = document.getElementById('viewTitle');
  var hint = document.getElementById('viewHint');
  var badge = document.getElementById('viewBadge');
  var queueCount = document.getElementById('queueCount');

  var meta = {
    overview: { title: '总览', hint: '最近 24 小时的推理吞吐', badge: '实时' },
    queue: { title: '任务队列', hint: '按剩余量排序的后台作业', badge: '排队中' },
    team: { title: '成员负载', hint: '当前在线成员的算力占用', badge: '6 人' }
  };

  function paintBars(scope) {
    scope.querySelectorAll('.row__bar i').forEach(function (bar) {
      bar.style.width = '0';
      window.requestAnimationFrame(function () {
        bar.style.width = bar.style.getPropertyValue('--w') || '0%';
      });
    });
  }

  items.forEach(function (item) {
    item.addEventListener('click', function () {
      items.forEach(function (i) { i.classList.toggle('is-on', i === item); });
      var key = item.dataset.view;
      panels.forEach(function (panel) {
        panel.classList.toggle('is-on', panel.dataset.view === key);
      });
      var info = meta[key];
      title.textContent = info.title;
      hint.textContent = info.hint;
      badge.textContent = info.badge;
      queueCount.textContent = key === 'queue' ? '4 项待处理' : '共 6 人在线';
      var active = document.querySelector('.panel.is-on');
      if (active) { paintBars(active); }
    });
  });

  var first = document.querySelector('.panel.is-on');
  if (first) { paintBars(first); }
})();`
      }
    },
    {
      id: 'ui_holographic_page_4',
      name: '全息渐变 · 极光套餐',
      description: '渐变定价卡三档并列，推荐档用发光描边与角标突出，月付与年付分段切换实时改写价格与折扣。',
      category: 'page',
      subCategoryId: 'sc_p_pricing',
      tags: ['holographic', 'page', 'pricing', 'spectrum'],
      files: {
        html: `<!DOCTYPE html>
<html lang="zh-CN">
<head>
<meta charset="UTF-8" />
<meta name="viewport" content="width=device-width, initial-scale=1.0" />
<title>极光套餐 · Holographic</title>
<link rel="stylesheet" href="./style.css" />
</head>
<body>
<div class="glow" aria-hidden="true"></div>

<main class="stage">
  <header class="stage__head">
    <h1 class="stage__title">选择你的<b>光谱</b></h1>
    <p class="stage__lead">按调用量计费，随时升级或降档，年付立省两个月。</p>
  </header>

  <div class="seg" id="seg">
    <span class="seg__thumb" id="thumb" aria-hidden="true"></span>
    <button class="seg__item is-on" type="button" data-cycle="month">月付</button>
    <button class="seg__item" type="button" data-cycle="year">年付</button>
  </div>

  <section class="plans">
    <article class="plan">
      <header class="plan__head">
        <span class="plan__name">微光</span>
        <span class="plan__price"><i>¥</i><b id="price-1">0</b><em>/月</em></span>
        <p class="plan__desc">适合刚起步的个人项目与原型验证。</p>
      </header>
      <ul class="plan__list">
        <li>每月 10 万次调用</li>
        <li>3 个并发工作流</li>
        <li>社区支持</li>
      </ul>
      <button class="btn btn--glass" type="button" data-plan="微光">免费开始</button>
    </article>

    <article class="plan plan--hero">
      <span class="plan__flag">推荐</span>
      <header class="plan__head">
        <span class="plan__name">虹彩</span>
        <span class="plan__price"><i>¥</i><b id="price-2">128</b><em>/月</em></span>
        <p class="plan__desc">面向独立开发者的完整能力与优先级队列。</p>
      </header>
      <ul class="plan__list">
        <li>每月 100 万次调用</li>
        <li>32 个并发工作流</li>
        <li>自定义结构输出</li>
        <li>优先技术支持</li>
      </ul>
      <button class="btn btn--fill" type="button" data-plan="虹彩">选择虹彩</button>
    </article>

    <article class="plan">
      <header class="plan__head">
        <span class="plan__name">极光</span>
        <span class="plan__price"><i>¥</i><b id="price-3">468</b><em>/月</em></span>
        <p class="plan__desc">多人协作、私有部署与专属客户成功。</p>
      </header>
      <ul class="plan__list">
        <li>不限调用量</li>
        <li>专属算力配额</li>
        <li>审计与合规报表</li>
      </ul>
      <button class="btn btn--glass" type="button" data-plan="极光">联系销售</button>
    </article>
  </section>

  <p class="tip" id="tip">当前计费周期：月付</p>
</main>

<script src="./script.js"></script>
</body>
</html>`,
        css: `:root{
  --void:#080421;
  --void-2:#140b34;
  --ink:#f4efff;
  --ink-dim:#b0a0de;
  --c1:#4be3ff;
  --c2:#a86bff;
  --c3:#ff5ec4;
  --c4:#ff9f43;
  --glass:rgba(255,255,255,.055);
  --line:rgba(255,255,255,.14);
  --sans:-apple-system,"Segoe UI","PingFang SC","Microsoft YaHei",sans-serif;
  --mono:ui-monospace,"Cascadia Code",Consolas,monospace;
}
*{box-sizing:border-box}
body{
  margin:0;
  min-height:100vh;
  background:
    radial-gradient(880px 520px at 50% -12%,rgba(168,107,255,.26),transparent 62%),
    radial-gradient(700px 420px at 10% 100%,rgba(75,227,255,.18),transparent 60%),
    linear-gradient(180deg,var(--void) 0%,var(--void-2) 100%);
  color:var(--ink);
  font-family:var(--sans);
  -webkit-font-smoothing:antialiased;
}
.glow{
  position:fixed;
  left:50%;top:-220px;
  width:760px;height:760px;
  margin-left:-380px;
  border-radius:50%;
  background:radial-gradient(circle,rgba(255,94,196,.26),rgba(75,227,255,.12) 46%,transparent 70%);
  filter:blur(10px);
  pointer-events:none;
}
.stage{position:relative;max-width:1120px;margin:0 auto;padding:72px 32px 88px}
.stage__head{text-align:center;margin-bottom:30px}
.stage__title{margin:0 0 12px;font-size:38px;font-weight:700;letter-spacing:-.01em}
.stage__title b{
  font-weight:700;
  background:linear-gradient(100deg,var(--c1),var(--c2) 48%,var(--c3));
  -webkit-background-clip:text;
  background-clip:text;
  color:transparent;
}
.stage__lead{margin:0;font-size:14px;color:var(--ink-dim)}
.seg{
  position:relative;
  display:grid;
  grid-template-columns:repeat(2,1fr);
  width:260px;
  margin:0 auto 42px;
  padding:4px;
  background:rgba(255,255,255,.06);
  border:1px solid var(--line);
  border-radius:22px;
  backdrop-filter:blur(12px);
}
.seg__thumb{
  position:absolute;
  top:4px;bottom:4px;left:4px;
  width:calc((100% - 8px) / 2);
  border-radius:18px;
  background:linear-gradient(100deg,var(--c1),var(--c2));
  box-shadow:0 0 22px rgba(168,107,255,.5);
  transition:transform .24s ease;
}
.seg__item{
  position:relative;
  z-index:1;
  height:38px;
  font-family:inherit;
  font-size:14px;
  color:var(--ink-dim);
  background:transparent;
  border:0;
  cursor:pointer;
  transition:color .18s ease;
}
.seg__item.is-on{color:#0a0522;font-weight:600}
.plans{
  display:grid;
  grid-template-columns:repeat(3,minmax(0,1fr));
  gap:20px;
  align-items:start;
}
.plan{
  position:relative;
  display:flex;
  flex-direction:column;
  padding:28px 26px 26px;
  background:var(--glass);
  border:1px solid var(--line);
  border-radius:20px;
  backdrop-filter:blur(14px);
  box-shadow:inset 0 1px 0 rgba(255,255,255,.18);
  transition:transform .2s ease,box-shadow .2s ease;
}
.plan:hover{transform:translateY(-4px)}
.plan--hero{
  border-color:transparent;
  background:
    linear-gradient(rgba(20,11,52,.72),rgba(20,11,52,.72)) padding-box,
    linear-gradient(120deg,var(--c1),var(--c2) 42%,var(--c3) 74%,var(--c4)) border-box;
  border:1px solid transparent;
  box-shadow:0 0 42px rgba(168,107,255,.34),inset 0 1px 0 rgba(255,255,255,.24);
}
.plan__flag{
  position:absolute;
  top:-11px;left:26px;
  padding:4px 14px;
  font-size:11px;
  letter-spacing:.12em;
  color:#0a0522;
  background:linear-gradient(100deg,var(--c1),var(--c3));
  border-radius:12px;
  box-shadow:0 0 18px rgba(255,94,196,.5);
}
.plan__head{display:flex;flex-direction:column;gap:10px;padding-bottom:22px;border-bottom:1px solid var(--line)}
.plan__name{font-size:13px;font-weight:700;letter-spacing:.14em;color:var(--ink-dim)}
.plan__price{display:flex;align-items:baseline;gap:3px}
.plan__price i{font-style:normal;font-family:var(--mono);font-size:16px;color:var(--ink-dim)}
.plan__price b{font-family:var(--mono);font-size:38px;font-weight:600;line-height:1}
.plan__price em{font-style:normal;font-size:13px;color:var(--ink-dim)}
.plan__desc{margin:0;font-size:13px;line-height:1.7;color:var(--ink-dim)}
.plan__list{
  flex:1;
  list-style:none;
  margin:22px 0 26px;
  padding:0;
  display:flex;
  flex-direction:column;
  gap:12px;
}
.plan__list li{position:relative;padding-left:24px;font-size:13px;color:var(--ink-dim)}
.plan__list li::before{
  content:"";
  position:absolute;
  left:0;top:5px;
  width:12px;height:12px;
  border-radius:50%;
  background:linear-gradient(140deg,var(--c1),var(--c3));
  box-shadow:0 0 10px rgba(75,227,255,.6);
}
.btn{
  width:100%;
  padding:12px 20px;
  font-family:inherit;
  font-size:14px;
  font-weight:600;
  color:var(--ink);
  background:transparent;
  border:1px solid var(--line);
  border-radius:24px;
  cursor:pointer;
  transition:transform .12s ease,filter .18s ease,box-shadow .18s ease,background .18s ease;
}
.btn:active{transform:translateY(1px)}
.btn--glass:hover{background:rgba(255,255,255,.1)}
.btn--fill{
  color:#0a0522;
  background:linear-gradient(100deg,var(--c1),var(--c2) 48%,var(--c3));
  border-color:transparent;
  box-shadow:0 0 26px rgba(168,107,255,.45);
}
.btn--fill:hover{filter:brightness(1.08)}
.plan.is-picked{box-shadow:0 0 0 1px rgba(255,255,255,.5),0 0 44px rgba(75,227,255,.34)}
.tip{
  margin:40px 0 0;
  text-align:center;
  font-family:var(--mono);
  font-size:13px;
  letter-spacing:.1em;
  color:var(--ink-dim);
}
@media (max-width:900px){
  .plans{grid-template-columns:minmax(0,1fr);max-width:420px;margin:0 auto}
  .stage{padding:48px 18px 64px}
  .stage__title{font-size:30px}
}`,
        js: `/* 计费周期切换与方案选择 */
(function () {
  var items = document.querySelectorAll('.seg__item');
  var thumb = document.getElementById('thumb');
  var tip = document.getElementById('tip');
  var prices = { '1': { month: 0, year: 0 }, '2': { month: 128, year: 106 }, '3': { month: 468, year: 390 } };

  function render(cycle) {
    Object.keys(prices).forEach(function (key) {
      var el = document.getElementById('price-' + key);
      if (el) { el.textContent = prices[key][cycle]; }
    });
    tip.textContent = cycle === 'year' ? '当前计费周期：年付（已折算到每月）' : '当前计费周期：月付';
  }

  items.forEach(function (item, index) {
    item.addEventListener('click', function () {
      items.forEach(function (i) { i.classList.toggle('is-on', i === item); });
      thumb.style.transform = 'translateX(' + index * 100 + '%)';
      render(item.dataset.cycle);
    });
  });

  document.querySelectorAll('.plan .btn').forEach(function (btn) {
    btn.addEventListener('click', function () {
      var plan = btn.closest('.plan');
      if (!plan) { return; }
      document.querySelectorAll('.plan').forEach(function (p) { p.classList.remove('is-picked'); });
      plan.classList.add('is-picked');
      tip.textContent = '已选择：' + (btn.dataset.plan || '') + ' 套餐';
    });
  });

  render('month');
})();`
      }
    },
    {
      id: 'ui_holographic_card_1',
      name: '全息渐变 · 棱镜封面卡',
      description: '多色 linear-gradient 封面加玻璃质感标签的展示卡，点击封面可轮换封面配色并收藏。',
      category: 'card',
      subCategoryId: 'sc_c_display',
      tags: ['holographic', 'card', 'cover', 'prism'],
      files: {
        html: `<!DOCTYPE html>
<html lang="zh-CN">
<head>
<meta charset="UTF-8" />
<meta name="viewport" content="width=device-width, initial-scale=1.0" />
<title>棱镜封面卡 · Holographic</title>
<link rel="stylesheet" href="./style.css" />
</head>
<body>
<main class="stage">
  <article class="card">
    <div class="card__cover" id="cover">
      <span class="card__sheen" aria-hidden="true"></span>
      <span class="card__tag">NEW</span>
      <span class="card__idx" id="idx">01</span>
    </div>
    <div class="card__body">
      <h2 class="card__title">棱镜封面系统</h2>
      <p class="card__text">
        为作品集准备的一组全息渐变封面，点击封面可以轮换配色，玻璃标签始终保持在可读的位置。
      </p>
      <div class="card__meta">
        <span>UI 素材</span>
        <span>2026</span>
      </div>
      <button class="card__btn" type="button" id="like">☆ 收藏</button>
    </div>
  </article>

  <p class="tip" id="tip">点击封面可切换渐变配色</p>
</main>

<script src="./script.js"></script>
</body>
</html>`,
        css: `:root{
  --void:#080421;
  --void-2:#140b34;
  --ink:#f4efff;
  --ink-dim:#b0a0de;
  --c1:#4be3ff;
  --c2:#a86bff;
  --c3:#ff5ec4;
  --c4:#ff9f43;
  --glass:rgba(255,255,255,.055);
  --line:rgba(255,255,255,.16);
  --sans:-apple-system,"Segoe UI","PingFang SC","Microsoft YaHei",sans-serif;
  --mono:ui-monospace,"Cascadia Code",Consolas,monospace;
}
*{box-sizing:border-box}
body{
  margin:0;
  min-height:100vh;
  display:grid;
  place-items:center;
  gap:20px;
  padding:44px 16px;
  background:
    radial-gradient(700px 440px at 20% -8%,rgba(75,227,255,.22),transparent 62%),
    radial-gradient(640px 420px at 88% 100%,rgba(255,94,196,.2),transparent 60%),
    linear-gradient(170deg,var(--void),var(--void-2));
  color:var(--ink);
  font-family:var(--sans);
  -webkit-font-smoothing:antialiased;
}
.stage{display:grid;gap:18px;justify-items:center;width:min(400px,100%)}
.card{
  width:100%;
  overflow:hidden;
  background:var(--glass);
  border:1px solid var(--line);
  border-radius:20px;
  backdrop-filter:blur(14px);
  box-shadow:0 24px 60px rgba(0,0,0,.45),inset 0 1px 0 rgba(255,255,255,.2);
}
.card__cover{
  position:relative;
  height:190px;
  cursor:pointer;
  background:
    radial-gradient(80% 70% at 20% 20%,rgba(255,255,255,.3),transparent 58%),
    linear-gradient(120deg,var(--c1) 0%,var(--c2) 42%,var(--c3) 74%,var(--c4) 100%);
  background-size:220% 220%;
  animation:flow 10s ease-in-out infinite;
}
@keyframes flow{0%,100%{background-position:0% 30%}50%{background-position:100% 70%}}
.card__sheen{
  position:absolute;
  inset:0;
  background:linear-gradient(120deg,transparent 38%,rgba(255,255,255,.22) 48%,transparent 58%);
  transform:translateX(-70%);
  transition:transform .7s ease;
  pointer-events:none;
}
.card__cover:hover .card__sheen{transform:translateX(70%)}
.card__tag{
  position:absolute;
  left:16px;top:16px;
  padding:4px 12px;
  font-family:var(--mono);
  font-size:11px;
  letter-spacing:.18em;
  color:var(--ink);
  background:rgba(8,4,33,.34);
  border:1px solid rgba(255,255,255,.3);
  border-radius:12px;
  backdrop-filter:blur(10px);
}
.card__idx{
  position:absolute;
  right:16px;top:16px;
  font-family:var(--mono);
  font-size:11px;
  letter-spacing:.14em;
  color:rgba(255,255,255,.82);
}
.card__body{padding:20px 22px 22px}
.card__title{margin:0 0 10px;font-size:20px;font-weight:700;letter-spacing:-.01em}
.card__text{margin:0;font-size:13px;line-height:1.85;color:var(--ink-dim)}
.card__meta{
  display:flex;
  gap:18px;
  margin:18px 0;
  padding-top:14px;
  border-top:1px solid var(--line);
  font-family:var(--mono);
  font-size:11px;
  color:var(--ink-dim);
}
.card__btn{
  width:100%;
  padding:11px 18px;
  font-family:inherit;
  font-size:13px;
  font-weight:600;
  color:var(--ink);
  background:rgba(255,255,255,.07);
  border:1px solid var(--line);
  border-radius:20px;
  cursor:pointer;
  transition:background .16s ease,box-shadow .16s ease;
}
.card__btn:hover{background:rgba(255,255,255,.12)}
.card__btn.is-on{
  color:#0a0522;
  background:linear-gradient(100deg,var(--c1),var(--c3));
  border-color:transparent;
  box-shadow:0 0 22px rgba(255,94,196,.45);
}
.tip{margin:0;font-family:var(--mono);font-size:12px;letter-spacing:.08em;color:var(--ink-dim)}`,
        js: `/* 封面配色轮换与收藏切换 */
(function () {
  var cover = document.getElementById('cover');
  var idx = document.getElementById('idx');
  var like = document.getElementById('like');
  var tip = document.getElementById('tip');
  var palettes = [
    ['#4be3ff', '#a86bff', '#ff5ec4', '#ff9f43'],
    ['#7df9a0', '#4be3ff', '#a86bff', '#ff5ec4'],
    ['#ff9f43', '#ff5ec4', '#a86bff', '#4be3ff'],
    ['#ff5ec4', '#ff9f43', '#4be3ff', '#a86bff']
  ];
  var index = 0;

  cover.addEventListener('click', function () {
    index = (index + 1) % palettes.length;
    var set = palettes[index];
    cover.style.setProperty('--c1', set[0]);
    cover.style.setProperty('--c2', set[1]);
    cover.style.setProperty('--c3', set[2]);
    cover.style.setProperty('--c4', set[3]);
    idx.textContent = '0' + (index + 1);
    tip.textContent = '已切换到第 ' + (index + 1) + ' 组渐变配色';
  });

  like.addEventListener('click', function () {
    var on = like.classList.toggle('is-on');
    like.textContent = on ? '★ 已收藏' : '☆ 收藏';
    tip.textContent = on ? '已加入收藏' : '已取消收藏';
  });
})();`
      }
    },
    {
      id: 'ui_holographic_card_2',
      name: '全息渐变 · 彩虹进度环',
      description: 'SVG 彩虹渐变描边的进度环数据卡，环内数值与下方三项指标联动更新。',
      category: 'card',
      subCategoryId: 'sc_c_data',
      tags: ['holographic', 'card', 'metric', 'ring'],
      files: {
        html: `<!DOCTYPE html>
<html lang="zh-CN">
<head>
<meta charset="UTF-8" />
<meta name="viewport" content="width=device-width, initial-scale=1.0" />
<title>彩虹进度环 · Holographic</title>
<link rel="stylesheet" href="./style.css" />
</head>
<body>
<main class="stage">
  <article class="card">
    <header class="card__head">
      <div>
        <span class="card__label">模型吞吐占用</span>
        <strong class="card__value" id="value">72<em>%</em></strong>
      </div>
      <span class="card__delta" id="delta">▲ 12.4%</span>
    </header>

    <div class="ring">
      <svg class="ring__svg" viewBox="0 0 140 140" aria-label="吞吐占用进度环">
        <defs>
          <linearGradient id="ringGrad" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" stop-color="#4be3ff" />
            <stop offset="35%" stop-color="#a86bff" />
            <stop offset="70%" stop-color="#ff5ec4" />
            <stop offset="100%" stop-color="#ff9f43" />
          </linearGradient>
        </defs>
        <circle class="ring__track" cx="70" cy="70" r="58" />
        <circle class="ring__bar" id="bar" cx="70" cy="70" r="58" transform="rotate(-90 70 70)" />
      </svg>
      <div class="ring__core">
        <strong id="ringValue">72</strong>
        <span>占用率</span>
      </div>
    </div>

    <ul class="card__stats">
      <li><span>排队请求</span><strong id="q">1,284</strong></li>
      <li><span>平均等待</span><strong id="w">38 ms</strong></li>
      <li><span>峰值节点</span><strong id="p">cn-07</strong></li>
    </ul>

    <button class="card__btn" type="button" id="sample">模拟采样</button>
  </article>
</main>

<script src="./script.js"></script>
</body>
</html>`,
        css: `:root{
  --void:#080421;
  --void-2:#140b34;
  --ink:#f4efff;
  --ink-dim:#b0a0de;
  --c1:#4be3ff;
  --c2:#a86bff;
  --c3:#ff5ec4;
  --c4:#ff9f43;
  --glass:rgba(255,255,255,.055);
  --line:rgba(255,255,255,.16);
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
    radial-gradient(680px 420px at 24% -8%,rgba(168,107,255,.24),transparent 62%),
    radial-gradient(620px 400px at 88% 104%,rgba(75,227,255,.18),transparent 60%),
    linear-gradient(170deg,var(--void),var(--void-2));
  color:var(--ink);
  font-family:var(--sans);
  -webkit-font-smoothing:antialiased;
}
.stage{width:min(380px,100%)}
.card{
  padding:26px 24px 24px;
  background:var(--glass);
  border:1px solid var(--line);
  border-radius:20px;
  backdrop-filter:blur(14px);
  box-shadow:0 24px 60px rgba(0,0,0,.45),inset 0 1px 0 rgba(255,255,255,.2);
}
.card__head{display:flex;align-items:flex-start;justify-content:space-between;gap:16px}
.card__label{display:block;font-size:12px;letter-spacing:.08em;color:var(--ink-dim)}
.card__value{
  display:block;
  margin-top:8px;
  font-family:var(--mono);
  font-size:34px;
  font-weight:600;
  line-height:1;
  background:linear-gradient(100deg,var(--c1),var(--c3));
  -webkit-background-clip:text;
  background-clip:text;
  color:transparent;
}
.card__value em{font-style:normal;font-size:14px;margin-left:3px}
.card__delta{
  padding:4px 11px;
  font-family:var(--mono);
  font-size:11px;
  color:var(--c1);
  background:rgba(75,227,255,.1);
  border:1px solid rgba(75,227,255,.34);
  border-radius:12px;
}
.ring{position:relative;display:grid;place-items:center;margin:24px 0 20px}
.ring__svg{width:190px;height:190px;display:block}
.ring__track{fill:none;stroke:rgba(255,255,255,.1);stroke-width:10}
.ring__bar{
  fill:none;
  stroke:url(#ringGrad);
  stroke-width:10;
  stroke-linecap:round;
  filter:drop-shadow(0 0 8px rgba(168,107,255,.6));
  transition:stroke-dashoffset .7s cubic-bezier(.22,1,.36,1);
}
.ring__core{position:absolute;display:flex;flex-direction:column;align-items:center;gap:4px}
.ring__core strong{
  font-family:var(--mono);
  font-size:38px;
  font-weight:600;
  line-height:1;
  background:linear-gradient(120deg,var(--c1),var(--c2) 50%,var(--c3));
  -webkit-background-clip:text;
  background-clip:text;
  color:transparent;
}
.ring__core span{font-size:11px;letter-spacing:.12em;color:var(--ink-dim)}
.card__stats{
  list-style:none;
  margin:0 0 20px;
  padding:16px 0 0;
  border-top:1px solid var(--line);
  display:grid;
  grid-template-columns:repeat(3,1fr);
  gap:10px;
}
.card__stats li{display:flex;flex-direction:column;gap:6px}
.card__stats span{font-size:11px;color:var(--ink-dim)}
.card__stats strong{font-family:var(--mono);font-size:15px;font-weight:600}
.card__btn{
  width:100%;
  padding:11px 18px;
  font-family:inherit;
  font-size:13px;
  font-weight:600;
  color:var(--ink);
  background:linear-gradient(100deg,rgba(75,227,255,.18),rgba(255,94,196,.18));
  border:1px solid var(--line);
  border-radius:20px;
  cursor:pointer;
  transition:box-shadow .16s ease,filter .16s ease;
}
.card__btn:hover{box-shadow:0 0 22px rgba(168,107,255,.4);filter:brightness(1.08)}
.card__btn:active{transform:translateY(1px)}`,
        js: `/* 进度环采样：数值、环长与指标联动 */
(function () {
  var bar = document.getElementById('bar');
  var ringValue = document.getElementById('ringValue');
  var value = document.getElementById('value');
  var delta = document.getElementById('delta');
  var q = document.getElementById('q');
  var w = document.getElementById('w');
  var p = document.getElementById('p');
  var btn = document.getElementById('sample');
  var circumference = 2 * Math.PI * 58;
  var level = 72;

  bar.style.strokeDasharray = circumference.toFixed(2);

  function render(next) {
    level = next;
    var offset = circumference * (1 - level / 100);
    bar.style.strokeDashoffset = offset.toFixed(2);
    ringValue.textContent = level;
    value.innerHTML = level + '<em>%</em>';
    delta.textContent = level >= 70 ? '▲ 高于阈值' : '▼ 低于阈值';
    delta.style.color = level >= 70 ? 'var(--c3)' : 'var(--c1)';
    q.textContent = (900 + level * 40).toLocaleString('en-US');
    w.textContent = (20 + Math.round(level * 0.26)) + ' ms';
    p.textContent = 'cn-0' + (1 + level % 8);
  }

  btn.addEventListener('click', function () {
    var next = level + 6;
    if (next > 96) { next = 28; }
    render(next);
  });

  render(level);
})();`
      }
    },
    {
      id: 'ui_holographic_card_3',
      name: '全息渐变 · 虹彩会员证',
      description: 'conic-gradient 虹彩卡面配金属光泽扫过效果，显示卡号、等级与有效期，可隐藏卡号并切换等级。',
      category: 'card',
      subCategoryId: 'sc_c_member',
      tags: ['holographic', 'card', 'member', 'iridescent'],
      files: {
        html: `<!DOCTYPE html>
<html lang="zh-CN">
<head>
<meta charset="UTF-8" />
<meta name="viewport" content="width=device-width, initial-scale=1.0" />
<title>虹彩会员证 · Holographic</title>
<link rel="stylesheet" href="./style.css" />
</head>
<body>
<main class="stage">
  <article class="vip" id="vip">
    <span class="vip__sheen" aria-hidden="true"></span>
    <span class="vip__holo" aria-hidden="true"></span>

    <header class="vip__head">
      <span class="vip__brand">PRISM CLUB</span>
      <span class="vip__tier" id="tier">铂金</span>
    </header>

    <div class="vip__chip" aria-hidden="true">
      <span></span><span></span><span></span><span></span>
    </div>

    <strong class="vip__number" id="number">5318 4470 9926 1183</strong>

    <footer class="vip__foot">
      <span class="vip__holder">周砚 / ZHOU YAN</span>
      <span class="vip__exp">VALID 2026.12 — 2027.12</span>
    </footer>

    <span class="vip__seal" aria-hidden="true">
      <svg viewBox="0 0 64 64">
        <circle cx="32" cy="32" r="27" />
        <circle class="vip__seal-inner" cx="32" cy="32" r="19" />
        <path class="vip__seal-mark" d="M21 33l7 7 15-16" />
      </svg>
    </span>
  </article>

  <div class="ops">
    <button class="ops__btn" type="button" id="toggle">隐藏卡号</button>
    <button class="ops__btn" type="button" id="cycle">切换等级</button>
  </div>

  <p class="tip" id="tip">点击卡号可直接切换显示状态</p>
</main>

<script src="./script.js"></script>
</body>
</html>`,
        css: `:root{
  --void:#080421;
  --void-2:#140b34;
  --ink:#f4efff;
  --ink-dim:#b0a0de;
  --c1:#4be3ff;
  --c2:#a86bff;
  --c3:#ff5ec4;
  --c4:#ff9f43;
  --sans:-apple-system,"Segoe UI","PingFang SC","Microsoft YaHei",sans-serif;
  --mono:ui-monospace,"Cascadia Code",Consolas,monospace;
}
*{box-sizing:border-box}
body{
  margin:0;
  min-height:100vh;
  display:grid;
  place-items:center;
  gap:18px;
  padding:44px 16px;
  background:
    radial-gradient(720px 440px at 18% -8%,rgba(255,94,196,.22),transparent 62%),
    radial-gradient(640px 400px at 86% 104%,rgba(75,227,255,.2),transparent 60%),
    linear-gradient(170deg,var(--void),var(--void-2));
  color:var(--ink);
  font-family:var(--sans);
  -webkit-font-smoothing:antialiased;
}
.stage{display:grid;gap:16px;justify-items:center;width:min(400px,100%)}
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
    radial-gradient(120% 90% at 80% 0%,rgba(255,255,255,.24),transparent 58%),
    linear-gradient(140deg,#2a1152 0%,#150a33 46%,#241041 100%);
  border:1px solid rgba(255,255,255,.22);
  border-radius:18px;
  box-shadow:0 0 46px rgba(168,107,255,.34),0 26px 60px rgba(0,0,0,.55),inset 0 1px 0 rgba(255,255,255,.24);
}
.vip__holo{
  position:absolute;
  inset:-40%;
  background:conic-gradient(from 0deg,var(--c1),var(--c2) 25%,var(--c3) 50%,var(--c4) 75%,var(--c1));
  opacity:.38;
  filter:blur(26px);
  animation:spin 14s linear infinite;
  pointer-events:none;
}
@keyframes spin{to{transform:rotate(360deg)}}
.vip__sheen{
  position:absolute;
  inset:0;
  background:linear-gradient(115deg,transparent 36%,rgba(255,255,255,.26) 48%,rgba(255,214,240,.12) 54%,transparent 62%);
  transform:translateX(-65%);
  transition:transform .75s ease;
  pointer-events:none;
}
.vip:hover .vip__sheen{transform:translateX(65%)}
.vip__head{position:relative;display:flex;align-items:center;justify-content:space-between;gap:12px}
.vip__brand{
  font-size:14px;
  font-weight:700;
  letter-spacing:.24em;
  color:#fff;
  text-shadow:0 2px 12px rgba(0,0,0,.6);
}
.vip__tier{
  padding:4px 13px;
  font-size:11px;
  letter-spacing:.2em;
  color:#120a2e;
  background:linear-gradient(100deg,var(--c1),var(--c3));
  border-radius:12px;
  box-shadow:0 0 16px rgba(255,94,196,.55);
}
.vip__chip{
  position:relative;
  width:46px;height:34px;
  display:grid;
  grid-template-columns:1fr 1fr;
  gap:2px;
  padding:4px;
  border-radius:6px;
  background:linear-gradient(135deg,#f7e2b0,#c9a25a);
}
.vip__chip span{background:rgba(18,10,46,.55);border-radius:1px}
.vip__number{
  position:relative;
  font-family:var(--mono);
  font-size:19px;
  font-weight:600;
  letter-spacing:.12em;
  color:#fff;
  text-shadow:0 2px 10px rgba(0,0,0,.6);
  cursor:pointer;
}
.vip__number.is-masked{letter-spacing:.28em;color:#d9c7ff}
.vip__foot{position:relative;display:flex;flex-direction:column;gap:6px;padding-right:56px}
.vip__holder{font-family:var(--mono);font-size:11px;letter-spacing:.08em;color:rgba(255,255,255,.9)}
.vip__exp{font-family:var(--mono);font-size:10px;letter-spacing:.1em;color:rgba(255,255,255,.58)}
.vip__seal{position:absolute;right:22px;bottom:24px;width:42px;opacity:.92}
.vip__seal svg{width:100%;display:block}
.vip__seal circle{fill:none;stroke:#fff;stroke-width:2;opacity:.7}
.vip__seal-inner{stroke:var(--c1)!important;stroke-width:1.4!important;opacity:.9!important}
.vip__seal-mark{fill:none;stroke:var(--c3);stroke-width:3;stroke-linecap:round;stroke-linejoin:round}
.ops{display:flex;gap:10px}
.ops__btn{
  padding:9px 18px;
  font-family:inherit;
  font-size:13px;
  color:var(--ink);
  background:rgba(255,255,255,.07);
  border:1px solid rgba(255,255,255,.18);
  border-radius:18px;
  cursor:pointer;
  backdrop-filter:blur(10px);
  transition:background .16s ease,box-shadow .16s ease;
}
.ops__btn:hover{background:rgba(255,255,255,.14);box-shadow:0 0 18px rgba(168,107,255,.4)}
.tip{margin:0;font-family:var(--mono);font-size:12px;letter-spacing:.08em;color:var(--ink-dim)}`,
        js: `/* 会员证：卡号显示切换与等级轮换 */
(function () {
  var number = document.getElementById('number');
  var tier = document.getElementById('tier');
  var toggle = document.getElementById('toggle');
  var cycle = document.getElementById('cycle');
  var tip = document.getElementById('tip');
  var raw = number.textContent;
  var hidden = false;
  var tiers = ['青铜', '白银', '黄金', '铂金', '虹彩'];
  var index = 3;

  function toggleNumber() {
    hidden = !hidden;
    if (hidden) {
      number.textContent = '**** **** **** ' + raw.slice(-4);
      number.classList.add('is-masked');
      toggle.textContent = '显示卡号';
      tip.textContent = '卡号已隐藏';
    } else {
      number.textContent = raw;
      number.classList.remove('is-masked');
      toggle.textContent = '隐藏卡号';
      tip.textContent = '卡号已显示';
    }
  }

  number.addEventListener('click', toggleNumber);
  toggle.addEventListener('click', toggleNumber);

  cycle.addEventListener('click', function () {
    index = (index + 1) % tiers.length;
    tier.textContent = tiers[index];
    tip.textContent = '当前等级：' + tiers[index];
  });
})();`
      }
    },
    {
      id: 'ui_holographic_button_1',
      name: '全息渐变 · 主按钮组',
      description: '渐变填充、玻璃描边、外发光与禁用四态主按钮组，点击后在底部提示条回显触发结果。',
      category: 'button',
      subCategoryId: 'sc_b_primary',
      tags: ['holographic', 'button', 'primary', 'gradient'],
      files: {
        html: `<!DOCTYPE html>
<html lang="zh-CN">
<head>
<meta charset="UTF-8" />
<meta name="viewport" content="width=device-width, initial-scale=1.0" />
<title>主按钮组 · Holographic</title>
<link rel="stylesheet" href="./style.css" />
</head>
<body>
<main class="stage">
  <header class="stage__head">
    <h1>主按钮组</h1>
    <p>四种状态：渐变填充、玻璃描边、外发光、禁用。</p>
  </header>

  <div class="row">
    <button class="btn btn--fill" type="button" data-state="渐变填充">开始推理</button>
    <button class="btn btn--glass" type="button" data-state="玻璃描边">查看文档</button>
    <button class="btn btn--glow" type="button" data-state="外发光">生成密钥</button>
    <button class="btn btn--fill" type="button" data-state="渐变填充" disabled>升级套餐</button>
  </div>

  <div class="row row--stack">
    <button class="btn btn--glass btn--wide" type="button" id="wide">进入控制台</button>
  </div>

  <p class="tip" id="tip">等待操作</p>
</main>

<script src="./script.js"></script>
</body>
</html>`,
        css: `:root{
  --void:#080421;
  --void-2:#140b34;
  --ink:#f4efff;
  --ink-dim:#b0a0de;
  --c1:#4be3ff;
  --c2:#a86bff;
  --c3:#ff5ec4;
  --c4:#ff9f43;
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
    radial-gradient(720px 440px at 50% -10%,rgba(168,107,255,.26),transparent 62%),
    radial-gradient(620px 400px at 12% 104%,rgba(75,227,255,.18),transparent 60%),
    linear-gradient(170deg,var(--void),var(--void-2));
  color:var(--ink);
  font-family:var(--sans);
  -webkit-font-smoothing:antialiased;
}
.stage{width:min(680px,100%)}
.stage__head{text-align:center;margin-bottom:34px}
.stage__head h1{
  margin:0 0 12px;
  font-size:26px;
  font-weight:700;
  letter-spacing:-.01em;
  background:linear-gradient(100deg,var(--c1),var(--c2) 50%,var(--c3));
  -webkit-background-clip:text;
  background-clip:text;
  color:transparent;
}
.stage__head p{margin:0;font-size:13px;color:var(--ink-dim)}
.row{display:flex;flex-wrap:wrap;gap:14px;justify-content:center;margin-bottom:20px}
.row--stack{margin-top:6px}
.btn{
  position:relative;
  padding:12px 26px;
  font-family:inherit;
  font-size:14px;
  font-weight:600;
  color:var(--ink);
  background:rgba(255,255,255,.06);
  border:1px solid rgba(255,255,255,.18);
  border-radius:24px;
  cursor:pointer;
  backdrop-filter:blur(10px);
  transition:transform .12s ease,filter .18s ease,box-shadow .18s ease,background .18s ease;
}
.btn:active:not(:disabled){transform:translateY(1px)}
.btn--fill{
  color:#080421;
  background:linear-gradient(100deg,var(--c1),var(--c2) 48%,var(--c3));
  background-size:200% 200%;
  border-color:transparent;
  box-shadow:0 0 24px rgba(168,107,255,.42);
  animation:flow 8s ease-in-out infinite;
}
@keyframes flow{0%,100%{background-position:0% 50%}50%{background-position:100% 50%}}
.btn--fill:hover:not(:disabled){filter:brightness(1.08)}
.btn--glass:hover:not(:disabled){background:rgba(255,255,255,.12);box-shadow:0 0 20px rgba(75,227,255,.35)}
.btn--glow{
  color:var(--ink);
  border-color:transparent;
  box-shadow:0 0 0 1px rgba(255,255,255,.22),0 0 26px rgba(255,94,196,.5);
}
.btn--glow:hover:not(:disabled){box-shadow:0 0 0 1px rgba(255,255,255,.4),0 0 38px rgba(255,94,196,.75)}
.btn--wide{min-width:280px}
.btn:disabled{
  color:rgba(180,168,216,.5);
  background:rgba(255,255,255,.04);
  border-color:rgba(255,255,255,.1);
  box-shadow:none;
  cursor:not-allowed;
  filter:none;
}
.tip{
  margin:28px 0 0;
  padding:12px 18px;
  text-align:center;
  font-family:var(--mono);
  font-size:12px;
  letter-spacing:.1em;
  color:var(--ink-dim);
  border:1px dashed rgba(255,255,255,.2);
  border-radius:14px;
  background:rgba(255,255,255,.04);
}`,
        js: `/* 主按钮组：点击反馈回显 */
(function () {
  var tip = document.getElementById('tip');
  var wide = document.getElementById('wide');

  document.querySelectorAll('.btn').forEach(function (btn) {
    if (btn.disabled) { return; }
    btn.addEventListener('click', function () {
      tip.textContent = '已触发：' + (btn.dataset.state || '按钮') + ' — ' + btn.textContent.trim();
      tip.style.color = 'var(--c1)';
    });
  });

  wide.addEventListener('click', function () {
    wide.textContent = '正在跳转…';
    setTimeout(function () { wide.textContent = '进入控制台'; }, 1200);
  });
})();`
      }
    },
    {
      id: 'ui_holographic_button_2',
      name: '全息渐变 · 光晕图标键',
      description: '圆形渐变描边与渐变填充两种图标按钮，SVG 图标带彩色光晕，支持选中与收藏态。',
      category: 'button',
      subCategoryId: 'sc_b_icon',
      tags: ['holographic', 'button', 'icon', 'halo'],
      files: {
        html: `<!DOCTYPE html>
<html lang="zh-CN">
<head>
<meta charset="UTF-8" />
<meta name="viewport" content="width=device-width, initial-scale=1.0" />
<title>光晕图标键 · Holographic</title>
<link rel="stylesheet" href="./style.css" />
</head>
<body>
<main class="stage">
  <header class="stage__head">
    <h1>ICON ORBIT</h1>
    <p>56 × 56 圆形按钮，描边款与填充款各一组，图标均为内联 SVG。</p>
  </header>

  <div class="orbit">
    <button class="ico ico--line is-on" type="button" aria-label="开始" data-label="开始">
      <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M8 5 19 12 8 19z" /></svg>
    </button>
    <button class="ico ico--line" type="button" aria-label="暂停" data-label="暂停">
      <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M8 5h3v14H8zM13 5h3v14h-3z" /></svg>
    </button>
    <button class="ico ico--fill" type="button" aria-label="收藏" data-label="收藏" id="fav">
      <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 20s-7-4.4-7-9a4 4 0 0 1 7-2.6A4 4 0 0 1 19 11c0 4.6-7 9-7 9z" /></svg>
    </button>
    <button class="ico ico--fill" type="button" aria-label="分享" data-label="分享">
      <svg class="ico__stroke" viewBox="0 0 24 24" aria-hidden="true"><path d="M12 16V4" /><path d="m8 8 4-4 4 4" /><path d="M5 14v5h14v-5" /></svg>
    </button>
    <button class="ico ico--line" type="button" aria-label="刷新" data-label="刷新">
      <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M20 12a8 8 0 1 1-2.3-5.6" /><path d="M20 4v5h-5" /></svg>
    </button>
    <button class="ico ico--line" type="button" aria-label="设置" data-label="设置">
      <svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="12" r="3" /><path d="M12 2v3M12 19v3M2 12h3M19 12h3" /></svg>
    </button>
    <button class="ico ico--line" type="button" aria-label="锁定" data-label="锁定" disabled>
      <svg viewBox="0 0 24 24" aria-hidden="true"><rect x="5" y="10" width="14" height="10" rx="2" /><path d="M8 10V7a4 4 0 0 1 8 0v3" /></svg>
    </button>
  </div>

  <p class="tip" id="tip">当前状态：开始</p>
</main>

<script src="./script.js"></script>
</body>
</html>`,
        css: `:root{
  --void:#080421;
  --void-2:#140b34;
  --ink:#f4efff;
  --ink-dim:#b0a0de;
  --c1:#4be3ff;
  --c2:#a86bff;
  --c3:#ff5ec4;
  --c4:#ff9f43;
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
    radial-gradient(760px 460px at 74% -10%,rgba(255,94,196,.22),transparent 62%),
    radial-gradient(660px 420px at 14% 102%,rgba(75,227,255,.2),transparent 60%),
    linear-gradient(170deg,var(--void),var(--void-2));
  color:var(--ink);
  font-family:var(--sans);
  -webkit-font-smoothing:antialiased;
}
.stage{width:min(620px,100%)}
.stage__head{text-align:center;margin-bottom:34px}
.stage__head h1{
  margin:0 0 12px;
  font-size:22px;
  font-weight:700;
  letter-spacing:.3em;
  background:linear-gradient(100deg,var(--c1),var(--c3));
  -webkit-background-clip:text;
  background-clip:text;
  color:transparent;
}
.stage__head p{margin:0;font-size:13px;color:var(--ink-dim)}
.orbit{
  display:flex;
  flex-wrap:wrap;
  gap:18px;
  justify-content:center;
  padding:24px;
  background:rgba(255,255,255,.05);
  border:1px solid rgba(255,255,255,.16);
  border-radius:40px;
  backdrop-filter:blur(14px);
}
.ico{
  position:relative;
  width:56px;height:56px;
  display:grid;
  place-items:center;
  color:var(--ink);
  background:transparent;
  border:1px solid rgba(255,255,255,.24);
  border-radius:50%;
  cursor:pointer;
  transition:color .16s ease,border-color .16s ease,box-shadow .18s ease,transform .12s ease,background .16s ease;
}
.ico svg{width:22px;height:22px;fill:none;stroke:currentColor;stroke-width:1.7;stroke-linecap:round;stroke-linejoin:round}
.ico--fill{
  color:#080421;
  background:linear-gradient(140deg,var(--c1),var(--c2) 52%,var(--c3));
  border-color:transparent;
  box-shadow:0 0 22px rgba(168,107,255,.42);
}
.ico--fill svg{fill:currentColor;stroke:none}
.ico--fill svg.ico__stroke{fill:none;stroke:currentColor;stroke-width:1.8;stroke-linecap:round;stroke-linejoin:round}
.ico:hover:not(:disabled){
  color:var(--c2);
  border-color:rgba(255,255,255,.5);
  box-shadow:0 0 26px rgba(168,107,255,.5),inset 0 0 18px rgba(255,94,196,.16);
}
.ico--fill:hover:not(:disabled){color:#080421;box-shadow:0 0 34px rgba(255,94,196,.6)}
.ico:active:not(:disabled){transform:scale(.92)}
.ico.is-on{
  color:#080421;
  background:linear-gradient(140deg,var(--c1),var(--c3));
  border-color:transparent;
  box-shadow:0 0 28px rgba(255,94,196,.55);
}
.ico.is-fav{color:var(--c4);box-shadow:0 0 28px rgba(255,159,67,.55)}
.ico.is-fav svg{fill:var(--c4);stroke:var(--c4)}
.ico:disabled{color:rgba(180,168,216,.45);border-color:rgba(255,255,255,.1);cursor:not-allowed;box-shadow:none}
.tip{
  margin:28px 0 0;
  text-align:center;
  font-family:var(--mono);
  font-size:12px;
  letter-spacing:.12em;
  color:var(--ink-dim);
}
@media (max-width:520px){
  .orbit{gap:12px;padding:16px;border-radius:28px}
  .ico{width:50px;height:50px}
}`,
        js: `/* 图标按钮：选中态、收藏态与状态提示 */
(function () {
  var tip = document.getElementById('tip');
  var buttons = document.querySelectorAll('.ico');
  var fav = document.getElementById('fav');

  buttons.forEach(function (ico) {
    if (ico.disabled) { return; }
    ico.addEventListener('click', function () {
      if (ico === fav) {
        var starred = ico.classList.toggle('is-fav');
        tip.textContent = starred ? '已加入收藏' : '已取消收藏';
        tip.style.color = starred ? 'var(--c4)' : 'var(--ink-dim)';
        return;
      }
      buttons.forEach(function (b) { b.classList.remove('is-on'); });
      ico.classList.add('is-on');
      tip.textContent = '当前状态：' + (ico.dataset.label || '');
      tip.style.color = 'var(--c1)';
    });
  });
})();`
      }
    },
    {
      id: 'ui_holographic_button_3',
      name: '全息渐变 · 色相控制器',
      description: '可拖动的色相滑块实时旋转全局渐变，配渐变流动开关与三段式动效切换器。',
      category: 'button',
      subCategoryId: 'sc_b_control',
      tags: ['holographic', 'button', 'control', 'hue'],
      files: {
        html: `<!DOCTYPE html>
<html lang="zh-CN">
<head>
<meta charset="UTF-8" />
<meta name="viewport" content="width=device-width, initial-scale=1.0" />
<title>色相控制器 · Holographic</title>
<link rel="stylesheet" href="./style.css" />
</head>
<body class="is-flow">
<main class="stage">
  <header class="stage__head">
    <h1>色相控制器</h1>
    <p>拖动滑块旋转整套渐变，开关与分段器控制动效。</p>
  </header>

  <section class="panel">
    <div class="panel__label">色相 HUE</div>
    <div class="hue" id="hue" role="slider" tabindex="0" aria-label="色相" aria-valuemin="0" aria-valuemax="360" aria-valuenow="190">
      <span class="hue__fill" id="hueFill"></span>
      <span class="hue__knob" id="hueKnob"></span>
    </div>
    <div class="hue__meta">
      <span id="hueText">190°</span>
      <span>拖动或使用左右方向键</span>
    </div>

    <div class="panel__label">渐变流动 FLOW</div>
    <div class="switch" id="switch" role="switch" aria-checked="true" tabindex="0">
      <span class="switch__track"><span class="switch__knob"></span></span>
      <span class="switch__text" id="switchText">流动：开</span>
    </div>

    <div class="panel__label">动效 MODE</div>
    <div class="seg" id="seg">
      <span class="seg__thumb" id="thumb" aria-hidden="true"></span>
      <button class="seg__item is-on" type="button" data-mode="flow">流动</button>
      <button class="seg__item" type="button" data-mode="pulse">脉冲</button>
      <button class="seg__item" type="button" data-mode="still">静止</button>
    </div>

    <div class="sample" aria-hidden="true">
      <span class="sample__block"></span>
      <span class="sample__block sample__block--2"></span>
      <span class="sample__block sample__block--3"></span>
    </div>

    <p class="tip" id="tip">色相 190° · 动效：流动</p>
  </section>
</main>

<script src="./script.js"></script>
</body>
</html>`,
        css: `:root{
  --void:#080421;
  --void-2:#140b34;
  --ink:#f4efff;
  --ink-dim:#b0a0de;
  --h1:190;
  --h2:252;
  --h3:314;
  --h4:16;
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
    radial-gradient(760px 460px at 20% -10%,hsla(var(--h1),92%,58%,.26),transparent 62%),
    radial-gradient(660px 420px at 88% 102%,hsla(var(--h3),88%,58%,.22),transparent 60%),
    linear-gradient(170deg,var(--void),var(--void-2));
  color:var(--ink);
  font-family:var(--sans);
  -webkit-font-smoothing:antialiased;
}
.stage{width:min(560px,100%)}
.stage__head{text-align:center;margin-bottom:30px}
.stage__head h1{
  margin:0 0 12px;
  font-size:24px;
  font-weight:700;
  letter-spacing:-.01em;
  background:linear-gradient(100deg,hsl(var(--h1),92%,64%),hsl(var(--h3),88%,64%));
  -webkit-background-clip:text;
  background-clip:text;
  color:transparent;
}
.stage__head p{margin:0;font-size:13px;color:var(--ink-dim)}
.panel{
  padding:28px 30px 26px;
  background:rgba(255,255,255,.055);
  border:1px solid rgba(255,255,255,.16);
  border-radius:20px;
  backdrop-filter:blur(14px);
  box-shadow:0 24px 60px rgba(0,0,0,.45),inset 0 1px 0 rgba(255,255,255,.2);
}
.panel__label{margin:0 0 12px;font-size:11px;letter-spacing:.24em;color:var(--ink-dim)}
.panel__label:not(:first-child){margin-top:26px}
.hue{
  position:relative;
  height:14px;
  border-radius:7px;
  cursor:pointer;
  background:linear-gradient(90deg,hsl(0,92%,60%),hsl(60,92%,60%),hsl(120,92%,60%),hsl(180,92%,60%),hsl(240,92%,60%),hsl(300,92%,60%),hsl(360,92%,60%));
  box-shadow:inset 0 0 0 1px rgba(255,255,255,.18);
}
.hue:focus-visible{outline:2px solid hsl(var(--h1),92%,64%);outline-offset:4px}
.hue__fill{
  position:absolute;
  left:0;top:0;bottom:0;
  width:52%;
  border-radius:7px 0 0 7px;
  background:rgba(255,255,255,.22);
}
.hue__knob{
  position:absolute;
  top:50%;left:52%;
  width:20px;height:20px;
  margin:-10px 0 0 -10px;
  border-radius:50%;
  background:#fff;
  box-shadow:0 0 14px hsl(var(--h1),92%,62%),0 2px 6px rgba(0,0,0,.4);
  transition:left .05s linear;
}
.hue__meta{display:flex;justify-content:space-between;margin-top:12px;font-family:var(--mono);font-size:11px;color:var(--ink-dim)}
.switch{display:flex;align-items:center;gap:14px;cursor:pointer;user-select:none}
.switch:focus-visible{outline:2px solid hsl(var(--h1),92%,64%);outline-offset:4px}
.switch__track{
  position:relative;
  width:64px;height:30px;
  border-radius:15px;
  background:hsla(var(--h1),92%,58%,.34);
  border:1px solid hsla(var(--h1),92%,64%,.6);
  transition:background .2s ease,border-color .2s ease;
}
.switch__knob{
  position:absolute;
  top:3px;left:3px;
  width:22px;height:22px;
  border-radius:50%;
  background:linear-gradient(140deg,#fff,hsl(var(--h1),92%,72%));
  box-shadow:0 0 12px hsl(var(--h1),92%,62%);
  transition:transform .2s ease;
}
.switch.is-off .switch__track{background:rgba(255,255,255,.06);border-color:rgba(255,255,255,.18)}
.switch.is-off .switch__knob{transform:translateX(34px);background:#6f6390;box-shadow:none}
.switch__text{font-family:var(--mono);font-size:12px;letter-spacing:.1em;color:var(--ink-dim)}
.seg{
  position:relative;
  display:grid;
  grid-template-columns:repeat(3,1fr);
  padding:4px;
  background:rgba(255,255,255,.06);
  border:1px solid rgba(255,255,255,.14);
  border-radius:20px;
}
.seg__thumb{
  position:absolute;
  top:4px;bottom:4px;left:4px;
  width:calc((100% - 8px) / 3);
  border-radius:16px;
  background:linear-gradient(100deg,hsl(var(--h1),92%,62%),hsl(var(--h2),90%,66%));
  box-shadow:0 0 20px hsla(var(--h1),92%,60%,.5);
  transition:transform .24s ease;
}
.seg__item{
  position:relative;
  z-index:1;
  height:36px;
  font-family:inherit;
  font-size:13px;
  color:var(--ink-dim);
  background:transparent;
  border:0;
  cursor:pointer;
  transition:color .18s ease;
}
.seg__item.is-on{color:#080421;font-weight:600}
.sample{display:grid;grid-template-columns:repeat(3,1fr);gap:10px;margin-top:26px}
.sample__block{
  height:54px;
  border-radius:12px;
  background:linear-gradient(120deg,hsl(var(--h1),92%,62%),hsl(var(--h2),90%,66%),hsl(var(--h3),88%,62%));
  background-size:300% 300%;
  box-shadow:0 0 20px hsla(var(--h1),92%,58%,.4);
}
.sample__block--2{background-image:linear-gradient(120deg,hsl(var(--h3),88%,62%),hsl(var(--h4),92%,64%),hsl(var(--h1),92%,62%))}
.sample__block--3{background-image:conic-gradient(from 0deg,hsl(var(--h1),92%,62%),hsl(var(--h2),90%,66%),hsl(var(--h3),88%,62%),hsl(var(--h4),92%,64%),hsl(var(--h1),92%,62%))}
body.is-flow .sample__block{animation:flow 8s ease-in-out infinite}
body.is-pulse .sample__block{animation:pulse 2.4s ease-in-out infinite}
body.no-flow .sample__block{animation:none}
@keyframes flow{0%,100%{background-position:0% 50%}50%{background-position:100% 50%}}
@keyframes pulse{0%,100%{filter:brightness(1)}50%{filter:brightness(1.35) saturate(1.2)}}
.tip{
  margin:24px 0 0;
  padding-top:18px;
  border-top:1px dashed rgba(255,255,255,.18);
  text-align:center;
  font-family:var(--mono);
  font-size:12px;
  letter-spacing:.1em;
  color:var(--ink-dim);
}`,
        js: `/* 色相控制器：拖动滑块旋转渐变，开关与分段器控制动效 */
(function () {
  var root = document.documentElement;
  var hue = document.getElementById('hue');
  var fill = document.getElementById('hueFill');
  var knob = document.getElementById('hueKnob');
  var hueText = document.getElementById('hueText');
  var sw = document.getElementById('switch');
  var swText = document.getElementById('switchText');
  var items = document.querySelectorAll('.seg__item');
  var thumb = document.getElementById('thumb');
  var tip = document.getElementById('tip');
  var value = 190;
  var mode = 'flow';
  var dragging = false;
  var modeNames = { flow: '流动', pulse: '脉冲', still: '静止' };

  function applyHue(next) {
    value = (next + 360) % 360;
    root.style.setProperty('--h1', value);
    root.style.setProperty('--h2', (value + 62) % 360);
    root.style.setProperty('--h3', (value + 124) % 360);
    root.style.setProperty('--h4', (value + 186) % 360);
    var ratio = value / 360 * 100;
    fill.style.width = ratio + '%';
    knob.style.left = ratio + '%';
    hueText.textContent = value + '°';
    hue.setAttribute('aria-valuenow', String(value));
    tip.textContent = '色相 ' + value + '° · 动效：' + modeNames[mode];
  }

  function move(clientX) {
    var box = hue.getBoundingClientRect();
    var ratio = Math.min(1, Math.max(0, (clientX - box.left) / box.width));
    applyHue(Math.round(ratio * 360));
  }

  hue.addEventListener('mousedown', function (event) {
    dragging = true;
    move(event.clientX);
    event.preventDefault();
  });

  document.addEventListener('mousemove', function (event) {
    if (dragging) { move(event.clientX); }
  });

  document.addEventListener('mouseup', function () { dragging = false; });

  hue.addEventListener('keydown', function (event) {
    if (event.key === 'ArrowRight' || event.key === 'ArrowUp') {
      event.preventDefault();
      applyHue(value + 6);
    } else if (event.key === 'ArrowLeft' || event.key === 'ArrowDown') {
      event.preventDefault();
      applyHue(value - 6);
    }
  });

  function toggleFlow() {
    var off = sw.classList.toggle('is-off');
    sw.setAttribute('aria-checked', String(!off));
    swText.textContent = '流动：' + (off ? '关' : '开');
    document.body.classList.toggle('no-flow', off);
    tip.textContent = '色相 ' + value + '° · 动效：' + modeNames[mode] + '（流动' + (off ? '关闭' : '开启') + '）';
  }

  sw.addEventListener('click', toggleFlow);
  sw.addEventListener('keydown', function (event) {
    if (event.key === ' ' || event.key === 'Enter') {
      event.preventDefault();
      toggleFlow();
    }
  });

  items.forEach(function (item, index) {
    item.addEventListener('click', function () {
      items.forEach(function (i) { i.classList.toggle('is-on', i === item); });
      thumb.style.transform = 'translateX(' + index * 100 + '%)';
      mode = item.dataset.mode;
      document.body.classList.remove('is-flow', 'is-pulse');
      if (mode === 'flow') { document.body.classList.add('is-flow'); }
      if (mode === 'pulse') { document.body.classList.add('is-pulse'); }
      tip.textContent = '色相 ' + value + '° · 动效：' + modeNames[mode];
    });
  });

  applyHue(value);
})();`
      }
    }
  ]
}
