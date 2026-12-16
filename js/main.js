(() => {
  'use strict';

  // 0. 50/50 random mascot logo (regular vs chubby Shiba Inu)
  const isChubby = Math.random() < 0.5;
  if (isChubby) {
    const chubbySrc = './assets/logo-shiba-chubby.png';
    const heroLogo = document.querySelector('.hero-logo');
    const miniLogo = document.querySelector('.brand-mini-icon');
    if (heroLogo) {
      heroLogo.src = chubbySrc;
      heroLogo.alt = '鈴のついた首輪をしているぽっちゃりローポリ×カートゥーン調の柴犬ロゴ';
    }
    if (miniLogo) {
      miniLogo.src = chubbySrc;
    }
  }

  // 1. Scroll reveal animation via IntersectionObserver
  const revealElements = document.querySelectorAll('.reveal');

  if ('IntersectionObserver' in window && revealElements.length > 0) {
    const observer = new IntersectionObserver(
      (entries, obs) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('is-visible');
            obs.unobserve(entry.target);
          }
        });
      },
      {
        threshold: 0.14,
        rootMargin: '0px 0px -40px 0px',
      }
    );

    revealElements.forEach((el) => observer.observe(el));
  } else {
    // Fallback for older browsers
    revealElements.forEach((el) => el.classList.add('is-visible'));
  }

  // 2. Playful "bonk" reaction when clicking the Shiba Inu logo
  const logoBtn = document.getElementById('hero-logo-btn');
  const bonkPop = document.getElementById('bonk-pop');
  const words = ['チリン♪', 'ワン!!', 'ベチィ!!', 'キャン♪'];
  let bonkTimer = null;

  if (logoBtn && bonkPop) {
    logoBtn.addEventListener('click', () => {
      // Restart shake animation
      logoBtn.classList.remove('is-bonked');
      void logoBtn.offsetWidth;
      logoBtn.classList.add('is-bonked');

      // Pick a random playful word
      bonkPop.textContent = words[Math.floor(Math.random() * words.length)];
      bonkPop.classList.add('is-visible');

      if (bonkTimer) {
        clearTimeout(bonkTimer);
      }
      bonkTimer = setTimeout(() => {
        bonkPop.classList.remove('is-visible');
        logoBtn.classList.remove('is-bonked');
      }, 650);
    });
  }
})();
