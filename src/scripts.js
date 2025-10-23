function toggleMenu() {
    const menu = document.querySelector(".menu-links");
    const icon = document.querySelector(".hamburger-icon");
    menu.classList.toggle("open");
    icon.classList.toggle("open");
}

document.addEventListener("DOMContentLoaded", () => {
    document.body.classList.add("js-enabled");
    const revealElements = document.querySelectorAll(".reveal");
    if (!revealElements.length) {
        return;
    }

    const prefersReducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)");
    if (prefersReducedMotion.matches) {
        revealElements.forEach((element) => {
            element.classList.add("reveal-visible");
        });
        return;
    }

    const observer = new IntersectionObserver(
        (entries, obs) => {
            entries.forEach((entry) => {
                if (entry.isIntersecting) {
                    const target = entry.target;
                    const delay = target.dataset.revealDelay;
                    if (delay) {
                        target.style.setProperty("--reveal-delay", delay);
                    }
                    target.classList.add("reveal-visible");
                    obs.unobserve(target);
                }
            });
        },
        {
            threshold: 0.18,
            rootMargin: "0px 0px -5% 0px",
        }
    );

    revealElements.forEach((element) => {
        const delay = element.dataset.revealDelay;
        if (delay) {
            element.style.setProperty("--reveal-delay", delay);
        }
        observer.observe(element);
    });
});