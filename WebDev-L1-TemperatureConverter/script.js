
const temperatureInput = document.getElementById("temperature");
const unitSelect = document.getElementById("unit");
const convertButton = document.getElementById("convertBtn");

const errorMessage = document.getElementById("errorMessage");

const celsiusResult = document.getElementById("celsiusResult");
const fahrenheitResult = document.getElementById("fahrenheitResult");
const kelvinResult = document.getElementById("kelvinResult");

convertButton.addEventListener("click", function () {
    const inputValue = temperatureInput.value.trim();
    const temperature = Number(inputValue);
    const selectedUnit = unitSelect.value;

    errorMessage.textContent = "";

    if (inputValue === "" || !Number.isFinite(temperature)) {
        errorMessage.textContent = "Please enter a valid temperature.";
        return;
    }

    let celsius;

    if (selectedUnit === "celsius") {
        celsius = temperature;
    } else if (selectedUnit === "fahrenheit") {
        celsius = (temperature - 32) * 5 / 9;
    } else if (selectedUnit === "kelvin") {
        celsius = temperature - 273.15;
    }

    if (celsius < -273.15 - 0.0000001) {
        errorMessage.textContent =
            "Temperature cannot be below absolute zero.";
        return;
    }

    const fahrenheit = (celsius * 9 / 5) + 32;
    const kelvin = celsius + 273.15;

    celsiusResult.textContent = celsius.toFixed(2) + " °C";
    fahrenheitResult.textContent = fahrenheit.toFixed(2) + " °F";
    kelvinResult.textContent = kelvin.toFixed(2) + " K";
});
