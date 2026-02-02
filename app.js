const dropdowns = document.querySelectorAll(".dropdown select");
const btn = document.querySelector("form button");
const fromCurr = document.querySelector(".from select");
const toCurr = document.querySelector(".to select");
const msg = document.querySelector(".msg");


for (let select of dropdowns) {
    for (currCode in countryList) {
        let option = document.createElement("option");
        option.value = currCode;
        option.innerText = currCode;

        if (select.name === "from" && currCode === "USD") option.selected = true;
        if (select.name === "to" && currCode === "PKR") option.selected = true;

        select.append(option);
    }

    select.addEventListener("change", (event) => {
        updateFlag(event.target);
    });
}


function updateFlag(element) {
    let currCode = element.value;
    let countryCode = countryList[currCode];
    let img = element.parentElement.querySelector("img");
    img.src = `https://flagsapi.com/${countryCode}/flat/64.png`;
}


btn.addEventListener("click", async (evt) => {
    evt.preventDefault();

    let amount = document.querySelector(".amount input");
    let amtVal = parseFloat(amount.value);

    if (!amtVal || amtVal < 1) {
        amtVal = 1;
        amount.value = "1";
    }

    let fromCode = fromCurr.value;
    let toCode = toCurr.value;


    const URL = `https://open.er-api.com/v6/latest/${fromCode}`;

    try {
        let response = await fetch(URL);
        let data = await response.json();

        if (data.result !== "success") {
            msg.innerText = "API Error. Try another currency.";
            return;
        }

        let rate = data.rates[toCode];

        if (!rate) {
            msg.innerText = "Rate not available for this currency pair.";
            return;
        }

        let finalAmount = amtVal * rate;
        msg.innerText = `${amtVal} ${fromCode} = ${finalAmount.toFixed(2)} ${toCode}`;

    } catch (error) {
        msg.innerText = "Failed to fetch currency rate.";
    }
});
