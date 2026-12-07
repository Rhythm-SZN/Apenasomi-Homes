
document.addEventListener("DOMContentLoaded", () => {

  // CONTACT MODAL
  const modal = document.getElementById("contactModal");
  const openButtons = document.querySelectorAll("[data-open-modal]");
  const closeButtons = document.querySelectorAll("[data-close-modal]");

  function openModal() {
    modal.classList.add("active");
    modal.setAttribute("aria-hidden", "false");
    document.body.style.overflow = "hidden";

    modal.querySelector(".modal-close").focus();
  }

  function closeModal() {
    modal.classList.remove("active");
    modal.setAttribute("aria-hidden", "true");
    document.body.style.overflow = "";
  }

  openButtons.forEach(button => {
    button.addEventListener("click", event => {
      event.preventDefault();
      openModal();
    });
  });

  closeButtons.forEach(button => {
    button.addEventListener("click", closeModal);
  });

  document.addEventListener("keydown", event => {
    if (event.key === "Escape" && modal.classList.contains("active")) {
      closeModal();
    }
  });


  // BACK TO TOP
  const backToTop = document.getElementById("backToTop");

  window.addEventListener("scroll", () => {
    if (window.scrollY > 400) {
      backToTop.classList.add("visible");
    } else {
      backToTop.classList.remove("visible");
    }
  });

  backToTop.addEventListener("click", () => {
    window.scrollTo({
      top: 0,
      behavior: "smooth"
    });
  });


  // CONTACT FORM
  const contactForm = document.getElementById("contactForm");
  const feedback = document.getElementById("formFeedback");

  contactForm.addEventListener("submit", event => {
    event.preventDefault();

    const name = document.getElementById("contactName").value.trim();
    const email = document.getElementById("contactEmail").value.trim();
    const phone = document.getElementById("contactPhone").value.trim();

    const whatsappNumber = "234XXXXXXXXXX";

    const message = encodeURIComponent(
      `Hello Apenasomi Homes,

I'd like to make an enquiry.

Name: ${name}
Email: ${email}
Phone: ${phone}

Please get in touch with me. Thank you.`
    );

    window.open(
      `https://wa.me/${whatsappNumber}?text=${message}`,
      "_blank",
      "noopener,noreferrer"
    );

    feedback.textContent = "Your enquiry message is ready on WhatsApp.";
    contactForm.reset();
  });

});