<script setup lang="ts">
import { RouterLink } from 'vue-router'

/** 素材风格清单，与 scripts/ui-styles/ 下的定义文件一一对应 */
const styles = [
  { name: '复古未来', slug: 'retro-futurism', count: 10, hint: '霓虹描边、切角、CRT 读数' },
  { name: '单色', slug: 'mono', count: 10, hint: '单一色相的明度阶，靠字重与留白分层' },
  { name: '极简拟物', slug: 'skeuomorphism', count: 10, hint: '哑光材质、顶边高光、旋钮与滑块等实体控件' },
  { name: '软甜梦幻', slug: 'soft-dream', count: 10, hint: '粉紫渐变、大圆角、模糊柔光斑' },
  { name: '蒸汽波', slug: 'vaporwave', count: 10, hint: '洋红青蓝对撞、透视网格、扫描线与故障位移' },
  { name: '信号', slug: 'signal', count: 10, hint: '石墨底配单一荧光色、等宽读数、状态灯' },
  { name: '像素', slug: 'pixel', count: 10, hint: '零圆角、硬阴影、方块拼图图标' },
  { name: '有机', slug: 'organic', count: 10, hint: '不规则 blob 形状、苔绿陶土配色、颗粒质感' },
  { name: '杂志', slug: 'magazine', count: 12, hint: '纸面米白配专色、衬线排版、发丝线分栏' },
  { name: '工业', slug: 'industrial', count: 10, hint: '混凝土灰配安全黄、黄黑斜纹、图纸标注' },
  { name: '安静', slug: 'quiet', count: 10, hint: '无边框、留白主导、极低饱和点缀色' },
  { name: '高对比', slug: 'high-contrast', count: 10, hint: '纯黑白高对比、粗线条、可见焦点环' },
  { name: '全息渐变', slug: 'holographic', count: 10, hint: '彩虹流动渐变、玻璃拟态、彩色光晕' }
]

const features = [
  {
    title: '上传与编辑',
    text: '粘贴或拖入 HTML、CSS、JS 三个文件，右侧实时预览；保存后可随时回来继续改。'
  },
  {
    title: '卡片墙浏览',
    text: '封面是活的缩略图，用缩放后的真实页面渲染，不是静态截图，因此代码改了封面就跟着变。'
  },
  {
    title: '分类与筛选',
    text: '三大类固定，子分类按用途自建；标签可点，点了就能筛出同一批素材。'
  },
  {
    title: '沙箱预览',
    text: '预览在隔离的 iframe 里运行，页面脚本能跑但碰不到主应用，存别人的代码也放心。'
  },
  {
    title: '打包下载',
    text: '单条下载得到一个 zip，全量导出按「大类 / 子分类 / 条目名」整理成完整目录树。'
  },
  {
    title: '回收站',
    text: '删除先进回收站，保留 30 天；期间可以恢复，彻底删除或过期后才会真正消失。'
  }
]

const steps = [
  { step: '01', title: '新建条目', text: '点右上角「新建条目」，粘贴代码或拖入本地文件。' },
  { step: '02', title: '实时预览', text: '编辑区下方立即渲染，确认无误后再保存。' },
  { step: '03', title: '归类检索', text: '选好大类与子分类，添几个标签，以后好找。' },
  { step: '04', title: '取用', text: '预览满意后单条下载，或一次性导出全部。' }
]

const shortcuts = [
  { keys: 'Enter', desc: '打开选中条目的预览' },
  { keys: 'Esc', desc: '关闭预览弹窗或确认框' },
  { keys: 'Tab', desc: '在可交互元素间移动焦点' }
]
</script>

