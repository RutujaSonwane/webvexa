document.getElementById("contactForm").addEventListener("submit", async function(e) {
  e.preventDefault();

  const data = {
    name: document.getElementById("name").value,
    email: document.getElementById("email").value,
    service: document.getElementById("service").value,
    message: document.getElementById("message").value
  };

  const response = await fetch("https://formspree.io/f/mnneggkk", {
    method: "POST",
    headers: {
      "Content-Type": "application/json"
    },
    body: JSON.stringify(data)
  });

  if (response.ok) {
    document.getElementById("popup").style.display = "flex"; // show popup
  } else {
    alert("❌ Something went wrong. Please try again.");
  }
});

function closePopup() {
  document.getElementById("popup").style.display = "none";
}