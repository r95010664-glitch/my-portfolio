const form = document.getElementById("contactForm");
const responseMsg = document.getElementById("responseMsg");

form.addEventListener("submit", function (e) {
  e.preventDefault();

  const formData = new FormData(form);

  fetch("/contact", {
    method: "POST",
    body: new URLSearchParams(formData)
  })
    .then(response => response.text())
    .then(data => {
      responseMsg.textContent = data;
      form.reset();
    })
    .catch(error => {
      responseMsg.textContent = "Error sending message";
    });
});
