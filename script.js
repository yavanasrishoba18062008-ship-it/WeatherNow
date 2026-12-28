
let temperatureUnit = localStorage.getItem("temperatureUnit") || "C";
let currentCity = localStorage.getItem("currentCity") || "Chennai";

let currentLocation = null;
let savedCities = [];

try {
    savedCities = JSON.parse(
        localStorage.getItem("savedCities")
    ) || [];
} catch (error) {
    savedCities = [];
}
function convertTemperature(celsius) {
    const temp = temperatureUnit === "F"
        ? (celsius * 9 / 5) + 32
        : celsius;

    return Math.round(temp) + "°" + temperatureUnit;
}

function getWeatherInfo(code) {
    if (code === 0) return ["Clear Sky", "☀️"];
    if (code <= 2) return ["Partly Cloudy", "🌤️"];
    if (code === 3) return ["Cloudy", "☁️"];
    if (code <= 48) return ["Foggy", "🌫️"];
    if (code <= 57) return ["Drizzle", "🌦️"];
    if (code <= 67) return ["Rainy", "🌧️"];
    if (code <= 77) return ["Snowy", "❄️"];
    if (code <= 82) return ["Rain Showers", "🌦️"];
    if (code <= 86) return ["Snow Showers", "🌨️"];
    if (code <= 99) return ["Thunderstorm", "⛈️"];

    return ["Unknown", "🌡️"];
}

async function getCityCoordinates(cityName) {
    const url =
        `https://geocoding-api.open-meteo.com/v1/search?name=${encodeURIComponent(cityName)}&count=1&language=en&format=json`;

    const response = await fetch(url);

    if (!response.ok) {
        throw new Error("Unable to find city.");
    }

    const data = await response.json();

    if (!data.results || data.results.length === 0) {
        throw new Error("City not found!");
    }

    return data.results[0];
}

async function displayWeather(cityName, coordinates = null) {
    const error = document.getElementById("error");

    error.innerText = "Loading weather details...";

    try {
        const location = coordinates || await getCityCoordinates(cityName);

        const url =
            `https://api.open-meteo.com/v1/forecast?latitude=${location.latitude}&longitude=${location.longitude}&current=temperature_2m,relative_humidity_2m,wind_speed_10m,weather_code&daily=weather_code,temperature_2m_max,temperature_2m_min&timezone=auto&forecast_days=7&wind_speed_unit=kmh`;

        const response = await fetch(url);

        if (!response.ok) {
            throw new Error("Unable to get weather details.");
        }

        const data = await response.json();

        currentCity = location.name;
        currentLocation = {
            name: location.name,
            latitude: location.latitude,
            longitude: location.longitude
        };
        localStorage.setItem("currentCity", currentCity);
        localStorage.setItem("temperatureUnit", temperatureUnit);

        error.innerText = "";

        document.getElementById("city").innerText =
            location.name;

        document.getElementById("temperature").innerText =
            convertTemperature(data.current.temperature_2m);

        const currentWeather =
            getWeatherInfo(data.current.weather_code);

        document.getElementById("description").innerText =
            currentWeather[0];

        document.getElementById("weatherIcon").innerText =
            currentWeather[1];

        document.getElementById("windSpeed").innerText =
            Math.round(data.current.wind_speed_10m) + " km/h";

        document.getElementById("humidity").innerText =
            data.current.relative_humidity_2m + "%";

        const forecast = data.daily.time.map((date, index) => {
            const dayName = new Date(date + "T12:00:00")
                .toLocaleDateString("en-US", {
                    weekday: "long"
                });

            const weather =
                getWeatherInfo(data.daily.weather_code[index]);

            return [
                dayName,
                weather[1],
                weather[0],
                data.daily.temperature_2m_max[index],
                data.daily.temperature_2m_min[index]
            ];
        });

        displayForecast(forecast);

        document.getElementById("unitToggle").innerText =
            temperatureUnit === "C" ? "Show °F" : "Show °C";

    } catch (err) {
        error.innerText = err.message;
    }
}

function displayForecast(forecast) {
    const forecastContainer =
        document.getElementById("forecast");

    forecastContainer.innerHTML = "";

    forecast.forEach(day => {
        const card = document.createElement("div");

        card.className = "forecast-card";

        card.innerHTML = `
            <h3>${day[0]}</h3>
            <div class="forecast-icon">${day[1]}</div>
            <p>${day[2]}</p>
            <h3>${convertTemperature(day[3])}</h3>
            <p>${convertTemperature(day[4])}</p>
        `;

        forecastContainer.appendChild(card);
    });
}

function toggleTemperature() {
    temperatureUnit = temperatureUnit === "C" ? "F" : "C";
    localStorage.setItem("temperatureUnit", temperatureUnit);
    displayWeather(currentCity);
}

function searchCity(event) {
    event.preventDefault();

    const input = document
        .getElementById("searchInput")
        .value.trim();

    if (input === "") {
        document.getElementById("error").innerText =
            "Please enter a city name.";
        return;
    }

    displayWeather(input);
}

function saveCity() {

    if (!currentLocation) {
        alert("Please load a city first!");
        return;
    }

    const exists = savedCities.some(city =>
        city.name.toLowerCase() ===
        currentLocation.name.toLowerCase()
    );

    if (exists) {
        alert("City already saved!");
        return;
    }

    savedCities.push(currentLocation);

    localStorage.setItem(
        "savedCities",
        JSON.stringify(savedCities)
    );
    renderSavedCities();

    alert(currentLocation.name + " saved successfully!");
}

function renderSavedCities() {

    const container = document.getElementById("savedCities");

    container.innerHTML = "";

    savedCities.forEach(city => {

        const chip = document.createElement("div");
        chip.className = "saved-city-chip";

        const cityButton = document.createElement("button");
        cityButton.type = "button";
        cityButton.className = "saved-city-name";
        cityButton.textContent = city.name;

        cityButton.addEventListener("click", () => {
            displayWeather(city.name, city);
        });

        const removeButton = document.createElement("button");
        removeButton.type = "button";
        removeButton.className = "remove-city";
        removeButton.textContent = "×";
        removeButton.setAttribute("aria-label", "Remove " + city.name);

        removeButton.addEventListener("click", () => {
            removeSavedCity(city.name);
        });

        chip.appendChild(cityButton);
        chip.appendChild(removeButton);

        container.appendChild(chip);
    });
}

function removeSavedCity(cityName) {

    savedCities = savedCities.filter(city =>
        city.name.toLowerCase() !== cityName.toLowerCase()
    );

    localStorage.setItem(
        "savedCities",
        JSON.stringify(savedCities)
    );

    renderSavedCities();
}

document.getElementById("saveCityBtn")
    .addEventListener("click", saveCity);

displayWeather(currentCity);
renderSavedCities();