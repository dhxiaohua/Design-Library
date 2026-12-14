/* 资讯页：频段标签切换收听数据与相关频率 */
(function () {
  var data = {
    hf: {
      tag: 'HF',
      title: '北纬 47 度的一次短波通联',
      lead: '清晨五点四十分，功率放大器预热完毕。操作员把频率微调到 3.758 MHz，耳机里先是电流的底噪，随后浮出一段被磁暴撕碎的摩尔斯电码。',
      peak: '02:00 — 04:00',
      listeners: '12,480',
      dwell: '08:34',
      bars: [16, 24, 38, 56, 78, 92, 86, 64, 42, 28, 18, 10],
      links: [['3.760 MHz', '中东信号'], ['7.405 MHz', '南太平洋'], ['18.600 MHz', '西海岸中继']]
    },
    vhf: {
      tag: 'VHF',
      title: '海岸线上的调频接力',
      lead: '一百三十六点五兆赫属于航空移动业务，话音清晰却不属于任何人。海岸救援队靠它把海岸线切成十几段，每段之间靠手持机接力。',
      peak: '19:00 — 22:00',
      listeners: '8,930',
      dwell: '06:12',
      bars: [8, 14, 22, 34, 48, 60, 72, 88, 96, 74, 46, 20],
      links: [['118.700 MHz', '塔台调度'], ['136.500 MHz', '海岸接力'], ['156.800 MHz', '海事频道']]
    },
    uhf: {
      tag: 'UHF',
      title: '四百兆赫的城市缝隙',
      lead: '四百一十二点四兆赫穿楼能力最好，也最容易被高楼反射。城市里的对讲机用户发明了一套暗号，把楼号写在频率尾数里。',
      peak: '11:00 — 13:00',
      listeners: '21,305',
      dwell: '11:48',
      bars: [22, 40, 58, 72, 66, 48, 30, 18, 12, 20, 34, 52],
      links: [['412.400 MHz', '山岭中继'], ['445.100 MHz', '城市对讲'], ['467.800 MHz', '物业网关']]
    }
  };

  var tags = Array.prototype.slice.call(document.querySelectorAll('.tag'));
  var titleEl = document.getElementById('title');
  var leadEl = document.getElementById('lead');
  var peakEl = document.getElementById('peak');
  var listenersEl = document.getElementById('listeners');
  var dwellEl = document.getElementById('dwell');
  var bandTag = document.getElementById('bandTag');
  var chart = document.getElementById('chart');
  var links = document.getElementById('links');

  function render(item) {
    titleEl.textContent = item.title;
    leadEl.textContent = item.lead;
    peakEl.textContent = item.peak;
    listenersEl.textContent = item.listeners;
    dwellEl.textContent = item.dwell;
    bandTag.textContent = item.tag;

    chart.innerHTML = '';
    var max = Math.max.apply(null, item.bars);
    for (var n = 0; n < item.bars.length; n += 1) {
      var bar = document.createElement('span');
      bar.className = item.bars[n] === max ? 'chart__bar is-peak' : 'chart__bar';
      bar.style.setProperty('--h', item.bars[n] + '%');
      chart.appendChild(bar);
    }

    links.innerHTML = '';
    for (var k = 0; k < item.links.length; k += 1) {
      var li = document.createElement('li');
      var freq = document.createElement('span');
      var name = document.createElement('span');
      freq.className = 'links__freq';
      name.className = 'links__name';
      freq.textContent = item.links[k][0];
      name.textContent = item.links[k][1];
      li.appendChild(freq);
      li.appendChild(name);
      links.appendChild(li);
    }
  }

  tags.forEach(function (tag) {
    tag.addEventListener('click', function () {
      tags.forEach(function (t) { t.classList.toggle('is-on', t === tag); });
      var item = data[tag.dataset.band];
      if (item) { render(item); }
    });
  });

  var save = document.getElementById('save');
  var state = document.getElementById('state');
  save.addEventListener('click', function () {
    var on = save.classList.toggle('is-on');
    save.textContent = on ? '已收藏' : '收藏稿件';
    state.textContent = on ? '稿件已存入离线夹' : '未收藏';
    state.style.color = on ? 'var(--accent)' : 'var(--ink-3)';
  });

  render(data.hf);
})();