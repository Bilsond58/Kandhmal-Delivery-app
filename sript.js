const menuToggle = document.getElementById("menuToggle");
const navRight = document.getElementById("navRight");
const navLinks = document.querySelectorAll(".nav-links a");

menuToggle.addEventListener("click", () => {
  navRight.classList.toggle("active");
  menuToggle.classList.toggle("open");
});

// close menu when clicking nav link
navLinks.forEach(link => {
  link.addEventListener("click", () => {
    navRight.classList.remove("active");
    menuToggle.classList.remove("open");
  });
});


// ==============================
// Phone mockup carousel with blur focus + open on side click
// ==============================
const phones = document.querySelectorAll(".phone");

if (phones.length === 3) {
  phones.forEach(phone => {
    phone.addEventListener("click", () => {
      const center = document.querySelector(".center-phone");
      const left   = document.querySelector(".left-phone");
      const right  = document.querySelector(".right-phone");

      // helper: trigger center action
      const triggerCenterAction = (element) => {
        if (!element) return;

        if (element.dataset.action === "download") {
          document.querySelector("#download")?.scrollIntoView({ behavior: "smooth" });
        } 
        else if (element.dataset.action === "features") {
          document.querySelector("#features")?.scrollIntoView({ behavior: "smooth" });
        } 
        else if (element.dataset.action === "contact") {
          document.querySelector("#contact")?.scrollIntoView({ behavior: "smooth" });
        }
      };

      // If clicked center phone → just open
      if (phone.classList.contains("center-phone")) {
        triggerCenterAction(phone);
        return;
      }

      // If clicked left phone → make it center and open
      if (phone.classList.contains("left-phone")) {
        center.classList.replace("center-phone", "right-phone");
        phone.classList.replace("left-phone", "center-phone");
        right.classList.replace("right-phone", "left-phone");

        // Wait for animation (~600ms), then trigger action
        setTimeout(() => triggerCenterAction(phone), 650);
        return;
      }

      // If clicked right phone → make it center and open
      if (phone.classList.contains("right-phone")) {
        center.classList.replace("center-phone", "left-phone");
        phone.classList.replace("right-phone", "center-phone");
        left.classList.replace("left-phone", "right-phone");

        // Wait for animation (~600ms), then trigger action
        setTimeout(() => triggerCenterAction(phone), 650);
        return;
      }
    });
  });
}


// ==============================
// Smooth scrolling for anchor links
// ==============================
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
  anchor.addEventListener('click', function (e) {
    e.preventDefault();

    const targetId = this.getAttribute('href');
    if (targetId === '#') return;

    const targetElement = document.querySelector(targetId);
    if (targetElement) {
      const offsetTop = targetElement.offsetTop - 80;
      window.scrollTo({
        top: offsetTop,
        behavior: 'smooth'
      });
    }
  });
});

// ==============================
// Active navigation link highlighting
// ==============================
window.addEventListener('scroll', () => {
  const sections = document.querySelectorAll('section');
  const navLinksAll = document.querySelectorAll('.nav-links a');

  let current = '';
  sections.forEach(section => {
    const sectionTop = section.offsetTop;
    const sectionHeight = section.clientHeight;
    if (scrollY >= (sectionTop - 100)) {
      current = section.getAttribute('id');
    }
  });

  navLinksAll.forEach(link => {
    link.classList.remove('active');
    if (link.getAttribute('href') === `#${current}`) {
      link.classList.add('active');
    }
  });
});

// ==============================
// Counter animation for stats
// ==============================
function animateCounter() {
  const counters = document.querySelectorAll('.stat h3');
  const speed = 200;

  counters.forEach(counter => {
    const target = +counter.getAttribute('data-count');
    const count = +counter.innerText.replace('+', '');

    if (count < target) {
      const increment = target / speed;
      const updateCount = () => {
        const currentCount = +counter.innerText.replace('+', '');

        if (currentCount < target) {
          counter.innerText = Math.ceil(currentCount + increment) + '+';
          setTimeout(updateCount, 1);
        } else {
          counter.innerText = target + '+';
        }
      };
      updateCount();
    }
  });
}

// Initialize counter animation when stats section is in view
const statsSection = document.querySelector('.numbers');
const observer = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      animateCounter();
      observer.unobserve(entry.target);
    }
  });
}, { threshold: 0.5 });

if (statsSection) {
  observer.observe(statsSection);
}

// ==============================
// Form submission handling
// ==============================
const subscribeForm = document.querySelector('.subscribe');
if (subscribeForm) {
  subscribeForm.addEventListener('submit', (e) => {
    e.preventDefault();
    const emailInput = subscribeForm.querySelector('input[type="email"]');
    const email = emailInput.value;

    if (email) {
      alert(`Thank you for subscribing with ${email}! We'll keep you updated.`);
      emailInput.value = '';
    }
  });
}

