/* Alejandra Ramos · Portfolio
   Menú móvil · reveal al scroll · validación y envío del formulario */

(() => {
  "use strict";

  const WHATSAPP = "34662552851";

  /* ── Menú móvil ───────────────────────────── */
  const burger = document.getElementById("burger");
  const nav = document.getElementById("nav");

  const closeNav = () => {
    nav.classList.remove("is-open");
    burger.setAttribute("aria-expanded", "false");
    burger.setAttribute("aria-label", "Abrir menú");
  };

  burger.addEventListener("click", () => {
    const open = nav.classList.toggle("is-open");
    burger.setAttribute("aria-expanded", String(open));
    burger.setAttribute("aria-label", open ? "Cerrar menú" : "Abrir menú");
  });

  nav.addEventListener("click", (e) => {
    if (e.target.closest("a")) closeNav();
  });

  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape" && nav.classList.contains("is-open")) {
      closeNav();
      burger.focus();
    }
  });

  /* ── Sombra del header al hacer scroll ─────── */
  const hdr = document.querySelector(".hdr");
  const onScroll = () => hdr.classList.toggle("is-stuck", window.scrollY > 8);
  onScroll();
  window.addEventListener("scroll", onScroll, { passive: true });

  /* ── Hero: vídeos del abanico ──────────────── */
  // Se cargan después de la página y solo los visibles (en móvil se ocultan
  // dos). Se pausan al salir del hero. Con movimiento reducido, solo póster.
  const calm = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  const fan = document.querySelector(".fan");

  if (fan && !calm) {
    const vids = () => [...fan.querySelectorAll("video")].filter((v) => v.offsetParent);
    const play = () => vids().forEach((v) => {
      v.preload = "auto";
      const p = v.play();
      if (p) p.catch(() => {});
    });
    const pause = () => fan.querySelectorAll("video").forEach((v) => v.pause());

    const start = () => {
      if (window.IntersectionObserver) {
        new IntersectionObserver(([e]) => (e.isIntersecting ? play() : pause()))
          .observe(fan);
      } else {
        play();
      }
    };
    if (document.readyState === "complete") start();
    else window.addEventListener("load", start, { once: true });
  }

  /* ── Hero: foco que sigue al cursor ────────── */
  const hero = document.getElementById("hero");

  if (hero && !calm && window.matchMedia("(hover: hover)").matches) {
    let raf = null;

    hero.addEventListener("pointermove", (e) => {
      if (raf) return;
      raf = requestAnimationFrame(() => {
        const r = hero.getBoundingClientRect();
        hero.style.setProperty("--mx", `${e.clientX - r.left}px`);
        hero.style.setProperty("--my", `${e.clientY - r.top}px`);
        raf = null;
      });
    });

    hero.addEventListener("pointerenter", () => hero.classList.add("is-lit"));
    hero.addEventListener("pointerleave", () => hero.classList.remove("is-lit"));
  }

  /* ── Reveal al entrar en viewport ──────────── */
  const targets = document.querySelectorAll("[data-reveal]");

  if (!window.IntersectionObserver ||
      window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
    targets.forEach((el) => el.classList.add("is-in"));
  } else {
    const io = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (!entry.isIntersecting) return;
        entry.target.classList.add("is-in");
        io.unobserve(entry.target);
      });
    }, { rootMargin: "0px 0px -8% 0px", threshold: 0.12 });

    targets.forEach((el) => io.observe(el));
  }

  /* ── Vídeos: solo se reproducen mientras se ven ──
     Sin movimiento reducido: en bucle y en silencio al entrar en pantalla.
     Con movimiento reducido: no arrancan solos, se dan controles. */
  const videos = document.querySelectorAll(".card__videos video");

  if (calm || !window.IntersectionObserver) {
    videos.forEach((v) => { v.controls = true; });
  } else {
    const vio = new IntersectionObserver((entries) => {
      entries.forEach(({ target, isIntersecting }) => {
        if (isIntersecting) target.play().catch(() => { target.controls = true; });
        else target.pause();
      });
    }, { threshold: 0.35 });
    videos.forEach((v) => vio.observe(v));
  }

  /* ── Formulario → WhatsApp ─────────────────── */
  const form = document.getElementById("form");
  const emailOk = (v) => /^[^\s@]+@[^\s@]+\.[a-z]{2,}$/i.test(v.trim());

  const mark = (field, bad) => field.closest(".field").classList.toggle("is-bad", bad);

  form.addEventListener("submit", (e) => {
    e.preventDefault();

    const nombre = form.nombre;
    const email = form.email;
    const mensaje = form.mensaje;

    const bad = [
      [nombre, nombre.value.trim().length < 2],
      [email, !emailOk(email.value)],
      [mensaje, mensaje.value.trim().length < 5],
    ];

    bad.forEach(([field, isBad]) => mark(field, isBad));

    const first = bad.find(([, isBad]) => isBad);
    if (first) {
      first[0].focus();
      return;
    }

    const texto =
      `Hola Alejandra, soy ${nombre.value.trim()}.\n\n` +
      `${mensaje.value.trim()}\n\n` +
      `Mi email: ${email.value.trim()}\n` +
      `— Enviado desde tu portfolio`;

    window.open(`https://wa.me/${WHATSAPP}?text=${encodeURIComponent(texto)}`, "_blank", "noopener");
  });

  /* Limpia el error en cuanto la persona corrige */
  form.addEventListener("input", (e) => {
    const field = e.target.closest(".field");
    if (field) field.classList.remove("is-bad");
  });
})();