<template>
  <section class="about">
    <header class="about__header">
      <div class="about__heading">
        <h1 class="about__title">使用说明</h1>
        <p class="about__subtitle">Design Library 是一个本地运行的单用户设计素材库</p>
      </div>
      <RouterLink to="/" class="about__back">返回全部条目</RouterLink>
    </header>

    <article class="prose">
      <p>
        把页面、卡片、按钮的 HTML / CSS / JS 存进来，之后用卡片墙浏览、按分类检索、实时预览，需要时打包下载复用。
        全部数据只存在你自己的电脑上，不上传任何服务器，备份就是复制 <code>server/data/</code> 目录。
      </p>
      <p>
        库里预置了 13 个视觉风格共 132 条素材，可以直接拆开改造，也可以当配色与排版的参考。
      </p>
    </article>

    <section class="block">
      <h2 class="block__title">能做什么</h2>
      <div class="features">
        <div v-for="item in features" :key="item.title" class="feature">
          <h3 class="feature__title">{{ item.title }}</h3>
          <p class="feature__text">{{ item.text }}</p>
        </div>
      </div>
    </section>

    <section class="block">
      <h2 class="block__title">四步用起来</h2>
      <ol class="steps">
        <li v-for="item in steps" :key="item.step" class="step">
          <span class="step__no">{{ item.step }}</span>
          <div class="step__body">
            <h3 class="step__title">{{ item.title }}</h3>
            <p class="step__text">{{ item.text }}</p>
          </div>
        </li>
      </ol>
    </section>

    <section class="block">
      <h2 class="block__title">内置素材风格</h2>
      <p class="block__hint">
        每个风格包含 4 个页面、3 个卡片、3 个按钮；杂志风另有封面与跨页双栏两种排版变体，共 12 条。
      </p>
      <div class="styles">
        <div v-for="item in styles" :key="item.slug" class="style">
          <div class="style__head">
            <span class="style__name">{{ item.name }}</span>
            <span class="style__count">{{ item.count }} 条</span>
          </div>
          <code class="style__slug">{{ item.slug }}</code>
          <p class="style__hint">{{ item.hint }}</p>
        </div>
      </div>
    </section>

    <section class="block">
      <h2 class="block__title">键盘操作</h2>
      <ul class="shortcuts">
        <li v-for="item in shortcuts" :key="item.keys" class="shortcut">
          <kbd class="shortcut__key">{{ item.keys }}</kbd>
          <span class="shortcut__desc">{{ item.desc }}</span>
        </li>
      </ul>
    </section>

    <section class="block">
      <h2 class="block__title">常用命令</h2>
      <div class="commands">
        <div class="command">
          <code class="command__name">npm run dev</code>
          <span class="command__desc">同时启动后端 8787 与前端 5173</span>
        </div>
        <div class="command">
          <code class="command__name">npm run build</code>
          <span class="command__desc">构建前端产物，生产环境由后端单端口托管</span>
        </div>
        <div class="command">
          <code class="command__name">npm run import:ui</code>
          <span class="command__desc">重新写入内置素材，幂等，可重复执行</span>
        </div>
        <div class="command">
          <code class="command__name">npm run verify:ui</code>
          <span class="command__desc">校验索引与磁盘条目是否一一对应</span>
        </div>
      </div>
    </section>

    <section class="block">
      <h2 class="block__title">目录结构</h2>
      <div class="tree">
        <pre class="tree__code"><code>Design Library/
├─ shared/          前后端共用类型
├─ server/          Fastify 后端
│  ├─ routes/       条目、分类、回收站、预览接口
│  ├─ store/        索引与条目的读写
│  ├─ utils/        路径安全、id 生成、校验
│  └─ data/         运行期数据（已加入 git 忽略）
├─ web/             Vue 3 前端
│  ├─ views/        列表、编辑、回收站、说明页
│  ├─ components/   卡片墙、预览弹窗、分类树等
│  └─ stores/       Pinia 状态
├─ scripts/         素材批量录入与校验脚本
└─ docs/            需求、技术、设计、规范、步骤</code></pre>
      </div>
    </section>
  </section>
</template>

<style scoped>
.about {
  display: flex;
  flex-direction: column;
  gap: 32px;
  max-width: 860px;
}

.about__header {
  display: flex;
  align-items: baseline;
  justify-content: space-between;
  gap: 12px;
  flex-wrap: wrap;
}

.about__title {
  margin: 0;
  font-size: 20px;
  font-weight: 600;
  line-height: 28px;
}

.about__subtitle {
  margin: 4px 0 0;
  font-size: 13px;
  color: var(--color-text-secondary);
}

.about__back {
  font-size: 12px;
  color: var(--color-primary);
}

.about__back:hover {
  text-decoration: underline;
}

/* 正文段落 */
.prose {
  display: flex;
  flex-direction: column;
  gap: 12px;
  padding: 20px 24px;
  background: var(--color-surface);
  border: 1px solid var(--color-border);
  border-radius: var(--radius-md);
  box-shadow: var(--shadow-card);
}

.prose p {
  margin: 0;
  font-size: 14px;
  line-height: 1.8;
  color: var(--color-text-secondary);
}

.prose code {
  padding: 1px 5px;
  font-family: var(--font-mono);
  font-size: 13px;
  color: var(--color-text);
  background: var(--color-surface-hover);
  border-radius: var(--radius-sm);
}

