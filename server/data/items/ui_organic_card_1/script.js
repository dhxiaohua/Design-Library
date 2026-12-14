/* 食谱卡：换一道与收藏状态 */
(function () {
  var recipes = [
    {
      kicker: '本周推荐 · 第 12 周',
      title: '雪菜炒芥兰',
      text: '芥兰梗斜刀片薄，雪菜先干锅焙香，最后下梗翻炒二十秒，梗脆叶软。',
      tags: ['芥兰', '雪菜', '十分钟'],
      tone: 'linear-gradient(150deg,var(--moss) 0%,var(--moss-deep) 76%)'
    },
    {
      kicker: '本周推荐 · 第 13 周',
      title: '番茄炖牛腩',
      text: '牛腩冷水下锅焯掉血沫，番茄炒出沙再合锅，小火两小时，筷子一夹就散。',
      tags: ['牛腩', '番茄', '两小时'],
      tone: 'linear-gradient(150deg,var(--clay) 0%,#9c5c3d 78%)'
    },
    {
      kicker: '本周推荐 · 第 14 周',
      title: '菌菇荞麦凉面',
      text: '荞麦面过冷水更劲道，煎过的菌菇铺面，淋一点米醋与芝麻油，夏天吃正好。',
      tags: ['荞麦', '菌菇', '十分钟'],
      tone: 'linear-gradient(150deg,var(--ochre) 0%,#a8762c 78%)'
    }
  ];

  var index = 0;
  var blob = document.querySelector('.dish__blob');
  var kicker = document.getElementById('kicker');
  var title = document.getElementById('title');
  var text = document.getElementById('text');
  var tagList = document.getElementById('tags');
  var save = document.getElementById('save');
  var saved = false;

  function paint(recipe) {
    kicker.textContent = recipe.kicker;
    title.textContent = recipe.title;
    text.textContent = recipe.text;
    blob.style.background =
      'radial-gradient(80% 70% at 34% 22%,rgba(255,252,242,.5),transparent 62%),' + recipe.tone;
    tagList.innerHTML = '';
    recipe.tags.forEach(function (tag) {
      var li = document.createElement('li');
      li.textContent = tag;
      tagList.appendChild(li);
    });
  }

  document.getElementById('swap').addEventListener('click', function () {
    index = (index + 1) % recipes.length;
    paint(recipes[index]);
  });

  save.addEventListener('click', function () {
    saved = !saved;
    save.classList.toggle('is-on', saved);
    save.textContent = saved ? '已收藏' : '收藏';
  });
})();