document.getElementById("send-btn").addEventListener("click", function (event) {
  event.preventDefault();
  const transferNumber = document.getElementById("transfer-number").value;
  const pin = document.getElementById("account-pin").value;
  const transferAmount = parseFloat(
    document.getElementById("transfer-amount").value
  );
  const availableAmount = parseFloat(
    document.getElementById("available-amount").innerText
  );

  if (transferNumber.length === 11) {
    if (pin === "1234") {
      if (transferAmount < availableAmount) {
        const finalAmount = availableAmount - transferAmount;
        document.getElementById("available-amount").innerText = finalAmount;
      } else {
        alert("Your do not have sufficient balance!!");
      }
    } else {
      alert("Your pin is not correct!!");
    }
  } else {
    alert("Your Transfer Account Number is not correct!!");
  }
});