// ==============================
// Add loading animation
// ==============================
window.addEventListener('load', () => {
  document.body.classList.add('loaded');
});

// ==============================
// Add scroll to top button
// ==============================
const scrollToTopBtn = document.createElement('button');
scrollToTopBtn.innerHTML = '<i class="fas fa-chevron-up"></i>';
scrollToTopBtn.classList.add('scroll-to-top');
scrollToTopBtn.style.cssText = `
  position: fixed;
  bottom: 20px;
  right: 20px;
  width: 50px;
  height: 50px;
  border-radius: 50%;
  background: var(--primary);
  color: white;
  border: none;
  cursor: pointer;
  font-size: 1.2rem;
  box-shadow: 0 4px 12px rgba(0, 0, 0, 0.2);
  display: none;
  z-index: 1000;
  transition: all 0.3s;
`;

document.body.appendChild(scrollToTopBtn);

scrollToTopBtn.addEventListener('click', () => {
  window.scrollTo({
    top: 0,
    behavior: 'smooth'
  });
});

window.addEventListener('scroll', () => {
  if (window.scrollY > 300) {
    scrollToTopBtn.style.display = 'flex';
    scrollToTopBtn.style.alignItems = 'center';
    scrollToTopBtn.style.justifyContent = 'center';
  } else {
    scrollToTopBtn.style.display = 'none';
  }
});

// ==============================
// Add hover effects to buttons
// ==============================
document.querySelectorAll('.btn').forEach(button => {
  button.addEventListener('mouseenter', function() {
    this.style.transform = 'translateY(-2px)';
    this.style.boxShadow = '0 6px 15px rgba(0, 0, 0, 0.1)';
  });

  button.addEventListener('mouseleave', function() {
    this.style.transform = 'translateY(0)';
    this.style.boxShadow = '0 4px 12px rgba(0, 0, 0, 0.1)';
  });
});
// Select all reviews
const reviews = document.querySelectorAll('.review');

reviews.forEach(review => {
  review.addEventListener('mouseenter', () => {
    review.style.transform = 'translateY(-10px)';
    review.style.boxShadow = '0 10px 20px rgba(0,0,0,0.2)';
  });
  review.addEventListener('mouseleave', () => {
    review.style.transform = 'translateY(0)';
    review.style.boxShadow = 'var(--shadow)';
  });
});
function doPost(e) {
  var sheet = SpreadsheetApp.getActiveSpreadsheet().getSheetByName("Users");
  var action = e.parameter.action;
  
  if (action === "signup") {
    var email = e.parameter.email;
    var password = e.parameter.password;
    var name = e.parameter.name;
    
    // Check if user already exists
    var data = sheet.getDataRange().getValues();
    for (var i = 1; i < data.length; i++) {
      if (data[i][2] === email) {
        return ContentService.createTextOutput(JSON.stringify({status: "error", message: "User exists"}));
      }
    }
    
    // Add new user
    sheet.appendRow([sheet.getLastRow(), name, email, password, new Date()]);
    return ContentService.createTextOutput(JSON.stringify({status: "success"}));
  }
  
  if (action === "login") {
    var email = e.parameter.email;
    var password = e.parameter.password;
    var data = sheet.getDataRange().getValues();
    
    for (var i = 1; i < data.length; i++) {
      if (data[i][2] === email && data[i][3] === password) {
        return ContentService.createTextOutput(JSON.stringify({
          status: "success",
          name: data[i][1],
          email: data[i][2]
        }));
      }
    }
    
    return ContentService.createTextOutput(JSON.stringify({status: "error", message: "Invalid login"}));
  }
}
document.addEventListener("DOMContentLoaded", () => {
  const mobileMenuBtn = document.getElementById("mobileMenuBtn");
  const profileDropdown = document.getElementById("profileDropdown");
  const logoutBtn = document.getElementById("logoutBtn");

  // Toggle dropdown on mobile 3-dot click
  mobileMenuBtn?.addEventListener("click", (e) => {
    e.stopPropagation(); // prevent closing immediately
    profileDropdown.style.display =
      profileDropdown.style.display === "block" ? "none" : "block";
  });

  // Logout
  logoutBtn?.addEventListener("click", () => {
    localStorage.clear();
    window.location.href = "index.html";
  });

  // Close dropdown when clicking outside
  document.addEventListener("click", (e) => {
    if (!profileDropdown.contains(e.target) && !mobileMenuBtn.contains(e.target)) {
      profileDropdown.style.display = "none";
    }
  });
});
