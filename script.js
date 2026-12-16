const cityInput = document.getElementById("city-input");
const searchButton = document.getElementById("search-button");
const cityName = document.getElementById("city-name");
const countryName = document.getElementById("country");
const temperature = document.getElementById("temperature");
const description = document.getElementById("description");
const humidity = document.getElementById("humidity");
const windSpeed = document.getElementById("wind-speed");
const forecastContainer = document.getElementById("forecast-container");
const loading = document.getElementById("loading");
const errorMessage = document.getElementById("error-message");

searchButton.addEventListener("click", getWeather)
async function getWeather() {
    const city = cityInput.value.trim()
    if (city === "") {
        errorMessage.textContent = "please enter a city name"
        return;
    }
    errorMessage.textContent = "";
    loading.textContent = "Loading...";
    document.getElementById("weather-results").style.display = "none";
    try {

        const geoUrl = `https://geocoding-api.open-meteo.com/v1/search?name=${encodeURIComponent(city)}&count=1&countryCode=IN`;
        const response = await fetch(geoUrl);

        if (!response.ok) {
            throw new Error("Geocoding API error");
        }

        const data = await response.json();
        if (!data.results || data.results.length === 0) {
            errorMessage.textContent = "City not found"
            return;
        }
        const latitude = data.results[0].latitude;
        const longitude = data.results[0].longitude;
        cityName.textContent = data.results[0].name;
        countryName.textContent = data.results[0].country;


        const weatherUrl = `https://api.open-meteo.com/v1/forecast?latitude=${latitude}&longitude=${longitude}&current=temperature_2m,wind_speed_10m,relative_humidity_2m,weather_code&daily=temperature_2m_max,temperature_2m_min,weather_code&timezone=auto`;
        const weatherResponse = await fetch(weatherUrl);

        if (!weatherResponse.ok) {
            throw new Error("Weather API error");
        }

        const weatherData = await weatherResponse.json();
        forecastContainer.innerHTML = "";
        console.log(weatherData.daily);
        for (let i = 0; i < 5; i++) {
            const date = weatherData.daily.time[i];
            const formattedDate = new Date(date).toLocaleDateString("en-IN", {
                weekday: "short",
                day: "numeric",
                month: "short"
            });




            const maxTemp = weatherData.daily.temperature_2m_max[i];
            const minTemp = weatherData.daily.temperature_2m_min[i];
            const forecastCard = document.createElement("div");
            forecastCard.classList.add("forecast-card");
            forecastCard.innerHTML = `<p>${formattedDate}</p>`;
            forecastCard.innerHTML += `<p>Max:${maxTemp}°C</p>`;
            forecastCard.innerHTML += `<p>Min:${minTemp}°C</p>`;
            forecastContainer.appendChild(forecastCard);

        }

        temperature.textContent = `${weatherData.current.temperature_2m}°C`;
        humidity.textContent = `${weatherData.current.relative_humidity_2m}%`;
        windSpeed.textContent = `${weatherData.current.wind_speed_10m} km/h`;
    

        // let weatherText = "";
      let weatherIcon = document.getElementById("weather-icon");

if (weatherData.current.weather_code === 0) {
    weatherText = "Clear sky";
    weatherIcon.className = "fa-solid fa-sun";

} else if (weatherData.current.weather_code === 1) {
    weatherText = "Mainly clear";
    weatherIcon.className = "fa-solid fa-sun";

} else if (weatherData.current.weather_code === 2) {
    weatherText = "Partly cloudy";
    weatherIcon.className = "fa-solid fa-cloud-sun";

} else if (weatherData.current.weather_code === 3) {
    weatherText = "Overcast";
    weatherIcon.className = "fa-solid fa-cloud";

} else if (weatherData.current.weather_code === 45 || weatherData.current.weather_code === 48) {
    weatherText = "Fog";
    weatherIcon.className = "fa-solid fa-smog";

} else if (weatherData.current.weather_code === 51 || weatherData.current.weather_code === 53 || weatherData.current.weather_code === 55) {
    weatherText = "Drizzle";
    weatherIcon.className = "fa-solid fa-cloud-rain";

} else if (weatherData.current.weather_code === 61 || weatherData.current.weather_code === 63 || weatherData.current.weather_code === 65) {
    weatherText = "Rain";
    weatherIcon.className = "fa-solid fa-cloud-showers-heavy";

} else if (weatherData.current.weather_code === 71 || weatherData.current.weather_code === 73 || weatherData.current.weather_code === 75) {
    weatherText = "Snow";
    weatherIcon.className = "fa-solid fa-snowflake";

} else if (weatherData.current.weather_code === 95 || weatherData.current.weather_code === 96 || weatherData.current.weather_code === 99) {
    weatherText = "Thunderstorm";
    weatherIcon.className = "fa-solid fa-cloud-bolt";
}

description.textContent = weatherText;
        document.getElementById("weather-results").style.display = "block";
        document.body.classList.add("blur-bg");
      
    } catch (error) {

        errorMessage.textContent = "Something went wrong. Please try again.";
        console.log(error);

    } finally {

        loading.textContent = "";

    }
}
cityInput.addEventListener("keydown", function (event) {
    if (event.key === "Enter") {
        getWeather();
    }
});


