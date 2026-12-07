(function () {
  var button = document.querySelector(".menu-btn");
  var menu = document.querySelector(".menu");
  if (!button || !menu) return;
  button.addEventListener("click", function () {
    var open = menu.classList.toggle("is-open");
    button.setAttribute("aria-expanded", open ? "true" : "false");
  });
})();
