
// ===================================
// TASRINA MAHZABIN - PORTFOLIO
// JAVASCRIPT
// ===================================


// 1. MOBILE NAVIGATION MENU

const menuBtn = document.getElementById("menuBtn");
const navLinks = document.getElementById("navLinks");

if (menuBtn && navLinks) {
  menuBtn.addEventListener("click", () => {
    const isOpen = navLinks.classList.toggle("show");

    menuBtn.setAttribute("aria-expanded", isOpen);
    menuBtn.textContent = isOpen ? "✕" : "☰";
  });

  // Close menu after clicking a navigation link

  const navItems = navLinks.querySelectorAll("a");

  navItems.forEach((link) => {
    link.addEventListener("click", () => {
      navLinks.classList.remove("show");
      menuBtn.setAttribute("aria-expanded", "false");
      menuBtn.textContent = "☰";
    });
  });
}


// 2. AUTOMATIC FOOTER YEAR

const yearElement = document.getElementById("year");

if (yearElement) {
  yearElement.textContent = new Date().getFullYear();
}


// 3. SCROLL REVEAL ANIMATION

const revealElements = document.querySelectorAll(".reveal");

if ("IntersectionObserver" in window) {
  const revealObserver = new IntersectionObserver(
    (entries, observer) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("visible");
          observer.unobserve(entry.target);
        }
      });
    },
    {
      threshold: 0.12
    }
  );

  revealElements.forEach((element) => {
    revealObserver.observe(element);
  });
} else {
  revealElements.forEach((element) => {
    element.classList.add("visible");
  });
}


// 4. ACTIVE NAVIGATION LINK

const sections = document.querySelectorAll("main section[id]");
const navigationLinks = document.querySelectorAll(".nav-links a");

if ("IntersectionObserver" in window) {
  const sectionObserver = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          const currentId = entry.target.getAttribute("id");

          navigationLinks.forEach((link) => {
            link.classList.toggle(
              "active",
              link.getAttribute("href") === "#" + currentId
            );
          });
        }
      });
    },
    {
      rootMargin: "-30% 0px -60% 0px"
    }
  );

  sections.forEach((section) => {
    sectionObserver.observe(section);
  });
}


// 5. CONTACT FORM

const contactForm = document.getElementById("contactForm");

if (contactForm) {
  contactForm.addEventListener("submit", (event) => {
    event.preventDefault();

    const visitorName = document.getElementById("visitorName").value.trim();
    const visitorEmail = document.getElementById("visitorEmail").value.trim();
    const visitorMessage = document.getElementById("visitorMessage").value.trim();

    if (!visitorName || !visitorEmail || !visitorMessage) {
      alert("Please fill in all fields.");
      return;
    }

    const recipient = "mahzabintasrina1122@gmail.com";

    const subject = encodeURIComponent(
      "Portfolio Contact Message from " + visitorName
    );

    const body = encodeURIComponent(
      "Name: " + visitorName +
      "\nEmail: " + visitorEmail +
      "\n\nMessage:\n" + visitorMessage
    );

    window.location.href =
      "mailto:" + recipient +
      "?subject=" + subject +
      "&body=" + body;
  });
}


// 6. CONSOLE MESSAGE

console.log("Tasrina Mahzabin Portfolio Loaded Successfully!");
