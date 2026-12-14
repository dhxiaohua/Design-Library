// 卡片轻微跟随视差
  const stage = document.querySelector('.panel-stage');
  window.addEventListener('mousemove', (e) => {
    const x = (e.clientX / window.innerWidth - 0.5);
    const y = (e.clientY / window.innerHeight - 0.5);
    if(stage) stage.style.transform = `rotateY(${x * 4}deg) rotateX(${y * -3}deg)`;
  });
