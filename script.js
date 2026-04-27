/* ==========================================================================
   ESTUDIO VERBENA · Scripts
   ========================================================================== */

(() => {
  'use strict';

  // ---------- Año dinámico en footer ----------
  const yearEl = document.getElementById('footerYear');
  if (yearEl) yearEl.textContent = new Date().getFullYear();

  // ---------- Fallback elegante para imágenes que no cargan ----------
  // Si la URL externa de Unsplash falla por cualquier motivo, mostramos un
  // gradient temático en lugar de una imagen rota.
  const handleBrokenImage = img => {
    if (img.dataset.fallbackApplied) return;
    img.dataset.fallbackApplied = '1';
    const parent = img.parentElement;
    if (parent) parent.classList.add('image-fallback');
    img.style.opacity = '0';
  };
  document.querySelectorAll('img').forEach(img => {
    img.addEventListener('error', () => handleBrokenImage(img));
    if (img.complete && img.naturalWidth === 0) {
      handleBrokenImage(img);
    }
  });

  // ---------- Header: clase scrolled ----------
  const header = document.getElementById('siteHeader');
  const onHeaderScroll = () => {
    if (!header) return;
    if (window.scrollY > 30) header.classList.add('scrolled');
    else header.classList.remove('scrolled');
  };
  window.addEventListener('scroll', onHeaderScroll, { passive: true });
  onHeaderScroll();

  // ---------- Scroll progress bar ----------
  const progress = document.getElementById('scrollProgress');
  const updateProgress = () => {
    if (!progress) return;
    const scrolled = window.scrollY;
    const max = document.documentElement.scrollHeight - window.innerHeight;
    const pct = max > 0 ? (scrolled / max) * 100 : 0;
    progress.style.width = pct + '%';
  };
  window.addEventListener('scroll', updateProgress, { passive: true });
  updateProgress();

  // ---------- Menú móvil ----------
  const toggle = document.getElementById('menuToggle');
  const navPrimary = document.querySelector('.nav-primary');
  const navList = document.getElementById('navList');

  if (toggle && navPrimary) {
    toggle.addEventListener('click', () => {
      const open = navPrimary.classList.toggle('is-open');
      toggle.setAttribute('aria-expanded', open ? 'true' : 'false');
      toggle.setAttribute('aria-label', open ? 'Cerrar menú' : 'Abrir menú');
    });

    // Cerrar al hacer clic en un link
    navList?.querySelectorAll('a').forEach(link => {
      link.addEventListener('click', () => {
        navPrimary.classList.remove('is-open');
        toggle.setAttribute('aria-expanded', 'false');
        toggle.setAttribute('aria-label', 'Abrir menú');
      });
    });
  }

  // ---------- Smooth scroll con offset del header ----------
  document.querySelectorAll('a[href^="#"]').forEach(a => {
    a.addEventListener('click', e => {
      const id = a.getAttribute('href');
      if (!id || id === '#' || id.length < 2) return;
      const target = document.querySelector(id);
      if (!target) return;
      e.preventDefault();
      const headerHeight = header ? header.offsetHeight : 0;
      const top = target.getBoundingClientRect().top + window.scrollY - headerHeight + 4;
      window.scrollTo({ top, behavior: 'smooth' });
    });
  });

  // ---------- Reveal on scroll ----------
  const revealEls = document.querySelectorAll('.reveal');
  if ('IntersectionObserver' in window && revealEls.length) {
    const io = new IntersectionObserver(entries => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add('is-visible');
          io.unobserve(entry.target);
        }
      });
    }, { threshold: 0.12, rootMargin: '0px 0px -60px 0px' });
    revealEls.forEach(el => io.observe(el));
  } else {
    revealEls.forEach(el => el.classList.add('is-visible'));
  }

  // ---------- Lightbox de galería ----------
  const lightbox = document.getElementById('lightbox');
  const lightboxImg = document.getElementById('lightboxImg');
  const lightboxClose = document.getElementById('lightboxClose');
  const galleryItems = document.querySelectorAll('.gallery-item');

  const openLightbox = src => {
    if (!lightbox || !lightboxImg) return;
    lightboxImg.src = src;
    lightbox.classList.add('is-open');
    lightbox.setAttribute('aria-hidden', 'false');
    document.body.style.overflow = 'hidden';
  };

  const closeLightbox = () => {
    if (!lightbox || !lightboxImg) return;
    lightbox.classList.remove('is-open');
    lightbox.setAttribute('aria-hidden', 'true');
    document.body.style.overflow = '';
    // Limpiar src después de la transición
    setTimeout(() => { lightboxImg.src = ''; }, 300);
  };

  galleryItems.forEach(btn => {
    btn.addEventListener('click', () => {
      const src = btn.getAttribute('data-img');
      if (src) openLightbox(src);
    });
  });

  lightboxClose?.addEventListener('click', closeLightbox);
  lightbox?.addEventListener('click', e => {
    if (e.target === lightbox) closeLightbox();
  });
  document.addEventListener('keydown', e => {
    if (e.key === 'Escape' && lightbox?.classList.contains('is-open')) {
      closeLightbox();
    }
  });

  // ---------- Validación + envío del formulario a WhatsApp ----------
  const form = document.getElementById('reservationForm');
  const formStatus = document.getElementById('formStatus');
  const WHATSAPP_NUMBER = '59171234567'; // ← Cambiar al número real del cliente

  const setError = (field, message) => {
    const wrapper = field.closest('.field');
    if (!wrapper) return;
    wrapper.classList.add('has-error');
    const errorEl = wrapper.querySelector('.field-error');
    if (errorEl) errorEl.textContent = message;
  };

  const clearError = field => {
    const wrapper = field.closest('.field');
    if (!wrapper) return;
    wrapper.classList.remove('has-error');
    const errorEl = wrapper.querySelector('.field-error');
    if (errorEl) errorEl.textContent = '';
  };

  const validate = formEl => {
    let valid = true;
    const name = formEl.elements['name'];
    const phone = formEl.elements['phone'];
    const email = formEl.elements['email'];

    [name, phone, email].forEach(f => f && clearError(f));

    if (!name.value.trim() || name.value.trim().length < 2) {
      setError(name, 'Ingresa tu nombre completo');
      valid = false;
    }

    const phoneClean = phone.value.replace(/[\s\-()]/g, '');
    if (!phoneClean || phoneClean.length < 7 || !/^[+\d]+$/.test(phoneClean)) {
      setError(phone, 'Ingresa un número válido');
      valid = false;
    }

    if (email.value.trim() && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.value.trim())) {
      setError(email, 'Email no válido');
      valid = false;
    }

    return valid;
  };

  // Limpiar errores en tiempo real al escribir
  form?.querySelectorAll('input, select, textarea').forEach(input => {
    input.addEventListener('input', () => clearError(input));
  });

  form?.addEventListener('submit', e => {
    e.preventDefault();

    if (!validate(form)) {
      if (formStatus) {
        formStatus.className = 'form-status error';
        formStatus.textContent = 'Revisa los campos marcados.';
      }
      return;
    }

    const data = {
      name: form.elements['name'].value.trim(),
      phone: form.elements['phone'].value.trim(),
      email: form.elements['email'].value.trim(),
      service: form.elements['service'].value,
      message: form.elements['message'].value.trim()
    };

    // Construir mensaje de WhatsApp
    let text = `¡Hola Estudio Verbena! Quiero reservar una cita.\n\n`;
    text += `*Nombre:* ${data.name}\n`;
    text += `*Teléfono:* ${data.phone}\n`;
    if (data.email) text += `*Email:* ${data.email}\n`;
    if (data.service) text += `*Servicio:* ${data.service}\n`;
    if (data.message) text += `\n*Mensaje:*\n${data.message}\n`;

    const url = `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(text)}`;

    if (formStatus) {
      formStatus.className = 'form-status success';
      formStatus.textContent = '✓ Te redirigimos a WhatsApp para confirmar tu cita…';
    }

    // Pequeño delay para que el usuario vea la confirmación
    setTimeout(() => {
      window.open(url, '_blank', 'noopener');
    }, 600);

    form.reset();
  });

})();
