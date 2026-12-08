const toggle = document.querySelector(".menu-toggle");
const nav = document.querySelector(".nav");
toggle.addEventListener("click", () => {
  const open = nav.classList.toggle("open");
  toggle.setAttribute("aria-expanded", String(open));
  toggle.setAttribute("aria-label", open ? "Close navigation" : "Open navigation");
  toggle.textContent = open ? "×" : "☰";
});
document.querySelectorAll(".nav a").forEach(link => link.addEventListener("click", () => {
  nav.classList.remove("open");
  toggle.setAttribute("aria-expanded", "false");
  toggle.textContent = "☰";
}));
document.getElementById("year").textContent = new Date().getFullYear();

document.getElementById("contactForm").addEventListener("submit", event => {
  event.preventDefault();
  const data = new FormData(event.currentTarget);
  const subject = encodeURIComponent(`Project enquiry: ${data.get("service")}`);
  const body = encodeURIComponent(
    `Name: ${data.get("name")}\nBusiness email: ${data.get("email")}\nService: ${data.get("service")}\n\nProject details:\n${data.get("message")}\n\nPlease add the official Vidura Services FZ-LLC recipient email in script.js before publishing.`
  );
  // Replace this placeholder with the company's verified business email before launch.
  const recipient = "YOUR_OFFICIAL_EMAIL@example.com";
  if (recipient.includes("YOUR_OFFICIAL_EMAIL")) {
    document.getElementById("formHint").textContent = "The website is ready for your official business email. Add it in script.js before publishing so enquiries reach your inbox.";
    alert("Contact form is designed. Add your official company email in script.js before publishing to receive enquiries.");
    return;
  }
  window.location.href = `mailto:${recipient}?subject=${subject}&body=${body}`;
});
