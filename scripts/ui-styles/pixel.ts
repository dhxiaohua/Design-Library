import type { DesignDraft } from './types'

/**
 * 像素 Pixel
 * 视觉规则：整数像素对齐的 8/16-bit 游戏界面 —— 零圆角、2/4px 双层实线描边、2px/4px 实色硬阴影、等宽字距拉开，图标一律由方块拼成的像素画。
 */
export function pixelDrafts(): DesignDraft[] {
  return [
    {
      id: 'ui_pixel_page_1',
      name: '像素 · 地牢官网',
      description: '独立像素游戏官网：阶梯阴影描边的 8-bit 标题、纯 CSS 像素场景截图区、下载与试玩按钮，底部为特性列表与像素页脚。',
      category: 'page',
      subCategoryId: 'sc_p_landing',
      tags: ['pixel', 'page', 'indie', 'arcade'],
      files: {
        html: `<!DOCTYPE html>
<html lang="zh-CN">
<head>
<meta charset="UTF-8" />
<meta name="viewport" content="width=device-width, initial-scale=1.0" />
<title>像素地牢 · Pixel</title>
<link rel="stylesheet" href="./style.css" />
</head>
<body>
<header class="top">
  <span class="top__logo"><i class="top__mark" aria-hidden="true"></i>PIXEL DUNGEON</span>
  <nav class="top__nav" id="nav">
    <a class="is-on" href="#">首页</a>
    <a href="#">游戏</a>
    <a href="#">下载</a>
    <a href="#">社区</a>
  </nav>
  <span class="top__ver">VER 1.2.4</span>
</header>

<main class="wrap">
  <section class="hero">
    <p class="hero__kicker">8-BIT ADVENTURE · 2026</p>
    <h1 class="hero__title">像素地牢</h1>
    <p class="hero__lead">四百个房间，一把铁剑，一支火把。踏入那座会呼吸的迷宫，带回最后一枚心之碎片。</p>
    <div class="hero__acts">
      <button class="btn btn--solid" type="button" id="download">立即下载</button>
      <button class="btn" type="button" id="demo">试玩 DEMO</button>
    </div>
    <ul class="hero__meta">
      <li>平台 WIN / MAC</li>
      <li>体积 42 MB</li>
      <li>语言 简中</li>
      <li>评价 好评如潮</li>
    </ul>
  </section>

  <section class="shot">
    <div class="shot__bar"><span>SCREEN_01</span><span>16 色 · 320×240</span></div>
    <div class="scene" aria-label="像素游戏截图">
      <span class="scene__sky"></span>
      <span class="scene__moon"></span>
      <span class="scene__hill scene__hill--far"></span>
      <span class="scene__hill scene__hill--near"></span>
      <span class="scene__ground"></span>
      <span class="scene__tree scene__tree--a"></span>
      <span class="scene__tree scene__tree--b"></span>
      <span class="scene__torch"></span>
      <span class="scene__hero"></span>
    </div>
  </section>

  <section class="feat">
    <h2 class="feat__title">特性</h2>
    <ul class="feat__list">
      <li class="feat__item">
        <span class="feat__no">01</span>
        <strong>400 个手工房间</strong>
        <p>每一张地图都由 8×8 格子手工摆放，没有随机生成，因此每次通关都有固定解法。</p>
      </li>
      <li class="feat__item">
        <span class="feat__no">02</span>
        <strong>16 色调色板</strong>
        <p>从 Game Boy 到 16-bit 主机一共还原了七套调色板，切换时整个画面同步变色。</p>
      </li>
      <li class="feat__item">
        <span class="feat__no">03</span>
        <strong>原声 8-bit 配乐</strong>
        <p>方波与三角波由自研芯片模拟器实时生成，战斗鼓点完全跟随帧率。</p>
      </li>
    </ul>
  </section>
</main>

<div class="modal" id="modal" hidden>
  <div class="modal__box">
    <p class="modal__title">DEMO 试玩</p>
    <p class="modal__text">已载入 3 个关卡的精简版本，键盘方向键移动，Z 键攻击。</p>
    <button class="btn btn--solid" type="button" id="close">开始游戏</button>
  </div>
</div>

<footer class="foot">
  <span>© 2026 PIXEL DUNGEON STUDIO</span>
  <span>ALL RIGHTS RESERVED</span>
</footer>

<script src="./script.js"></script>
</body>
</html>`,
        css: `:root{
  --bg:#0d1220;
  --panel:#151d33;
  --panel-2:#1e2a49;
  --line:#3d5183;
  --ink:#e9eefc;
  --ink-2:#9db0d6;
  --gold:#ffc63f;
  --teal:#45d0c9;
  --sky:#1b2a4d;
  --hill-far:#2b3f6d;
  --hill-near:#233257;
  --shadow:#060913;
  --mono:ui-monospace,"Cascadia Code",Consolas,"PingFang SC","Microsoft YaHei",monospace;
}
*{box-sizing:border-box;border-radius:0}
body{
  margin:0;
  min-height:100vh;
  background:var(--bg);
  color:var(--ink);
  font-family:var(--mono);
  font-size:14px;
  line-height:1.75;
  letter-spacing:.04em;
  -webkit-font-smoothing:none;
}
.top{
  display:flex;
  align-items:center;
  gap:32px;
  padding:16px 32px;
  background:var(--panel);
  border-bottom:4px solid var(--line);
}
.top__logo{
  display:flex;
  align-items:center;
  gap:12px;
  font-size:15px;
  font-weight:700;
  letter-spacing:.2em;
  color:var(--gold);
}
.top__mark{width:20px;height:20px;background:var(--teal);box-shadow:4px 4px 0 var(--shadow)}
.top__nav{display:flex;gap:8px}
.top__nav a{
  padding:8px 16px;
  font-size:13px;
  color:var(--ink-2);
  text-decoration:none;
  border:2px solid transparent;
}
.top__nav a:hover{color:var(--ink);background:var(--panel-2)}
.top__nav a.is-on{color:var(--gold);background:var(--panel-2);border-color:var(--line)}
.top__ver{margin-left:auto;font-size:12px;letter-spacing:.18em;color:var(--ink-2)}
.hero{max-width:880px;margin:0 auto;padding:72px 32px 48px;text-align:center}
.hero__kicker{margin:0 0 24px;font-size:12px;letter-spacing:.4em;color:var(--teal)}
.hero__title{
  margin:0;
  font-size:clamp(44px,9vw,88px);
  font-weight:700;
  line-height:1.1;
  letter-spacing:.12em;
  color:var(--gold);
  text-shadow:
    -2px -2px 0 var(--ink),0 -2px 0 var(--ink),2px -2px 0 var(--ink),
    -2px 0 0 var(--ink),2px 0 0 var(--ink),
    -2px 2px 0 var(--ink),0 2px 0 var(--ink),2px 2px 0 var(--ink),
    4px 4px 0 var(--shadow);
}
.hero__lead{margin:28px auto 0;max-width:540px;font-size:15px;color:var(--ink-2)}
.hero__acts{display:flex;justify-content:center;gap:16px;flex-wrap:wrap;margin-top:40px}
.btn{
  padding:12px 28px;
  font-family:var(--mono);
  font-size:14px;
  font-weight:700;
  letter-spacing:.16em;
  color:var(--ink);
  background:var(--panel-2);
  border:2px solid var(--line);
  box-shadow:inset 0 0 0 2px var(--panel),4px 4px 0 var(--shadow);
  cursor:pointer;
  transition:transform .06s steps(2,end),box-shadow .06s steps(2,end),color .12s steps(2,end);
}
.btn:hover{color:var(--gold);border-color:var(--gold)}
.btn:active{transform:translate(4px,4px);box-shadow:inset 0 0 0 2px var(--panel),0 0 0 var(--shadow)}
.btn--solid{color:var(--bg);background:var(--gold);border-color:var(--gold)}
.btn--solid:hover{color:var(--bg);background:#ffdd7d}
.btn--solid.is-done{color:#0d1220;background:#57c94b;border-color:#57c94b}
.btn[disabled]{opacity:.5;cursor:not-allowed}
.hero__meta{
  display:flex;
  justify-content:center;
  flex-wrap:wrap;
  gap:8px 24px;
  margin:40px 0 0;
  padding:0;
  list-style:none;
  font-size:12px;
  color:var(--ink-2);
}
.shot{max-width:880px;margin:0 auto 72px;padding:0 32px}
.shot__bar{
  display:flex;
  justify-content:space-between;
  gap:16px;
  padding:8px 16px;
  font-size:12px;
  letter-spacing:.16em;
  color:var(--ink-2);
  background:var(--panel-2);
  border:2px solid var(--line);
  border-bottom:0;
}
.scene{
  position:relative;
  height:336px;
  overflow:hidden;
  background:var(--sky);
  border:4px solid var(--line);
  box-shadow:inset 0 0 0 2px var(--panel),8px 8px 0 var(--shadow);
  image-rendering:pixelated;
}
.scene__sky{position:absolute;left:0;top:0;right:0;height:64%;background:var(--sky)}
.scene__moon{
  position:absolute;
  right:96px;
  top:40px;
  width:40px;
  height:40px;
  background:#f4f0d0;
}
.scene__moon::after{content:"";position:absolute;right:-4px;bottom:-4px;width:20px;height:20px;background:var(--sky)}
.scene__hill{position:absolute;bottom:36%}
.scene__hill--far{
  left:0;
  width:360px;
  height:152px;
  background:var(--hill-far);
  clip-path:polygon(0 100%,0 62%,9% 62%,9% 44%,20% 44%,20% 26%,33% 26%,33% 8%,47% 8%,47% 0,100% 0,100% 100%);
}
.scene__hill--near{
  right:0;
  width:300px;
  height:112px;
  background:var(--hill-near);
  clip-path:polygon(0 100%,0 0,46% 0,46% 18%,60% 18%,60% 36%,74% 36%,74% 58%,88% 58%,88% 78%,100% 78%,100% 100%);
}
.scene__ground{
  position:absolute;
  left:0;right:0;bottom:0;
  height:36%;
  background:repeating-linear-gradient(90deg,#2c2440 0 16px,#33294a 16px 32px);
  border-top:4px solid #3f3160;
}
.scene__tree{
  position:absolute;
  bottom:36%;
  width:16px;
  height:16px;
  background:#2a6b4f;
  box-shadow:16px 0 0 #2a6b4f,-16px 0 0 #2a6b4f,0 -16px 0 #2a6b4f,0 -32px 0 #2a6b4f;
}
.scene__tree::after{content:"";position:absolute;left:0;top:16px;width:16px;height:36px;background:#6b4a2a}
.scene__tree--a{left:72px}
.scene__tree--b{left:560px;bottom:36%}
.scene__torch{
  position:absolute;
  left:150px;
  bottom:36%;
  width:8px;
  height:16px;
  background:#f4a03c;
  box-shadow:0 -8px 0 #ffd76a,4px -16px 0 #f4a03c,0 -24px 0 #ffe9a8;
  animation:flick .7s steps(2,end) infinite;
}
@keyframes flick{0%,100%{transform:translateY(0)}50%{transform:translateY(-4px)}}
.scene__hero{
  position:absolute;
  left:208px;
  bottom:36%;
  width:4px;
  height:4px;
  box-shadow:
    8px 0 0 #ffc63f,12px 0 0 #ffc63f,16px 0 0 #ffc63f,20px 0 0 #ffc63f,
    4px 4px 0 #ffc63f,24px 4px 0 #ffc63f,
    4px 8px 0 #e8a070,16px 8px 0 #e8a070,24px 8px 0 #e8a070,
    4px 12px 0 #e8a070,16px 12px 0 #2b1d3d,20px 12px 0 #e8a070,24px 12px 0 #e8a070,
    0 16px 0 #4a6fb5,4px 16px 0 #4a6fb5,8px 16px 0 #4a6fb5,12px 16px 0 #4a6fb5,16px 16px 0 #4a6fb5,20px 16px 0 #4a6fb5,24px 16px 0 #e04b4b,
    0 20px 0 #4a6fb5,4px 20px 0 #4a6fb5,8px 20px 0 #4a6fb5,12px 20px 0 #4a6fb5,16px 20px 0 #4a6fb5,20px 20px 0 #4a6fb5,24px 20px 0 #e04b4b,
    4px 24px 0 #4a6fb5,8px 24px 0 #4a6fb5,12px 24px 0 #4a6fb5,16px 24px 0 #4a6fb5,20px 24px 0 #4a6fb5,24px 24px 0 #e04b4b,
    4px 28px 0 #2b1d3d,8px 28px 0 #2b1d3d,12px 28px 0 #2b1d3d,16px 28px 0 #2b1d3d,20px 28px 0 #2b1d3d,24px 28px 0 #e04b4b;
}
.feat{max-width:880px;margin:0 auto 72px;padding:0 32px}
.feat__title{
  margin:0 0 24px;
  font-size:18px;
  letter-spacing:.3em;
  color:var(--teal);
  border-bottom:4px solid var(--line);
  padding-bottom:12px;
}
.feat__list{display:grid;grid-template-columns:repeat(3,1fr);gap:16px;margin:0;padding:0;list-style:none}
.feat__item{
  padding:24px 24px 20px;
  background:var(--panel);
  border:2px solid var(--line);
  box-shadow:inset 0 0 0 2px var(--panel-2),4px 4px 0 var(--shadow);
}
.feat__no{display:block;font-size:12px;letter-spacing:.2em;color:var(--gold)}
.feat__item strong{display:block;margin:12px 0 8px;font-size:16px;letter-spacing:.06em}
.feat__item p{margin:0;font-size:13px;color:var(--ink-2)}
.modal{position:fixed;inset:0;z-index:20;display:grid;place-items:center;background:rgba(6,9,19,.88)}
.modal[hidden]{display:none}
.modal__box{
  width:min(420px,88%);
  padding:32px;
  text-align:center;
  background:var(--panel);
  border:4px solid var(--gold);
  box-shadow:inset 0 0 0 2px var(--panel-2),8px 8px 0 var(--shadow);
}
.modal__title{margin:0 0 12px;font-size:18px;letter-spacing:.2em;color:var(--gold)}
.modal__text{margin:0 0 24px;font-size:13px;color:var(--ink-2)}
.foot{
  display:flex;
  justify-content:space-between;
  gap:16px;
  padding:24px 32px;
  font-size:12px;
  letter-spacing:.14em;
  color:var(--ink-2);
  background:var(--panel);
  border-top:4px solid var(--line);
}
@media (max-width:760px){
  .top{flex-wrap:wrap;gap:16px;padding:16px}
  .top__ver{margin-left:0}
  .hero{padding:48px 16px 32px}
  .shot,.feat{padding:0 16px}
  .feat__list{grid-template-columns:1fr}
  .scene{height:240px}
  .foot{flex-direction:column;gap:8px;padding:20px 16px}
}`,
        js: `/* 官网：导航高亮、下载进度、试玩弹窗 */
(function () {
  var links = Array.prototype.slice.call(document.querySelectorAll('#nav a'));
  var download = document.getElementById('download');
  var demo = document.getElementById('demo');
  var modal = document.getElementById('modal');
  var close = document.getElementById('close');

  links.forEach(function (link) {
    link.addEventListener('click', function (event) {
      event.preventDefault();
      links.forEach(function (l) { l.classList.remove('is-on'); });
      link.classList.add('is-on');
    });
  });

  download.addEventListener('click', function () {
    if (download.disabled) { return; }
    download.disabled = true;
    var left = 42;
    var timer = setInterval(function () {
      left -= 6;
      if (left <= 0) {
        left = 0;
        clearInterval(timer);
        download.disabled = false;
        download.classList.add('is-done');
        download.textContent = '下载完成';
        return;
      }
      download.textContent = '下载中 ' + left + ' MB';
    }, 260);
  });

  demo.addEventListener('click', function () {
    modal.hidden = false;
  });

  close.addEventListener('click', function () {
    modal.hidden = true;
  });

  modal.addEventListener('click', function (event) {
    if (event.target === modal) { modal.hidden = true; }
  });
})();`
      }
    },
    {
      id: 'ui_pixel_page_2',
      name: '像素 · 状态面板',
      description: 'RPG 状态面板：CSS 像素头像框、HP/MP/EXP 三条分段血条、敌人血条与 24 格物品栏，选中格子联动下方详情面板。',
      category: 'page',
      subCategoryId: 'sc_p_app',
      tags: ['pixel', 'page', 'rpg', 'status'],
      files: {
        html: `<!DOCTYPE html>
<html lang="zh-CN">
<head>
<meta charset="UTF-8" />
<meta name="viewport" content="width=device-width, initial-scale=1.0" />
<title>状态面板 · Pixel</title>
<link rel="stylesheet" href="./style.css" />
</head>
<body>
<header class="hud">
  <i class="hud__mark" aria-hidden="true"></i>
  <span class="hud__title">RPG PANEL</span>
  <span class="hud__zone">ZONE 03 · 地下墓穴</span>
  <span class="hud__time" id="clock">00:00</span>
</header>

<main class="wrap">
  <section class="hero">
    <div class="portrait">
      <span class="portrait__frame"></span>
      <span class="portrait__face"></span>
      <span class="portrait__lv">LV.12</span>
    </div>

    <div class="stats">
      <div class="stats__row">
        <strong class="stats__name">铁剑士 · 雷恩</strong>
        <span class="stats__meta">EXP 340 / 900</span>
      </div>

      <div class="bar bar--hp">
        <span class="bar__label">HP</span>
        <span class="bar__track"><i class="bar__fill" id="hpFill" style="width:72%"></i></span>
        <span class="bar__num" id="hpNum">72 / 100</span>
      </div>

      <div class="bar bar--mp">
        <span class="bar__label">MP</span>
        <span class="bar__track"><i class="bar__fill" id="mpFill" style="width:48%"></i></span>
        <span class="bar__num" id="mpNum">24 / 50</span>
      </div>

      <div class="bar bar--exp">
        <span class="bar__label">EXP</span>
        <span class="bar__track"><i class="bar__fill" id="expFill" style="width:38%"></i></span>
        <span class="bar__num" id="expNum">340 / 900</span>
      </div>

      <div class="acts">
        <button class="btn btn--solid" type="button" id="hit">攻击</button>
        <button class="btn" type="button" id="potion">喝药</button>
        <button class="btn" type="button" id="rest">休息</button>
        <span class="gold" id="gold">金币 128</span>
      </div>
    </div>

    <div class="enemy">
      <span class="enemy__label">史莱姆王</span>
      <span class="enemy__track"><i class="enemy__fill" id="enemyFill" style="width:100%"></i></span>
      <span class="enemy__num" id="enemyNum">HP 120 / 120</span>
    </div>
  </section>

  <section class="panel">
    <header class="panel__head">
      <h2>物品栏</h2>
      <span class="panel__hint" id="bagHint">已用 4 / 24 格</span>
    </header>
    <div class="slots" id="slots">
      <button class="slot is-on" type="button" data-name="铁剑" data-kind="武器" data-desc="攻击力 +8 · 耐久 42/60">
        <span class="slot__art"><i class="px px--sword"></i></span>
        <span class="slot__n">1</span>
      </button>
      <button class="slot" type="button" data-name="治疗药水" data-kind="消耗品" data-desc="恢复 20 点生命 · 冷却 1 回合">
        <span class="slot__art"><i class="px px--potion"></i></span>
        <span class="slot__n">3</span>
      </button>
      <button class="slot" type="button" data-name="铁盾" data-kind="防具" data-desc="防御力 +5 · 重量 6">
        <span class="slot__art"><i class="px px--shield"></i></span>
        <span class="slot__n">1</span>
      </button>
      <button class="slot" type="button" data-name="金币袋" data-kind="货币" data-desc="持有 128 枚金币">
        <span class="slot__art"><i class="px px--coin"></i></span>
        <span class="slot__n">128</span>
      </button>
      <button class="slot slot--empty" type="button" data-name="空格子" data-kind="空" data-desc="什么都没有放">
        <span class="slot__art"></span>
      </button>
      <button class="slot slot--empty" type="button" data-name="空格子" data-kind="空" data-desc="什么都没有放">
        <span class="slot__art"></span>
      </button>
      <button class="slot slot--empty" type="button" data-name="空格子" data-kind="空" data-desc="什么都没有放">
        <span class="slot__art"></span>
      </button>
      <button class="slot slot--empty" type="button" data-name="空格子" data-kind="空" data-desc="什么都没有放">
        <span class="slot__art"></span>
      </button>
    </div>
  </section>

  <section class="panel">
    <header class="panel__head">
      <h2>详情</h2>
      <span class="panel__hint">点击格子查看</span>
    </header>
    <div class="detail">
      <span class="detail__name" id="dName">铁剑</span>
      <span class="detail__kind" id="dKind">武器</span>
      <p class="detail__desc" id="dDesc">攻击力 +8 · 耐久 42/60</p>
      <div class="detail__acts">
        <button class="btn btn--solid" type="button" id="use">使用</button>
        <button class="btn" type="button" id="drop">丢弃</button>
      </div>
    </div>
  </section>
</main>

<script src="./script.js"></script>
</body>
</html>`,
        css: `:root{
  --bg:#0c1020;
  --panel:#141c34;
  --panel-2:#1c2644;
  --line:#3b4f83;
  --ink:#e9eefc;
  --ink-2:#9db0d6;
  --hp:#e0483f;
  --mp:#3f7ce0;
  --exp:#f2c14a;
  --gold:#ffc63f;
  --green:#57c94b;
  --shadow:#05070f;
  --mono:ui-monospace,"Cascadia Code",Consolas,"PingFang SC","Microsoft YaHei",monospace;
}
*{box-sizing:border-box;border-radius:0}
body{
  margin:0;
  min-height:100vh;
  background:var(--bg);
  color:var(--ink);
  font-family:var(--mono);
  font-size:14px;
  line-height:1.7;
  letter-spacing:.04em;
  -webkit-font-smoothing:none;
}
.hud{
  display:flex;
  align-items:center;
  gap:24px;
  padding:16px 32px;
  background:var(--panel);
  border-bottom:4px solid var(--line);
}
.hud__mark{width:16px;height:16px;background:var(--hp);box-shadow:4px 4px 0 var(--shadow)}
.hud__title{font-size:14px;font-weight:700;letter-spacing:.26em;color:var(--ink)}
.hud__zone{font-size:12px;letter-spacing:.12em;color:var(--ink-2)}
.hud__time{margin-left:auto;font-size:14px;letter-spacing:.14em;color:var(--gold)}
.wrap{max-width:960px;margin:0 auto;padding:32px 32px 72px}
.hero{
  display:grid;
  grid-template-columns:120px minmax(0,1fr) 260px;
  gap:24px;
  align-items:start;
  padding:24px;
  background:var(--panel);
  border:2px solid var(--line);
  box-shadow:inset 0 0 0 2px var(--panel-2),4px 4px 0 var(--shadow);
  margin-bottom:24px;
}
.portrait{position:relative;width:120px;height:120px;background:#101830;border:4px solid var(--line)}
.portrait__frame{position:absolute;inset:4px;border:2px solid #2b3d6b}
.portrait__face{
  position:absolute;
  left:50%;
  top:50%;
  width:4px;
  height:4px;
  margin:-32px 0 0 -32px;
  box-shadow:
    16px 0 0 #cfd8e8,20px 0 0 #cfd8e8,24px 0 0 #cfd8e8,28px 0 0 #cfd8e8,
    12px 4px 0 #cfd8e8,16px 4px 0 #cfd8e8,20px 4px 0 #cfd8e8,24px 4px 0 #cfd8e8,28px 4px 0 #cfd8e8,32px 4px 0 #cfd8e8,
    12px 8px 0 #e8a070,16px 8px 0 #e8a070,20px 8px 0 #e8a070,24px 8px 0 #e8a070,28px 8px 0 #e8a070,32px 8px 0 #e8a070,
    12px 12px 0 #e8a070,20px 12px 0 #2b1d3d,24px 12px 0 #2b1d3d,32px 12px 0 #e8a070,
    12px 16px 0 #e8a070,16px 16px 0 #e8a070,20px 16px 0 #e8a070,24px 16px 0 #e8a070,28px 16px 0 #e8a070,32px 16px 0 #e8a070,
    12px 20px 0 #8a5a2b,16px 20px 0 #8a5a2b,20px 20px 0 #8a5a2b,24px 20px 0 #8a5a2b,28px 20px 0 #8a5a2b,32px 20px 0 #8a5a2b,
    16px 24px 0 #8a5a2b,20px 24px 0 #8a5a2b,24px 24px 0 #8a5a2b,28px 24px 0 #8a5a2b,
    20px 28px 0 #8a5a2b,24px 28px 0 #8a5a2b;
}
.portrait__lv{
  position:absolute;
  left:4px;
  bottom:4px;
  padding:2px 8px;
  font-size:11px;
  letter-spacing:.1em;
  color:var(--bg);
  background:var(--gold);
}
.stats{display:flex;flex-direction:column;gap:12px;min-width:0}
.stats__row{display:flex;align-items:baseline;justify-content:space-between;gap:16px}
.stats__name{font-size:17px;letter-spacing:.06em}
.stats__meta{font-size:12px;color:var(--ink-2)}
.bar{display:grid;grid-template-columns:36px minmax(0,1fr) 76px;align-items:center;gap:12px}
.bar__label{font-size:12px;letter-spacing:.14em;color:var(--ink-2)}
.bar__track{
  height:16px;
  background:#0a1024;
  border:2px solid var(--line);
  overflow:hidden;
}
.bar__fill{
  display:block;
  height:100%;
  background:repeating-linear-gradient(90deg,currentColor 0 6px,transparent 6px 8px);
  transition:width .25s steps(6,end);
}
.bar--hp .bar__fill{color:var(--hp)}
.bar--mp .bar__fill{color:var(--mp)}
.bar--exp .bar__fill{color:var(--exp)}
.bar__num{font-size:12px;text-align:right;color:var(--ink-2)}
.acts{display:flex;flex-wrap:wrap;align-items:center;gap:8px;margin-top:8px}
.btn{
  padding:10px 18px;
  font-family:var(--mono);
  font-size:13px;
  font-weight:700;
  letter-spacing:.14em;
  color:var(--ink);
  background:var(--panel-2);
  border:2px solid var(--line);
  box-shadow:inset 0 0 0 2px var(--panel),4px 4px 0 var(--shadow);
  cursor:pointer;
  transition:transform .06s steps(2,end),box-shadow .06s steps(2,end),color .12s steps(2,end);
}
.btn:hover{color:var(--gold);border-color:var(--gold)}
.btn:active{transform:translate(4px,4px);box-shadow:inset 0 0 0 2px var(--panel),0 0 0 var(--shadow)}
.btn--solid{color:var(--bg);background:var(--gold);border-color:var(--gold)}
.btn--solid:hover{color:var(--bg);background:#ffdd7d}
.gold{font-size:12px;letter-spacing:.1em;color:var(--gold)}
.enemy{
  display:flex;
  flex-direction:column;
  gap:8px;
  padding:16px;
  background:#101830;
  border:2px solid var(--line);
}
.enemy__label{font-size:13px;letter-spacing:.1em;color:var(--hp)}
.enemy__track{height:12px;background:#0a1024;border:2px solid var(--line);overflow:hidden}
.enemy__fill{display:block;height:100%;width:100%;background:repeating-linear-gradient(90deg,var(--hp) 0 6px,transparent 6px 8px);transition:width .25s steps(6,end)}
.enemy__num{font-size:12px;color:var(--ink-2)}
.panel{
  margin-bottom:24px;
  background:var(--panel);
  border:2px solid var(--line);
  box-shadow:inset 0 0 0 2px var(--panel-2),4px 4px 0 var(--shadow);
}
.panel__head{
  display:flex;
  align-items:center;
  justify-content:space-between;
  gap:16px;
  padding:16px 20px;
  border-bottom:2px solid var(--line);
}
.panel__head h2{margin:0;font-size:13px;letter-spacing:.24em;color:var(--gold)}
.panel__hint{font-size:12px;color:var(--ink-2)}
.slots{display:grid;grid-template-columns:repeat(8,1fr);gap:8px;padding:16px}
.slot{
  position:relative;
  aspect-ratio:1;
  background:#101830;
  border:2px solid var(--line);
  cursor:pointer;
  transition:border-color .12s steps(2,end);
}
.slot:hover{border-color:var(--ink-2)}
.slot.is-on{border-color:var(--gold);background:#182244}
.slot--empty{border-style:dashed;opacity:.55}
.slot__art{position:absolute;left:50%;top:50%;width:32px;height:32px;margin:-16px 0 0 -16px}
.slot__n{position:absolute;right:3px;bottom:0;font-size:10px;color:var(--ink-2)}
.px{position:absolute;left:0;top:0;width:4px;height:4px}
.px--sword{box-shadow:
  16px 0 0 #cfd8e8,20px 0 0 #cfd8e8,
  16px 4px 0 #cfd8e8,20px 4px 0 #cfd8e8,
  16px 8px 0 #cfd8e8,20px 8px 0 #cfd8e8,
  16px 12px 0 #cfd8e8,20px 12px 0 #cfd8e8,
  12px 16px 0 #ffc63f,16px 16px 0 #ffc63f,20px 16px 0 #ffc63f,24px 16px 0 #ffc63f,
  16px 20px 0 #8a5a2b,20px 20px 0 #8a5a2b,
  16px 24px 0 #8a5a2b,20px 24px 0 #8a5a2b,
  12px 28px 0 #ffc63f,16px 28px 0 #ffc63f,20px 28px 0 #ffc63f,24px 28px 0 #ffc63f}
.px--potion{box-shadow:
  12px 0 0 #8a5a2b,16px 0 0 #8a5a2b,
  12px 4px 0 #cfd8e8,16px 4px 0 #cfd8e8,
  8px 8px 0 #cfd8e8,12px 8px 0 #cfd8e8,16px 8px 0 #cfd8e8,20px 8px 0 #cfd8e8,
  8px 12px 0 #e0483f,12px 12px 0 #e0483f,16px 12px 0 #e0483f,20px 12px 0 #e0483f,
  8px 16px 0 #e0483f,12px 16px 0 #e0483f,16px 16px 0 #e0483f,20px 16px 0 #e0483f,
  12px 20px 0 #e0483f,16px 20px 0 #e0483f,
  12px 24px 0 #e0483f,16px 24px 0 #e0483f}
.px--shield{box-shadow:
  8px 0 0 #cfd8e8,12px 0 0 #cfd8e8,16px 0 0 #cfd8e8,20px 0 0 #cfd8e8,
  4px 4px 0 #cfd8e8,8px 4px 0 #cfd8e8,12px 4px 0 #cfd8e8,16px 4px 0 #cfd8e8,20px 4px 0 #cfd8e8,24px 4px 0 #cfd8e8,
  4px 8px 0 #cfd8e8,8px 8px 0 #cfd8e8,12px 8px 0 #cfd8e8,16px 8px 0 #cfd8e8,20px 8px 0 #cfd8e8,24px 8px 0 #cfd8e8,
  8px 12px 0 #cfd8e8,12px 12px 0 #ffc63f,16px 12px 0 #ffc63f,20px 12px 0 #cfd8e8,
  8px 16px 0 #cfd8e8,12px 16px 0 #cfd8e8,16px 16px 0 #cfd8e8,20px 16px 0 #cfd8e8,
  12px 20px 0 #cfd8e8,16px 20px 0 #cfd8e8}
.px--coin{box-shadow:
  12px 0 0 #ffc63f,16px 0 0 #ffc63f,
  8px 4px 0 #ffc63f,12px 4px 0 #ffc63f,16px 4px 0 #ffc63f,20px 4px 0 #ffc63f,
  4px 8px 0 #f2c14a,8px 8px 0 #f2c14a,12px 8px 0 #f2c14a,16px 8px 0 #f2c14a,20px 8px 0 #f2c14a,24px 8px 0 #f2c14a,
  4px 12px 0 #f2c14a,8px 12px 0 #f2c14a,12px 12px 0 #f2c14a,16px 12px 0 #f2c14a,20px 12px 0 #f2c14a,24px 12px 0 #f2c14a,
  4px 16px 0 #f2c14a,8px 16px 0 #f2c14a,12px 16px 0 #f2c14a,16px 16px 0 #f2c14a,20px 16px 0 #f2c14a,24px 16px 0 #f2c14a,
  8px 20px 0 #ffc63f,12px 20px 0 #ffc63f,16px 20px 0 #ffc63f,20px 20px 0 #ffc63f,
  12px 24px 0 #ffc63f,16px 24px 0 #ffc63f}
.detail{display:grid;grid-template-columns:auto auto minmax(0,1fr) auto;align-items:center;gap:16px;padding:20px}
.detail__name{font-size:17px;letter-spacing:.06em}
.detail__kind{padding:2px 10px;font-size:11px;letter-spacing:.1em;color:var(--bg);background:var(--gold)}
.detail__desc{margin:0;font-size:13px;color:var(--ink-2)}
.detail__acts{display:flex;gap:8px}
@media (max-width:860px){
  .hud{flex-wrap:wrap;gap:12px;padding:16px}
  .hud__time{margin-left:0}
  .wrap{padding:24px 16px 56px}
  .hero{grid-template-columns:1fr}
  .slots{grid-template-columns:repeat(4,1fr)}
  .detail{grid-template-columns:1fr;gap:12px}
  .detail__acts{justify-content:flex-start}
}`,
        js: `/* 状态面板：血蓝条、敌人血条、物品栏选择与道具使用 */
(function () {
  var hpFill = document.getElementById('hpFill');
  var hpNum = document.getElementById('hpNum');
  var mpFill = document.getElementById('mpFill');
  var mpNum = document.getElementById('mpNum');
  var expFill = document.getElementById('expFill');
  var expNum = document.getElementById('expNum');
  var enemyFill = document.getElementById('enemyFill');
  var enemyNum = document.getElementById('enemyNum');
  var goldEl = document.getElementById('gold');
  var bagHint = document.getElementById('bagHint');
  var dName = document.getElementById('dName');
  var dKind = document.getElementById('dKind');
  var dDesc = document.getElementById('dDesc');
  var clock = document.getElementById('clock');
  var slots = Array.prototype.slice.call(document.querySelectorAll('#slots .slot'));

  var hp = 72;
  var mp = 24;
  var exp = 340;
  var gold = 128;
  var enemyHp = 120;
  var current = slots[0];

  function paint() {
    hpFill.style.width = hp + '%';
    hpNum.textContent = hp + ' / 100';
    mpFill.style.width = mp * 2 + '%';
    mpNum.textContent = mp + ' / 50';
    expFill.style.width = (exp / 900 * 100).toFixed(1) + '%';
    expNum.textContent = exp + ' / 900';
    enemyFill.style.width = (enemyHp / 120 * 100) + '%';
    enemyNum.textContent = 'HP ' + enemyHp + ' / 120';
    goldEl.textContent = '金币 ' + gold;
  }

  slots.forEach(function (slot) {
    slot.addEventListener('click', function () {
      slots.forEach(function (s) { s.classList.remove('is-on'); });
      slot.classList.add('is-on');
      current = slot;
      dName.textContent = slot.dataset.name;
      dKind.textContent = slot.dataset.kind;
      dDesc.textContent = slot.dataset.desc;
    });
  });

  document.getElementById('hit').addEventListener('click', function () {
    enemyHp -= 18;
    hp -= 6;
    exp += 12;
    if (enemyHp <= 0) {
      enemyHp = 0;
      exp += 60;
    }
    paint();
  });

  document.getElementById('potion').addEventListener('click', function () {
    if (hp >= 100) {
      hp = 100;
    } else {
      hp = Math.min(100, hp + 20);
    }
    gold = Math.max(0, gold - 10);
    paint();
  });

  document.getElementById('rest').addEventListener('click', function () {
    mp = 50;
    hp = Math.min(100, hp + 12);
    paint();
  });

  document.getElementById('use').addEventListener('click', function () {
    if (!current) { return; }
    var name = current.dataset.name;
    if (name === '治疗药水') {
      hp = Math.min(100, hp + 20);
      dDesc.textContent = '已使用治疗药水，生命恢复至 ' + hp + ' 点';
    } else if (name === '金币袋') {
      gold += 10;
      dDesc.textContent = '已拆开钱袋，金币增加 10 枚';
    } else {
      dDesc.textContent = '「' + name + '」无法在此处使用';
    }
    paint();
  });

  document.getElementById('drop').addEventListener('click', function () {
    if (!current) { return; }
    if (current.classList.contains('slot--empty')) {
      dDesc.textContent = '空格子，丢弃失败';
      return;
    }
    current.classList.add('slot--empty');
    current.querySelector('.slot__art').innerHTML = '';
    bagHint.textContent = '已用 ' + (slots.length - 1) + ' / ' + slots.length + ' 格';
    dDesc.textContent = '已丢弃「' + current.dataset.name + '」';
  });

  function pad(n) { return n < 10 ? '0' + n : '' + n; }

  function tick() {
    var d = new Date();
    clock.textContent = pad(d.getHours()) + ':' + pad(d.getMinutes());
  }

  tick();
  setInterval(tick, 10000);
  paint();
})();`
      }
    },
    {
      id: 'ui_pixel_page_3',
      name: '像素 · 道具商店',
      description: '像素道具商店目录：网格格子展示像素图标与稀有度描边价格，顶部稀有度筛选标签，底部结算栏实时累计金币与件数。',
      category: 'page',
      subCategoryId: 'sc_p_catalog',
      tags: ['pixel', 'page', 'shop', 'items'],
      files: {
        html: `<!DOCTYPE html>
<html lang="zh-CN">
<head>
<meta charset="UTF-8" />
<meta name="viewport" content="width=device-width, initial-scale=1.0" />
<title>道具商店 · Pixel</title>
<link rel="stylesheet" href="./style.css" />
</head>
<body>
<header class="bar">
  <span class="bar__brand"><i class="bar__mark" aria-hidden="true"></i>ITEM SHOP</span>
  <span class="bar__gold" id="gold">持有 240 G</span>
</header>

<main class="wrap">
  <div class="filters" id="filters">
    <button class="filter is-on" type="button" data-kind="all">全部</button>
    <button class="filter" type="button" data-kind="common">普通</button>
    <button class="filter" type="button" data-kind="rare">稀有</button>
    <button class="filter" type="button" data-kind="epic">史诗</button>
    <button class="filter" type="button" data-kind="legend">传说</button>
    <button class="filter" type="button" data-kind="weapon">武器</button>
    <button class="filter" type="button" data-kind="potion">消耗品</button>
  </div>

  <ul class="grid" id="grid">
    <li class="item item--common" data-kind="common" data-type="weapon" data-price="120" data-name="铁剑" data-desc="一把用旧的铁剑，勉强能砍开史莱姆。">
      <span class="item__icon">
        <svg viewBox="0 0 16 16" aria-hidden="true"><rect x="7" y="0" width="2" height="2" /><rect x="6" y="2" width="4" height="8" /><rect x="4" y="10" width="8" height="2" /><rect x="7" y="12" width="2" height="4" /></svg>
      </span>
      <span class="item__name">铁剑</span>
      <span class="item__kind">武器</span>
      <span class="item__price">120 G</span>
      <button class="item__buy" type="button">购买</button>
    </li>

    <li class="item item--common" data-kind="common" data-type="potion" data-price="40" data-name="治疗药水" data-desc="苦味的草药水，恢复 20 点生命。">
      <span class="item__icon">
        <svg viewBox="0 0 16 16" aria-hidden="true"><rect x="7" y="0" width="2" height="2" /><rect x="6" y="2" width="4" height="2" /><rect x="4" y="4" width="8" height="2" /><rect x="3" y="6" width="10" height="8" /><rect x="5" y="14" width="6" height="2" /></svg>
      </span>
      <span class="item__name">治疗药水</span>
      <span class="item__kind">消耗品</span>
      <span class="item__price">40 G</span>
      <button class="item__buy" type="button">购买</button>
    </li>

    <li class="item item--rare" data-kind="rare" data-type="weapon" data-price="880" data-name="秘银盾" data-desc="会发热的银色盾牌，防御 +14。">
      <span class="item__icon">
        <svg viewBox="0 0 16 16" aria-hidden="true"><rect x="3" y="1" width="10" height="2" /><rect x="1" y="3" width="14" height="2" /><rect x="1" y="5" width="14" height="2" /><rect x="2" y="7" width="12" height="2" /><rect x="3" y="9" width="10" height="2" /><rect x="5" y="11" width="6" height="2" /><rect x="7" y="13" width="2" height="2" /></svg>
      </span>
      <span class="item__name">秘银盾</span>
      <span class="item__kind">防具</span>
      <span class="item__price">880 G</span>
      <button class="item__buy" type="button">购买</button>
    </li>

    <li class="item item--rare" data-kind="rare" data-type="potion" data-price="260" data-name="魔力药剂" data-desc="冰蓝色的液体，恢复 30 点魔力。">
      <span class="item__icon">
        <svg viewBox="0 0 16 16" aria-hidden="true"><rect x="7" y="0" width="2" height="2" /><rect x="6" y="2" width="4" height="2" /><rect x="4" y="4" width="8" height="2" /><rect x="3" y="6" width="10" height="8" /><rect x="5" y="14" width="6" height="2" /></svg>
      </span>
      <span class="item__name">魔力药剂</span>
      <span class="item__kind">消耗品</span>
      <span class="item__price">260 G</span>
      <button class="item__buy" type="button">购买</button>
    </li>

    <li class="item item--epic" data-kind="epic" data-type="weapon" data-price="2400" data-name="黄铜钥" data-desc="锈迹斑斑却从未折断，藏着什么。">
      <span class="item__icon">
        <svg viewBox="0 0 16 16" aria-hidden="true"><rect x="1" y="5" width="8" height="2" /><rect x="1" y="9" width="8" height="2" /><rect x="1" y="5" width="2" height="6" /><rect x="7" y="5" width="2" height="6" /><rect x="9" y="7" width="6" height="2" /><rect x="10" y="9" width="2" height="4" /><rect x="13" y="9" width="2" height="2" /></svg>
      </span>
      <span class="item__name">黄铜钥</span>
      <span class="item__kind">任务道具</span>
      <span class="item__price">2400 G</span>
      <button class="item__buy" type="button">购买</button>
    </li>

    <li class="item item--epic" data-kind="epic" data-type="potion" data-price="3100" data-name="星辉结晶" data-desc="碎裂的星光凝成的一角，永远在发烫。">
      <span class="item__icon">
        <svg viewBox="0 0 16 16" aria-hidden="true"><rect x="6" y="1" width="4" height="2" /><rect x="4" y="3" width="8" height="2" /><rect x="2" y="5" width="12" height="2" /><rect x="3" y="7" width="10" height="4" /><rect x="5" y="11" width="6" height="4" /></svg>
      </span>
      <span class="item__name">星辉结晶</span>
      <span class="item__kind">素材</span>
      <span class="item__price">3100 G</span>
      <button class="item__buy" type="button">购买</button>
    </li>

    <li class="item item--legend" data-kind="legend" data-type="weapon" data-price="9600" data-name="王之残刃" data-desc="断成两截的传说之剑，锋刃仍然割手。">
      <span class="item__icon">
        <svg viewBox="0 0 16 16" aria-hidden="true"><rect x="7" y="0" width="2" height="2" /><rect x="6" y="2" width="4" height="8" /><rect x="4" y="10" width="8" height="2" /><rect x="7" y="12" width="2" height="4" /></svg>
      </span>
      <span class="item__name">王之残刃</span>
      <span class="item__kind">传说武器</span>
      <span class="item__price">9600 G</span>
      <button class="item__buy" type="button">购买</button>
    </li>

    <li class="item item--legend" data-kind="legend" data-type="potion" data-price="12800" data-name="古卷残页" data-desc="写满看不懂的符文的羊皮纸。">
      <span class="item__icon">
        <svg viewBox="0 0 16 16" aria-hidden="true"><rect x="2" y="1" width="12" height="2" /><rect x="4" y="3" width="8" height="10" /><rect x="2" y="13" width="12" height="2" /><rect class="cut" x="6" y="6" width="4" height="1" /><rect class="cut" x="6" y="9" width="4" height="1" /></svg>
      </span>
      <span class="item__name">古卷残页</span>
      <span class="item__kind">遗物</span>
      <span class="item__price">12800 G</span>
      <button class="item__buy" type="button">购买</button>
    </li>
  </ul>

  <p class="empty" id="empty" hidden>该筛选条件下没有可售道具</p>
</main>

<section class="checkout">
  <span class="checkout__label">已选 <b id="count">0</b> 件</span>
  <span class="checkout__sum" id="sum">合计 0 G</span>
  <button class="checkout__btn" type="button" id="pay">结算</button>
</section>

<script src="./script.js"></script>
</body>
</html>`,
        css: `:root{
  --bg:#14101c;
  --panel:#1e1830;
  --panel-2:#271e3f;
  --line:#4a3a6b;
  --ink:#efe9ff;
  --ink-2:#a596c8;
  --common:#8f8aa3;
  --rare:#3f7ce0;
  --epic:#a855f7;
  --legend:#ffc63f;
  --gold:#ffc63f;
  --shadow:#0b0812;
  --mono:ui-monospace,"Cascadia Code",Consolas,"PingFang SC","Microsoft YaHei",monospace;
}
*{box-sizing:border-box;border-radius:0}
body{
  margin:0;
  min-height:100vh;
  padding-bottom:96px;
  background:var(--bg);
  color:var(--ink);
  font-family:var(--mono);
  font-size:14px;
  line-height:1.7;
  letter-spacing:.04em;
  -webkit-font-smoothing:none;
}
.bar{
  display:flex;
  align-items:center;
  justify-content:space-between;
  gap:16px;
  padding:16px 32px;
  background:var(--panel);
  border-bottom:4px solid var(--line);
}
.bar__brand{display:flex;align-items:center;gap:12px;font-size:14px;font-weight:700;letter-spacing:.22em}
.bar__mark{width:16px;height:16px;background:var(--legend);box-shadow:4px 4px 0 var(--shadow)}
.bar__gold{font-size:13px;letter-spacing:.1em;color:var(--gold)}
.wrap{max-width:1040px;margin:0 auto;padding:32px 32px 48px}
.filters{display:flex;flex-wrap:wrap;gap:8px;margin-bottom:24px}
.filter{
  padding:8px 18px;
  font-family:var(--mono);
  font-size:12px;
  letter-spacing:.12em;
  color:var(--ink-2);
  background:var(--panel);
  border:2px solid var(--line);
  cursor:pointer;
  transition:transform .06s steps(2,end),box-shadow .06s steps(2,end),color .12s steps(2,end);
}
.filter:hover{color:var(--ink)}
.filter:active{transform:translate(4px,4px);box-shadow:none}
.filter.is-on{color:#14101c;background:var(--legend);border-color:var(--legend)}
.grid{
  display:grid;
  grid-template-columns:repeat(4,minmax(0,1fr));
  gap:16px;
  margin:0;
  padding:0;
  list-style:none;
}
.item{
  position:relative;
  display:flex;
  flex-direction:column;
  align-items:center;
  gap:8px;
  padding:24px 16px 16px;
  background:var(--panel);
  border:2px solid var(--line);
  box-shadow:inset 0 0 0 2px var(--panel-2),4px 4px 0 var(--shadow);
}
.item.is-hidden{display:none}
.item--common{border-color:var(--common)}
.item--rare{border-color:var(--rare)}
.item--epic{border-color:var(--epic)}
.item--legend{border-color:var(--legend)}
.item__icon{display:grid;place-items:center;width:56px;height:56px;background:#171122;border:2px solid var(--line)}
.item__icon svg{width:40px;height:40px;fill:currentColor;shape-rendering:crispEdges}
.item__icon svg .cut{fill:#171122}
.item--common .item__icon{color:var(--common)}
.item--rare .item__icon{color:var(--rare)}
.item--epic .item__icon{color:var(--epic)}
.item--legend .item__icon{color:var(--legend)}
.item__name{font-size:15px;font-weight:700;letter-spacing:.04em}
.item__kind{font-size:11px;letter-spacing:.1em;color:var(--ink-2)}
.item__price{font-family:var(--mono);font-size:14px;font-weight:700;color:var(--gold)}
.item__buy{
  width:100%;
  margin-top:4px;
  padding:8px 0;
  font-family:var(--mono);
  font-size:12px;
  font-weight:700;
  letter-spacing:.14em;
  color:var(--ink);
  background:var(--panel-2);
  border:2px solid var(--line);
  box-shadow:3px 3px 0 var(--shadow);
  cursor:pointer;
  transition:transform .06s steps(2,end),box-shadow .06s steps(2,end),background .12s steps(2,end);
}
.item__buy:hover{background:#332650}
.item__buy:active{transform:translate(3px,3px);box-shadow:0 0 0 var(--shadow)}
.item__buy.is-on{color:#14101c;background:var(--legend);border-color:var(--legend)}
.empty{margin:0;padding:48px;text-align:center;font-size:13px;color:var(--ink-2);background:var(--panel);border:2px dashed var(--line)}
.checkout{
  position:fixed;
  left:0;right:0;bottom:0;
  z-index:5;
  display:flex;
  align-items:center;
  gap:24px;
  padding:16px 32px;
  background:var(--panel);
  border-top:4px solid var(--line);
}
.checkout__label{font-size:13px;letter-spacing:.1em;color:var(--ink-2)}
.checkout__label b{color:var(--ink)}
.checkout__sum{font-size:15px;font-weight:700;color:var(--gold)}
.checkout__btn{
  margin-left:auto;
  padding:10px 32px;
  font-family:var(--mono);
  font-size:14px;
  font-weight:700;
  letter-spacing:.2em;
  color:#14101c;
  background:var(--legend);
  border:2px solid var(--legend);
  box-shadow:4px 4px 0 var(--shadow);
  cursor:pointer;
  transition:transform .06s steps(2,end),box-shadow .06s steps(2,end);
}
.checkout__btn:active{transform:translate(4px,4px);box-shadow:0 0 0 var(--shadow)}
.checkout__btn[disabled]{opacity:.45;cursor:not-allowed}
@media (max-width:900px){
  .grid{grid-template-columns:repeat(2,minmax(0,1fr))}
  .bar{padding:16px}
  .wrap{padding:24px 16px 40px}
  .checkout{gap:12px;padding:12px 16px}
  .checkout__label{display:none}
}`,
        js: `/* 商店：稀有度筛选、加入清单与结算 */
(function () {
  var filters = Array.prototype.slice.call(document.querySelectorAll('#filters .filter'));
  var items = Array.prototype.slice.call(document.querySelectorAll('#grid .item'));
  var empty = document.getElementById('empty');
  var countEl = document.getElementById('count');
  var sumEl = document.getElementById('sum');
  var pay = document.getElementById('pay');
  var goldEl = document.getElementById('gold');
  var gold = 240;
  var count = 0;
  var sum = 0;

  filters.forEach(function (filter) {
    filter.addEventListener('click', function () {
      filters.forEach(function (f) { f.classList.remove('is-on'); });
      filter.classList.add('is-on');
      var kind = filter.dataset.kind;
      var visible = 0;
      items.forEach(function (item) {
        var show = kind === 'all' || item.dataset.kind === kind || item.dataset.type === kind;
        item.classList.toggle('is-hidden', !show);
        if (show) { visible += 1; }
      });
      empty.hidden = visible > 0;
    });
  });

  items.forEach(function (item) {
    var btn = item.querySelector('.item__buy');
    btn.addEventListener('click', function () {
      var price = Number(item.dataset.price);
      var on = btn.classList.toggle('is-on');
      if (on) {
        count += 1;
        sum += price;
        btn.textContent = '已加入';
      } else {
        count -= 1;
        sum -= price;
        btn.textContent = '购买';
      }
      countEl.textContent = count;
      sumEl.textContent = '合计 ' + sum + ' G';
      pay.disabled = count === 0;
    });
  });

  pay.addEventListener('click', function () {
    if (count === 0) { return; }
    if (sum > gold) {
      pay.textContent = '金币不足';
      setTimeout(function () { pay.textContent = '结算'; }, 1500);
      return;
    }
    gold -= sum;
    goldEl.textContent = '持有 ' + gold + ' G';
    count = 0;
    sum = 0;
    countEl.textContent = '0';
    sumEl.textContent = '合计 0 G';
    pay.disabled = true;
    pay.textContent = '交易完成';
    document.querySelectorAll('.item__buy').forEach(function (btn) {
      btn.classList.remove('is-on');
      btn.textContent = '购买';
    });
    setTimeout(function () { pay.textContent = '结算'; }, 1500);
  });
})();`
      }
    },
    {
      id: 'ui_pixel_page_4',
      name: '像素 · 角色创建',
      description: '角色创建表单：像素职业图标按钮组、难度分段选择与昵称输入，右侧实时预览角色像素像与派生属性。',
      category: 'page',
      subCategoryId: 'sc_p_form',
      tags: ['pixel', 'page', 'creator', 'rpg'],
      files: {
        html: `<!DOCTYPE html>
<html lang="zh-CN">
<head>
<meta charset="UTF-8" />
<meta name="viewport" content="width=device-width, initial-scale=1.0" />
<title>角色创建 · Pixel</title>
<link rel="stylesheet" href="./style.css" />
</head>
<body>
<header class="bar">
  <span class="bar__brand">NEW GAME</span>
  <span class="bar__step">STEP 1 / 3</span>
</header>

<main class="wrap">
  <form class="form" id="form" novalidate>
    <section class="block">
      <h2 class="block__title">昵称</h2>
      <label class="field">
        <span class="field__label">角色名称</span>
        <input class="field__input" type="text" name="nick" maxlength="12" placeholder="最多 12 个字符" autocomplete="off" />
      </label>
      <p class="error" id="error" hidden>昵称不能为空，且不能超过 12 个字符</p>
    </section>

    <section class="block">
      <h2 class="block__title">职业</h2>
      <div class="jobs" id="jobs">
        <button class="job is-on" type="button" data-job="warrior" data-hp="120" data-mp="30" data-atk="18">
          <span class="job__icon">
            <svg viewBox="0 0 16 16" aria-hidden="true"><rect x="7" y="0" width="2" height="2" /><rect x="6" y="2" width="4" height="8" /><rect x="4" y="10" width="8" height="2" /><rect x="7" y="12" width="2" height="4" /></svg>
          </span>
          <span class="job__name">战士</span>
        </button>
        <button class="job" type="button" data-job="mage" data-hp="70" data-mp="120" data-atk="8">
          <span class="job__icon">
            <svg viewBox="0 0 16 16" aria-hidden="true"><rect x="7" y="0" width="2" height="2" /><rect x="6" y="2" width="4" height="2" /><rect x="4" y="4" width="8" height="2" /><rect x="3" y="6" width="10" height="8" /><rect x="5" y="14" width="6" height="2" /></svg>
          </span>
          <span class="job__name">法师</span>
        </button>
        <button class="job" type="button" data-job="ranger" data-hp="90" data-mp="60" data-atk="14">
          <span class="job__icon">
            <svg viewBox="0 0 16 16" aria-hidden="true"><rect x="4" y="1" width="2" height="2" /><rect x="2" y="3" width="2" height="10" /><rect x="4" y="13" width="2" height="2" /><rect x="6" y="7" width="7" height="2" /><rect x="13" y="5" width="2" height="6" /><rect x="15" y="7" width="1" height="2" /></svg>
          </span>
          <span class="job__name">游侠</span>
        </button>
        <button class="job" type="button" data-job="rogue" data-hp="80" data-mp="80" data-atk="12">
          <span class="job__icon">
            <svg viewBox="0 0 16 16" aria-hidden="true"><rect x="6" y="1" width="4" height="2" /><rect x="4" y="3" width="8" height="2" /><rect x="4" y="5" width="8" height="2" /><rect x="5" y="7" width="6" height="4" /><rect x="6" y="11" width="4" height="4" /></svg>
          </span>
          <span class="job__name">盗贼</span>
        </button>
      </div>
    </section>

    <section class="block">
      <h2 class="block__title">难度</h2>
      <div class="seg" id="seg">
        <button class="seg__item is-on" type="button" data-diff="1">简单</button>
        <button class="seg__item" type="button" data-diff="2">普通</button>
        <button class="seg__item" type="button" data-diff="3">困难</button>
        <button class="seg__item" type="button" data-diff="4">噩梦</button>
      </div>
      <p class="seg__hint" id="diffHint">敌人生命 ×1.0，掉落率 100%</p>
    </section>

    <section class="block">
      <h2 class="block__title">存档位</h2>
      <div class="saves" id="saves">
        <button class="save is-on" type="button" data-slot="SLOT 1">
          <span class="save__no">SLOT 1</span>
          <span class="save__info">Lv.12 雷恩 · 地下墓穴</span>
          <span class="save__date">2026-11-28</span>
        </button>
        <button class="save" type="button" data-slot="SLOT 2">
          <span class="save__no">SLOT 2</span>
          <span class="save__info">空存档位</span>
          <span class="save__date">—</span>
        </button>
        <button class="save" type="button" data-slot="SLOT 3">
          <span class="save__no">SLOT 3</span>
          <span class="save__info">空存档位</span>
          <span class="save__date">—</span>
        </button>
      </div>
    </section>

    <button class="submit" type="submit">开始新游戏</button>
  </form>

  <aside class="preview">
    <h2 class="preview__title">预览</h2>
    <div class="preview__box">
      <span class="preview__face" id="face"></span>
      <span class="preview__lv" id="previewLv">LV.1</span>
    </div>
    <dl class="preview__stats">
      <div><dt>生命</dt><dd id="statHp">120</dd></div>
      <div><dt>魔力</dt><dd id="statMp">30</dd></div>
      <div><dt>攻击</dt><dd id="statAtk">18</dd></div>
    </dl>
    <p class="preview__name" id="previewName">未命名旅人</p>
    <p class="preview__meta" id="previewMeta">战士 · 简单 · SLOT 1</p>
  </aside>
</main>

<script src="./script.js"></script>
</body>
</html>`,
        css: `:root{
  --bg:#0f1410;
  --panel:#182018;
  --panel-2:#20291f;
  --line:#3d5238;
  --ink:#e9f4e2;
  --ink-2:#9db596;
  --leaf:#8bac0f;
  --leaf-2:#9bbc0f;
  --gold:#ffc63f;
  --danger:#e0483f;
  --shadow:#070b06;
  --mono:ui-monospace,"Cascadia Code",Consolas,"PingFang SC","Microsoft YaHei",monospace;
}
*{box-sizing:border-box;border-radius:0}
body{
  margin:0;
  min-height:100vh;
  background:var(--bg);
  color:var(--ink);
  font-family:var(--mono);
  font-size:14px;
  line-height:1.7;
  letter-spacing:.04em;
  -webkit-font-smoothing:none;
}
.bar{
  display:flex;
  align-items:center;
  justify-content:space-between;
  gap:16px;
  padding:16px 32px;
  background:var(--panel);
  border-bottom:4px solid var(--line);
}
.bar__brand{font-size:14px;font-weight:700;letter-spacing:.26em;color:var(--leaf-2)}
.bar__step{font-size:12px;letter-spacing:.16em;color:var(--ink-2)}
.wrap{
  display:grid;
  grid-template-columns:minmax(0,1fr) 280px;
  gap:24px;
  align-items:start;
  max-width:980px;
  margin:0 auto;
  padding:32px 32px 64px;
}
.form{display:flex;flex-direction:column;gap:24px}
.block{
  padding:24px;
  background:var(--panel);
  border:2px solid var(--line);
  box-shadow:inset 0 0 0 2px var(--panel-2),4px 4px 0 var(--shadow);
}
.block__title{
  margin:0 0 20px;
  font-size:13px;
  letter-spacing:.24em;
  color:var(--leaf-2);
  padding-bottom:12px;
  border-bottom:2px solid var(--line);
}
.field{display:flex;flex-direction:column;gap:8px}
.field__label{font-size:12px;letter-spacing:.1em;color:var(--ink-2)}
.field__input{
  height:40px;
  padding:0 12px;
  font-family:var(--mono);
  font-size:15px;
  color:var(--ink);
  background:#0c100c;
  border:2px solid var(--line);
  outline:none;
  transition:border-color .12s steps(2,end),box-shadow .12s steps(2,end);
}
.field__input:focus{border-color:var(--leaf-2);box-shadow:0 0 0 2px var(--panel),0 0 0 4px var(--leaf-2)}
.field__input.is-bad{border-color:var(--danger)}
.error{margin:12px 0 0;font-size:12px;color:var(--danger)}
.jobs{display:grid;grid-template-columns:repeat(4,1fr);gap:16px}
.job{
  display:flex;
  flex-direction:column;
  align-items:center;
  gap:12px;
  padding:16px 8px;
  font-family:var(--mono);
  color:var(--ink);
  background:var(--panel-2);
  border:2px solid var(--line);
  cursor:pointer;
  transition:transform .06s steps(2,end),box-shadow .06s steps(2,end),border-color .12s steps(2,end);
}
.job:hover{border-color:var(--leaf)}
.job:active{transform:translate(3px,3px);box-shadow:none}
.job.is-on{border-color:var(--leaf-2);box-shadow:inset 0 0 0 2px #2b3a20}
.job__icon{display:grid;place-items:center;width:48px;height:48px;background:#0c100c;border:2px solid var(--line)}
.job__icon svg{width:32px;height:32px;fill:currentColor;shape-rendering:crispEdges}
.job.is-on .job__icon{color:var(--leaf-2)}
.job__name{font-size:13px;letter-spacing:.08em}
.seg{display:flex;gap:0;border:2px solid var(--line);background:var(--panel-2)}
.seg__item{
  flex:1;
  height:38px;
  font-family:var(--mono);
  font-size:13px;
  letter-spacing:.1em;
  color:var(--ink-2);
  background:transparent;
  border:0;
  border-right:2px solid var(--line);
  cursor:pointer;
  transition:background .12s steps(2,end),color .12s steps(2,end);
}
.seg__item:last-child{border-right:0}
.seg__item:hover{color:var(--ink)}
.seg__item.is-on{color:#0f1410;background:var(--leaf-2)}
.seg__hint{margin:12px 0 0;font-size:12px;color:var(--ink-2)}
.saves{display:grid;gap:8px}
.save{
  display:grid;
  grid-template-columns:88px minmax(0,1fr) 108px;
  align-items:center;
  gap:16px;
  padding:14px 16px;
  font-family:var(--mono);
  font-size:13px;
  text-align:left;
  color:var(--ink);
  background:var(--panel-2);
  border:2px solid var(--line);
  cursor:pointer;
  transition:border-color .12s steps(2,end);
}
.save:hover{border-color:var(--leaf)}
.save.is-on{border-color:var(--leaf-2);box-shadow:inset 0 0 0 2px #2b3a20}
.save__no{font-size:12px;letter-spacing:.12em;color:var(--leaf-2)}
.save__info{color:var(--ink-2)}
.save__date{text-align:right;font-size:12px;color:var(--ink-2)}
.submit{
  height:48px;
  font-family:var(--mono);
  font-size:15px;
  font-weight:700;
  letter-spacing:.24em;
  color:#0f1410;
  background:var(--leaf-2);
  border:2px solid var(--leaf-2);
  box-shadow:4px 4px 0 var(--shadow);
  cursor:pointer;
  transition:transform .06s steps(2,end),box-shadow .06s steps(2,end),background .12s steps(2,end);
}
.submit:hover{background:#b5d94a}
.submit:active{transform:translate(4px,4px);box-shadow:0 0 0 var(--shadow)}
.preview{
  padding:24px;
  background:var(--panel);
  border:2px solid var(--line);
  box-shadow:inset 0 0 0 2px var(--panel-2),4px 4px 0 var(--shadow);
}
.preview__title{margin:0 0 20px;font-size:13px;letter-spacing:.24em;color:var(--leaf-2)}
.preview__box{position:relative;width:100%;aspect-ratio:1;background:#0c100c;border:2px solid var(--line)}
.preview__face{
  position:absolute;
  left:50%;
  top:50%;
  width:4px;
  height:4px;
  margin:-32px 0 0 -32px;
  box-shadow:
    16px 0 0 var(--leaf-2),20px 0 0 var(--leaf-2),24px 0 0 var(--leaf-2),28px 0 0 var(--leaf-2),
    12px 4px 0 var(--leaf-2),16px 4px 0 var(--leaf-2),20px 4px 0 var(--leaf-2),24px 4px 0 var(--leaf-2),28px 4px 0 var(--leaf-2),32px 4px 0 var(--leaf-2),
    12px 8px 0 #e8c090,16px 8px 0 #e8c090,20px 8px 0 #e8c090,24px 8px 0 #e8c090,28px 8px 0 #e8c090,32px 8px 0 #e8c090,
    12px 12px 0 #e8c090,20px 12px 0 #1d2a16,24px 12px 0 #1d2a16,32px 12px 0 #e8c090,
    12px 16px 0 #e8c090,16px 16px 0 #e8c090,20px 16px 0 #e8c090,24px 16px 0 #e8c090,28px 16px 0 #e8c090,32px 16px 0 #e8c090,
    12px 20px 0 #6b4a2a,16px 20px 0 #6b4a2a,20px 20px 0 #6b4a2a,24px 20px 0 #6b4a2a,28px 20px 0 #6b4a2a,32px 20px 0 #6b4a2a,
    16px 24px 0 #6b4a2a,20px 24px 0 #6b4a2a,24px 24px 0 #6b4a2a,28px 24px 0 #6b4a2a,
    20px 28px 0 #6b4a2a,24px 28px 0 #6b4a2a;
}
.preview__lv{position:absolute;left:4px;bottom:4px;padding:2px 8px;font-size:11px;color:#0f1410;background:var(--gold)}
.preview__stats{display:grid;grid-template-columns:repeat(3,1fr);gap:8px;margin:20px 0 0;padding:16px 0;border-top:2px solid var(--line);border-bottom:2px solid var(--line)}
.preview__stats div{display:flex;flex-direction:column;gap:4px}
.preview__stats dt{font-size:11px;letter-spacing:.1em;color:var(--ink-2)}
.preview__stats dd{margin:0;font-size:18px;font-weight:700;color:var(--leaf-2)}
.preview__name{margin:16px 0 4px;font-size:15px;font-weight:700;letter-spacing:.06em}
.preview__meta{margin:0;font-size:12px;color:var(--ink-2)}
@media (max-width:860px){
  .wrap{grid-template-columns:1fr;padding:24px 16px 48px}
  .jobs{grid-template-columns:repeat(2,1fr)}
  .save{grid-template-columns:1fr;gap:4px}
  .save__date{text-align:left}
}`,
        js: `/* 角色创建：职业、难度、存档位与实时预览 */
(function () {
  var form = document.getElementById('form');
  var nick = form.elements.nick;
  var errorEl = document.getElementById('error');
  var jobs = Array.prototype.slice.call(document.querySelectorAll('#jobs .job'));
  var segItems = Array.prototype.slice.call(document.querySelectorAll('#seg .seg__item'));
  var saves = Array.prototype.slice.call(document.querySelectorAll('#saves .save'));
  var diffHint = document.getElementById('diffHint');
  var statHp = document.getElementById('statHp');
  var statMp = document.getElementById('statMp');
  var statAtk = document.getElementById('statAtk');
  var previewName = document.getElementById('previewName');
  var previewMeta = document.getElementById('previewMeta');

  var diffText = {
    '1': '敌人生命 ×1.0，掉落率 100%',
    '2': '敌人生命 ×1.4，掉落率 80%',
    '3': '敌人生命 ×1.9，掉落率 55%',
    '4': '敌人生命 ×2.6，掉落率 30%'
  };

  var job = jobs[0];
  var diff = '1';
  var slot = 'SLOT 1';

  function paint() {
    statHp.textContent = job.dataset.hp;
    statMp.textContent = job.dataset.mp;
    statAtk.textContent = job.dataset.atk;
    previewName.textContent = nick.value.trim() || '未命名旅人';
    previewMeta.textContent = job.dataset.job + ' · ' + segItems.filter(function (s) { return s.classList.contains('is-on'); })[0].textContent + ' · ' + slot;
  }

  jobs.forEach(function (item) {
    item.addEventListener('click', function () {
      jobs.forEach(function (j) { j.classList.remove('is-on'); });
      item.classList.add('is-on');
      job = item;
      paint();
    });
  });

  segItems.forEach(function (item) {
    item.addEventListener('click', function () {
      segItems.forEach(function (s) { s.classList.remove('is-on'); });
      item.classList.add('is-on');
      diff = item.dataset.diff;
      diffHint.textContent = diffText[diff];
      paint();
    });
  });

  saves.forEach(function (item) {
    item.addEventListener('click', function () {
      saves.forEach(function (s) { s.classList.remove('is-on'); });
      item.classList.add('is-on');
      slot = item.dataset.slot;
      paint();
    });
  });

  nick.addEventListener('input', function () {
    nick.classList.remove('is-bad');
    errorEl.hidden = true;
    paint();
  });

  form.addEventListener('submit', function (event) {
    event.preventDefault();
    var value = nick.value.trim();
    if (!value || value.length > 12) {
      nick.classList.add('is-bad');
      errorEl.hidden = false;
      return;
    }
    errorEl.hidden = true;
    var btn = form.querySelector('.submit');
    btn.textContent = '正在写入 ' + slot + ' …';
    btn.disabled = true;
    setTimeout(function () {
      btn.disabled = false;
      btn.textContent = '开始新游戏';
    }, 1500);
  });

  paint();
})();`
      }
    },
    {
      id: 'ui_pixel_card_1',
      name: '像素 · 道具展示卡',
      description: '像素道具展示卡：方块图标框、名称与描述分栏，稀有度以描边色块标注，底部展示属性与获取条件。',
      category: 'card',
      subCategoryId: 'sc_c_display',
      tags: ['pixel', 'card', 'item', 'display'],
      files: {
        html: `<!DOCTYPE html>
<html lang="zh-CN">
<head>
<meta charset="UTF-8" />
<meta name="viewport" content="width=device-width, initial-scale=1.0" />
<title>道具展示卡 · Pixel</title>
<link rel="stylesheet" href="./style.css" />
</head>
<body>
<main class="stage">
  <article class="card card--legend">
    <header class="card__top">
      <span class="card__icon">
        <svg viewBox="0 0 16 16" aria-hidden="true"><rect x="7" y="0" width="2" height="2" /><rect x="6" y="2" width="4" height="8" /><rect x="4" y="10" width="8" height="2" /><rect x="7" y="12" width="2" height="4" /></svg>
      </span>
      <div class="card__id">
        <h2 class="card__name">王之残刃</h2>
        <span class="card__rarity">传说</span>
      </div>
      <span class="card__no">No.004</span>
    </header>

    <p class="card__desc">
      断成两截的传说之剑，锋刃仍然割手。持有者会在每个回合结束时失去一点生命。
    </p>

    <ul class="card__stats">
      <li><span>攻击</span><strong>+32</strong></li>
      <li><span>重量</span><strong>4</strong></li>
      <li><span>耐久</span><strong>9/9</strong></li>
    </ul>

    <footer class="card__foot">
      <span class="card__where">获取 · 地下墓穴 B3</span>
      <button class="card__btn" type="button" id="pick">拾取</button>
    </footer>
  </article>
</main>

<script src="./script.js"></script>
</body>
</html>`,
        css: `:root{
  --bg:#120f0a;
  --panel:#1d1810;
  --panel-2:#262013;
  --line:#5a4526;
  --ink:#f6ecd8;
  --ink-2:#b6a184;
  --legend:#ffc63f;
  --shadow:#090603;
  --mono:ui-monospace,"Cascadia Code",Consolas,"PingFang SC","Microsoft YaHei",monospace;
}
*{box-sizing:border-box;border-radius:0}
body{
  margin:0;
  min-height:100vh;
  display:grid;
  place-items:center;
  padding:40px 16px;
  background:var(--bg);
  color:var(--ink);
  font-family:var(--mono);
  font-size:14px;
  line-height:1.7;
  letter-spacing:.04em;
  -webkit-font-smoothing:none;
}
.stage{width:min(400px,100%)}
.card{
  padding:24px;
  background:var(--panel);
  border:4px solid var(--legend);
  box-shadow:inset 0 0 0 2px var(--panel-2),6px 6px 0 var(--shadow);
}
.card__top{display:flex;align-items:center;gap:16px}
.card__icon{
  display:grid;
  place-items:center;
  width:64px;
  height:64px;
  flex:none;
  color:var(--legend);
  background:#0d0a06;
  border:2px solid var(--line);
  box-shadow:inset 0 0 0 2px #241d11;
}
.card__icon svg{width:40px;height:40px;fill:currentColor;shape-rendering:crispEdges}
.card__id{display:flex;flex-direction:column;gap:8px;min-width:0}
.card__name{margin:0;font-size:19px;font-weight:700;letter-spacing:.04em}
.card__rarity{
  align-self:flex-start;
  padding:2px 10px;
  font-size:11px;
  letter-spacing:.16em;
  color:#120f0a;
  background:var(--legend);
}
.card__no{margin-left:auto;align-self:flex-start;font-size:11px;letter-spacing:.12em;color:var(--ink-2)}
.card__desc{
  margin:20px 0 0;
  padding:16px 0;
  border-top:2px solid var(--line);
  border-bottom:2px solid var(--line);
  font-size:13px;
  color:var(--ink-2);
}
.card__stats{display:grid;grid-template-columns:repeat(3,1fr);gap:8px;margin:16px 0 0;padding:0;list-style:none}
.card__stats li{display:flex;flex-direction:column;gap:4px;padding:8px 12px;background:var(--panel-2);border:2px solid var(--line)}
.card__stats span{font-size:11px;letter-spacing:.1em;color:var(--ink-2)}
.card__stats strong{font-size:16px;color:var(--legend)}
.card__foot{display:flex;align-items:center;justify-content:space-between;gap:16px;margin-top:20px}
.card__where{font-size:12px;color:var(--ink-2)}
.card__btn{
  padding:9px 24px;
  font-family:var(--mono);
  font-size:13px;
  font-weight:700;
  letter-spacing:.16em;
  color:#120f0a;
  background:var(--legend);
  border:2px solid var(--legend);
  box-shadow:3px 3px 0 var(--shadow);
  cursor:pointer;
  transition:transform .06s steps(2,end),box-shadow .06s steps(2,end),background .12s steps(2,end);
}
.card__btn:active{transform:translate(3px,3px);box-shadow:0 0 0 var(--shadow)}
.card__btn.is-on{color:var(--legend);background:transparent}`,
        js: `/* 道具卡：拾取状态切换 */
(function () {
  var btn = document.getElementById('pick');
  btn.addEventListener('click', function () {
    var on = btn.classList.toggle('is-on');
    btn.textContent = on ? '已入背包' : '拾取';
  });
})();`
      }
    },
    {
      id: 'ui_pixel_card_2',
      name: '像素 · 战绩数据卡',
      description: '存档战绩数据卡：方块柱状像素图配关键数值与最高纪录线，可切换周期重绘图表。',
      category: 'card',
      subCategoryId: 'sc_c_data',
      tags: ['pixel', 'card', 'record', 'chart'],
      files: {
        html: `<!DOCTYPE html>
<html lang="zh-CN">
<head>
<meta charset="UTF-8" />
<meta name="viewport" content="width=device-width, initial-scale=1.0" />
<title>战绩数据卡 · Pixel</title>
<link rel="stylesheet" href="./style.css" />
</head>
<body>
<main class="stage">
  <article class="card">
    <header class="card__head">
      <div>
        <span class="card__label">近 12 场通关得分</span>
        <strong class="card__value" id="total">8,940</strong>
      </div>
      <span class="card__delta" id="delta">▲ 12.4%</span>
    </header>

    <div class="chart">
      <svg viewBox="0 0 288 96" preserveAspectRatio="none" aria-label="通关得分柱状图">
        <g id="bars">
          <rect id="b0" x="0" y="64" width="16" height="32" />
          <rect id="b1" x="24" y="48" width="16" height="48" />
          <rect id="b2" x="48" y="72" width="16" height="24" />
          <rect id="b3" x="72" y="32" width="16" height="64" />
          <rect id="b4" x="96" y="56" width="16" height="40" />
          <rect id="b5" x="120" y="24" width="16" height="72" />
          <rect id="b6" x="144" y="40" width="16" height="56" />
          <rect id="b7" x="168" y="8" width="16" height="88" />
          <rect id="b8" x="192" y="52" width="16" height="44" />
          <rect id="b9" x="216" y="36" width="16" height="60" />
          <rect id="b10" x="240" y="16" width="16" height="80" />
          <rect id="b11" x="264" y="44" width="16" height="52" />
        </g>
        <path class="chart__best" id="best" d="M0 8 H288" />
      </svg>
      <span class="chart__axis" id="axis">峰值 120</span>
    </div>

    <div class="tabs" id="tabs">
      <button class="tab is-on" type="button" data-range="week">本周</button>
      <button class="tab" type="button" data-range="month">本月</button>
      <button class="tab" type="button" data-range="all">全部</button>
    </div>

    <ul class="card__list">
      <li><span>最高纪录</span><strong id="bestScore">3,200</strong></li>
      <li><span>通关次数</span><strong id="runs">12</strong></li>
      <li><span>平均用时</span><strong id="avg">24:18</strong></li>
    </ul>
  </article>
</main>

<script src="./script.js"></script>
</body>
</html>`,
        css: `:root{
  --bg:#0a1014;
  --panel:#101a20;
  --panel-2:#16242c;
  --line:#2d4a58;
  --ink:#e6f4f8;
  --ink-2:#8fb0bc;
  --teal:#45d0c9;
  --teal-2:#7ff0e8;
  --gold:#ffc63f;
  --up:#57c94b;
  --shadow:#04080a;
  --mono:ui-monospace,"Cascadia Code",Consolas,"PingFang SC","Microsoft YaHei",monospace;
}
*{box-sizing:border-box}
body{
  margin:0;
  min-height:100vh;
  display:grid;
  place-items:center;
  padding:40px 16px;
  background:var(--bg);
  color:var(--ink);
  font-family:var(--mono);
  font-size:14px;
  line-height:1.7;
  letter-spacing:.04em;
  -webkit-font-smoothing:none;
}
.stage{width:min(440px,100%)}
.card{
  padding:24px;
  background:var(--panel);
  border:4px solid var(--line);
  box-shadow:inset 0 0 0 2px var(--panel-2),6px 6px 0 var(--shadow);
}
.card__head{display:flex;align-items:flex-start;justify-content:space-between;gap:16px}
.card__label{display:block;font-size:11px;letter-spacing:.14em;color:var(--ink-2)}
.card__value{display:block;margin-top:8px;font-size:34px;font-weight:700;line-height:1;color:var(--teal-2)}
.card__delta{padding:3px 10px;font-size:12px;color:var(--up);background:#132b18;border:2px solid #2c5a35}
.chart{
  position:relative;
  margin:24px 0 0;
  padding:16px 16px 24px;
  background:#0b1418;
  border:2px solid var(--line);
}
.chart svg{width:100%;height:120px;display:block}
.chart rect{shape-rendering:crispEdges}
.chart__best{fill:none;stroke:var(--gold);stroke-width:2;stroke-dasharray:6 4;shape-rendering:crispEdges}
.chart__axis{position:absolute;left:16px;bottom:6px;font-size:10px;letter-spacing:.1em;color:var(--ink-2)}
.tabs{display:flex;gap:8px;margin:16px 0 0}
.tab{
  flex:1;
  height:32px;
  font-family:var(--mono);
  font-size:12px;
  letter-spacing:.1em;
  color:var(--ink-2);
  background:var(--panel-2);
  border:2px solid var(--line);
  cursor:pointer;
  transition:transform .06s steps(2,end),box-shadow .06s steps(2,end),background .12s steps(2,end),color .12s steps(2,end);
}
.tab:active{transform:translate(3px,3px);box-shadow:none}
.tab.is-on{color:#0a1014;background:var(--teal);border-color:var(--teal)}
.card__list{
  display:grid;
  grid-template-columns:repeat(3,1fr);
  gap:8px;
  margin:20px 0 0;
  padding:16px 0 0;
  border-top:2px solid var(--line);
  list-style:none;
}
.card__list li{display:flex;flex-direction:column;gap:4px}
.card__list span{font-size:11px;letter-spacing:.1em;color:var(--ink-2)}
.card__list strong{font-size:17px;color:var(--gold)}`,
        js: `/* 战绩卡：切换周期并重绘像素柱状图 */
(function () {
  var data = {
    week: {
      values: [18, 26, 14, 32, 22, 38, 30, 46, 24, 33, 42, 28],
      total: '1,284',
      delta: '▲ 12.4%',
      best: '1,600',
      runs: '12',
      avg: '18:42'
    },
    month: {
      values: [34, 48, 28, 56, 40, 62, 52, 72, 44, 58, 66, 50],
      total: '8,940',
      delta: '▲ 26.8%',
      best: '3,200',
      runs: '48',
      avg: '24:18'
    },
    all: {
      values: [62, 88, 44, 96, 72, 108, 84, 120, 66, 92, 104, 78],
      total: '41,520',
      delta: '▼ 3.1%',
      best: '7,400',
      runs: '236',
      avg: '26:05'
    }
  };

  var bars = document.getElementById('bars');
  var best = document.getElementById('best');
  var tabs = Array.prototype.slice.call(document.querySelectorAll('#tabs .tab'));
  var totalEl = document.getElementById('total');
  var deltaEl = document.getElementById('delta');
  var bestEl = document.getElementById('bestScore');
  var runsEl = document.getElementById('runs');
  var avgEl = document.getElementById('avg');
  var axisEl = document.getElementById('axis');

  function draw(values) {
    var max = Math.max.apply(null, values);
    var i;
    for (i = 0; i < values.length; i += 1) {
      var h = Math.round(values[i] / max * 88);
      var rect = bars.children[i];
      rect.setAttribute('y', String(96 - h));
      rect.setAttribute('height', String(h));
      rect.setAttribute('fill', i === values.length - 1 ? '#7ff0e8' : '#2c7f86');
    }
    best.setAttribute('d', 'M0 ' + (96 - 88) + ' H288');
    axisEl.textContent = '峰值 ' + max;
  }

  tabs.forEach(function (tab) {
    tab.addEventListener('click', function () {
      tabs.forEach(function (t) { t.classList.remove('is-on'); });
      tab.classList.add('is-on');
      var item = data[tab.dataset.range];
      totalEl.textContent = item.total;
      deltaEl.textContent = item.delta;
      deltaEl.style.color = item.delta.charAt(0) === '▼' ? '#e07a4f' : '#57c94b';
      bestEl.textContent = item.best;
      runsEl.textContent = item.runs;
      avgEl.textContent = item.avg;
      draw(item.values);
    });
  });

  draw(data.month.values);
})();`
      }
    },
    {
      id: 'ui_pixel_card_3',
      name: '像素 · 战斗任务卡',
      description: '战斗任务卡：回合制按钮组、敌方血条与回合数，攻击后掉血并可能掉落像素道具图标。',
      category: 'card',
      subCategoryId: 'sc_c_action',
      tags: ['pixel', 'card', 'battle', 'quest'],
      files: {
        html: `<!DOCTYPE html>
<html lang="zh-CN">
<head>
<meta charset="UTF-8" />
<meta name="viewport" content="width=device-width, initial-scale=1.0" />
<title>战斗任务卡 · Pixel</title>
<link rel="stylesheet" href="./style.css" />
</head>
<body>
<main class="stage">
  <article class="card">
    <header class="card__head">
      <span class="card__quest">QUEST 07</span>
      <span class="card__turn" id="turn">回合 1</span>
    </header>

    <div class="foe">
      <span class="foe__icon" aria-hidden="true">
        <svg viewBox="0 0 16 16" aria-hidden="true"><rect x="4" y="3" width="8" height="7" /><rect x="2" y="5" width="2" height="3" /><rect x="12" y="5" width="2" height="3" /><rect x="5" y="12" width="6" height="2" /></svg>
      </span>
      <div class="foe__body">
        <strong class="foe__name">泥沼史莱姆王</strong>
        <span class="foe__track"><i class="foe__fill" id="foeFill" style="width:100%"></i></span>
        <span class="foe__num" id="foeNum">HP 60 / 60</span>
      </div>
      <span class="foe__hit" id="hit" hidden>-12</span>
    </div>

    <div class="acts">
      <button class="act act--atk" type="button" data-act="attack">攻击</button>
      <button class="act" type="button" data-act="guard">防御</button>
      <button class="act" type="button" data-act="potion">药水</button>
      <button class="act" type="button" data-act="flee">逃跑</button>
    </div>

    <div class="log" id="log">
      <p class="log__line">史莱姆王挡在通往前室的路上。</p>
    </div>

    <div class="loot" id="loot" hidden>
      <span class="loot__label">掉落</span>
      <span class="loot__item" id="lootItem">
        <svg viewBox="0 0 16 16" aria-hidden="true"><rect x="7" y="0" width="2" height="2" /><rect x="6" y="2" width="4" height="2" /><rect x="4" y="4" width="8" height="2" /><rect x="3" y="6" width="10" height="8" /><rect x="5" y="14" width="6" height="2" /></svg>
      </span>
      <span class="loot__name" id="lootName">治疗药水</span>
    </div>
  </article>
</main>

<script src="./script.js"></script>
</body>
</html>`,
        css: `:root{
  --bg:#160c0c;
  --panel:#201010;
  --panel-2:#2b1616;
  --line:#5c2b2b;
  --ink:#f7e3e0;
  --ink-2:#c09a94;
  --red:#e0483f;
  --gold:#ffc63f;
  --green:#57c94b;
  --purple:#a855f7;
  --shadow:#0a0404;
  --mono:ui-monospace,"Cascadia Code",Consolas,"PingFang SC","Microsoft YaHei",monospace;
}
*{box-sizing:border-box}
body{
  margin:0;
  min-height:100vh;
  display:grid;
  place-items:center;
  padding:40px 16px;
  background:var(--bg);
  color:var(--ink);
  font-family:var(--mono);
  font-size:14px;
  line-height:1.7;
  letter-spacing:.04em;
  -webkit-font-smoothing:none;
}
.stage{width:min(420px,100%)}
.card{
  padding:24px;
  background:var(--panel);
  border:4px solid var(--line);
  box-shadow:inset 0 0 0 2px var(--panel-2),6px 6px 0 var(--shadow);
}
.card__head{display:flex;align-items:center;justify-content:space-between;gap:16px;padding-bottom:16px;border-bottom:2px solid var(--line)}
.card__quest{font-size:12px;letter-spacing:.2em;color:var(--gold)}
.card__turn{font-size:12px;letter-spacing:.12em;color:var(--ink-2)}
.foe{position:relative;display:flex;align-items:center;gap:16px;padding:20px 0}
.foe__icon{
  display:grid;
  place-items:center;
  width:56px;
  height:56px;
  flex:none;
  color:var(--green);
  background:#140a0a;
  border:2px solid var(--line);
}
.foe__icon svg{width:36px;height:36px;fill:currentColor;shape-rendering:crispEdges}
.foe__body{display:flex;flex-direction:column;gap:8px;min-width:0;flex:1}
.foe__name{font-size:15px;letter-spacing:.04em}
.foe__track{height:14px;background:#140a0a;border:2px solid var(--line);overflow:hidden}
.foe__fill{display:block;height:100%;background:repeating-linear-gradient(90deg,var(--red) 0 6px,transparent 6px 8px);transition:width .25s steps(6,end)}
.foe__num{font-size:12px;color:var(--ink-2)}
.foe__hit{
  position:absolute;
  right:8px;
  top:0;
  padding:2px 8px;
  font-size:14px;
  font-weight:700;
  color:#fff;
  background:var(--red);
  border:2px solid #0a0404;
  animation:rise .5s steps(4,end) forwards;
}
@keyframes rise{from{transform:translateY(12px);opacity:1}to{transform:translateY(-18px);opacity:0}}
.acts{display:grid;grid-template-columns:repeat(4,1fr);gap:8px;margin-top:8px}
.act{
  height:40px;
  font-family:var(--mono);
  font-size:13px;
  font-weight:700;
  letter-spacing:.1em;
  color:var(--ink);
  background:var(--panel-2);
  border:2px solid var(--line);
  box-shadow:3px 3px 0 var(--shadow);
  cursor:pointer;
  transition:transform .06s steps(2,end),box-shadow .06s steps(2,end),background .12s steps(2,end);
}
.act:active{transform:translate(3px,3px);box-shadow:0 0 0 var(--shadow)}
.act--atk{color:var(--gold);border-color:var(--gold)}
.act[disabled]{opacity:.4;cursor:not-allowed}
.log{
  margin-top:20px;
  padding:16px;
  background:#140a0a;
  border:2px solid var(--line);
  min-height:64px;
}
.log__line{margin:0;font-size:13px;color:var(--ink-2)}
.log__line.is-new{color:var(--gold)}
.loot{
  display:flex;
  align-items:center;
  gap:16px;
  margin-top:16px;
  padding:12px 16px;
  background:#1c1206;
  border:2px solid var(--gold);
}
.loot[hidden]{display:none}
.loot__label{font-size:11px;letter-spacing:.16em;color:var(--gold)}
.loot__item{display:grid;place-items:center;width:32px;height:32px;background:#140a0a;border:2px solid #5c4520}
.loot__item svg{width:24px;height:24px;fill:var(--purple);shape-rendering:crispEdges}
.loot__name{font-size:14px;color:var(--ink)}`,
        js: `/* 战斗卡：回合推进、敌方掉血与掉落 */
(function () {
  var foeFill = document.getElementById('foeFill');
  var foeNum = document.getElementById('foeNum');
  var turnEl = document.getElementById('turn');
  var hitEl = document.getElementById('hit');
  var logEl = document.getElementById('log');
  var loot = document.getElementById('loot');
  var lootName = document.getElementById('lootName');
  var acts = Array.prototype.slice.call(document.querySelectorAll('.act'));

  var hp = 60;
  var turn = 1;
  var potions = 2;
  var drops = ['治疗药水', '史莱姆凝胶', '铜制徽章'];

  function write(text) {
    var p = document.createElement('p');
    p.className = 'log__line is-new';
    p.textContent = text;
    logEl.innerHTML = '';
    logEl.appendChild(p);
  }

  function flash(value) {
    hitEl.textContent = value;
    hitEl.hidden = false;
    hitEl.style.animation = 'none';
    void hitEl.offsetWidth;
    hitEl.style.animation = '';
    setTimeout(function () { hitEl.hidden = true; }, 520);
  }

  function paint() {
    foeFill.style.width = (hp / 60 * 100) + '%';
    foeNum.textContent = 'HP ' + hp + ' / 60';
    turnEl.textContent = '回合 ' + turn;
  }

  acts.forEach(function (btn) {
    btn.addEventListener('click', function () {
      var kind = btn.dataset.act;

      if (kind === 'attack') {
        if (hp <= 0) {
          write('史莱姆王已经倒下了，无法继续攻击。');
          return;
        }
        hp = Math.max(0, hp - 12);
        flash('-12');
        write('你挥剑斩中史莱姆王，造成 12 点伤害。');
        if (hp === 0) {
          var name = drops[Math.floor(Math.random() * drops.length)];
          lootName.textContent = name;
          loot.hidden = false;
          write('史莱姆王被击败，掉落「' + name + '」。');
        }
      } else if (kind === 'guard') {
        write('你举起盾牌，进入防御姿态，本回合受到 3 点伤害。');
        flash('-3');
      } else if (kind === 'potion') {
        if (potions <= 0) {
          write('药水已经用完了。');
          return;
        }
        potions -= 1;
        write('你喝下药水，恢复了 20 点生命（剩余 ' + potions + ' 瓶）。');
      } else {
        write('你转身逃出了战斗。');
        acts.forEach(function (b) { b.disabled = true; });
        return;
      }

      turn += 1;
      paint();
    });
  });

  paint();
})();`
      }
    },
    {
      id: 'ui_pixel_button_1',
      name: '像素 · 主按钮组',
      description: '主按钮组：硬边填充、描边、禁用与按下四种状态齐备，按下时整体下移 2px 且硬阴影消失。',
      category: 'button',
      subCategoryId: 'sc_b_primary',
      tags: ['pixel', 'button', 'primary', 'states'],
      files: {
        html: `<!DOCTYPE html>
<html lang="zh-CN">
<head>
<meta charset="UTF-8" />
<meta name="viewport" content="width=device-width, initial-scale=1.0" />
<title>主按钮组 · Pixel</title>
<link rel="stylesheet" href="./style.css" />
</head>
<body>
<main class="stage">
  <header class="stage__head">
    <h1>主按钮组</h1>
    <p>按下时按钮整体下移 2px，硬阴影同时消失。</p>
  </header>

  <div class="row">
    <button class="btn btn--solid" type="button">开始游戏</button>
    <button class="btn" type="button">读取存档</button>
    <button class="btn btn--ghost" type="button">返回标题</button>
    <button class="btn" type="button" disabled>需要钥匙</button>
  </div>

  <div class="row row--stack">
    <button class="btn btn--gold" type="button" id="press">按住查看按下态</button>
    <span class="state" id="state">STATE: IDLE</span>
  </div>

  <p class="tip" id="tip">点击任意按钮查看触发结果</p>
</main>

<script src="./script.js"></script>
</body>
</html>`,
        css: `:root{
  --bg:#101828;
  --panel:#1c2740;
  --panel-2:#25365a;
  --line:#3d5183;
  --ink:#e9eefc;
  --ink-2:#9db0d6;
  --gold:#ffc63f;
  --teal:#45d0c9;
  --shadow:#060913;
  --mono:ui-monospace,"Cascadia Code",Consolas,"PingFang SC","Microsoft YaHei",monospace;
}
*{box-sizing:border-box}
body{
  margin:0;
  min-height:100vh;
  display:grid;
  place-items:center;
  padding:48px 16px;
  background:var(--bg);
  color:var(--ink);
  font-family:var(--mono);
  font-size:14px;
  line-height:1.7;
  letter-spacing:.04em;
  -webkit-font-smoothing:none;
}
.stage{width:min(680px,100%)}
.stage__head{text-align:center;margin-bottom:32px}
.stage__head h1{
  margin:0 0 12px;
  font-size:26px;
  font-weight:700;
  letter-spacing:.2em;
  color:var(--gold);
  text-shadow:2px 2px 0 var(--shadow),-2px -2px 0 var(--shadow),2px -2px 0 var(--shadow),-2px 2px 0 var(--shadow);
}
.stage__head p{margin:0;font-size:13px;color:var(--ink-2)}
.row{display:flex;flex-wrap:wrap;gap:16px;justify-content:center;margin-bottom:24px}
.row--stack{align-items:center}
.btn{
  padding:12px 26px;
  font-family:var(--mono);
  font-size:14px;
  font-weight:700;
  letter-spacing:.16em;
  color:var(--ink);
  background:var(--panel-2);
  border:2px solid var(--line);
  box-shadow:4px 4px 0 var(--shadow);
  cursor:pointer;
  transition:transform .05s steps(1,end),box-shadow .05s steps(1,end),color .12s steps(2,end),background .12s steps(2,end);
}
.btn:hover:not(:disabled){color:var(--gold);border-color:var(--gold)}
.btn:active:not(:disabled){transform:translate(2px,2px);box-shadow:2px 2px 0 var(--shadow)}
.btn--solid{color:#101828;background:var(--gold);border-color:var(--gold)}
.btn--solid:hover:not(:disabled){color:#101828;background:#ffdd7d}
.btn--gold{color:#101828;background:var(--teal);border-color:var(--teal)}
.btn--gold:hover:not(:disabled){color:#101828;background:#6fe3dc}
.btn--ghost{background:transparent;color:var(--ink-2)}
.btn--ghost:hover:not(:disabled){color:var(--ink);border-color:var(--ink);background:var(--panel)}
.btn:disabled{
  color:#5d6a8a;
  background:#161f35;
  border-color:#2b3757;
  box-shadow:none;
  cursor:not-allowed;
}
.state{
  padding:6px 14px;
  font-size:12px;
  letter-spacing:.14em;
  color:var(--teal);
  background:var(--panel);
  border:2px solid var(--line);
}
.tip{
  margin:32px 0 0;
  padding:12px 16px;
  text-align:center;
  font-size:12px;
  letter-spacing:.08em;
  color:var(--ink-2);
  border-left:4px solid var(--gold);
  background:var(--panel);
}`,
        js: `/* 主按钮组：按下态反馈与点击结果 */
(function () {
  var press = document.getElementById('press');
  var state = document.getElementById('state');
  var tip = document.getElementById('tip');

  press.addEventListener('mousedown', function () {
    state.textContent = 'STATE: PRESSED';
    state.style.color = 'var(--gold)';
  });

  press.addEventListener('mouseup', function () {
    state.textContent = 'STATE: IDLE';
    state.style.color = 'var(--teal)';
  });

  press.addEventListener('mouseleave', function () {
    state.textContent = 'STATE: IDLE';
    state.style.color = 'var(--teal)';
  });

  document.querySelectorAll('.btn').forEach(function (btn) {
    if (btn.disabled) { return; }
    btn.addEventListener('click', function () {
      tip.textContent = '已触发：' + btn.textContent.trim();
    });
  });
})();`
      }
    },
    {
      id: 'ui_pixel_button_2',
      name: '像素 · 图标按钮组',
      description: '像素图标按钮组：心、剑、盾、星星与箭袋等方块拼成的 16×16 像素图标，含选中计数与禁用态。',
      category: 'button',
      subCategoryId: 'sc_b_icon',
      tags: ['pixel', 'button', 'icon', 'toolbar'],
      files: {
        html: `<!DOCTYPE html>
<html lang="zh-CN">
<head>
<meta charset="UTF-8" />
<meta name="viewport" content="width=device-width, initial-scale=1.0" />
<title>图标按钮组 · Pixel</title>
<link rel="stylesheet" href="./style.css" />
</head>
<body>
<main class="stage">
  <header class="stage__head">
    <h1>快捷栏</h1>
    <p>全部图标由 2px 方块拼成，无曲线、无圆角。</p>
  </header>

  <div class="bar" id="bar">
    <button class="icon" type="button" data-count="heart" aria-label="生命">
      <svg viewBox="0 0 16 16" aria-hidden="true">
        <rect x="4" y="1" width="2" height="2" /><rect x="10" y="1" width="2" height="2" />
        <rect x="2" y="3" width="4" height="2" /><rect x="10" y="3" width="4" height="2" />
        <rect x="1" y="5" width="14" height="2" /><rect x="2" y="7" width="12" height="2" />
        <rect x="3" y="9" width="10" height="2" /><rect x="5" y="11" width="6" height="2" />
        <rect x="7" y="13" width="2" height="2" />
      </svg>
      <span class="icon__badge">3</span>
    </button>

    <button class="icon" type="button" data-count="sword" aria-label="攻击">
      <svg viewBox="0 0 16 16" aria-hidden="true">
        <rect x="7" y="0" width="2" height="2" /><rect x="6" y="2" width="4" height="8" />
        <rect x="4" y="10" width="8" height="2" /><rect x="7" y="12" width="2" height="2" />
        <rect x="6" y="14" width="4" height="2" />
      </svg>
    </button>

    <button class="icon" type="button" data-count="shield" aria-label="防御">
      <svg viewBox="0 0 16 16" aria-hidden="true">
        <rect x="3" y="1" width="10" height="2" /><rect x="1" y="3" width="14" height="2" />
        <rect x="1" y="5" width="14" height="2" /><rect x="2" y="7" width="12" height="2" />
        <rect x="3" y="9" width="10" height="2" /><rect x="5" y="11" width="6" height="2" />
        <rect x="7" y="13" width="2" height="2" />
      </svg>
    </button>

    <button class="icon" type="button" data-count="star" aria-label="收藏">
      <svg viewBox="0 0 16 16" aria-hidden="true">
        <rect x="7" y="0" width="2" height="4" /><rect x="5" y="4" width="6" height="2" />
        <rect x="1" y="6" width="14" height="2" /><rect x="3" y="8" width="10" height="2" />
        <rect x="3" y="10" width="2" height="4" /><rect x="11" y="10" width="2" height="4" />
      </svg>
    </button>

    <button class="icon" type="button" data-count="quiver" aria-label="箭袋">
      <svg viewBox="0 0 16 16" aria-hidden="true">
        <rect x="4" y="0" width="2" height="5" /><rect x="7" y="0" width="2" height="5" />
        <rect x="10" y="0" width="2" height="5" /><rect x="3" y="5" width="10" height="3" />
        <rect x="4" y="8" width="8" height="6" /><rect x="5" y="14" width="6" height="2" />
      </svg>
    </button>

    <button class="icon" type="button" data-count="potion" aria-label="药水">
      <svg viewBox="0 0 16 16" aria-hidden="true">
        <rect x="7" y="0" width="2" height="2" /><rect x="6" y="2" width="4" height="2" />
        <rect x="4" y="4" width="8" height="2" /><rect x="3" y="6" width="10" height="8" />
        <rect x="5" y="14" width="6" height="2" />
      </svg>
    </button>

    <span class="bar__sep" aria-hidden="true"></span>

    <button class="icon" type="button" disabled aria-label="锁定">
      <svg viewBox="0 0 16 16" aria-hidden="true">
        <rect x="5" y="2" width="2" height="4" /><rect x="9" y="2" width="2" height="4" />
        <rect x="4" y="6" width="8" height="8" /><rect x="7" y="9" width="2" height="3" />
      </svg>
    </button>
  </div>

  <p class="tip" id="tip">已选：0 项</p>
</main>

<script src="./script.js"></script>
</body>
</html>`,
        css: `:root{
  --bg:#17121f;
  --panel:#221a2e;
  --panel-2:#2d2340;
  --line:#4d3b6b;
  --ink:#f0e9ff;
  --ink-2:#a596c8;
  --gold:#ffc63f;
  --teal:#45d0c9;
  --pink:#ef5f9c;
  --shadow:#0c0812;
  --mono:ui-monospace,"Cascadia Code",Consolas,"PingFang SC","Microsoft YaHei",monospace;
}
*{box-sizing:border-box}
body{
  margin:0;
  min-height:100vh;
  display:grid;
  place-items:center;
  padding:48px 16px;
  background:var(--bg);
  color:var(--ink);
  font-family:var(--mono);
  font-size:14px;
  line-height:1.7;
  letter-spacing:.04em;
  -webkit-font-smoothing:none;
}
.stage{width:min(600px,100%)}
.stage__head{text-align:center;margin-bottom:32px}
.stage__head h1{margin:0 0 12px;font-size:26px;font-weight:700;letter-spacing:.22em;color:var(--gold)}
.stage__head p{margin:0;font-size:13px;color:var(--ink-2)}
.bar{
  display:flex;
  flex-wrap:wrap;
  align-items:center;
  justify-content:center;
  gap:8px;
  padding:16px;
  background:var(--panel);
  border:4px solid var(--line);
  box-shadow:inset 0 0 0 2px var(--panel-2),6px 6px 0 var(--shadow);
}
.bar__sep{width:2px;height:40px;margin:0 8px;background:var(--line)}
.icon{
  position:relative;
  width:56px;
  height:56px;
  display:grid;
  place-items:center;
  color:var(--ink);
  background:var(--panel-2);
  border:2px solid var(--line);
  box-shadow:4px 4px 0 var(--shadow);
  cursor:pointer;
  transition:transform .06s steps(2,end),box-shadow .06s steps(2,end),color .12s steps(2,end),background .12s steps(2,end);
}
.icon svg{width:32px;height:32px;fill:currentColor;shape-rendering:crispEdges}
.icon:hover:not(:disabled){color:var(--gold);border-color:var(--gold)}
.icon:active:not(:disabled){transform:translate(4px,4px);box-shadow:0 0 0 var(--shadow)}
.icon.is-on{color:var(--bg);background:var(--gold);border-color:var(--gold)}
.icon[data-count="heart"].is-on{background:var(--pink);border-color:var(--pink);color:#fff}
.icon[data-count="star"].is-on{background:var(--gold)}
.icon:disabled{
  color:#5c5170;
  background:#1d1730;
  border-color:#382c4c;
  box-shadow:none;
  cursor:not-allowed;
}
.icon__badge{
  position:absolute;
  right:-4px;
  top:-4px;
  min-width:18px;
  padding:0 4px;
  font-size:10px;
  line-height:16px;
  text-align:center;
  color:#fff;
  background:var(--pink);
  border:2px solid var(--bg);
}
.tip{
  margin:32px 0 0;
  padding:12px 16px;
  text-align:center;
  font-size:13px;
  letter-spacing:.1em;
  color:var(--ink-2);
  border-left:4px solid var(--teal);
  background:var(--panel);
}`,
        js: `/* 图标按钮组：多选计数与状态提示 */
(function () {
  var icons = Array.prototype.slice.call(document.querySelectorAll('.icon:not(:disabled)'));
  var tip = document.getElementById('tip');
  var picked = {};

  icons.forEach(function (icon) {
    icon.addEventListener('click', function () {
      var key = icon.dataset.count;
      var on = icon.classList.toggle('is-on');
      if (on) {
        picked[key] = (picked[key] || 0) + 1;
      } else {
        picked[key] = Math.max(0, (picked[key] || 0) - 1);
      }
      var total = 0;
      var names = [];
      Object.keys(picked).forEach(function (k) {
        if (picked[k] > 0) {
          total += picked[k];
          names.push(k + '×' + picked[k]);
        }
      });
      tip.textContent = total === 0 ? '已选：0 项' : '已选：' + total + ' 项 · ' + names.join(' ');
    });
  });
})();`
      }
    },
    {
      id: 'ui_pixel_button_3',
      name: '像素 · 控制器件',
      description: '控制器件组：像素方向键盘、装备切换格与分段菜单三件套，方向键可移动角色像素头像。',
      category: 'button',
      subCategoryId: 'sc_b_control',
      tags: ['pixel', 'button', 'control', 'dpad'],
      files: {
        html: `<!DOCTYPE html>
<html lang="zh-CN">
<head>
<meta charset="UTF-8" />
<meta name="viewport" content="width=device-width, initial-scale=1.0" />
<title>控制器件 · Pixel</title>
<link rel="stylesheet" href="./style.css" />
</head>
<body>
<main class="stage">
  <header class="stage__head">
    <h1>控制器件</h1>
    <p>方向键盘移动头像，装备格切换武器，分段菜单切换视图。</p>
  </header>

  <section class="row">
    <div class="padwrap">
      <div class="mini" id="mini">
        <span class="mini__grid" aria-hidden="true"></span>
        <span class="dpad__avatar" id="avatar"></span>
        <span class="mini__coord" id="coord">0,0</span>
      </div>

      <div class="dpad" id="dpad">
        <button class="dkey dkey--up" type="button" data-dir="up" aria-label="上"></button>
        <button class="dkey dkey--down" type="button" data-dir="down" aria-label="下"></button>
        <button class="dkey dkey--left" type="button" data-dir="left" aria-label="左"></button>
        <button class="dkey dkey--right" type="button" data-dir="right" aria-label="右"></button>
        <button class="dkey dkey--mid" type="button" data-dir="mid" aria-label="确认"></button>
      </div>
    </div>

    <div class="slots" id="slots">
      <button class="equip is-on" type="button" data-name="铁剑">
        <span class="equip__icon">
          <svg viewBox="0 0 16 16" aria-hidden="true"><rect x="7" y="0" width="2" height="2" /><rect x="6" y="2" width="4" height="8" /><rect x="4" y="10" width="8" height="2" /><rect x="7" y="12" width="2" height="4" /></svg>
        </span>
        <span class="equip__name">铁剑</span>
      </button>
      <button class="equip" type="button" data-name="秘银盾">
        <span class="equip__icon">
          <svg viewBox="0 0 16 16" aria-hidden="true"><rect x="3" y="1" width="10" height="2" /><rect x="1" y="3" width="14" height="2" /><rect x="1" y="5" width="14" height="2" /><rect x="2" y="7" width="12" height="2" /><rect x="3" y="9" width="10" height="2" /><rect x="5" y="11" width="6" height="2" /><rect x="7" y="13" width="2" height="2" /></svg>
        </span>
        <span class="equip__name">秘银盾</span>
      </button>
      <button class="equip" type="button" data-name="星辉结晶">
        <span class="equip__icon">
          <svg viewBox="0 0 16 16" aria-hidden="true"><rect x="6" y="1" width="4" height="2" /><rect x="4" y="3" width="8" height="2" /><rect x="2" y="5" width="12" height="2" /><rect x="3" y="7" width="10" height="4" /><rect x="5" y="11" width="6" height="4" /></svg>
        </span>
        <span class="equip__name">星辉结晶</span>
      </button>
    </div>
  </section>

  <div class="seg" id="seg">
    <button class="seg__item is-on" type="button" data-view="map">地图</button>
    <button class="seg__item" type="button" data-view="bag">背包</button>
    <button class="seg__item" type="button" data-view="quest">任务</button>
  </div>

  <p class="tip" id="tip">坐标 0,0 · 视图：地图 · 装备：铁剑</p>
</main>

<script src="./script.js"></script>
</body>
</html>`,
        css: `:root{
  --bg:#0e1614;
  --panel:#16221f;
  --panel-2:#1e2f2a;
  --line:#3a5a50;
  --ink:#e6f2ee;
  --ink-2:#94b0a8;
  --leaf:#7cc43f;
  --leaf-2:#9bd85c;
  --gold:#ffc63f;
  --shadow:#050b09;
  --mono:ui-monospace,"Cascadia Code",Consolas,"PingFang SC","Microsoft YaHei",monospace;
}
*{box-sizing:border-box}
body{
  margin:0;
  min-height:100vh;
  display:grid;
  place-items:center;
  padding:48px 16px;
  background:var(--bg);
  color:var(--ink);
  font-family:var(--mono);
  font-size:14px;
  line-height:1.7;
  letter-spacing:.04em;
  -webkit-font-smoothing:none;
}
.stage{width:min(620px,100%)}
.stage__head{text-align:center;margin-bottom:32px}
.stage__head h1{margin:0 0 12px;font-size:26px;font-weight:700;letter-spacing:.22em;color:var(--leaf-2)}
.stage__head p{margin:0;font-size:13px;color:var(--ink-2)}
.row{display:grid;grid-template-columns:200px minmax(0,1fr);gap:24px;align-items:center;margin-bottom:24px}
.padwrap{display:flex;flex-direction:column;gap:16px}
.mini{
  position:relative;
  height:120px;
  background:#0a1210;
  border:4px solid var(--line);
  box-shadow:inset 0 0 0 2px var(--panel-2),4px 4px 0 var(--shadow);
  overflow:hidden;
}
.mini__grid{
  position:absolute;
  inset:0;
  background-image:
    linear-gradient(rgba(124,196,63,.16) 1px,transparent 1px),
    linear-gradient(90deg,rgba(124,196,63,.16) 1px,transparent 1px);
  background-size:16px 16px;
}
.mini__coord{position:absolute;right:4px;bottom:2px;font-size:10px;letter-spacing:.1em;color:var(--ink-2)}
.dpad{
  position:relative;
  width:180px;
  height:180px;
  background:var(--panel);
  border:4px solid var(--line);
  box-shadow:inset 0 0 0 2px var(--panel-2),5px 5px 0 var(--shadow);
}
.dpad__avatar{
  position:absolute;
  left:50%;
  top:50%;
  width:4px;
  height:4px;
  margin:-8px 0 0 -8px;
  box-shadow:
    8px 0 0 var(--leaf-2),12px 0 0 var(--leaf-2),
    4px 4px 0 var(--leaf-2),16px 4px 0 var(--leaf-2),
    4px 8px 0 #e8c090,8px 8px 0 #e8c090,12px 8px 0 #e8c090,16px 8px 0 #e8c090,
    4px 12px 0 #e8c090,12px 12px 0 #e8c090,16px 12px 0 #e8c090,
    8px 16px 0 #6b4a2a,12px 16px 0 #6b4a2a;
  transition:transform .08s steps(2,end);
}
.dkey{
  position:absolute;
  width:56px;
  height:56px;
  background:var(--panel-2);
  border:2px solid var(--line);
  box-shadow:3px 3px 0 var(--shadow);
  cursor:pointer;
  transition:transform .05s steps(1,end),box-shadow .05s steps(1,end),background .12s steps(2,end);
}
.dkey:hover{background:#27403a}
.dkey:active{transform:translate(3px,3px);box-shadow:0 0 0 var(--shadow)}
.dkey--up{left:60px;top:8px}
.dkey--down{left:60px;bottom:8px}
.dkey--left{left:8px;top:60px}
.dkey--right{right:8px;top:60px}
.dkey--mid{left:60px;top:60px;background:var(--leaf);border-color:var(--leaf)}
.dkey--mid:hover{background:var(--leaf-2)}
.slots{display:grid;grid-template-columns:repeat(3,1fr);gap:12px}
.equip{
  display:flex;
  flex-direction:column;
  align-items:center;
  gap:10px;
  padding:14px 8px;
  font-family:var(--mono);
  font-size:12px;
  color:var(--ink);
  background:var(--panel);
  border:2px solid var(--line);
  box-shadow:3px 3px 0 var(--shadow);
  cursor:pointer;
  transition:transform .05s steps(1,end),box-shadow .05s steps(1,end),border-color .12s steps(2,end);
}
.equip:active{transform:translate(3px,3px);box-shadow:0 0 0 var(--shadow)}
.equip.is-on{border-color:var(--leaf-2);box-shadow:inset 0 0 0 2px #27403a,3px 3px 0 var(--shadow)}
.equip__icon{display:grid;place-items:center;width:40px;height:40px;background:#0a1210;border:2px solid var(--line)}
.equip__icon svg{width:28px;height:28px;fill:currentColor;shape-rendering:crispEdges}
.equip.is-on .equip__icon{color:var(--leaf-2)}
.equip__name{letter-spacing:.06em}
.seg{display:flex;border:4px solid var(--line);background:var(--panel);box-shadow:5px 5px 0 var(--shadow)}
.seg__item{
  flex:1;
  height:40px;
  font-family:var(--mono);
  font-size:13px;
  letter-spacing:.12em;
  color:var(--ink-2);
  background:transparent;
  border:0;
  border-right:2px solid var(--line);
  cursor:pointer;
  transition:background .12s steps(2,end),color .12s steps(2,end);
}
.seg__item:last-child{border-right:0}
.seg__item:hover{color:var(--ink)}
.seg__item.is-on{color:#0e1614;background:var(--leaf-2)}
.tip{
  margin:28px 0 0;
  padding:12px 16px;
  text-align:center;
  font-size:13px;
  letter-spacing:.1em;
  color:var(--ink-2);
  border-left:4px solid var(--leaf);
  background:var(--panel);
}`,
        js: `/* 控制器件：方向键盘移动、装备切换与分段菜单 */
(function () {
  var avatar = document.getElementById('avatar');
  var coord = document.getElementById('coord');
  var tip = document.getElementById('tip');
  var equips = Array.prototype.slice.call(document.querySelectorAll('.equip'));
  var segItems = Array.prototype.slice.call(document.querySelectorAll('#seg .seg__item'));
  var x = 0;
  var y = 0;
  var equip = '铁剑';
  var view = '地图';

  function paint() {
    avatar.style.transform = 'translate(' + (x * 16) + 'px,' + (y * 16) + 'px)';
    coord.textContent = x + ',' + y;
    tip.textContent = '坐标 ' + x + ',' + y + ' · 视图：' + view + ' · 装备：' + equip;
  }

  function move(dir) {
    if (dir === 'up') { y -= 1; }
    if (dir === 'down') { y += 1; }
    if (dir === 'left') { x -= 1; }
    if (dir === 'right') { x += 1; }
    if (x < -2) { x = -2; }
    if (x > 2) { x = 2; }
    if (y < -2) { y = -2; }
    if (y > 2) { y = 2; }
    paint();
  }

  document.querySelectorAll('.dkey').forEach(function (key) {
    key.addEventListener('click', function () {
      move(key.dataset.dir);
    });
  });

  equips.forEach(function (item) {
    item.addEventListener('click', function () {
      equips.forEach(function (e) { e.classList.remove('is-on'); });
      item.classList.add('is-on');
      equip = item.dataset.name;
      paint();
    });
  });

  segItems.forEach(function (item) {
    item.addEventListener('click', function () {
      segItems.forEach(function (s) { s.classList.remove('is-on'); });
      item.classList.add('is-on');
      view = item.dataset.view;
      paint();
    });
  });

  document.addEventListener('keydown', function (event) {
    var map = { ArrowUp: 'up', ArrowDown: 'down', ArrowLeft: 'left', ArrowRight: 'right' };
    if (map[event.key]) {
      event.preventDefault();
      move(map[event.key]);
    }
  });

  paint();
})();`
      }
    }
  ]
}
