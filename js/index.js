import { database } from "./firebase-config.js";
import { push, ref, serverTimestamp } from "https://www.gstatic.com/firebasejs/9.23.0/firebase-database.js";

const navbar = document.getElementById("navbar");
const navToggle = document.getElementById("navToggle");
const navMenu = document.getElementById("navMenu");
const navLinks = [...document.querySelectorAll(".nav-link")];
const sections = [...document.querySelectorAll("main section[id]")];
const revealItems = [...document.querySelectorAll(".reveal")];
const form = document.getElementById("visitForm");
const submitButton = document.getElementById("submitButton");
const formStatus = document.getElementById("formStatus");
const currentYear = document.getElementById("currentYear");

function updateNavbarState() {
    navbar.classList.toggle("is-scrolled", window.scrollY > 24);
}

function closeMenu() {
    navMenu.classList.remove("is-open");
    document.body.classList.remove("menu-open");
    navToggle.setAttribute("aria-expanded", "false");
}

function openMenu() {
    navMenu.classList.add("is-open");
    document.body.classList.add("menu-open");
    navToggle.setAttribute("aria-expanded", "true");
}

function updateActiveLink() {
    const offset = window.scrollY + 160;
    let activeId = sections[0]?.id ?? "";

    for (const section of sections) {
        if (offset >= section.offsetTop) {
            activeId = section.id;
        }
    }

    navLinks.forEach((link) => {
        const linkId = link.getAttribute("href")?.replace("#", "");
        link.classList.toggle("is-active", linkId === activeId);
    });
}

function setupRevealObserver() {
    const observer = new IntersectionObserver((entries) => {
        entries.forEach((entry) => {
            if (entry.isIntersecting) {
                entry.target.classList.add("is-visible");
                observer.unobserve(entry.target);
            }
        });
    }, {
        threshold: 0.18
    });

    revealItems.forEach((item) => observer.observe(item));
}

function setStatus(message, type = "") {
    formStatus.textContent = message;
    formStatus.classList.remove("is-success", "is-error");

    if (type) {
        formStatus.classList.add(type);
    }
}

async function handleSubmit(event) {
    event.preventDefault();

    const data = new FormData(form);
    const payload = {
        nome: String(data.get("nome") || "").trim(),
        telefone: String(data.get("telefone") || "").trim(),
        email: String(data.get("email") || "").trim(),
        localizacao: String(data.get("localizacao") || "").trim(),
        ambiente: String(data.get("ambiente") || "").trim(),
        mensagem: String(data.get("mensagem") || "").trim(),
        origem: "site-ambientedecorplanejados",
        createdAt: serverTimestamp()
    };

    submitButton.disabled = true;
    submitButton.textContent = "Enviando...";
    setStatus("Enviando sua solicitação...");

    try {
        await push(ref(database, "site/solicitacoesVisita"), payload);
        form.reset();
        setStatus("Solicitação enviada com sucesso. Em breve entraremos em contato.", "is-success");
    } catch (error) {
        console.error("Erro ao enviar solicitação:", error);
        setStatus("Não foi possível enviar agora. Tente novamente em instantes.", "is-error");
    } finally {
        submitButton.disabled = false;
        submitButton.textContent = "Enviar solicitação";
    }
}

updateNavbarState();
updateActiveLink();
setupRevealObserver();

if (currentYear) {
    currentYear.textContent = String(new Date().getFullYear());
}

window.addEventListener("scroll", () => {
    updateNavbarState();
    updateActiveLink();
});

navToggle?.addEventListener("click", () => {
    const isOpen = navMenu.classList.contains("is-open");
    if (isOpen) {
        closeMenu();
        return;
    }

    openMenu();
});

navLinks.forEach((link) => {
    link.addEventListener("click", () => {
        if (window.innerWidth <= 860) {
            closeMenu();
        }
    });
});

document.addEventListener("click", (event) => {
    if (!navMenu.contains(event.target) && !navToggle.contains(event.target) && window.innerWidth <= 860) {
        closeMenu();
    }
});

form?.addEventListener("submit", handleSubmit);
