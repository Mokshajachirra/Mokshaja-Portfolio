// ================= MOBILE NAV =================
const burger = document.getElementById("burger");
const navLinks = document.getElementById("navLinks");

burger.addEventListener("click", () => {
  navLinks.classList.toggle("active");
});

// ================= SCROLL ANIMATION =================
const sections = document.querySelectorAll(".section");

window.addEventListener("scroll", () => {
  sections.forEach(section => {
    const sectionTop = section.getBoundingClientRect().top;
    const triggerPoint = window.innerHeight / 1.3;

    if (sectionTop < triggerPoint) {
      section.classList.add("show");
    }
  });
});

// ================= EMAILJS =================
(function () {
  emailjs.init("mX4meRWnQU9D625Vj"); // Your Public Key
})();

document.getElementById("contact-form")
  .addEventListener("submit", function (e) {
    e.preventDefault();

    emailjs.sendForm(
      "service_n5fi5n9",      // Your Service ID
      "template_qxi6flb",     // Your Template ID
      this
    )
    .then(function () {
      alert("Message sent successfully ✅");
    }, function (error) {
      alert("Failed to send message ❌");
      console.log(error);
    });

    this.reset();
  });