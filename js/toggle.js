handleToggle("Cash-out", "none");
handleToggle("addmoney", "none");
handleToggle("transfer-money", "none");
handleToggle("get-bonus", "none");
handleToggle("pay-bill", "none");
handleToggle("transaction-history", "none");

document
  .getElementById("add-money-box")
  .addEventListener("click", function (event) {
    event.preventDefault();
    handleToggle("Cash-out", "none");
    handleToggle("addmoney", "block");
    handleToggle("transfer-money", "none");
    handleToggle("get-bonus", "none");
    handleToggle("pay-bill", "none");
    handleToggle("transaction-history", "none");

    colorActiveDiv("add-money-box");
    colorActiveDivBorder("add-money-box");
    colorActiveDivText("add-money-box");

    colorDeActiveDiv("cash-out-box");
    colorDeActiveDivBorder("cash-out-box");
    colorDeActiveDivText("cash-out-box");

    colorDeActiveDiv('get-bonus-box');
    colorDeActiveDivBorder('get-bonus-box');
    colorDeActiveDivText('get-bonus-box');

    colorDeActiveDiv("transfer-money-box");
    colorDeActiveDivBorder("transfer-money-box");
    colorDeActiveDivText("transfer-money-box");

    colorDeActiveDiv("pay-bill-box");
    colorDeActiveDivBorder("pay-bill-box");
    colorDeActiveDivText("pay-bill-box");

    colorDeActiveDiv("transaction-box");
    colorDeActiveDivBorder("transaction-box");
    colorDeActiveDivText("transaction-box");
  });
document
  .getElementById("cash-out-box")
  .addEventListener("click", function (event) {
    event.preventDefault();
    handleToggle("Cash-out", "block");
    handleToggle("addmoney", "none");
    handleToggle("transfer-money", "none");
    handleToggle("get-bonus", "none");
    handleToggle("pay-bill", "none");
    handleToggle("transaction-history", "none");

    colorActiveDiv("cash-out-box");
    colorActiveDivBorder("cash-out-box");
    colorActiveDivText("cash-out-box");

    colorDeActiveDiv("add-money-box");
    colorDeActiveDivBorder("add-money-box");
    colorDeActiveDivText("add-money-box");

    colorDeActiveDiv("transfer-money-box");
    colorDeActiveDivBorder("transfer-money-box");
    colorDeActiveDivText("transfer-money-box");

    colorDeActiveDiv('get-bonus-box');
    colorDeActiveDivBorder('get-bonus-box');
    colorDeActiveDivText('get-bonus-box');

    colorDeActiveDiv("pay-bill-box");
    colorDeActiveDivBorder("pay-bill-box");
    colorDeActiveDivText("pay-bill-box");

    colorDeActiveDiv("transaction-box");
    colorDeActiveDivBorder("transaction-box");
    colorDeActiveDivText("transaction-box");
  });
document
  .getElementById("transfer-money-box")
  .addEventListener("click", function (event) {
    event.preventDefault();
    handleToggle("Cash-out", "none");
    handleToggle("addmoney", "none");
    handleToggle("transfer-money", "block");
    handleToggle("get-bonus", "none");
    handleToggle("pay-bill", "none");
    handleToggle("transaction-history", "none");

    colorActiveDiv("transfer-money-box");
    colorActiveDivBorder("transfer-money-box");
    colorActiveDivText("transfer-money-box");

    colorDeActiveDiv("add-money-box");
    colorDeActiveDivBorder("add-money-box");
    colorDeActiveDivText("add-money-box");

    colorDeActiveDiv("cash-out-box");
    colorDeActiveDivBorder("cash-out-box");
    colorDeActiveDivText("cash-out-box");

    colorDeActiveDiv('get-bonus-box');
    colorDeActiveDivBorder('get-bonus-box');
    colorDeActiveDivText('get-bonus-box');

    colorDeActiveDiv("pay-bill-box");
    colorDeActiveDivBorder("pay-bill-box");
    colorDeActiveDivText("pay-bill-box");

    colorDeActiveDiv("transaction-box");
    colorDeActiveDivBorder("transaction-box");
    colorDeActiveDivText("transaction-box");
  });

