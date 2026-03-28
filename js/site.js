// Shared interactions for navigation, footer year, and the contact form.
document.addEventListener("DOMContentLoaded", () => {
  setupExpandableMenus();
  updateFooterYear();
  setupContactForm();
});

function setupExpandableMenus() {
  const menus = Array.from(document.querySelectorAll("[data-menu]"));

  if (!menus.length) {
    return;
  }

  menus.forEach((menu) => {
    const summary = menu.querySelector("summary");
    const links = menu.querySelectorAll("a");

    links.forEach((link) => {
      link.addEventListener("click", () => {
        menu.open = false;
      });
    });

    menu.addEventListener("toggle", () => {
      if (!menu.open) {
        closeNestedMenus(menu);
      }
    });

    if (summary) {
      summary.addEventListener("keydown", (event) => {
        if (event.key === "Escape" && menu.open) {
          event.preventDefault();
          menu.open = false;
        }
      });
    }
  });

  document.addEventListener("click", (event) => {
    menus.forEach((menu) => {
      if (menu.open && !menu.contains(event.target)) {
        menu.open = false;
      }
    });
  });

  document.addEventListener("keydown", (event) => {
    if (event.key !== "Escape") {
      return;
    }

    menus.forEach((menu) => {
      if (!menu.open) {
        return;
      }

      const summary = menu.querySelector("summary");
      menu.open = false;

      if (summary) {
        summary.focus();
      }
    });
  });
}

function closeNestedMenus(menu) {
  menu.querySelectorAll(".menu-subnav[open]").forEach((submenu) => {
    submenu.open = false;
  });
}

function updateFooterYear() {
  const year = String(new Date().getFullYear());

  document.querySelectorAll(".js-year").forEach((node) => {
    node.textContent = year;
  });
}

function setupContactForm() {
  const form = document.querySelector("[data-contact-form]");

  if (!form) {
    return;
  }

  const status = form.querySelector("[data-form-status]");
  const submitButton = form.querySelector("[data-submit-button]");
  const defaultButtonText = submitButton ? submitButton.textContent : "Send inquiry";

  const fields = {
    parentName: form.elements.parentName,
    studentName: form.elements.studentName,
    email: form.elements.email,
    country: form.elements.country,
    grade: form.elements.grade,
    support: form.elements.support,
    message: form.elements.message,
    consent: form.elements.consent
  };

  Object.entries(fields).forEach(([name, field]) => {
    const errorNode = form.querySelector(`[data-error-for="${name}"]`);

    if (!field || !errorNode) {
      return;
    }

    if (!errorNode.id) {
      errorNode.id = `${name}-error`;
    }

    field.setAttribute("aria-describedby", errorNode.id);

    const eventName = field.type === "checkbox" || field.tagName === "SELECT" ? "change" : "input";

    field.addEventListener(eventName, () => {
      validateField(name, field, form);
    });

    field.addEventListener("blur", () => {
      validateField(name, field, form);
    });
  });

  form.addEventListener("submit", async (event) => {
    event.preventDefault();
    clearStatus(status);

    if (form.elements.company && form.elements.company.value.trim() !== "") {
      form.reset();
      clearAllErrors(form, fields);
      showStatus(status, "success", "Thank you. Your inquiry has been received.");
      return;
    }

    const isValid = validateForm(fields, form);

    if (!isValid) {
      showStatus(status, "error", "Please correct the highlighted fields and try again.");
      focusFirstInvalidField(form);
      return;
    }

    if (submitButton) {
      submitButton.disabled = true;
      submitButton.textContent = "Sending...";
    }

    const action = (form.getAttribute("action") || "").trim();
    const isPlaceholderEndpoint = !action || action.includes("your-form-id") || action === "#";

    try {
      if (isPlaceholderEndpoint) {
        await wait(500);
        form.reset();
        clearAllErrors(form, fields);
        showStatus(
          status,
          "success",
          "The form validated successfully. Replace the placeholder endpoint in contact.html to start receiving submissions through your static form service."
        );
        return;
      }

      const response = await fetch(action, {
        method: form.method || "POST",
        headers: {
          Accept: "application/json"
        },
        body: new FormData(form)
      });

      if (!response.ok) {
        let message = "There was a problem sending your inquiry. Please try again or email hello@northbridgeguidance.com.";

        try {
          const data = await response.json();

          if (data && Array.isArray(data.errors) && data.errors.length) {
            message = data.errors.map((item) => item.message || "Submission error.").join(" ");
          }
        } catch (parseError) {
          // Keep the fallback message when a provider returns a non-JSON error.
        }

        throw new Error(message);
      }

      form.reset();
      clearAllErrors(form, fields);
      showStatus(
        status,
        "success",
        "Thank you. Your inquiry has been sent. Northbridge will follow up with next steps as soon as possible."
      );
    } catch (error) {
      showStatus(
        status,
        "error",
        error.message || "There was a problem sending your inquiry. Please try again or email hello@northbridgeguidance.com."
      );
    } finally {
      if (submitButton) {
        submitButton.disabled = false;
        submitButton.textContent = defaultButtonText;
      }
    }
  });
}

