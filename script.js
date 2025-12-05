// --------------------
// Mobile Menu Toggle
// --------------------
const menu = document.querySelector(".nav-links");
const mobileMenuBtn = document.getElementById("mobile-menu");

if(mobileMenuBtn) {
  mobileMenuBtn.addEventListener("click", () => {
    menu.classList.toggle("show-menu");
  });
}

// --------------------
// Dark / Light Theme Toggle
// --------------------
const themeBtn = document.getElementById("theme-toggle");
if(themeBtn) {
  themeBtn.addEventListener("click", () => {
    document.body.classList.toggle("light-theme");
    themeBtn.classList.toggle("fa-moon");
    themeBtn.classList.toggle("fa-sun");
  });
}

// --------------------
// Active Navbar Highlight
// --------------------
document.addEventListener("DOMContentLoaded", () => {
  const current = window.location.pathname.split("/").pop();
  document.querySelectorAll(".nav-links a").forEach(a => {
    if (a.getAttribute("href") === current) {
      a.classList.add("active");
    }
  });
});

// --------------------
// Typing Effect (Home Page)
// --------------------
// --------------------
// Typing Effect (Home Page)
// --------------------
const typing = document.getElementById("typing");
if (typing) {
  const words = ["Frontend Developer", "Programmer", "Quick Learner", "Creative Thinker"];
  let i = 0, j = 0, deleting = false;

  function typeEffect() {

    // Always update first (fix late last-letter visibility)
    typing.textContent = words[i].substring(0, j);

    if (!deleting) {
      if (j < words[i].length) {
        j++;
        setTimeout(typeEffect, 70); // typing speed
      } else {
        // Pause with last letter fully visible (fix delay)
        setTimeout(() => {
          deleting = true;
          typeEffect();
        }, 700);
      }
    } else {
      if (j > 0) {
        j--;
        setTimeout(typeEffect, 45); // delete speed
      } else {
        deleting = false;
        i = (i + 1) % words.length;
        setTimeout(typeEffect, 200);
      }
    }
  }

  typeEffect();
}

// --------------------
// Contact Form Popup
// --------------------
const contactForm = document.querySelector(".contact-form");
if(contactForm){
  contactForm.addEventListener("submit", function(e) {
    e.preventDefault();
    alert("Thank you! Your message has been sent.");
    contactForm.reset();
  });
}
