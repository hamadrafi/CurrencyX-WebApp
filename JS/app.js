document.addEventListener("DOMContentLoaded", () => {
  // Get page elements
  const amountInput = document.getElementById("amount");
  const fromSelect = document.getElementById("from-currency");
  const toSelect = document.getElementById("to-currency");
  const fromFlag = document.getElementById("from-flag");
  const swap = document.getElementById("swap");
  const toFlag = document.getElementById("to-flag");
  const convertBtn = document.getElementById("btn");
  const message = document.querySelector(".message");

  // Fill the dropdowns with all currencies
  function loadCurrencies() {
    for (let code in countryList) {
      let option1 = new Option(`${code} - ${countryList[code]}`, code);
      let option2 = new Option(`${code} - ${countryList[code]}`, code);

      fromSelect.appendChild(option1);
      toSelect.appendChild(option2);
    }

    // Set default currencies
    fromSelect.value = "USD";
    toSelect.value = "PKR";
    showFlags();
  }

  // Show flags for the selected currencies
  function showFlags() {
    let fromCode = countryCodeToFlag[fromSelect.value];
    let toCode = countryCodeToFlag[toSelect.value];

    fromFlag.src = fromCode
      ? `https://flagsapi.com/${fromCode}/shiny/64.png`
      : "https://via.placeholder.com/64?text=No+Flag";

    toFlag.src = toCode
      ? `https://flagsapi.com/${toCode}/shiny/64.png`
      : "https://via.placeholder.com/64?text=No+Flag";

    fromFlag.alt = `${countryList[fromSelect.value] || "Unknown"} flag`;
    toFlag.alt = `${countryList[toSelect.value] || "Unknown"} flag`;
  }

  function swapCurrency() {
    // Save current selections (currency codes, like USD, PKR)
    let fromCurrency = fromSelect.value;
    let toCurrency = toSelect.value;

    // Swap them
    fromSelect.value = toCurrency;
    toSelect.value = fromCurrency;

    // Update flags after swapping + auto-convert
    showFlags();
    convertMoney();
  }

  // Convert the money
  async function convertMoney() {
    let amount = parseFloat(amountInput.value.trim());
    let from = fromSelect.value;
    let to = toSelect.value;

    if (!amount || amount <= 0) {
      message.style.color = "#81071dff"; // error red
      message.style.fontWeight = "bold";
      message.textContent = "⚠ Please enter a valid amount.";
      return;
    }

    try {
      message.style.color = "white";
      message.style.fontWeight = "normal";
      message.textContent = "⏳ Getting exchange rate...";

      let response = await fetch(
        `https://2025-08-25.currency-api.pages.dev/v1/currencies/${from.toLowerCase()}.json`
      );

      if (!response.ok) throw new Error("Network problem");

      let data = await response.json();
      let rate = data[from.toLowerCase()]?.[to.toLowerCase()];

      if (!rate) {
        message.style.color = "#81071dff";
        message.textContent = "❌ Exchange rate not found.";
        return;
      }

      let result = (amount * rate).toFixed(2);
      message.style.color = "white"; // success color
      message.style.fontWeight = "bold";
      message.textContent = `${amount} ${from} = ${result} ${to}  
        (1 ${from} = ${rate.toFixed(2)} ${to})`;
    } catch (err) {
      console.error(err);
      message.style.color = "#81071dff";
      message.textContent = "🚨 Error getting exchange rate. Try again.";
    }
  }

  // When dropdown changes, update flags
  fromSelect.addEventListener("change", showFlags);
  toSelect.addEventListener("change", showFlags);

  // When button is clicked, convert money
  convertBtn.addEventListener("click", convertMoney);
  swap.addEventListener("click", swapCurrency);

  // Load everything at start
  loadCurrencies();
});
