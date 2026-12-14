/* 简易命令行：内置几条指令，未知指令给出提示 */
(function () {
  var out = document.getElementById('out');
  var form = document.getElementById('form');
  var input = document.getElementById('cmd');

  var commands = {
    help: '可用指令：help、status、clear、whoami、date',
    status: '舱段状态：气压 101.3 kPa / 温度 21.8 C / 负载 64%',
    whoami: '当前用户：root（站内运维）',
    date: '当前时间：' + new Date().toString()
  };

  function write(text, cls) {
    var p = document.createElement('p');
    p.className = 'line' + (cls ? ' ' + cls : '');
    p.textContent = text;
    out.appendChild(p);
  }

  form.addEventListener('submit', function (event) {
    event.preventDefault();
    var value = input.value.trim();
    if (!value) { return; }

    write('root@orbit-7:~$ ' + value);

    if (value === 'clear') {
      out.innerHTML = '';
    } else if (commands[value]) {
      write(commands[value], 'line--sys');
    } else {
      write('未知指令：' + value + '，输入 help 查看可用指令', 'line--sys');
    }

    input.value = '';
    out.scrollTop = out.scrollHeight;
  });
})();