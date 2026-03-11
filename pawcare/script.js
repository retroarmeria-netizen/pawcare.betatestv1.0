document.addEventListener("DOMContentLoaded", () => {
  const navItems = document.querySelectorAll(".bottom-nav__item");
  const screens = document.querySelectorAll(".screen");

  navItems.forEach((item) => {
    item.addEventListener("click", () => {
      const targetId = item.getAttribute("data-target");
      if (!targetId) return;

      // Update Nav Items
      navItems.forEach((nav) =>
        nav.classList.remove("bottom-nav__item--active"),
      );
      item.classList.add("bottom-nav__item--active");

      // Update Screens
      screens.forEach((screen) => {
        if (screen.id === targetId) {
          screen.classList.add("screen--active");
        } else {
          screen.classList.remove("screen--active");
        }
      });

      // Scroll to top when switching tab
      const mainContent = document.querySelector(".main-content");
      if (mainContent) {
        mainContent.scrollTop = 0;
      }
    });
  });
});