function validateForm(fields, form) {
  return Object.entries(fields).every(([name, field]) => validateField(name, field, form));
}

function validateField(name, field, form) {
  if (!field) {
    return true;
  }

  const errorNode = form.querySelector(`[data-error-for="${name}"]`);
  const wrapper = field.closest(".field");
  let message = "";

  switch (name) {
    case "parentName":
      if (field.value.trim().length < 2) {
        message = "Please enter the parent name.";
      }
      break;
    case "studentName":
      if (field.value.trim().length < 2) {
        message = "Please enter the student name.";
      }
      break;
    case "email":
      if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(field.value.trim())) {
        message = "Please enter a valid email address.";
      }
      break;
    case "country":
      if (field.value.trim().length < 2) {
        message = "Please enter your country.";
      }
      break;
    case "grade":
      if (field.value.trim().length < 2) {
        message = "Please enter the student's current school year or grade.";
      }
      break;
    case "support":
      if (!field.value) {
        message = "Please choose the kind of support you are looking for.";
      }
      break;
    case "message":
      if (field.value.trim().length < 20) {
        message = "Please share a little more detail so Northbridge can respond helpfully.";
      }
      break;
    case "consent":
      if (!field.checked) {
        message = "Please confirm consent to be contacted.";
      }
      break;
    default:
      break;
  }

  if (errorNode) {
    errorNode.textContent = message;
  }

  if (wrapper) {
    wrapper.classList.toggle("has-error", Boolean(message));
  }

  if (message) {
    field.setAttribute("aria-invalid", "true");
    return false;
  }

  field.removeAttribute("aria-invalid");
  return true;
}

function clearAllErrors(form, fields) {
  Object.entries(fields).forEach(([name, field]) => {
    const errorNode = form.querySelector(`[data-error-for="${name}"]`);
    const wrapper = field ? field.closest(".field") : null;

    if (errorNode) {
      errorNode.textContent = "";
    }

    if (field) {
      field.removeAttribute("aria-invalid");
    }

    if (wrapper) {
      wrapper.classList.remove("has-error");
    }
  });

  clearStatus(form.querySelector("[data-form-status]"));
}

function focusFirstInvalidField(form) {
  const firstInvalid = form.querySelector("[aria-invalid='true']");

  if (firstInvalid) {
    firstInvalid.focus();
  }
}

function showStatus(node, type, message) {
  if (!node) {
    return;
  }

  node.className = `form-status is-visible is-${type}`;
  node.textContent = message;
}

function clearStatus(node) {
  if (!node) {
    return;
  }

  node.className = "form-status";
  node.textContent = "";
}

function wait(duration) {
  return new Promise((resolve) => {
    window.setTimeout(resolve, duration);
  });
}
