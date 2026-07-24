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
