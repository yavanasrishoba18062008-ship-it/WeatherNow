const weatherData = {

    Chennai: {
        temperature: 32,
        humidity: 65,
        windSpeed: 12,
        condition: "Sunny",
        icon: "☀️",
        forecast: [
            ["Monday", "☀️", "Sunny", 32, 25],
            ["Tuesday", "🌤️", "Partly Cloudy", 31, 24],
            ["Wednesday", "☁️", "Cloudy", 29, 23],
            ["Thursday", "🌧️", "Rainy", 27, 22],
            ["Friday", "⛅", "Cloudy", 30, 24],
            ["Saturday", "☀️", "Sunny", 33, 26],
            ["Sunday", "🌦️", "Light Rain", 28, 23]
        ]
    },

    Coimbatore: {
        temperature: 28,
        humidity: 65,
        windSpeed: 10,
        condition: "Cloudy",
        icon: "☁️",
        forecast: [
            ["Monday", "☁️", "Cloudy", 30, 22],
            ["Tuesday", "☀️", "Sunny", 31, 23],
            ["Wednesday", "🌤️", "Partly Cloudy", 29, 22],
            ["Thursday", "🌧️", "Rainy", 27, 21],
            ["Friday", "☀️", "Sunny", 32, 23],
            ["Saturday", "☁️", "Cloudy", 28, 22],
            ["Sunday", "🌤️", "Partly Cloudy", 30, 23]
        ]
    },

    Bangalore: {
        temperature: 25,
        humidity: 60,
        windSpeed: 9,
        condition: "Partly Cloudy",
        icon: "🌤️",
        forecast: [
            ["Monday", "🌤️", "Partly Cloudy", 27, 19],
            ["Tuesday", "☀️", "Sunny", 28, 20],
            ["Wednesday", "🌧️", "Rainy", 24, 18],
            ["Thursday", "☁️", "Cloudy", 25, 19],
            ["Friday", "☀️", "Sunny", 29, 20],
            ["Saturday", "🌤️", "Partly Cloudy", 27, 19],
            ["Sunday", "🌧️", "Rainy", 23, 18]
        ]
    },

    Mumbai: {
        temperature: 32,
        humidity: 75,
        windSpeed: 14,
        condition: "Sunny",
        icon: "☀️",
        forecast: [
            ["Monday", "☀️", "Sunny", 34, 27],
            ["Tuesday", "🌤️", "Partly Cloudy", 33, 26],
            ["Wednesday", "🌧️", "Rainy", 30, 25],
            ["Thursday", "☁️", "Cloudy", 31, 26],
            ["Friday", "☀️", "Sunny", 35, 27],
            ["Saturday", "🌤️", "Partly Cloudy", 32, 26],
            ["Sunday", "🌧️", "Rainy", 29, 25]
        ]
    },

    Delhi: {
        temperature: 27,
        humidity: 50,
        windSpeed: 11,
        condition: "Clear",
        icon: "🌞",
        forecast: [
            ["Monday", "☀️", "Sunny", 30, 20],
            ["Tuesday", "🌤️", "Partly Cloudy", 29, 19],
            ["Wednesday", "☁️", "Cloudy", 28, 18],
            ["Thursday", "🌧️", "Rainy", 25, 17],
            ["Friday", "☀️", "Sunny", 31, 21],
            ["Saturday", "🌤️", "Partly Cloudy", 30, 20],
            ["Sunday", "☀️", "Clear", 32, 22]
        ]
    }
};

let temperatureUnit = "C";
let currentCity = "Chennai";

function convertTemperature(celsius) {
    if (temperatureUnit === "F") {
        return Math.round((celsius * 9 / 5) + 32) + "°F";
    }

    return celsius + "°C";
}

function toggleTemperature() {

    if (temperatureUnit === "C") {
        temperatureUnit = "F";
    } else {
        temperatureUnit = "C";
    }

    displayWeather(currentCity);

    document.getElementById("unitToggle").innerText =
        temperatureUnit === "C" ? "Show °F" : "Show °C";
}


function displayWeather(cityName) {

    const city = weatherData[cityName];

    if (!city) {
        document.getElementById("error").innerText =
            "City not found! Please enter a valid city.";
        return;
    }

    currentCity = cityName;

    document.getElementById("error").innerText = "";

    document.getElementById("city").innerText = cityName;

    document.getElementById("temperature").innerText =
        convertTemperature(city.temperature);

    document.getElementById("weatherIcon").innerText =
        city.icon;

    document.getElementById("description").innerText =
        city.condition;

    document.getElementById("windSpeed").innerText =
        city.windSpeed + " km/h";

    document.getElementById("humidity").innerText =
        city.humidity + "%";

    displayForecast(city.forecast);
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
function searchCity(event) {

    event.preventDefault();

    const input = document
        .getElementById("searchInput")
        .value.trim();

    const cityName = Object.keys(weatherData).find(
        city => city.toLowerCase() === input.toLowerCase()
    );

    if (cityName) {

        displayWeather(cityName);

    } else {

        document.getElementById("error").innerText =
            "City not found! Try Chennai, Coimbatore, Bangalore, Mumbai or Delhi.";

    }
}
displayWeather("Chennai");