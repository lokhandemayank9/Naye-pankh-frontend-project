
  window.addEventListener('scroll', () => {
    const scrollTop = document.documentElement.scrollTop;
    const scrollHeight = document.documentElement.scrollHeight - window.innerHeight;
    document.getElementById('progress').style.width = (scrollTop / scrollHeight * 100) + '%';
  });

  // Fade-in on scroll
  const observer = new IntersectionObserver((entries) => {
    entries.forEach(e => {
      if (e.isIntersecting) {
        e.target.classList.add('visible');
        // stagger children
        const children = e.target.querySelectorAll
          ? [] : [];
      }
    });
  }, { threshold: 0.08 });

  document.querySelectorAll('.fade-in').forEach(el => observer.observe(el));

  // Score card count-up animation
  function animateCount(el, target, suffix) {
    let count = 0;
    const step = target / 40;
    const timer = setInterval(() => {
      count += step;
      if (count >= target) { count = target; clearInterval(timer); }
      el.textContent = Math.floor(count) + suffix;
    }, 30);
  }

  const scoreObserver = new IntersectionObserver((entries) => {
    entries.forEach(e => {
      if (e.isIntersecting) {
        const nums = e.target.querySelectorAll('.score-num');
        nums.forEach(n => {
          const text = n.textContent;
          const match = text.match(/(\d+)(.*)/);
          if (match) animateCount(n, parseInt(match[1]), match[2]);
        });
        scoreObserver.unobserve(e.target);
      }
    });
  }, { threshold: 0.3 });

  const scoreRow = document.querySelector('.score-row');
  if (scoreRow) scoreObserver.observe(scoreRow);
