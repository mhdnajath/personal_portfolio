"use strict";

const CONFIG = {
  name: "Najath",

  email: "mohamednajathofficial@gmail.com",
  // Example: "yourname@gmail.com"

  whatsapp: "+94759094992",
  // Example: "+94751234567"

<<<<<<< HEAD
  linkedin: "https://www.linkedin.com/in/mohamed-najath-09182b339?utm_source=share_via&utm_content=profile&utm_medium=member_android",
=======
  linkedin:
    "https://www.linkedin.com/in/mohamed-najath-09182b339?utm_source=share_via&utm_content=profile&utm_medium=member_android",
>>>>>>> 35bc96a (add meta description and title)
  // Example: "https://www.linkedin.com/in/najath/"

  github: "https://github.com/mhdnajath",
  // Example: "https://github.com/najath"

  photo: "profile.png",
  // Example: "profile.jpg"

  cv: "my-cv.pdf",
  // Example: "my-cv.pdf"

  formEndpoint: "https://formspree.io/f/maeebvwe",
  // Example: "https://formspree.io/f/nnnajath"

  projects: {
    gpa: "https://github.com/mhdnajath/Online-Examination-System",
    // Example: "https://github.com/your-username/gpa-system"

    research: "",
    // Example: "https://github.com/your-username/research-system"

    portfolio: "",
    // Example: "https://github.com/your-username/portfolio"
  },
};

/* Helpers */

function getHTTPSURL(value) {
  if (!value) return "";

  try {
    const url = new URL(value);
    return url.protocol === "https:" ? url.href : "";
  } catch {
    return "";
  }
}

function enableExternalLink(link, url) {
  link.href = url;
  link.target = "_blank";
  link.rel = "noopener noreferrer";
  link.removeAttribute("aria-disabled");
}

/* Name and copyright */

document.querySelectorAll("[data-name]").forEach((element) => {
  element.textContent = CONFIG.name;
});

document.title = `${CONFIG.name} | Networking Portfolio`;
document.getElementById("year").textContent = new Date().getFullYear();

/* Profile picture */

const profilePhoto = document.getElementById("profile-photo");
const portraitPlaceholder = document.getElementById("portrait-placeholder");

if (CONFIG.photo.trim()) {
  profilePhoto.addEventListener("load", () => {
    profilePhoto.hidden = false;
    portraitPlaceholder.hidden = true;
  });

  profilePhoto.addEventListener("error", () => {
    profilePhoto.hidden = true;
    portraitPlaceholder.hidden = false;
  });

  profilePhoto.alt = `Portrait of ${CONFIG.name}`;
  profilePhoto.src = CONFIG.photo;
}

/* Existing CV */

const cvLink = document.getElementById("cv-link");

if (CONFIG.cv.trim()) {
  cvLink.href = CONFIG.cv;
  cvLink.setAttribute("download", "");
  cvLink.removeAttribute("aria-disabled");
  cvLink.title = "Download my CV";
} else {
  cvLink.title = "CV will be available once added";
}

/* Contact links */

const email = CONFIG.email.trim();
const emailIsConfigured = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);

const emailLink = document.querySelector('[data-contact="email"]');

if (emailIsConfigured) {
  emailLink.href = `mailto:${email}`;
  emailLink.removeAttribute("aria-disabled");
  emailLink.querySelector("strong").textContent = email;
}

const whatsappLink = document.querySelector('[data-contact="whatsapp"]');

const whatsappDigits = CONFIG.whatsapp.replace(/\D/g, "");

if (whatsappDigits) {
  enableExternalLink(whatsappLink, `https://wa.me/${whatsappDigits}`);

  whatsappLink.querySelector("strong").textContent = CONFIG.whatsapp;
}

["linkedin", "github"].forEach((service) => {
  const link = document.querySelector(`[data-contact="${service}"]`);
  const url = getHTTPSURL(CONFIG[service]);

  if (url) {
    enableExternalLink(link, url);
  } else {
    link.title = "Profile link has not been added yet";
  }
});

/* Project repository links */

document.querySelectorAll("[data-project]").forEach((link) => {
  const projectKey = link.dataset.project;
  const url = getHTTPSURL(CONFIG.projects[projectKey]);

  if (url) {
    enableExternalLink(link, url);
    link.hidden = false;
  }
});

/* Mobile navigation */

const menuToggle = document.getElementById("menu-toggle");
const navigation = document.getElementById("navigation");

function closeMenu() {
  navigation.classList.remove("open");
  menuToggle.setAttribute("aria-expanded", "false");
  menuToggle.textContent = "☰";
}

