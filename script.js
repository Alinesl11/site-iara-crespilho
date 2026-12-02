const menuButton = document.getElementById("menuButton");

const nav = document.getElementById("nav");

const securityNotice = document.getElementById("securityNotice");

const securityNoticeClose = document.getElementById("securityNoticeClose");

const privacyNotice = document.getElementById("privacyNotice");

const privacyAccept = document.getElementById("privacyAccept");

const privacyReject = document.getElementById("privacyReject");

const privacyCustomize = document.getElementById("privacyCustomize");

const privacyPreferences = document.getElementById("privacyPreferences");

const privacySavePreferences = document.getElementById("privacySavePreferences");

const privacyChoiceKey = "iaraPrivacyNoticeChoice";

function showPrivacyNotice() {

  if (!(privacyNotice instanceof HTMLDialogElement)) {

    return;

  }

  let choice;

  try {

    choice = window.localStorage.getItem(privacyChoiceKey);

  } catch (error) {

    if (!(error instanceof DOMException)) {

      throw error;

    }

    console.error("Não foi possível ler a preferência de privacidade salva neste navegador.", error);

  }

  if (!choice && !privacyNotice.open) {

    privacyNotice.showModal();

  }

}

function savePrivacyChoice(choice) {

  try {

    window.localStorage.setItem(privacyChoiceKey, choice);

  } catch (error) {

    if (!(error instanceof DOMException)) {

      throw error;

    }

    console.error("Não foi possível salvar a preferência de privacidade neste navegador.", error);

  }

  if (privacyNotice instanceof HTMLDialogElement) {

    privacyNotice.close();

  }

}

if (securityNotice instanceof HTMLDialogElement && securityNoticeClose) {

  securityNotice.showModal();

  securityNotice.addEventListener("close", showPrivacyNotice);

  securityNoticeClose.addEventListener("click", () => {

    securityNotice.close();
    showPrivacyNotice();

  });

} else {

  showPrivacyNotice();

}

if (privacyNotice instanceof HTMLDialogElement) {

  privacyNotice.addEventListener("cancel", (event) => {

    event.preventDefault();

  });

}

if (privacyAccept) {

  privacyAccept.addEventListener("click", () => {

    savePrivacyChoice("accepted");

  });

}

if (privacyReject) {

  privacyReject.addEventListener("click", () => {

    savePrivacyChoice("rejected");

  });

}

if (privacyCustomize && privacyPreferences) {

  privacyCustomize.addEventListener("click", () => {

    const isExpanded = privacyCustomize.getAttribute("aria-expanded") === "true";

    privacyCustomize.setAttribute("aria-expanded", String(!isExpanded));

    privacyPreferences.hidden = isExpanded;

  });

}

if (privacySavePreferences) {

  privacySavePreferences.addEventListener("click", () => {

    savePrivacyChoice("customized");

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
