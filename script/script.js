// List of avaliable currencies on the api
const currencies = [
    { code: "USD", name: "US Dollar" },
    { code: "EUR", name: "Euro" },
    { code: "GBP", name: "British Pound" },
    { code: "JPY", name: "Japanese Yen" },
    { code: "ETB", name: "Ethiopian Birr" },

    { code: "CAD", name: "Canadian Dollar" },
    { code: "AUD", name: "Australian Dollar" },
    { code: "CHF", name: "Swiss Franc" },
    { code: "CNY", name: "Chinese Yuan" },
    { code: "INR", name: "Indian Rupee" },

    { code: "KRW", name: "South Korean Won" },
    { code: "SGD", name: "Singapore Dollar" },
    { code: "HKD", name: "Hong Kong Dollar" },
    { code: "NZD", name: "New Zealand Dollar" },
    { code: "ZAR", name: "South African Rand" },

    { code: "SAR", name: "Saudi Riyal" },
    { code: "AED", name: "UAE Dirham" },
    { code: "ILS", name: "Israeli Shekel" },
    { code: "TRY", name: "Turkish Lira" },
    { code: "EGP", name: "Egyptian Pound" },

    { code: "NGN", name: "Nigerian Naira" },
    { code: "KES", name: "Kenyan Shilling" },
    { code: "TZS", name: "Tanzanian Shilling" },
    { code: "UGX", name: "Ugandan Shilling" },
    { code: "GHS", name: "Ghanaian Cedi" },

    { code: "SEK", name: "Swedish Krona" },
    { code: "NOK", name: "Norwegian Krone" },
    { code: "DKK", name: "Danish Krone" },
    { code: "PLN", name: "Polish Zloty" },
    { code: "CZK", name: "Czech Koruna" },

    { code: "MXN", name: "Mexican Peso" },
    { code: "BRL", name: "Brazilian Real" },
    { code: "ARS", name: "Argentine Peso" },
    { code: "CLP", name: "Chilean Peso" },
    { code: "COP", name: "Colombian Peso" },

    { code: "PKR", name: "Pakistani Rupee" },
    { code: "BDT", name: "Bangladeshi Taka" },
    { code: "LKR", name: "Sri Lankan Rupee" },
    { code: "IDR", name: "Indonesian Rupiah" },
    { code: "PHP", name: "Philippine Peso" }
];

// select elements from the HTML
const fromSelect = document.getElementById("fromCurrency");
const toSelect = document.getElementById("toCurrency");
const result = document.getElementById("result");

// Dynamically creating HTML elements(option) and populate dropdowns using map()
currencies.map(currency => {
    const option1 = document.createElement("option");
    option1.value = currency.code;
    option1.textContent = `${currency.code} - ${currency.name}`;
    fromSelect.appendChild(option1);

    const option2 = document.createElement("option");
    option2.value = currency.code;
    option2.textContent = `${currency.code} - ${currency.name}`;
    toSelect.appendChild(option2);
});

// Recursive function for validating user input
function validateAmount(input) {
    if (!input || isNaN(input) || Number(input) <= 0) {
        alert("Please enter a valid numeric amount.");
        return validateAmount(prompt("Enter a valid amount:"));
    }
    return Number(input);
}

// Convert button event (Main function)
document.getElementById("convertBtn").addEventListener("click", async () => {
    let amount = document.getElementById("amount").value;
    amount = validateAmount(amount);

    const fromCurrency = fromSelect.value;
    const toCurrency = toSelect.value;

    try {
        const response = await axios.get(
            `https://open.er-api.com/v6/latest/${fromCurrency}`
        );

        if (!response.data || !response.data.rates) {
            throw new Error("Invalid API response");
        }

        const rate = response.data.rates[toCurrency];
        const converted = (amount * rate).toFixed(2);

        result.textContent = `${amount} ${fromCurrency} = ${converted} ${toCurrency}`;

    } catch (error) {
        result.textContent = "Error fetching exchange rates.";
        console.error(error);
    }
});

