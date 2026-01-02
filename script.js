const apiKey = "599515125c09be3735d552cdda93e34b";

function getWeather() {
  const city = document.getElementById("cityInput").value;
  const result = document.getElementById("weatherResult");

  if (city === "") {
    result.innerHTML = "Please enter a city name.";
    return;
  }

  const url = `https://api.openweathermap.org/data/2.5/weather?q=${city}&units=metric&appid=${apiKey}`;

  fetch(url)
    .then(response => response.json())
    .then(data => {
      if (data.cod === "404") {
        result.innerHTML = "City not found ";
      } else {
        result.innerHTML = `
            <h2>${data.name}</h2>
            <div class="temp">${data.main.temp}°C</div>
            <p>☁ ${data.weather[0].description}</p>
            <p>💨 Wind: ${data.wind.speed} m/s</p>
        `;
      }
    })
    .catch(error => {
      result.innerHTML = "Error fetching weather data.";
      console.error(error);
    });
}
