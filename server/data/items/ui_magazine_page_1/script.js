/* 封面轮换：点击「换一期封面」或横条切换封面故事 */
(function () {
  var covers = [
    {
      kicker: '封面故事 · COVER STORY',
      title: '慢下来的城市',
      tag: '专题',
      band: '如何在四十分钟里看完一座城',
      no: '01',
      lead: '我们把周末交还给街道，用脚步丈量那些被导航跳过的角落。',
      list: ['凌晨五点的批发市场', '一条街的十七个门牌', '被高楼切碎的天空'],
      note: '本期主打：城市与时间的重新协商。'
    },
    {
      kicker: '封面故事 · COVER STORY',
      title: '一间房的灯',
      tag: '人物',
      band: '三个守夜人，和他们不熄的灯',
      no: '02',
      lead: '凌晨两点的修车铺、便利店的补货车，还有一间医院的长走廊。',
      list: ['修车铺的第三盏灯', '便利店的补货车', '值班室的白炽灯'],
      note: '本期主打：那些维持城市运转的深夜。'
    },
    {
      kicker: '封面故事 · COVER STORY',
      title: '纸的重量',
      tag: '手艺',
      band: '一本杂志从纸浆到装订要经过七十三道工序',
      no: '03',
      lead: '我们走进两家印厂，记录一本刊物落印前的最后一天。',
      list: ['调色车里的四十分钟', '折页机的节奏', '装订线上的最后一针'],
      note: '本期主打：一本刊物的制造过程。'
    }
  ];

  var index = 0;
  var kicker = document.getElementById('kicker');
  var title = document.getElementById('title');
  var bandTag = document.getElementById('bandTag');
  var bandText = document.getElementById('bandText');
  var bandNo = document.getElementById('bandNo');
  var lead = document.getElementById('lead');
  var list = document.getElementById('list');
  var note = document.getElementById('note');
  var swap = document.getElementById('swap');

  function render() {
    var item = covers[index];
    kicker.textContent = item.kicker;
    title.textContent = item.title;
    bandTag.textContent = item.tag;
    bandText.textContent = item.band;
    bandNo.textContent = item.no;
    lead.textContent = item.lead;
    note.textContent = item.note;
    swap.textContent = '换一期封面 · ' + item.no;

    list.innerHTML = '';
    item.list.forEach(function (text) {
      var li = document.createElement('li');
      li.textContent = text;
      list.appendChild(li);
    });
  }

  function next() {
    index = (index + 1) % covers.length;
    render();
  }

  swap.addEventListener('click', next);
  document.getElementById('band').addEventListener('click', next);
  render();
})();