/**
 * Royal Chai Landing Page - JavaScript
 * Handles email form validation and submission
 */

// Wait for DOM to be fully loaded
document.addEventListener("DOMContentLoaded", function () {
  // Get all email forms
  const emailForm1 = document.getElementById("emailForm");
  const emailForm2 = document.getElementById("emailForm2");

  // Email validation regex
  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

  /**
   * Validate email format
   * @param {string} email - Email address to validate
   * @returns {boolean} - True if valid, false otherwise
   */
  function validateEmail(email) {
    return emailRegex.test(email);
  }

  /**
   * Show success message
   * @param {string} message - Message to display
   */
  function showSuccessMessage(message) {
    // Remove any existing success message
    const existingMessage = document.querySelector(".success-message");
    if (existingMessage) {
      existingMessage.remove();
    }

    // Create success message element
    const successDiv = document.createElement("div");
    successDiv.className = "success-message";
    successDiv.textContent = message;

    // Add to body
    document.body.appendChild(successDiv);

    // Remove after 3 seconds
    setTimeout(() => {
      successDiv.classList.add("hide");
      setTimeout(() => {
        successDiv.remove();
      }, 500);
    }, 3000);
  }

  /**
   * Handle form submission
   * @param {Event} e - Form submit event
   */
  function handleFormSubmit(e) {
    e.preventDefault();

    // Get the form and input
    const form = e.target;
    const emailInput = form.querySelector(".email-input");
    const email = emailInput.value.trim();

    // Validate email
    if (!email) {
      alert("Please enter your email address.");
      emailInput.focus();
      return;
    }

    if (!validateEmail(email)) {
      alert("Please enter a valid email address.");
      emailInput.focus();
      return;
    }

    // Here you would typically send the email to your backend
    // For now, we'll just show a success message
    console.log("Email submitted:", email);

    // Show success message
    showSuccessMessage("Thank you! We'll notify you when we launch.");

    // Clear the form
    emailInput.value = "";

    // Optional: Store email in localStorage (for demo purposes)
    try {
      const emails = JSON.parse(
        localStorage.getItem("royalChaiEmails") || "[]",
      );
      if (!emails.includes(email)) {
        emails.push(email);
        localStorage.setItem("royalChaiEmails", JSON.stringify(emails));
      }
    } catch (error) {
      console.error("Error storing email:", error);
    }
  }

  // Attach event listeners to both forms
  if (emailForm1) {
    emailForm1.addEventListener("submit", handleFormSubmit);
  }

  if (emailForm2) {
    emailForm2.addEventListener("submit", handleFormSubmit);
  }

  // Add smooth scroll behavior for better UX
  document.querySelectorAll('a[href^="#"]').forEach((anchor) => {
    anchor.addEventListener("click", function (e) {
      e.preventDefault();
      const target = document.querySelector(this.getAttribute("href"));
      if (target) {
        target.scrollIntoView({
          behavior: "smooth",
          block: "start",
        });
      }
    });
  });

  // Add hover effect enhancement for buttons
  const notifyButtons = document.querySelectorAll(".notify-btn");
  notifyButtons.forEach((button) => {
    button.addEventListener("mouseenter", function () {
      this.style.transition = "all 0.3s ease";
    });
  });

  // Input focus animations
  const emailInputs = document.querySelectorAll(".email-input");
  emailInputs.forEach((input) => {
    input.addEventListener("focus", function () {
      this.style.transition = "all 0.3s ease";
    });

    input.addEventListener("blur", function () {
      if (!this.value) {
        this.style.backgroundColor = "rgba(255, 255, 255, 0.5)";
      }
    });
  });

  // Social icon analytics tracking (placeholder)
  const socialIcons = document.querySelectorAll(".social-icon");
  socialIcons.forEach((icon) => {
    icon.addEventListener("click", function (e) {
      e.preventDefault();
      const platform = this.getAttribute("aria-label");
      console.log(`Social icon clicked: ${platform}`);

    });
  });

  // Console branding message
  console.log(
    "%c Brew the Royal Tradition ",
    "color: #8B7355; font-size: 14px;",
  );
});

// Page load animation trigger
window.addEventListener("load", function () {
  document.body.style.opacity = "0";
  document.body.style.transition = "opacity 0.5s ease-in";

  setTimeout(() => {
    document.body.style.opacity = "1";
  }, 100);
});

// Performance optimization: Lazy load images if any are added later
if ("IntersectionObserver" in window) {
  const imageObserver = new IntersectionObserver((entries, observer) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        const img = entry.target;
        if (img.dataset.src) {
          img.src = img.dataset.src;
          img.removeAttribute("data-src");
          observer.unobserve(img);
        }
      }
    });
  });

  // Observe all images with data-src attribute
  document.querySelectorAll("img[data-src]").forEach((img) => {
    imageObserver.observe(img);
  });
}