document
  .getElementById("get-bonus-box")
  .addEventListener("click", function (event) {
    event.preventDefault();
    handleToggle("Cash-out", "none");
    handleToggle("addmoney", "none");
    handleToggle("transfer-money", "none");
    handleToggle("get-bonus", "block");
    handleToggle("pay-bill", "none");
    handleToggle("transaction-history", "none");

    colorActiveDiv("get-bonus-box");
    colorActiveDivBorder("get-bonus-box");
    colorActiveDivText("get-bonus-box");

    colorDeActiveDiv("add-money-box");
    colorDeActiveDivBorder("add-money-box");
    colorDeActiveDivText("add-money-box");

    colorDeActiveDiv("cash-out-box");
    colorDeActiveDivBorder("cash-out-box");
    colorDeActiveDivText("cash-out-box");

    colorDeActiveDiv("pay-bill-box");
    colorDeActiveDivBorder("pay-bill-box");
    colorDeActiveDivText("pay-bill-box");

    colorDeActiveDiv("transfer-money-box");
    colorDeActiveDivBorder("transfer-money-box");
    colorDeActiveDivText("transfer-money-box");

    colorDeActiveDiv("transaction-box");
    colorDeActiveDivBorder("transaction-box");
    colorDeActiveDivText("transaction-box");
  });
document
  .getElementById("pay-bill-box")
  .addEventListener("click", function (event) {
    event.preventDefault();
    handleToggle("Cash-out", "none");
    handleToggle("addmoney", "none");
    handleToggle("transfer-money", "none");
    handleToggle("get-bonus", "none");
    handleToggle("pay-bill", "block");
    handleToggle("transaction-history", "none");

    colorActiveDiv("pay-bill-box");
    colorActiveDivBorder("pay-bill-box");
    colorActiveDivText("pay-bill-box");

    colorDeActiveDiv("add-money-box");
    colorDeActiveDivBorder("add-money-box");
    colorDeActiveDivText("add-money-box");

    colorDeActiveDiv("cash-out-box");
    colorDeActiveDivBorder("cash-out-box");
    colorDeActiveDivText("cash-out-box");

    colorDeActiveDiv("get-bonus-box");
    colorDeActiveDivBorder("get-bonus-box");
    colorDeActiveDivText("get-bonus-box");

    colorDeActiveDiv("transfer-money-box");
    colorDeActiveDivBorder("transfer-money-box");
    colorDeActiveDivText("transfer-money-box");

    colorDeActiveDiv("transaction-box");
    colorDeActiveDivBorder("transaction-box");
    colorDeActiveDivText("transaction-box");
  });

  document
  .getElementById("transaction-box")
  .addEventListener("click", function (event) {
    event.preventDefault();
    handleToggle("Cash-out", "none");
    handleToggle("addmoney", "none");
    handleToggle("transfer-money", "none");
    handleToggle("get-bonus", "none");
    handleToggle("pay-bill", "none");
    handleToggle("transaction-history", "block");

    colorActiveDiv("transaction-box");
    colorActiveDivBorder("transaction-box");
    colorActiveDivText("transaction-box");

    colorDeActiveDiv("add-money-box");
    colorDeActiveDivBorder("add-money-box");
    colorDeActiveDivText("add-money-box");

    colorDeActiveDiv("cash-out-box");
    colorDeActiveDivBorder("cash-out-box");
    colorDeActiveDivText("cash-out-box");

    colorDeActiveDiv("pay-bill-box");
    colorDeActiveDivBorder("pay-bill-box");
    colorDeActiveDivText("pay-bill-box");

    colorDeActiveDiv("transfer-money-box");
    colorDeActiveDivBorder("transfer-money-box");
    colorDeActiveDivText("transfer-money-box");

    colorDeActiveDiv("get-bonus-box");
    colorDeActiveDivBorder("get-bonus-box");
    colorDeActiveDivText("get-bonus-box");

    
  });
