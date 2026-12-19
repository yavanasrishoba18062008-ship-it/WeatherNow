const weatherData = {

chennai: {
    city: "Chennai",
    temperature: 32,
    description: "Sunny",
    icon: "☀️",
    wind: 12,
    humidity: 65
},

coimbatore: {
    city: "Coimbatore",
    temperature: 29,
    description: "Cloudy",
    icon: "☁️",
    wind: 10,
    humidity: 70
},

madurai: {
    city: "Madurai",
    temperature: 34,
    description: "Hot",
    icon: "🌤️",
    wind: 15,
    humidity: 55
},

bangalore: {
    city: "Bangalore",
    temperature: 25,
    description: "Rainy",
    icon: "🌧️",
    wind: 8,
    humidity: 80
},

mumbai: {
    city: "Mumbai",
    temperature: 30,
    description: "Cloudy",
    icon: "⛅",
    wind: 14,
    humidity: 75
}

};

let isCelsius = true;
let currentTemperature = 32;

const searchForm = document.getElementById("search-form");

searchForm.addEventListener("submit", function(event) {

event.preventDefault();

const cityInput = document.getElementById("city").value.trim().toLowerCase();

const message = document.getElementById("message");

if (weatherData[cityInput]) {

    const weather = weatherData[cityInput];

    document.getElementById("city-name").textContent = weather.city;

    document.getElementById("description").textContent = weather.description;

    document.getElementById("weather-icon").textContent = weather.icon;

    document.getElementById("wind").textContent = weather.wind + " km/h";

    document.getElementById("humidity").textContent = weather.humidity + "%";

    currentTemperature = weather.temperature;

    displayTemperature();

    message.textContent = "Weather details loaded successfully!";

} else {

    message.textContent = "City not found! Try Chennai, Coimbatore, Madurai, Bangalore or Mumbai.";

}

});

function displayTemperature() {

let temperature;

if (isCelsius) {

    temperature = currentTemperature + "°C";

} else {

    temperature = ((currentTemperature * 9 / 5) + 32).toFixed(1) + "°F";

}

document.getElementById("temperature").textContent = temperature;

}

const toggleButton = document.getElementById("toggle-btn");

if (toggleButton) {
    toggleButton.addEventListener("click", function() {
        isCelsius = !isCelsius;
        displayTemperature();
    });
}
const forecastData = [
    {
        day: "Monday",
        icon: "☀️",
        max: 32,
        min: 25
    },
    {
        day: "Tuesday",
        icon: "🌤️",
        max: 31,
        min: 24
    },
    {
        day: "Wednesday",
        icon: "🌧️",
        max: 29,
        min: 23
    },
    {
        day: "Thursday",
        icon: "⛅",
        max: 30,
        min: 24
    },
    {
        day: "Friday",
        icon: "☀️",
        max: 33,
        min: 26
    },
    {
        day: "Saturday",
        icon: "🌦️",
        max: 28,
        min: 23
    },
    {
        day: "Sunday",
        icon: "🌤️",
        max: 31,
        min: 25
    }
];

function displayForecast() {

    const forecastContainer = document.getElementById("forecast-container");

    forecastContainer.innerHTML = "";

    forecastData.forEach(function(weather) {

        const card = document.createElement("div");

        card.className = "forecast-card";

        card.innerHTML = `
            <h3>${weather.day}</h3>
            <p>${weather.icon}</p>
            <p>${weather.max}°C / ${weather.min}°C</p>
        `;

        forecastContainer.appendChild(card);

    });

}

displayForecast();