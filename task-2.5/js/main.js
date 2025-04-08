import getLocalIcon from "./funcCondition.js";
import { loadForecast } from "./forecast.js";

document.addEventListener("DOMContentLoaded", () => {
  document.querySelector(".weather").classList.add("hidden");
});

const input = document.querySelector(".input-block");
const clearBtn = document.querySelector(".clear-btn");
const collected = document.querySelector(".collected");
const weatherIcon = document.querySelector(".third-part img");

clearBtn.addEventListener("click", () => {
  input.value = "";
  input.focus();
});

const apiKey = "348ad9da28a5f14fe44afb435e59825e";

async function checkWeather(city) {
  const apiUrl = `https://api.openweathermap.org/data/2.5/weather?units=metric&q=${city}&appid=${apiKey}`;

  try {
    const response = await fetch(apiUrl);

    if (!response.ok) throw Error("City not found");

    const data = await response.json();
    console.log(data, "data");

    document.querySelector(".location").innerHTML =
      data.name + ", " + data.sys.country;
    document.querySelector(".temperature").innerHTML =
      Math.round(data.main.temp) + "&deg;C";
    document.querySelector(".temp-like").innerHTML =
      Math.round(data.main.feels_like) + "&deg;C";
    document.querySelector(".location-item").innerHTML = data.weather[0].main;
    document.querySelector(".humidity").innerHTML = data.weather[0].description;

    // Dynamically changing the icon
    const condition = data.weather[0].main;
    weatherIcon.src = getLocalIcon(condition);
    weatherIcon.alt = condition;

    collected.innerHTML = `Collected: ${data.name}, ${data.sys.country}`;
    document.querySelector(".weather").classList.remove("hidden");
  } catch (err) {
    console.error(err);
    collected.innerHTML = "City not found. Please check the spelling.";
  }

  loadForecast(city, apiKey);
}

// listening Enter
input.addEventListener("keydown", (e) => {
  if (e.key === "Enter") {
    const city = input.value.trim();

    if (city === "") {
      errorMessage.textContent = "";
      return;
    }

    checkWeather(city);
  }
});
