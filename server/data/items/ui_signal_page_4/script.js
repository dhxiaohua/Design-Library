/* 许可表单：频段联动、参数预览与提交校验 */
(function () {
  var form = document.getElementById('form');
  var errorEl = document.getElementById('error');
  var okEl = document.getElementById('ok');
  var submit = document.getElementById('submit');
  var bandLabel = document.getElementById('bandLabel');
  var pvBand = document.getElementById('pvBand');
  var pvPower = document.getElementById('pvPower');
  var pvSite = document.getElementById('pvSite');
  var pvState = document.getElementById('pvState');
  var sysLamp = document.getElementById('sysLamp');
  var segs = Array.prototype.slice.call(document.querySelectorAll('.spectrum__seg'));

  function currentBand() {
    var checked = form.querySelector('input[name="band"]:checked');
    return checked ? checked.value : 'HF';
  }

  function refresh() {
    var band = currentBand();
    var power = Number(form.elements.power.value) || 0;
    var site = form.elements.site.value.trim();

    bandLabel.textContent = band;
    pvBand.textContent = band;
    pvPower.textContent = power + ' W';
    pvSite.textContent = site || '未填写';

    segs.forEach(function (seg) {
      seg.classList.toggle('is-on', seg.dataset.band === band);
    });

    if (power > 25) {
      pvState.textContent = '需人工复核';
      pvState.className = 'is-warn';
    } else if (power > 0 && site) {
      pvState.textContent = '符合民用标准';
      pvState.className = 'is-good';
    } else {
      pvState.textContent = '待补全台址';
      pvState.className = 'is-warn';
    }
  }

  segs.forEach(function (seg) {
    seg.addEventListener('click', function () {
      var input = form.querySelector('input[name="band"][value="' + seg.dataset.band + '"]');
      if (input) {
        input.checked = true;
        refresh();
      }
    });
  });

  form.addEventListener('change', refresh);
  form.addEventListener('input', refresh);

  form.addEventListener('submit', function (event) {
    event.preventDefault();
    var org = form.elements.org.value.trim();
    var call = form.elements.call.value.trim();
    var power = Number(form.elements.power.value);

    if (!org || !call || !power) {
      errorEl.textContent = '单位名称、呼号与发射功率为必填项';
      errorEl.hidden = false;
      okEl.hidden = true;
      return;
    }

    errorEl.hidden = true;
    var no = 'LIC-2026-' + String(Math.floor(Math.random() * 9000) + 1000);
    okEl.textContent = '申请已受理，编号 ' + no + '，预计 5 个工作日内完成频段核验';
    okEl.hidden = false;
    submit.disabled = true;
    submit.textContent = '已提交';
    sysLamp.className = 'lamp lamp--green';
    setTimeout(function () {
      submit.disabled = false;
      submit.textContent = '提交申请';
    }, 1800);
  });

  refresh();
})();