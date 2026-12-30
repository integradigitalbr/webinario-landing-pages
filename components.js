/* ========================================
   COMPONENTES JS — V4
   ======================================== */

(function(){
  'use strict';

  /* --- EXIT-INTENT MODAL --- */
  function initExitModal(){
    const overlay = document.querySelector('.modal-overlay');
    if(!overlay) return;
    let shown = false;
    document.addEventListener('mouseout', function(e){
      if(shown) return;
      if(e.clientY < 10 && e.relatedTarget === null){
        shown = true;
        overlay.classList.add('active');
        sessionStorage.setItem('exitModalShown','1');
      }
    });
    const closeBtn = overlay.querySelector('.modal-close');
    if(closeBtn) closeBtn.addEventListener('click', ()=> overlay.classList.remove('active'));
    overlay.addEventListener('click', function(e){
      if(e.target === overlay) overlay.classList.remove('active');
    });
    document.addEventListener('keydown', function(e){
      if(e.key === 'Escape') overlay.classList.remove('active');
    });
    if(sessionStorage.getItem('exitModalShown')) shown = true;
  }

  /* --- LGPD BANNER --- */
  function initLGPD(){
    const banner = document.querySelector('.lgpd-banner');
    if(!banner) return;
    if(localStorage.getItem('lgpd_consent')) return;
    banner.classList.add('active');
    const accept = banner.querySelector('.lgpd-btn-accept');
    const reject = banner.querySelector('.lgpd-btn-reject');
    if(accept) accept.addEventListener('click', function(){
      localStorage.setItem('lgpd_consent','accepted');
      banner.classList.remove('active');
    });
    if(reject) reject.addEventListener('click', function(){
      localStorage.setItem('lgpd_consent','rejected');
      banner.classList.remove('active');
    });
  }

  /* --- ANIMAÇÕES AVANÇADAS (IntersectionObserver) --- */
  function initAnimations(){
    const animatedEls = document.querySelectorAll('.fade-up, .fade-left, .fade-right, .scale-in, .stagger');
    if(!animatedEls.length) return;
    if(window.matchMedia('(prefers-reduced-motion: reduce)').matches){
      animatedEls.forEach(el => el.classList.add('visible'));
      return;
    }
    const observer = new IntersectionObserver(function(entries){
      entries.forEach(function(entry){
        if(entry.isIntersecting){
          entry.target.classList.add('visible');
          observer.unobserve(entry.target);
        }
      });
    }, { threshold: 0.15, rootMargin: '0px 0px -40px 0px' });
    animatedEls.forEach(el => observer.observe(el));
  }

  /* --- COUNTER ANIMATION (MÉTRICAS) --- */
  function initCounters(){
    const counters = document.querySelectorAll('[data-count-to]');
    if(!counters.length) return;
    const observer = new IntersectionObserver(function(entries){
      entries.forEach(function(entry){
        if(!entry.isIntersecting) return;
        const el = entry.target;
        const target = parseInt(el.dataset.countTo, 10);
        const suffix = el.dataset.countSuffix || '';
        const duration = 1500;
        const start = performance.now();
        function step(now){
          const progress = Math.min((now - start) / duration, 1);
          const eased = 1 - Math.pow(1 - progress, 3);
          el.textContent = Math.round(target * eased).toLocaleString('pt-BR') + suffix;
          if(progress < 1) requestAnimationFrame(step);
        }
        requestAnimationFrame(step);
        observer.unobserve(el);
      });
    }, { threshold: 0.5 });
    counters.forEach(el => observer.observe(el));
  }

  /* --- FAQ TABS --- */
  function initFAQTabs(){
    document.querySelectorAll('.faq-tabs').forEach(function(container){
      const btns = container.querySelectorAll('.faq-tab-btn');
      const groups = container.querySelectorAll('.faq-group');
      btns.forEach(function(btn){
        btn.addEventListener('click', function(){
          btns.forEach(b => b.classList.remove('active'));
          btn.classList.add('active');
          const cat = btn.dataset.cat;
          groups.forEach(function(g){
            g.style.display = g.dataset.cat === cat ? 'block' : 'none';
          });
        });
      });
    });
  }

  /* --- DARK MODE AUTO --- */
  function initDarkMode(){
    if(document.documentElement.dataset.darkMode === 'auto'){
      document.documentElement.classList.add('auto-dark');
    }
  }

  /* --- INIT ALL --- */
  document.addEventListener('DOMContentLoaded', function(){
    initExitModal();
    initLGPD();
    initAnimations();
    initCounters();
    initFAQTabs();
    initDarkMode();
  });
})();
