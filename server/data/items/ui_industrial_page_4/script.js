/* 检查项判定、照片位与手写签名 */
(function () {
  var checks = document.querySelectorAll('.check');
  var progress = document.getElementById('progress');
  var note = document.getElementById('note');

  function countJudged() {
    return document.querySelectorAll('.check.is-ok, .check.is-ng').length;
  }

  function syncProgress() {
    var done = countJudged();
    progress.textContent = done + ' / ' + checks.length + ' 已检';
    return done;
  }

  checks.forEach(function (row) {
    var buttons = row.querySelectorAll('.judge');
    buttons.forEach(function (btn) {
      btn.addEventListener('click', function () {
        var isOk = btn.classList.contains('judge--ok');
        buttons.forEach(function (other) { other.classList.remove('is-on'); });
        btn.classList.add('is-on');
        row.classList.remove('is-ok', 'is-ng');
        row.classList.add(isOk ? 'is-ok' : 'is-ng');
        var done = syncProgress();
        note.className = 'note';
        note.textContent = done < checks.length
          ? '已完成 ' + done + ' 项，仍有 ' + (checks.length - done) + ' 项未判定。'
          : '全部检查项已判定，可签名后提交。';
      });
    });
  });

  var shots = document.querySelectorAll('.shot');
  var shotCount = document.getElementById('shotCount');
  shots.forEach(function (shot) {
    shot.addEventListener('click', function () {
      shot.classList.toggle('is-filled');
      var filled = document.querySelectorAll('.shot.is-filled').length;
      shotCount.textContent = filled + ' / ' + shots.length;
    });
  });

  var pad = document.getElementById('pad');
  var ctx = pad.getContext('2d');
  var signState = document.getElementById('signState');
  var drawing = false;

  function pos(event) {
    var rect = pad.getBoundingClientRect();
    return {
      x: (event.clientX - rect.left) * (pad.width / rect.width),
      y: (event.clientY - rect.top) * (pad.height / rect.height)
    };
  }

  function start(event) {
    drawing = true;
    var p = pos(event);
    ctx.beginPath();
    ctx.moveTo(p.x, p.y);
    try {
      pad.setPointerCapture(event.pointerId);
    } catch (error) {
      // 某些环境不支持指针捕获，忽略即可
    }
  }

  function move(event) {
    if (!drawing) { return; }
    var p = pos(event);
    ctx.lineTo(p.x, p.y);
    ctx.stroke();
    signState.textContent = '已签名';
    signState.classList.add('is-on');
  }

  function end() {
    drawing = false;
  }

  ctx.strokeStyle = '#15171b';
  ctx.lineWidth = 2.4;
  ctx.lineCap = 'round';
  ctx.lineJoin = 'round';

  pad.addEventListener('pointerdown', start);
  pad.addEventListener('pointermove', move);
  pad.addEventListener('pointerup', end);
  pad.addEventListener('pointerleave', end);

  document.getElementById('clear').addEventListener('click', function () {
    ctx.clearRect(0, 0, pad.width, pad.height);
    signState.textContent = '未签名';
    signState.classList.remove('is-on');
  });

  document.getElementById('submit').addEventListener('click', function () {
    var done = syncProgress();
    var signed = signState.textContent === '已签名';
    var reviewer = document.getElementById('reviewer').value.trim();

    note.className = 'note';
    if (done < checks.length) {
      note.classList.add('is-err');
      note.textContent = '尚有 ' + (checks.length - done) + ' 项未判定，无法提交。';
      return;
    }
    if (!signed) {
      note.classList.add('is-err');
      note.textContent = '请先在上方签名板完成签名。';
      return;
    }
    if (!reviewer) {
      note.classList.add('is-err');
      note.textContent = '请填写复核人姓名。';
      return;
    }
    note.classList.add('is-ok');
    note.textContent = '工单 ' + 'WI-2026-0418' + ' 已提交，复核人 ' + reviewer + '。';
  });
})();