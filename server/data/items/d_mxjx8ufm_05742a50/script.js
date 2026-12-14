// 背景光斑轻微视差
  const orbs = document.querySelectorAll('[data-parallax]');
  window.addEventListener('mousemove', (e) => {
    const x = (e.clientX / window.innerWidth - 0.5);
    const y = (e.clientY / window.innerHeight - 0.5);
    orbs.forEach(o => {
      const f = parseFloat(o.dataset.parallax);
      o.style.transform = `translate(${x * f * 400}px, ${y * f * 400}px)`;
    });
  });
