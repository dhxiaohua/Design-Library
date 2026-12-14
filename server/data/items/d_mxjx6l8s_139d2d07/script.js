/* ===== 移动端菜单 ===== */
(function(){
  var btn = document.getElementById('menuBtn');
  var links = document.getElementById('navLinks');
  if(!btn || !links) return;
  btn.addEventListener('click', function(){ links.classList.toggle('open'); });
  links.addEventListener('click', function(e){
    if(e.target.closest('a')) links.classList.remove('open');
  });
})();

/* ===== 定价切换 ===== */
(function(){
  var box = document.getElementById('billToggle');
  if(!box) return;
  var btns = box.querySelectorAll('button');
  function setBill(mode){
    btns.forEach(function(b){ b.classList.toggle('on', b.dataset.bill === mode); });
    document.querySelectorAll('[data-m][data-y]').forEach(function(el){
      var v = mode === 'y' ? el.dataset.y : el.dataset.m;
      if(v) el.textContent = v;
    });
  }
  btns.forEach(function(b){ b.addEventListener('click', function(){ setBill(b.dataset.bill); }); });
})();

/* ===== 界面 tabs ===== */
(function(){
  var tabs = document.querySelectorAll('#tabs .tab');
  if(!tabs.length) return;
  tabs.forEach(function(t){
    t.addEventListener('click', function(){
      tabs.forEach(function(x){ x.classList.toggle('on', x === t); });
      document.querySelectorAll('.panel').forEach(function(p){
        p.classList.toggle('on', p.id === t.dataset.panel);
      });
    });
  });
})();

/* ===== FAQ 单开 ===== */
(function(){
  var items = document.querySelectorAll('.faq details');
  items.forEach(function(d){
    d.addEventListener('toggle', function(){
      if(d.open){ items.forEach(function(o){ if(o !== d) o.open = false; }); }
    });
  });
})();

/* ===== 滚动出现 ===== */
(function(){
  var els = document.querySelectorAll('.reveal');
  if(!('IntersectionObserver' in window)){
    els.forEach(function(el){ el.classList.add('in'); });
    return;
  }
  var io = new IntersectionObserver(function(entries){
    entries.forEach(function(en){
      if(en.isIntersecting){ en.target.classList.add('in'); io.unobserve(en.target); }
    });
  }, { threshold: 0.12, rootMargin: '0px 0px -40px 0px' });
  els.forEach(function(el){ io.observe(el); });
})();
