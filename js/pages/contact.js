document.addEventListener("DOMContentLoaded", () => {
  /* ---------------------------------------------------------
     18. CONTACT INQUIRY FORM (CONTACT PAGE)
     --------------------------------------------------------- */
  const contactInquiryForm = document.getElementById("contactInquiryForm");
  const contactFeedback = document.getElementById("contactFeedback");
  contactInquiryForm?.addEventListener("submit", (e) => {
    e.preventDefault();
    const name = document.getElementById("inqName")?.value.trim() || "Student";
    const role = document.getElementById("inqRole")?.value || "Student";
    const org = document.getElementById("inqOrg")?.value.trim() || "N/A";
    const msg = document.getElementById("inqMsg")?.value.trim() || "";
    const text = `Hi InteractUp Team! Name: ${name} | Role: ${role} | Org: ${org} | Message: ${msg}`;
    const waUrl = `https://wa.me/918383848516?text=${encodeURIComponent(text)}`;

    if (contactFeedback) {
      contactFeedback.hidden = false;
      contactFeedback.textContent = "Ready to send! ";
      const link = document.createElement("a");
      link.href = waUrl;
      link.target = "_blank";
      link.rel = "noopener noreferrer";
      link.className = "contact-wa-fallback";
      link.textContent = "Click here if WhatsApp didn't open automatically ↗";
      contactFeedback.appendChild(link);
    }
    window.open(waUrl, "_blank", "noopener,noreferrer");
    contactInquiryForm.reset();
  });
});