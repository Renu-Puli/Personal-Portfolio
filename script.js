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

// Load saved theme
if (localStorage.getItem("theme") === "light") {
  document.body.classList.add("light-theme");
  if(themeBtn) {
    themeBtn.classList.remove("fa-moon");
    themeBtn.classList.add("fa-sun");
  }
}

if(themeBtn) {
  themeBtn.addEventListener("click", () => {
    document.body.classList.toggle("light-theme");
    
    if (document.body.classList.contains("light-theme")) {
      localStorage.setItem("theme", "light");
      themeBtn.classList.replace("fa-moon", "fa-sun");
    } else {
      localStorage.setItem("theme", "dark");
      themeBtn.classList.replace("fa-sun", "fa-moon");
    }
  });
}

// --------------------
// Active Navbar Highlight
// --------------------
document.addEventListener("DOMContentLoaded", () => {
  let current = window.location.pathname.split("/").pop();
  if (current === "" || current === "/") current = "index.html";
  
  document.querySelectorAll(".nav-links a").forEach(a => {
    a.classList.remove("active");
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
