// Main Script
document.addEventListener("DOMContentLoaded", () => {
  console.log("Dazzle Wing Creations website loaded successfully.");

  // Navbar scroll effect
  const navbar = document.querySelector(".navbar");
  window.addEventListener("scroll", () => {
    if (window.scrollY > 50) {
      navbar.classList.add("py-2", "shadow-sm");
      navbar.classList.remove("py-3"); // Assuming initial padding was py-3 or py-4 equivalent
    } else {
      navbar.classList.remove("py-2", "shadow-sm");
      navbar.classList.add("py-3");
    }
  });

  // Contact Form Handling
  const contactForm = document.getElementById('contactForm');
  if (contactForm) {
      contactForm.addEventListener('submit', function(e) {
          e.preventDefault();
          
          const btn = this.querySelector('button[type="submit"]');
          
          btn.innerHTML = '<i class="fa-solid fa-spinner fa-spin me-2"></i>Sending...';
          btn.disabled = true;

          setTimeout(() => {
              const formContainer = contactForm.parentElement;
              
              formContainer.innerHTML = `
                  <div class="p-5 text-center bg-white rounded-4 shadow-sm border" data-aos="zoom-in">
                      <div class="mb-4">
                          <i class="fa-solid fa-circle-check display-1 text-success"></i>
                      </div>
                      <h2 class="fw-bold mb-3">Message Sent Successfully!</h2>
                      <p class="text-secondary lead mb-4">
                          Thank you for reaching out. Our team has received your message and will contact you soon.
                      </p>
                      <a href="index.html" class="btn btn-primary rounded-pill px-4">Back to Home</a>
                  </div>
              `;
          }, 1500);
      });
  }
});
