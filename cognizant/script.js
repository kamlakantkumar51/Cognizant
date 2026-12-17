document.addEventListener("DOMContentLoaded", () => {
    const navbar = document.querySelector(".navbar");
    const navLinks = document.querySelector(".nav-links");
    const menuToggle = document.querySelector(".menu-toggle");
    const buttons = Array.from(document.querySelectorAll(".nav-links button"));
    const sections = Array.from(document.querySelectorAll("main > div"));

    const roundMap = [
        { buttonClass: "communication", sectionClass: "communication" },
        { buttonClass: "aptitude", sectionClass: "aptitude" },
        { buttonClass: "coding", sectionClass: "coding" },
        { buttonClass: "coding-sql", sectionClass: "coding-sql" },
        { buttonClass: "interview", sectionClass: "interview" }
    ];

    // Add an "All Rounds" toggle button to the navbar
    let allButton = null;
    if (navLinks) {
        allButton = document.createElement("button");
        allButton.type = "button";
        allButton.textContent = "All Rounds";
        navLinks.appendChild(allButton);
    }

    function setMenuOpen(isOpen) {
        if (!navLinks || !menuToggle) return;
        navLinks.classList.toggle("open", isOpen);
        menuToggle.classList.toggle("open", isOpen);
        menuToggle.setAttribute("aria-expanded", String(isOpen));
    }

    if (menuToggle && navLinks) {
        menuToggle.addEventListener("click", (event) => {
            event.stopPropagation();
            const isOpen = !navLinks.classList.contains("open");
            setMenuOpen(isOpen);
        });
    }

    // Close menu when tapping outside the navbar on mobile
    document.addEventListener("click", (event) => {
        if (navbar && !navbar.contains(event.target)) {
            setMenuOpen(false);
        }
    });

    function showSection(targetSectionClass, activeBtn) {
        sections.forEach((section) => {
            const matches = targetSectionClass === "all" || section.classList.contains(targetSectionClass);
            section.classList.toggle("hidden", !matches);
        });

        buttons.forEach((btn) => btn.classList.remove("active"));
        if (allButton) {
            allButton.classList.remove("active");
        }
        if (activeBtn) {
            activeBtn.classList.add("active");
        }

        setMenuOpen(false);
    }

    roundMap.forEach(({ buttonClass, sectionClass }) => {
        const btn = document.querySelector(`.nav-links button.${buttonClass}`);
        if (btn) {
            btn.addEventListener("click", () => {
                showSection(sectionClass, btn);
                window.scrollTo({ top: 0, behavior: "smooth" });
            });
        }
    });

    if (allButton) {
        allButton.addEventListener("click", () => {
            showSection("all", allButton);
            window.scrollTo({ top: 0, behavior: "smooth" });
        });
    }

    // Show the first round by default
    const firstRound = roundMap[0];
    const firstBtn = document.querySelector(`.nav-links button.${firstRound.buttonClass}`);
    showSection(firstRound.sectionClass, firstBtn);
});
