// Scroll animatsiyalari — IntersectionObserver
const revealObserver = new IntersectionObserver((entries) => {
  entries.forEach((entry) => {
    if (entry.isIntersecting) {
      entry.target.classList.add("visible");
      revealObserver.unobserve(entry.target);
    }
  });
}, { threshold: 0.12 });
document.querySelectorAll(".reveal").forEach((el) => revealObserver.observe(el));

// Mobil menyu: jQuery
$(function () {
  $(".menu-toggle").on("click", function () {
    $(".nav-links").toggleClass("open");
  });
  $(".nav-links a").on("click", function () {
    $(".nav-links").removeClass("open");
  });

  $("#year").text(new Date().getFullYear());

  $("#contactForm").on("submit", function (event) {
    event.preventDefault();
    const name = $(this).find('[name="name"]').val().trim();
    const phone = $(this).find('[name="phone"]').val().trim();
    if (!name || !phone) return;
    $("#toast").addClass("show");
    window.setTimeout(() => $("#toast").removeClass("show"), 3500);
    this.reset();
  });
});

// React 18: sahifa ichida kichik interaktiv salomlashuv komponenti.
const ReactGreeting = () => React.createElement(
  React.Fragment,
  null
);
const reactRootElement = document.getElementById("react-root");
if (reactRootElement && window.ReactDOM) {
  ReactDOM.createRoot(reactRootElement).render(React.createElement(ReactGreeting));
}