/* 区块 */
.block {
  display: flex;
  flex-direction: column;
  gap: 12px;
}

.block__title {
  margin: 0;
  font-size: 16px;
  font-weight: 600;
  line-height: 24px;
}

.block__hint {
  margin: -4px 0 0;
  font-size: 12px;
  color: var(--color-text-secondary);
}

/* 功能卡片 */
.features {
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(260px, 1fr));
  gap: 12px;
}

.feature {
  padding: 16px;
  background: var(--color-surface);
  border: 1px solid var(--color-border);
  border-radius: var(--radius-md);
}

.feature__title {
  margin: 0 0 6px;
  font-size: 14px;
  font-weight: 600;
}

.feature__text {
  margin: 0;
  font-size: 13px;
  line-height: 1.7;
  color: var(--color-text-secondary);
}

/* 步骤 */
.steps {
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(200px, 1fr));
  gap: 12px;
  margin: 0;
  padding: 0;
  list-style: none;
  counter-reset: none;
}

.step {
  display: flex;
  gap: 12px;
  padding: 16px;
  background: var(--color-surface);
  border: 1px solid var(--color-border);
  border-radius: var(--radius-md);
}

.step__no {
  flex: none;
  font-family: var(--font-mono);
  font-size: 13px;
  color: var(--color-primary);
}

.step__title {
  margin: 0 0 4px;
  font-size: 14px;
  font-weight: 600;
}

.step__text {
  margin: 0;
  font-size: 13px;
  line-height: 1.7;
  color: var(--color-text-secondary);
}

/* 风格清单 */
.styles {
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(240px, 1fr));
  gap: 12px;
}

.style {
  padding: 14px 16px;
  background: var(--color-surface);
  border: 1px solid var(--color-border);
  border-radius: var(--radius-md);
}

.style__head {
  display: flex;
  align-items: baseline;
  justify-content: space-between;
  gap: 8px;
}

.style__name {
  font-size: 14px;
  font-weight: 600;
}

.style__count {
  font-size: 12px;
  color: var(--color-text-tertiary);
}

.style__slug {
  display: inline-block;
  margin-top: 6px;
  padding: 1px 6px;
  font-family: var(--font-mono);
  font-size: 12px;
  color: var(--color-primary);
  background: var(--color-primary-soft);
  border-radius: var(--radius-sm);
}

.style__hint {
  margin: 8px 0 0;
  font-size: 12px;
  line-height: 1.6;
  color: var(--color-text-secondary);
}

/* 快捷键 */
.shortcuts {
  display: flex;
  flex-direction: column;
  gap: 8px;
  margin: 0;
  padding: 0;
  list-style: none;
}

.shortcut {
  display: flex;
  align-items: center;
  gap: 12px;
  padding: 10px 16px;
  background: var(--color-surface);
  border: 1px solid var(--color-border);
  border-radius: var(--radius-sm);
}

.shortcut__key {
  flex: none;
  min-width: 56px;
  padding: 2px 8px;
  font-family: var(--font-mono);
  font-size: 12px;
  text-align: center;
  color: var(--color-text);
  background: var(--color-surface-hover);
  border: 1px solid var(--color-border-strong);
  border-radius: var(--radius-sm);
}

.shortcut__desc {
  font-size: 13px;
  color: var(--color-text-secondary);
}

/* 命令 */
.commands {
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(320px, 1fr));
  gap: 8px;
}

.command {
  display: flex;
  flex-direction: column;
  gap: 4px;
  padding: 12px 16px;
  background: var(--color-surface);
  border: 1px solid var(--color-border);
  border-radius: var(--radius-sm);
}

.command__name {
  font-family: var(--font-mono);
  font-size: 13px;
  color: var(--color-text);
}

.command__desc {
  font-size: 12px;
  color: var(--color-text-secondary);
}

/* 目录树 */
.tree__code {
  margin: 0;
  padding: 16px 20px;
  overflow-x: auto;
  font-family: var(--font-mono);
  font-size: 13px;
  line-height: 1.9;
  color: var(--color-text);
  background: var(--color-surface);
  border: 1px solid var(--color-border);
  border-radius: var(--radius-md);
}

@media (max-width: 768px) {
  .about {
    gap: 24px;
  }

  .features,
  .steps,
  .styles,
  .commands {
    grid-template-columns: minmax(0, 1fr);
  }
}
</style>
