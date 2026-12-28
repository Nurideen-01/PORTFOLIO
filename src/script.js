const hamburger = document.getElementById("hamburger");
const navLinks = document.querySelector(".nav-links");

hamburger.addEventListener("click", () => navLinks.classList.toggle("open"));
navLinks.addEventListener("click", () => navLinks.classList.remove("open"));

const sections = document.querySelectorAll("section");
const allNavLinks = document.querySelectorAll(".nav-links a");
const backToTop = document.getElementById("backToTop");

window.addEventListener("scroll", () => {
    let currentSection = "";

    sections.forEach(section => {
        if (window.scrollY >= section.offsetTop - 100) {
            currentSection = section.id;
        }
    });

    allNavLinks.forEach(link => {
        link.classList.toggle("active", link.getAttribute("href") === "#" + currentSection);
    });

    backToTop.classList.toggle("visible", window.scrollY > 300);
});

backToTop.addEventListener("click", () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
});