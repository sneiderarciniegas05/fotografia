// Mobile Navigation Toggle
const navToggle = document.getElementById("nav-toggle")
const navMenu = document.getElementById("nav-menu")

navToggle.addEventListener("click", () => {
  navMenu.classList.toggle("active")
})

// Close mobile menu when clicking on a link
const navLinks = document.querySelectorAll(".nav-link")
navLinks.forEach((link) => {
  link.addEventListener("click", () => {
    navMenu.classList.remove("active")
  })
})

// Gallery Filter Functionality
const filterButtons = document.querySelectorAll(".filter-btn")
const galleryItems = document.querySelectorAll(".gallery-item")

filterButtons.forEach((button) => {
  button.addEventListener("click", () => {
    // Remove active class from all buttons
    filterButtons.forEach((btn) => btn.classList.remove("active"))
    // Add active class to clicked button
    button.classList.add("active")

    const filterValue = button.getAttribute("data-filter")

    galleryItems.forEach((item) => {
      if (filterValue === "all" || item.getAttribute("data-category") === filterValue) {
        item.style.display = "block"
        item.style.animation = "fadeInUp 0.6s ease forwards"
      } else {
        item.style.display = "none"
      }
    })
  })
})

// Smooth Scrolling for Navigation Links
document.querySelectorAll('a[href^="#"]').forEach((anchor) => {
  anchor.addEventListener("click", function (e) {
    e.preventDefault()
    const target = document.querySelector(this.getAttribute("href"))
    if (target) {
      target.scrollIntoView({
        behavior: "smooth",
        block: "start",
      })
    }
  })
})

// Contact Form Handling
const contactForm = document.getElementById("contact-form")

contactForm.addEventListener("submit", (e) => {
  e.preventDefault()

  // Get form data
  const formData = new FormData(contactForm)
  const data = Object.fromEntries(formData)

  // Simple validation
  if (!data.name || !data.email || !data["event-type"]) {
    alert("Por favor, completa todos los campos requeridos.")
    return
  }

  // Email validation
  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/
  if (!emailRegex.test(data.email)) {
    alert("Por favor, ingresa un email válido.")
    return
  }

  // Simulate form submission
  alert("¡Gracias por tu mensaje! Te contactaremos pronto.")
  contactForm.reset()
})

// Scroll Animation for Elements
const observerOptions = {
  threshold: 0.1,
  rootMargin: "0px 0px -50px 0px",
}

const observer = new IntersectionObserver((entries) => {
  entries.forEach((entry) => {
    if (entry.isIntersecting) {
      entry.target.classList.add("visible")
    }
  })
}, observerOptions)

// Observe elements for animation
document.addEventListener("DOMContentLoaded", () => {
  const animatedElements = document.querySelectorAll(".service-card, .gallery-item, .about-text, .contact-info")
  animatedElements.forEach((el) => {
    el.classList.add("fade-in")
    observer.observe(el)
  })
})

// Header Background on Scroll
window.addEventListener("scroll", () => {
  const header = document.querySelector(".header")
  if (window.scrollY > 100) {
    header.style.backgroundColor = "rgba(255, 255, 255, 0.98)"
  } else {
    header.style.backgroundColor = "rgba(255, 255, 255, 0.95)"
  }
})

// Gallery Item Click Handler (for future lightbox implementation)
galleryItems.forEach((item) => {
  item.addEventListener("click", () => {
    // Future: Implement lightbox functionality
    console.log("Gallery item clicked:", item.querySelector("img").alt)
  })
})

// Form Input Animation
const formInputs = document.querySelectorAll(".form-group input, .form-group select, .form-group textarea")

formInputs.forEach((input) => {
  input.addEventListener("focus", () => {
    input.parentElement.classList.add("focused")
  })

  input.addEventListener("blur", () => {
    if (!input.value) {
      input.parentElement.classList.remove("focused")
    }
  })
})

// Statistics Counter Animation
const statsNumbers = document.querySelectorAll(".stat-number")

const animateCounter = (element, target) => {
  let current = 0
  const increment = target / 100
  const timer = setInterval(() => {
    current += increment
    if (current >= target) {
      element.textContent =
        target + (element.textContent.includes("+") ? "+" : "") + (element.textContent.includes("%") ? "%" : "")
      clearInterval(timer)
    } else {
      element.textContent =
        Math.floor(current) +
        (element.textContent.includes("+") ? "+" : "") +
        (element.textContent.includes("%") ? "%" : "")
    }
  }, 20)
}

// Trigger counter animation when stats section is visible
const statsObserver = new IntersectionObserver(
  (entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        statsNumbers.forEach((stat) => {
          const target = Number.parseInt(stat.textContent)
          animateCounter(stat, target)
        })
        statsObserver.unobserve(entry.target)
      }
    })
  },
  { threshold: 0.5 },
)

const statsSection = document.querySelector(".about-stats")
if (statsSection) {
  statsObserver.observe(statsSection)
}