menuToggle.addEventListener("click", () => {
  const isOpen = navigation.classList.toggle("open");

  menuToggle.setAttribute("aria-expanded", String(isOpen));
  menuToggle.textContent = isOpen ? "×" : "☰";
});

navigation.querySelectorAll("a").forEach((link) => {
  link.addEventListener("click", closeMenu);
});

document.addEventListener("click", (event) => {
  if (!event.target.closest(".header")) {
    closeMenu();
  }
});

document.addEventListener("keydown", (event) => {
  if (event.key === "Escape" && navigation.classList.contains("open")) {
    closeMenu();
    menuToggle.focus();
  }
});

const desktopQuery = window.matchMedia("(min-width: 761px)");

desktopQuery.addEventListener("change", (event) => {
  if (event.matches) closeMenu();
});

/* Highlight the visible section */

if ("IntersectionObserver" in window) {
  const navLinks = navigation.querySelectorAll('a[href^="#"]');

  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (!entry.isIntersecting) return;

        navLinks.forEach((link) => {
          const active = link.hash === `#${entry.target.id}`;

          link.classList.toggle("active", active);

          if (active) {
            link.setAttribute("aria-current", "location");
          } else {
            link.removeAttribute("aria-current");
          }
        });
      });
    },
    {
      rootMargin: "-10% 0px -55% 0px",
      threshold: 0,
    },
  );

  document.querySelectorAll("main section[id]").forEach((section) => {
    observer.observe(section);
  });
}

/* Contact form */

const form = document.getElementById("contact-form");
const formStatus = document.getElementById("form-status");
const sendButton = document.getElementById("send-button");
const sendLabel = document.getElementById("send-label");
const endpoint = getHTTPSURL(CONFIG.formEndpoint);

let sending = false;

if (endpoint) {
  formStatus.textContent =
    "Your message will be sent through the connected contact service.";
} else if (emailIsConfigured) {
  sendLabel.textContent = "Prepare email";
  formStatus.textContent =
    "Opens your email app with your message ready to send.";
} else {
  formStatus.textContent = "Contact delivery has not been configured yet.";
}

form.addEventListener("submit", async (event) => {
  event.preventDefault();

  if (sending || !form.reportValidity()) return;

  const data = new FormData(form);

  // Honeypot: genuine visitors leave this hidden field empty.
  if (String(data.get("_gotcha") || "").trim()) return;

  const name = String(data.get("name") || "").trim();
  const senderEmail = String(data.get("email") || "").trim();
  const subject = String(data.get("subject") || "").trim();
  const message = String(data.get("message") || "").trim();

  if (!name || !senderEmail || !subject || !message) {
    formStatus.textContent =
      "Please complete every field with more than spaces.";
    return;
  }

  data.set("name", name);
  data.set("email", senderEmail);
  data.set("subject", subject);
  data.set("message", message);

  /*
    Without a form endpoint, prepare an email locally.
    This does not automatically send email.
  */
  if (!endpoint) {
    if (!emailIsConfigured) {
      formStatus.textContent =
        "Contact delivery is not connected yet. Add your email " +
        "and form endpoint in script.js.";
      return;
    }

    const body = `Name: ${name}\n` + `Email: ${senderEmail}\n\n` + message;

    const mailtoURL =
      `mailto:${email}` +
      `?subject=${encodeURIComponent(subject)}` +
      `&body=${encodeURIComponent(body)}`;

    window.location.href = mailtoURL;

    formStatus.textContent =
      "Your email app was requested. Send the prepared email there; " +
      "this website has not sent it.";

    return;
  }

  sending = true;
  sendButton.disabled = true;
  sendLabel.textContent = "Sending…";
  form.setAttribute("aria-busy", "true");
  formStatus.textContent = "Sending your message…";

  const controller = new AbortController();
  const timeout = setTimeout(() => controller.abort(), 20000);

  try {
    const response = await fetch(endpoint, {
      method: "POST",
      headers: {
        Accept: "application/json",
      },
      body: data,
      signal: controller.signal,
    });

    if (!response.ok) {
      throw new Error("The contact service rejected the submission.");
    }

    formStatus.textContent =
      "Thank you! Your message was accepted by the contact service.";

    form.reset();
  } catch (error) {
    formStatus.textContent =
      "Delivery could not be confirmed. Your message is still here. " +
      "Please try again or use the email link.";
  } finally {
    clearTimeout(timeout);

    sending = false;
    sendButton.disabled = false;
    sendLabel.textContent = "Send message";
    form.removeAttribute("aria-busy");
  }
});
