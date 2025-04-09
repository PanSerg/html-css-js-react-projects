import { getLocalIcons } from "./funcCondition.js";

export async function loadForecast(city, apiKey) {
  const forecastBlock = document.querySelector(".days-of-the-week");
  const collected = document.querySelector(".collected");

  const forecastUrl = `https://api.openweathermap.org/data/2.5/forecast?q=${city}&appid=${apiKey}&units=metric`;

  forecastBlock.classList.add("hidden");
  forecastBlock.innerHTML = "";

  try {
    const response = await fetch(forecastUrl);
    const data = await response.json();

    const dailyData = {};

    data.list.forEach((item) => {
      const date = item.dt_txt.split(" ")[0];
      const time = item.dt_txt.split(" ")[1];

      if (time === "12:00:00" && !dailyData[date]) {
        dailyData[date] = item;
      }
    });

    const days = Object.values(dailyData).slice(0, 5);
    forecastBlock.innerHTML = "";
    collected.innerHTML = `Collected: ${data.city.name}, ${data.city.country}`;
    collected.style.color = "";

    days.forEach((item) => {
      const date = new Date(item.dt_txt);
      const dayName = date
        .toLocaleDateString("en-US", { weekday: "short" })
        .toUpperCase();

      const tempDay = Math.round(item.main.temp_max);
      const tempNight = Math.round(item.main.temp_min);
      const condition = item.weather[0].main.toLowerCase();

      const desc = item.weather[0].description;
      const capitalizedDesc = desc.charAt(0).toUpperCase() + desc.slice(1);

      const icons = getLocalIcons(condition);

      const iconHTML = icons
        .map((src) => `<img src="${src}" alt="${condition}" class="icons" />`)
        .join("");

      const dayHTML = `
        <div class="day">
          <div class="item">
            <h2 class="name-day">${dayName}</h2>
            <div class="icons">${iconHTML}</div>
            <h3 class="weather-now">${capitalizedDesc}</h3>
            <div class="all-day">
              <h4 class="time-day">Day</h4>
              <h4 class="temp-day">${tempDay} &deg;C</h4>
              <h4 class="temp-night">${tempNight} &deg;C</h4>
              <h4 class="time-night">Night</h4>
            </div>
          </div>
        </div>
      `;

      forecastBlock.insertAdjacentHTML("beforeend", dayHTML);
    });
    forecastBlock.classList.remove("hidden");
  } catch (err) {
    console.error("Error loading forecast:", err);

    forecastBlock.innerHTML = "";
    collected.innerHTML = "City not found. Please check the spelling.";
    collected.style.color = "red";
    forecastBlock.classList.add("hidden");
  }
}
