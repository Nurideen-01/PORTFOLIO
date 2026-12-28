const hamburger = document.getElementById("hamburger");
const navLinks = document.querySelector(".nav-links");
hamburger.addEventListener("click", () => navLinks.classList.toggle("open"));


const bars = document.querySelector(".bars");
new IntersectionObserver(entries => {
    if (entries[0].isIntersecting) bars.classList.add("show");
}).observe(bars);