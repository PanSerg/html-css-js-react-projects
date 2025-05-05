const toggleThemBtn = document.querySelector(".times-of-day");
const themeIcon = document.querySelector(".theme-icon");
const countrySearch = document.querySelector(".input");
const searchBtn = document.querySelector(".search-btn");
const countryBlock = document.querySelector(".country-block");
const customSelect = document.querySelector(".custom-select");
const trigger = document.querySelector(".custom-select__trigger");
const options = customSelect.querySelectorAll(".custom-option");
const valueSpan = customSelect.querySelector(".custom-select__value");

// Themes
toggleThemBtn.addEventListener("click", () => {
  document.body.classList.toggle("dark");

  const isDark = document.body.classList.contains("dark");
  themeIcon.src = isDark ? "./img/icon-night.svg" : "./img/icon-day.svg";
  themeIcon.alt = isDark ? "night mode" : "day mode";
});

// Search and add a country
async function checkCountry(country) {
  const apiUrl = `https://restcountries.com/v3.1/name/${country}?fields=name,flags,population,capital,region`;

  try {
    const response = await fetch(apiUrl);
    if (!response.ok) throw new Error("Country is not found");

    const data = await response.json();
    const countryData = data[0];

    const existing = loadCountriesFromLocalStorage();

    const alreadyExist = existing.some(
      (item) => item.name.common === countryData.name.common
    );
    if (alreadyExist) return;

    const update = [...existing, countryData];
    saveCountriesToLocalStorage(update);
    renderCountries(update);

    countrySearch.value = "";
  } catch (err) {
    console.error(err);
    countryBlock.innerHTML = `<p style="color:red">Country is not found.</p>`;
  }
}

function renderCountries(countries) {
  countryBlock.innerHTML = "";
  countries.forEach((countryData) => {
    const flagUrl = countryData.flags.svg;
    const countryName = countryData.name.common;
    const population = countryData.population.toLocaleString("en-US");
    const capital = countryData.capital ? countryData.capital[0] : "N/A";
    const region = countryData.region;

    const countryHTML = `
      <div class="country-card">
          <img src="${flagUrl}" alt="${countryName} flag" class="country__flag" />
          <p class="country__name">${countryName}</p>
          <p class="country__population">
            Population: <span class="population__item">${population}</span>
          </p>
             <p class="country__region">
            Region: <span class="region-item">${region}</span>
          </p>
          <p class="country__capital">
            Capital:
            <span class="capital-item">${capital}</span>
          </p>
        </div>`;

    countryBlock.insertAdjacentHTML("beforeend", countryHTML);
  });
}

// Keyboard press event handlers
countrySearch.addEventListener("keydown", (e) => {
  if (e.key === "Enter") {
    const country = countrySearch.value.trim();
    if (country) {
      checkCountry(country);
    }
  }
});

searchBtn.addEventListener("click", () => {
  const country = countrySearch.value.trim();
  if (country) {
    checkCountry(country);
  }
});

// Saving countries in localStorage
function saveCountriesToLocalStorage(countries) {
  localStorage.setItem("countries", JSON.stringify(countries));
}

function loadCountriesFromLocalStorage() {
  const saved = localStorage.getItem("countries");
  return saved ? JSON.parse(saved) : [];
}

// Loading countries from localStorage at startup
window.addEventListener("DOMContentLoaded", () => {
  const savedCountries = loadCountriesFromLocalStorage();
  if (savedCountries.length > 0) {
    renderCountries(savedCountries);
  }
});

// Search region
async function fetchByRegion(region) {
  const apiUrl = `https://restcountries.com/v3.1/region/${region}?fields=name,flags,population,capital,region`;

  try {
    const response = await fetch(apiUrl);
    if (!response.ok) throw new Error("Region is not found");

    const data = await response.json();

    renderCountries(data);
  } catch (err) {
    console.error(err);
    countryBlock.innerHTML = `<p style="color:red">Region is not found.</p>`;
  }
}

options.forEach((option) => {
  option.addEventListener("click", () => {
    valueSpan.textContent = option.textContent;
    customSelect.classList.remove("open");

    const region = option.dataset.value;
    if (region) {
      fetchByRegion(region);
    }
  });
});

trigger.addEventListener("click", () => {
  customSelect.classList.toggle("open");
});
