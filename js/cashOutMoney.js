document
  .getElementById("withdraw-money-btn")
  .addEventListener("click", function (event) {
    event.preventDefault();
    const agentNumber = document.getElementById("agent-number").value;
    const cashOutAmount = parseFloat(
      document.getElementById("cash-out-amount").value
    );

    const availableAmount = parseFloat(
      document.getElementById("available-amount").innerText
    );
    const pin = document.getElementById("pass").value;

    if (agentNumber.length === 11) {
      if (pin === "1234") {
        if (cashOutAmount < availableAmount) {
          const finalAmountCashOut = availableAmount - cashOutAmount;
          document.getElementById("available-amount").innerText =
            finalAmountCashOut;
        } else {
          alert("Your do not sufficient balance!!!");
        }
      } else {
        alert("Your Pin is not correct!!!");
      }
    } else {
      alert("Your Agent Number is not correct!!!");
    }
  });
