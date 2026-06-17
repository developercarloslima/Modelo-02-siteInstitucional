const navToggle = document.querySelector(".nav-toggle");
const navMenu = document.querySelector(".nav-menu");

navToggle.addEventListener("click", () => {
  const isOpen = navMenu.classList.toggle("open");
  navToggle.classList.toggle("active", isOpen);
  navToggle.setAttribute("aria-expanded", String(isOpen));
  document.body.classList.toggle("menu-open", isOpen);
});

document.querySelectorAll(".nav-menu a").forEach((link) => {
  link.addEventListener("click", () => {
    navMenu.classList.remove("open");
    navToggle.classList.remove("active");
    navToggle.setAttribute("aria-expanded", "false");
    document.body.classList.remove("menu-open");
  });
});

const filterButtons = document.querySelectorAll(".filter-btn");
const cards = document.querySelectorAll(".insurance-card");

filterButtons.forEach((button) => {
  button.addEventListener("click", () => {
    filterButtons.forEach((item) => item.classList.remove("active"));
    button.classList.add("active");

    const filter = button.dataset.filter;

    cards.forEach((card) => {
      const shouldShow = filter === "todos" || card.dataset.category === filter;
      card.style.display = shouldShow ? "block" : "none";
    });
  });
});

document.querySelectorAll(".faq-item button").forEach((button) => {
  button.addEventListener("click", () => {
    const item = button.parentElement;
    const wasActive = item.classList.contains("active");

    document.querySelectorAll(".faq-item").forEach((faq) => {
      faq.classList.remove("active");
    });

    if (!wasActive) {
      item.classList.add("active");
    }
  });
});

const leadForm = document.querySelector("#leadForm");
const feedback = document.querySelector("#formFeedback");

leadForm.addEventListener("submit", (event) => {
  event.preventDefault();

  const formData = new FormData(leadForm);
  const nome = String(formData.get("nome")).trim();
  const email = String(formData.get("email")).trim();
  const whatsapp = String(formData.get("whatsapp")).trim();

  if (!nome || !email || !whatsapp) {
    feedback.textContent = "Preencha todos os campos para continuar.";
    return;
  }

  feedback.textContent = `${nome}, cadastro recebido. Em breve entraremos em contato.`;
  leadForm.reset();
});

const revealElements = document.querySelectorAll(
  ".section-heading, .values-grid article, .insurance-card, .timeline article, .team-grid article, .solution-large, .solution-list article, .faq-item"
);

revealElements.forEach((element) => element.classList.add("reveal"));

const observer = new IntersectionObserver(
  (entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add("visible");
      }
    });
  },
  { threshold: 0.14 }
);

revealElements.forEach((element) => observer.observe(element));
