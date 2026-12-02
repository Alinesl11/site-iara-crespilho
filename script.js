const menuButton = document.getElementById("menuButton");

const nav = document.getElementById("nav");

const securityNotice = document.getElementById("securityNotice");

const securityNoticeClose = document.getElementById("securityNoticeClose");

if (securityNotice instanceof HTMLDialogElement && securityNoticeClose) {

  securityNotice.showModal();

  securityNoticeClose.addEventListener("click", () => {

    securityNotice.close();

  });

}

if (menuButton && nav) {

  menuButton.addEventListener("click", () => {

    const isOpen = nav.classList.toggle("active");

    menuButton.setAttribute("aria-expanded", String(isOpen));

  });

  nav.querySelectorAll("a").forEach((link) => {

    link.addEventListener("click", () => {

      nav.classList.remove("active");

      menuButton.setAttribute("aria-expanded", "false");

    });

  });

}
