document
  .getElementById("login-btn")
  .addEventListener("click", function (event) {
    event.preventDefault();
    const phoneNumber = document.getElementById("phone-number").value;
    const password = document.getElementById("password").value;
    if (phoneNumber.length === 11) {
      if (password === "1234") {
        window.location.href = "main.html";
      } else {
        alert("Your Pin is not correct");
      }
    } else {
      alert("Need valid account");
    }
  });

