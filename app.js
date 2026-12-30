'use strict';

// --- Supabase config ---
const SUPABASE_URL = 'https://jvmeyesgatlhryzgrsvp.supabase.co';
const SUPABASE_ANON_KEY = 'sb_publishable_3TmNOEuZSZXpf2l4dHehWw_wHB9uZRJ';

// --- Countdown timer ---
const countdownEl = document.querySelector('[data-countdown]');
if (countdownEl) {
  const targetDate = new Date(countdownEl.dataset.countdown).getTime();
  function updateCountdown() {
    const now = Date.now();
    const diff = Math.max(0, targetDate - now);
    const days = Math.floor(diff / 86400000);
    const hours = Math.floor((diff % 86400000) / 3600000);
    const minutes = Math.floor((diff % 3600000) / 60000);
    const seconds = Math.floor((diff % 60000) / 1000);
    const units = countdownEl.querySelectorAll('.unit .number');
    if (units.length >= 4) {
      units[0].textContent = String(days).padStart(2, '0');
      units[1].textContent = String(hours).padStart(2, '0');
      units[2].textContent = String(minutes).padStart(2, '0');
      units[3].textContent = String(seconds).padStart(2, '0');
    }
    if (diff > 0) requestAnimationFrame(() => setTimeout(updateCountdown, 1000));
    else if (countdownEl.dataset.expiredMessage) {
      countdownEl.innerHTML = '<p>' + countdownEl.dataset.expiredMessage + '</p>';
    }
  }
  updateCountdown();
}

// --- WhatsApp mask ---
const whatsappInput = document.getElementById('whatsapp');
if (whatsappInput) {
  whatsappInput.addEventListener('input', function () {
    let v = this.value.replace(/\D/g, '').slice(0, 11);
    if (v.length > 6) v = '(' + v.slice(0, 2) + ') ' + v.slice(2, 7) + '-' + v.slice(7);
    else if (v.length > 2) v = '(' + v.slice(0, 2) + ') ' + v.slice(2);
    else if (v.length > 0) v = '(' + v;
    this.value = v;
  });
}

// --- Form submission ---
const form = document.getElementById('form-inscricao');
if (form) {
  form.addEventListener('submit', async function (e) {
    e.preventDefault();
    if (!form.reportValidity()) return;

    const btn = form.querySelector('button[type="submit"]');
    const status = form.querySelector('[role="status"]');
    const originalText = btn.textContent;
    btn.disabled = true;
    btn.textContent = 'Enviando...';

    const data = {
      nome: form.nome.value.trim(),
      email: form.email.value.trim(),
      whatsapp: form.whatsapp.value.trim()
    };

    try {
      const response = await fetch(SUPABASE_URL + '/rest/v1/leads', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'apikey': SUPABASE_ANON_KEY,
          'Authorization': 'Bearer ' + SUPABASE_ANON_KEY,
          'Prefer': 'return=minimal'
        },
        body: JSON.stringify(data)
      });

      if (response.status === 409) {
        window.location.href = 'obrigado.html';
        return;
      }

      if (!response.ok) throw new Error('Erro ao enviar');

      window.location.href = 'obrigado.html';
    } catch (err) {
      if (status) {
        status.textContent = 'Ocorreu um erro ao enviar sua inscrição. Tente novamente.';
        status.style.color = '#c0392b';
      }
      btn.disabled = false;
      btn.textContent = originalText;
    }
  });
}

// --- Smooth scroll for anchor links ---
document.addEventListener('click', function (e) {
  const link = e.target.closest('a[href^="#"]');
  if (!link) return;
  const id = link.getAttribute('href').slice(1);
  const target = document.getElementById(id);
  if (target) {
    e.preventDefault();
    target.scrollIntoView({ behavior: 'smooth', block: 'start' });

    // Close modal if open
    const modal = document.querySelector('.modal-overlay.active');
    if (modal) modal.classList.remove('active');
  }
});

// --- Sticky header shadow on scroll ---
const header = document.querySelector('header');
if (header) {
  let ticking = false;
  window.addEventListener('scroll', function () {
    if (!ticking) {
      requestAnimationFrame(function () {
        header.style.boxShadow = window.scrollY > 20
          ? '0 4px 16px rgba(13,47,107,.2)'
          : '0 2px 12px rgba(13,47,107,.15)';
        ticking = false;
      });
      ticking = true;
    }
  });
}

// --- Form field validation feedback ---
for (const input of document.querySelectorAll('input[required]')) {
  input.addEventListener('invalid', function () {
    this.style.borderColor = '#c0392b';
  });
  input.addEventListener('input', function () {
    if (this.validity.valid) this.style.borderColor = '';
  });
}
