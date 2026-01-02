const apiKey = "599515125c09be3735d552cdda93e34b";

function getWeather() {
  const city = document.getElementById("cityInput").value;
  const result = document.getElementById("weatherResult");

  if (!city) {
    result.innerHTML = "Please enter a city name";
    return;
  }

  // Clear old results
  result.innerHTML = "Loading...";

  // CURRENT WEATHER
  fetch(`https://api.openweathermap.org/data/2.5/weather?q=${city}&units=metric&appid=${apiKey}`)
    .then(res => res.json())
    .then(data => {
      if (data.cod !== 200) {
        result.innerHTML = "City not found ❌";
        return;
      }

      result.innerHTML = `
        <h2>${data.name}</h2>
        <div class="temp">${data.main.temp}°C</div>
        <p>${data.weather[0].description}</p>
        <hr>
        <h3>Next 3 Days</h3>
      `;

      getThreeDayForecast(city);
    })
    .catch(() => {
      result.innerHTML = "Error fetching data";
    });
}

function getThreeDayForecast(city) {
  const result = document.getElementById("weatherResult");

  fetch(`https://api.openweathermap.org/data/2.5/forecast?q=${city}&units=metric&appid=${apiKey}`)
    .then(res => res.json())
    .then(data => {
      

      for (let i = 8; i <= 24; i += 8) {
        const day = data.list[i];
        const date = new Date(day.dt_txt).toDateString();

        result.innerHTML += `
          <div class="forecast-day">
            <strong>${date}</strong>
            <p>${day.main.temp}°C</p>
            <p>${day.weather[0].description}</p>
          </div>
        `;
      }
    });
}
