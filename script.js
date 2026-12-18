document.addEventListener("DOMContentLoaded", () => {
  const navbar = document.getElementById("navbar");
  const hamburger = document.getElementById("hamburger");
  const navLinks = document.getElementById("nav-links");
  const links = document.querySelectorAll(".nav-link");

  const contactBtn = document.getElementById("contactBtn");
  const contactModal = document.getElementById("contactModal");
  const closeModal = document.getElementById("closeModal");
  const contactForm = document.getElementById("contactForm");

  // 1. Add shadow to navbar on scroll
  window.addEventListener("scroll", () => {
    if (window.scrollY > 10) {
      navbar.classList.add("scrolled");
    } else {
      navbar.classList.remove("scrolled");
    }
  });

  // 2. Toggle mobile navigation menu
  hamburger.addEventListener("click", () => {
    const isExpanded = navLinks.classList.toggle("active");
    hamburger.setAttribute("aria-expanded", isExpanded);
  });

  // 3. Highlight active link & close mobile menu on click
  links.forEach((link) => {
    link.addEventListener("click", () => {
      links.forEach((item) => item.classList.remove("active"));
      link.classList.add("active");
      navLinks.classList.remove("active");
      hamburger.setAttribute("aria-expanded", "false");
    });
  });

  // 4. Open & close Contact Us modal
  contactBtn.addEventListener("click", () => {
    contactModal.classList.add("open");
  });

  closeModal.addEventListener("click", () => {
    contactModal.classList.remove("open");
  });

  contactModal.addEventListener("click", (e) => {
    if (e.target === contactModal) {
      contactModal.classList.remove("open");
    }
  });

  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape" && contactModal.classList.contains("open")) {
      contactModal.classList.remove("open");
    }
  });

  // 5. Handle form submission
  contactForm.addEventListener("submit", (e) => {
    e.preventDefault();
    alert(
      "Thank you! An OPay Business representative will contact you shortly.",
    );
    contactForm.reset();
    contactModal.classList.remove("open");
  });
});
(() => {
  const grid = document.getElementById("testimonialsGrid");
  const dotsContainer = document.getElementById("testimonialDots");

  if (!grid || !dotsContainer) return;

  const cards = Array.from(grid.querySelectorAll(".testimonial-card"));

  cards.forEach((_, index) => {
    const dot = document.createElement("button");
    dot.type = "button";
    dot.className = index === 0 ? "testimonial-dot active" : "testimonial-dot";
    dot.setAttribute("aria-label", `Go to testimonial ${index + 1}`);

    dot.addEventListener("click", () => {
      const cardWidth = cards[0].offsetWidth + 16;
      grid.scrollTo({
        left: cardWidth * index,
        behavior: "smooth",
      });
    });

    dotsContainer.appendChild(dot);
  });

  const dots = Array.from(dotsContainer.querySelectorAll(".testimonial-dot"));

  grid.addEventListener("scroll", () => {
    const cardWidth = cards[0].offsetWidth + 16;
    const activeIndex = Math.round(grid.scrollLeft / cardWidth);

    dots.forEach((dot, idx) => {
      dot.classList.toggle("active", idx === activeIndex);
    });
  });
})();
(() => {
  const contactOpayBtn = document.getElementById("contactOpayBtn");
  if (!contactOpayBtn) return;

  contactOpayBtn.addEventListener("click", () => {
    const contactModal = document.getElementById("contactModal");
    if (contactModal) {
      contactModal.classList.add("open");
    } else {
      window.location.href = "tel:+2347008888329";
    }
  });
})();
(() => {
  const footer = document.getElementById("footer");
  if (!footer) return;

  const emailLinks = footer.querySelectorAll('a[href^="mailto:"]');
  emailLinks.forEach((link) => {
    link.addEventListener("click", () => {
      if (navigator.clipboard) {
        navigator.clipboard
          .writeText("pos.service@opay-inc.com")
          .catch(() => {});
      }
    });
  });
})();
/* =========================================
   Payments Page Modal & Form Handlers
========================================= */
(() => {
  const posApplyBtn = document.getElementById("posApplyBtn");
  const contactModal = document.getElementById("contactModal");
  const closePosModal = document.getElementById("closePosModal");
  const posRequestForm = document.getElementById("posRequestForm");

  if (!posApplyBtn || !contactModal) return;

  const openModal = () => {
    contactModal.classList.add("open");
    const nameInput = document.getElementById("posBusinessName");
    if (nameInput) nameInput.focus();
  };

  const closeModal = () => {
    contactModal.classList.remove("open");
  };

  posApplyBtn.addEventListener("click", openModal);

  if (closePosModal) {
    closePosModal.addEventListener("click", closeModal);
  }

  contactModal.addEventListener("click", (event) => {
    if (event.target === contactModal) {
      closeModal();
    }
  });

  document.addEventListener("keydown", (event) => {
    if (event.key === "Escape" && contactModal.classList.contains("open")) {
      closeModal();
    }
  });

  if (posRequestForm) {
    posRequestForm.addEventListener("submit", (event) => {
      event.preventDefault();
      alert(
        "Your POS application has been received. We will contact you shortly.",
      );
      posRequestForm.reset();
      closeModal();
    });
  }
})();
(() => {
  const navbar = document.getElementById("opayNavbar");
  const menuToggle = document.getElementById("opayMenuToggle");
  const navMenu = document.getElementById("opayNavMenu");

  if (navbar) {
    window.addEventListener("scroll", () => {
      navbar.classList.toggle("has-shadow", window.scrollY > 8);
    });
  }

  if (menuToggle && navMenu) {
    menuToggle.addEventListener("click", () => {
      const isOpen = navMenu.classList.toggle("is-open");
      menuToggle.setAttribute("aria-expanded", String(isOpen));
    });

    navMenu.querySelectorAll(".opay-nav-item").forEach((link) => {
      link.addEventListener("click", () => {
        navMenu.classList.remove("is-open");
        menuToggle.setAttribute("aria-expanded", "false");
      });
    });

    document.addEventListener("click", (event) => {
      if (
        !navbar.contains(event.target) &&
        navMenu.classList.contains("is-open")
      ) {
        navMenu.classList.remove("is-open");
        menuToggle.setAttribute("aria-expanded", "false");
      }
    });
  }
})();
/* =========================================
   Apply for POS Modal & Form Interactions
========================================= */
(() => {
  const applyPosBtn = document.getElementById("applyPosBtn");
  const posModal = document.getElementById("posModal");
  const closePosModal = document.getElementById("closePosModal");
  const posForm = document.getElementById("posApplicationForm");

  if (!applyPosBtn || !posModal) return;

  const openPosModal = () => {
    posModal.hidden = false;
    document.body.style.overflow = "hidden";
    const firstInput = document.getElementById("merchantBusinessName");
    if (firstInput) firstInput.focus();
  };

  const hidePosModal = () => {
    posModal.hidden = true;
    document.body.style.overflow = "";
  };

  applyPosBtn.addEventListener("click", openPosModal);

  if (closePosModal) {
    closePosModal.addEventListener("click", hidePosModal);
  }

  posModal.addEventListener("click", (event) => {
    if (event.target === posModal) {
      hidePosModal();
    }
  });

  document.addEventListener("keydown", (event) => {
    if (event.key === "Escape" && !posModal.hidden) {
      hidePosModal();
    }
  });

  if (posForm) {
    posForm.addEventListener("submit", (event) => {
      event.preventDefault();
      alert("Thank you! Your POS application has been submitted.");
      posForm.reset();
      hidePosModal();
    });
  }
})();
/* =========================================
   Online Gateway Modal & Form Logic
========================================= */
(() => {
  const openGatewayBtn = document.getElementById("openGatewayModalBtn");
  const gatewayModal = document.getElementById("gatewayModal");
  const closeGatewayBtn = document.getElementById("closeGatewayModal");
  const gatewayForm = document.getElementById("gatewayApplicationForm");

  if (!openGatewayBtn || !gatewayModal) return;

  const showGatewayModal = () => {
    gatewayModal.hidden = false;
    document.body.style.overflow = "hidden";
    const businessInput = document.getElementById("gatewayBusinessName");
    if (businessInput) businessInput.focus();
  };

  const hideGatewayModal = () => {
    gatewayModal.hidden = true;
    document.body.style.overflow = "";
  };

  openGatewayBtn.addEventListener("click", showGatewayModal);

  if (closeGatewayBtn) {
    closeGatewayBtn.addEventListener("click", hideGatewayModal);
  }

  gatewayModal.addEventListener("click", (event) => {
    if (event.target === gatewayModal) {
      hideGatewayModal();
    }
  });

  document.addEventListener("keydown", (event) => {
    if (event.key === "Escape" && !gatewayModal.hidden) {
      hideGatewayModal();
    }
  });

  if (gatewayForm) {
    gatewayForm.addEventListener("submit", (event) => {
      event.preventDefault();
      alert("Thank you! Your OPay Online Gateway request has been submitted.");
      gatewayForm.reset();
      hideGatewayModal();
    });
  }
})();
/* =========================================
   Online Gateway Modal & Form Logic
========================================= */
(() => {
  const openGatewayBtn = document.getElementById("openGatewayModalBtn");
  const gatewayModal = document.getElementById("gatewayModal");
  const closeGatewayBtn = document.getElementById("closeGatewayModal");
  const gatewayForm = document.getElementById("gatewayApplicationForm");

  if (!openGatewayBtn || !gatewayModal) return;

  const showGatewayModal = () => {
    gatewayModal.hidden = false;
    document.body.style.overflow = "hidden";
    const businessInput = document.getElementById("gatewayBusinessName");
    if (businessInput) businessInput.focus();
  };

  const hideGatewayModal = () => {
    gatewayModal.hidden = true;
    document.body.style.overflow = "";
  };

  openGatewayBtn.addEventListener("click", showGatewayModal);

  if (closeGatewayBtn) {
    closeGatewayBtn.addEventListener("click", hideGatewayModal);
  }

  gatewayModal.addEventListener("click", (event) => {
    if (event.target === gatewayModal) {
      hideGatewayModal();
    }
  });

  document.addEventListener("keydown", (event) => {
    if (event.key === "Escape" && !gatewayModal.hidden) {
      hideGatewayModal();
    }
  });

  if (gatewayForm) {
    gatewayForm.addEventListener("submit", (event) => {
      event.preventDefault();
      alert("Thank you! Your OPay Online Gateway request has been submitted.");
      gatewayForm.reset();
      hideGatewayModal();
    });
  }
})();
/* =========================================
   Get Insights — Contact OPay Modal Logic
========================================= */
(() => {
  const contactBtn = document.getElementById("contactOpayInsightsBtn");
  const modal = document.getElementById("insightsContactModal");
  const closeBtn = document.getElementById("closeInsightsModal");
  const form = document.getElementById("insightsContactForm");

  if (!contactBtn || !modal) return;

  const openModal = () => {
    modal.hidden = false;
    document.body.style.overflow = "hidden";
    const firstField = document.getElementById("insightsBusinessName");
    if (firstField) firstField.focus();
  };

  const closeModal = () => {
    modal.hidden = true;
    document.body.style.overflow = "";
  };

  contactBtn.addEventListener("click", openModal);

  if (closeBtn) {
    closeBtn.addEventListener("click", closeModal);
  }

  modal.addEventListener("click", (event) => {
    if (event.target === modal) {
      closeModal();
    }
  });

  document.addEventListener("keydown", (event) => {
    if (event.key === "Escape" && !modal.hidden) {
      closeModal();
    }
  });

  if (form) {
    form.addEventListener("submit", (event) => {
      event.preventDefault();
      alert(
        "Thank you! An OPay Business team member will get in touch with you shortly.",
      );
      form.reset();
      closeModal();
    });
  }
})();
/* =========================================
   Footer Active Page Link Sync
========================================= */
(() => {
  const footerLinks = document.querySelectorAll(".opay-footer-nav-link");
  if (!footerLinks.length) return;

  const currentFile = window.location.pathname.split("/").pop() || "index.html";

  footerLinks.forEach((link) => {
    const href = link.getAttribute("href") || "";
    const isCurrent = href === currentFile;
    link.classList.toggle("is-active", isCurrent);
  });
})();
(() => {
  const navbar = document.getElementById("opayNavbar");
  const menuToggle = document.getElementById("opayMenuToggle");
  const navMenu = document.getElementById("opayNavMenu");

  if (navbar) {
    window.addEventListener("scroll", () => {
      navbar.classList.toggle("has-shadow", window.scrollY > 8);
    });
  }

  if (menuToggle && navMenu) {
    menuToggle.addEventListener("click", () => {
      const isOpen = navMenu.classList.toggle("is-open");
      menuToggle.setAttribute("aria-expanded", String(isOpen));
    });

    navMenu.querySelectorAll(".opay-nav-item").forEach((link) => {
      link.addEventListener("click", () => {
        navMenu.classList.remove("is-open");
        menuToggle.setAttribute("aria-expanded", "false");
      });
    });

    document.addEventListener("click", (event) => {
      if (
        !navbar.contains(event.target) &&
        navMenu.classList.contains("is-open")
      ) {
        navMenu.classList.remove("is-open");
        menuToggle.setAttribute("aria-expanded", "false");
      }
    });
  }

  const sectorItems = document.querySelectorAll(".sol-sector-item");
  const sectorCaption = document.getElementById("solSectorCaption");

  if (sectorItems.length) {
    sectorItems.forEach((item) => {
      item.addEventListener("click", () => {
        const isAlreadySelected = item.classList.contains("is-selected");
        sectorItems.forEach((el) => el.classList.remove("is-selected"));

        if (isAlreadySelected) {
          if (sectorCaption) sectorCaption.textContent = "";
          return;
        }

        item.classList.add("is-selected");
        const sector = item.getAttribute("data-sector") || "";
        if (sectorCaption && sector) {
          sectorCaption.textContent = `Customized payment solutions for ${sector}`;
        }
      });
    });
  }
})();
/* =========================================
   Footer Active Page Link Sync
========================================= */
(() => {
  const footerLinks = document.querySelectorAll(".opay-footer-nav-link");
  if (!footerLinks.length) return;

  const currentFile = window.location.pathname.split("/").pop() || "index.html";

  footerLinks.forEach((link) => {
    const href = link.getAttribute("href") || "";
    const isCurrent = href === currentFile;
    link.classList.toggle("is-active", isCurrent);
    if (isCurrent) {
      link.setAttribute("aria-current", "page");
    } else {
      link.removeAttribute("aria-current");
    }
  });
})();
/* =========================================
   Solutions Benefits — Contact OPay Modal
========================================= */
(() => {
  const openBtn = document.getElementById("solContactOpayBtn");
  const modal = document.getElementById("solContactModal");
  const closeBtn = document.getElementById("closeSolContactModal");
  const form = document.getElementById("solContactForm");

  if (!openBtn || !modal) return;

  const openModal = () => {
    modal.hidden = false;
    document.body.style.overflow = "hidden";
    const firstInput = document.getElementById("solBusinessName");
    if (firstInput) firstInput.focus();
  };

  const closeModal = () => {
    modal.hidden = true;
    document.body.style.overflow = "";
  };

  openBtn.addEventListener("click", openModal);

  if (closeBtn) {
    closeBtn.addEventListener("click", closeModal);
  }

  modal.addEventListener("click", (event) => {
    if (event.target === modal) {
      closeModal();
    }
  });

  document.addEventListener("keydown", (event) => {
    if (event.key === "Escape" && !modal.hidden) {
      closeModal();
    }
  });

  if (form) {
    form.addEventListener("submit", (event) => {
      event.preventDefault();
      alert("Thank you! Our Solutions team will reach out to you shortly.");
      form.reset();
      closeModal();
    });
  }
})();
(() => {
  const navbar = document.getElementById("opayNavbar");
  const menuToggle = document.getElementById("opayMenuToggle");
  const navMenu = document.getElementById("opayNavMenu");

  if (navbar) {
    window.addEventListener("scroll", () => {
      navbar.classList.toggle("has-shadow", window.scrollY > 8);
    });
  }

  if (menuToggle && navMenu) {
    menuToggle.addEventListener("click", () => {
      const isOpen = navMenu.classList.toggle("is-open");
      menuToggle.setAttribute("aria-expanded", String(isOpen));
    });

    navMenu.querySelectorAll(".opay-nav-item").forEach((link) => {
      link.addEventListener("click", () => {
        navMenu.classList.remove("is-open");
        menuToggle.setAttribute("aria-expanded", "false");
      });
    });

    document.addEventListener("click", (event) => {
      if (
        !navbar.contains(event.target) &&
        navMenu.classList.contains("is-open")
      ) {
        navMenu.classList.remove("is-open");
        menuToggle.setAttribute("aria-expanded", "false");
      }
    });
  }

  document.querySelectorAll("img").forEach((img) => {
    if (!img.getAttribute("src")) return;
    img.addEventListener("error", () => {
      img.dataset.loadFailed = "true";
    });
  });
})(); /* =========================================================
   Company Values — Subtle Scroll Reveal
========================================================= */
(() => {
  const rows = document.querySelectorAll("[data-value-row]");
  if (!rows.length || !("IntersectionObserver" in window)) return;

  rows.forEach((row) => row.classList.add("is-hidden-before-reveal"));

  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.remove("is-hidden-before-reveal");
          observer.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.15 },
  );

  rows.forEach((row) => observer.observe(row));
})();
/* =========================================================
   About Us Footer — Active Link Sync
========================================================= */
(() => {
  const links = document.querySelectorAll(".about-footer-link");
  if (!links.length) return;

  const currentPage = window.location.pathname.split("/").pop() || "about.html";

  links.forEach((link) => {
    const targetPage = link.getAttribute("data-page");
    const isCurrent = targetPage === currentPage;

    link.classList.toggle("is-active", isCurrent);
    if (isCurrent) {
      link.setAttribute("aria-current", "page");
    } else {
      link.removeAttribute("aria-current");
    }
  });
})();
