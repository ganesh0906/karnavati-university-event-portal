const summaryContainer = document.getElementById("confirmation-summary");
const savedRegistration = sessionStorage.getItem("latestRegistration");

if (!savedRegistration) {
  window.location.replace("/");
} else {
  const registration = JSON.parse(savedRegistration);
  const fields = [
    ["Full Name", registration.name],
    ["Email", registration.email],
    ["Student ID", registration.studentId],
    ["Phone", registration.phone || "Not provided"],
    ["Department", registration.department],
    ["Year", registration.year],
    ["Event", registration.event]
  ];

  summaryContainer.innerHTML = fields
    .map(
      ([label, value]) => `
        <article class="summary-item">
          <span>${label}</span>
          <strong>${value}</strong>
        </article>
      `
    )
    .join("");
}
