const form = document.getElementById("registration-form");
const fields = {
  name: document.getElementById("name"),
  email: document.getElementById("email"),
  studentId: document.getElementById("studentId"),
  phone: document.getElementById("phone"),
  department: document.getElementById("department"),
  year: document.getElementById("year"),
  event: document.getElementById("event")
};
const submitButton = document.getElementById("submit-button");
const messageBox = document.getElementById("form-message");

let isSubmitting = false;
const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

function getFormData() {
  return {
    name: fields.name.value.trim(),
    email: fields.email.value.trim(),
    studentId: fields.studentId.value.trim(),
    phone: fields.phone.value.trim(),
    department: fields.department.value.trim(),
    year: fields.year.value.trim(),
    event: fields.event.value.trim()
  };
}

function updateSubmitState() {
  const { name, email, studentId, department, year, event } = getFormData();
  submitButton.disabled =
    isSubmitting || !name || !email || !studentId || !department || !year || !event;
}

function showMessage(type, text) {
  messageBox.textContent = text;
  messageBox.className = `form-message is-visible ${type === "success" ? "is-success" : "is-error"}`;
}

function clearMessage() {
  messageBox.textContent = "";
  messageBox.className = "form-message";
}

function setLoadingState(loading) {
  isSubmitting = loading;
  submitButton.classList.toggle("is-loading", loading);
  submitButton.querySelector(".button-text").textContent = loading
    ? "Submitting..."
    : "Submit Registration";
  updateSubmitState();
}

async function submitRegistration(payload) {
  const response = await fetch("/register", {
    method: "POST",
    headers: {
      "Content-Type": "application/json"
    },
    body: JSON.stringify(payload)
  });

  const result = await response.json().catch(() => ({
    success: false,
    message: "The server returned an unexpected response."
  }));

  if (!response.ok) {
    throw new Error(result.message || "Unable to complete registration.");
  }

  return result;
}

function validateFormData(payload) {
  if (
    !payload.name ||
    !payload.email ||
    !payload.studentId ||
    !payload.department ||
    !payload.year ||
    !payload.event
  ) {
    return "Please fill in all required student details.";
  }

  if (!emailPattern.test(payload.email)) {
    return "Please enter a valid email address.";
  }

  return "";
}

form.addEventListener("submit", async (event) => {
  event.preventDefault();

  if (isSubmitting) {
    return;
  }

  clearMessage();

  const payload = getFormData();
  const validationMessage = validateFormData(payload);

  if (validationMessage) {
    showMessage("error", validationMessage);
    updateSubmitState();
    return;
  }

  try {
    setLoadingState(true);

    const result = await submitRegistration(payload);
    sessionStorage.setItem("latestRegistration", JSON.stringify(result.registration));
    window.location.href = "/confirmation.html";
  } catch (error) {
    showMessage("error", error.message || "Something went wrong. Please try again.");
  } finally {
    setLoadingState(false);
  }
});

Object.values(fields).forEach((field) => {
  field.addEventListener("input", () => {
    clearMessage();
    updateSubmitState();
  });

  field.addEventListener("change", () => {
    clearMessage();
    updateSubmitState();
  });
});

updateSubmitState();
