
const API_KEY = "259190b1683a04ede52395d64a16da54";

const weatherForm = document.getElementById("weather-form");
const searchInput = document.getElementById("search");
const list = document.getElementById("list");
const weatherCard = document.getElementById("weather-card");
const weatherCity = document.getElementById("weather-city");
const weatherDescription = document.getElementById("weather-description");
const weatherTemp = document.getElementById("weather-temp");
const weatherHumidity = document.getElementById("weather-humidity");
const weatherWind = document.getElementById("weather-wind");

function getWeatherIcon(iconCode) {
  if (!iconCode) return "☀️";
  const mapping = {
    "01d": "☀️",
    "01n": "🌙",
    "02d": "⛅",
    "02n": "☁️",
    "03d": "☁️",
    "03n": "☁️",
    "04d": "☁️",
    "04n": "☁️",
    "09d": "🌧️",
    "09n": "🌧️",
    "10d": "🌦️",
    "10n": "🌧️",
    "11d": "⛈️",
    "11n": "⛈️",
    "13d": "❄️",
    "13n": "❄️",
    "50d": "🌫️",
    "50n": "🌫️",
  };
  return mapping[iconCode] || "☁️";
}

function showMessage(message, type = "info") {
  const classes = type === "error" ? "border-red-400/30 bg-red-500/10 text-red-100" : "border-slate-500/20 bg-slate-900/70 text-slate-200";
  weatherCard.innerHTML = `
    <div class="rounded-[28px] border p-5 ${classes}">
      ${message}
    </div>
  `;
  weatherCity.textContent = "Search a city";
  weatherDescription.textContent = "Shahar nomini kiriting va natijani oling.";
  weatherTemp.textContent = "--°";
  weatherHumidity.textContent = "--%";
  weatherWind.textContent = "-- m/s";
  list.innerHTML = "";
}

async function getWeather(e) {
  e.preventDefault();

  weatherCard.innerHTML = "";
  list.innerHTML = "";

  const inputValue = searchInput.value.trim();
  if (!inputValue) {
    showMessage("Iltimos, shahar nomini kiriting.", "error");
    return;
  }

  try {
    const res = await fetch(`https://api.openweathermap.org/data/2.5/weather?q=${encodeURIComponent(inputValue)}&appid=${API_KEY}&units=metric`);
    const data = await res.json();

    if (!res.ok) {
      showMessage(`Shahar topilmadi: ${inputValue}`, "error");
      return;
    }

    weatherCity.textContent = `${data.name}, ${data.sys.country}`;
    weatherDescription.textContent = data.weather[0].description;
    weatherTemp.textContent = `${Math.round(data.main.temp)}°`;
    weatherHumidity.textContent = `${data.main.humidity}%`;
    weatherWind.textContent = `${Math.round(data.wind.speed)} m/s`;

    weatherCard.innerHTML = `
      <div class="rounded-[28px] bg-slate-950/70 p-5 shadow-sm shadow-slate-950/20">
        <div class="flex items-center justify-between gap-4">
          <div>
            <p class="text-sm uppercase tracking-[0.32em] text-slate-500">Hozirgi ob-havo</p>
            <p class="mt-2 text-lg font-semibold text-white">${data.weather[0].main}</p>
          </div>
          <div class="flex h-16 w-16 items-center justify-center rounded-3xl bg-violet-500/15 text-3xl">
            ${getWeatherIcon(data.weather[0].icon)}
          </div>
        </div>
        <div class="mt-6 grid gap-4 sm:grid-cols-2">
          <div class="rounded-3xl bg-white/5 p-4 text-sm text-slate-300">
            <p class="text-xs uppercase tracking-[0.3em] text-slate-500">Baland/ past</p>
            <p class="mt-2 text-lg text-white">${Math.round(data.main.temp_max)}° / ${Math.round(data.main.temp_min)}°</p>
          </div>
          <div class="rounded-3xl bg-white/5 p-4 text-sm text-slate-300">
            <p class="text-xs uppercase tracking-[0.3em] text-slate-500">Bosim</p>
            <p class="mt-2 text-lg text-white">${data.main.pressure} hPa</p>
          </div>
        </div>
      </div>
    `;

    list.innerHTML = `
      <li class="rounded-[28px] border border-white/10 bg-slate-950/70 p-5 text-slate-300 shadow-sm shadow-slate-950/20">
        <p class="text-xs uppercase tracking-[0.3em] text-slate-500">His qilinishi</p>
        <p class="mt-2 text-lg text-white">${Math.round(data.main.feels_like)}°</p>
      </li>
      <li class="rounded-[28px] border border-white/10 bg-slate-950/70 p-5 text-slate-300 shadow-sm shadow-slate-950/20">
        <p class="text-xs uppercase tracking-[0.3em] text-slate-500">Namlik</p>
        <p class="mt-2 text-lg text-white">${data.main.humidity}%</p>
      </li>
      <li class="rounded-[28px] border border-white/10 bg-slate-950/70 p-5 text-slate-300 shadow-sm shadow-slate-950/20">
        <p class="text-xs uppercase tracking-[0.3em] text-slate-500">Shamol</p>
        <p class="mt-2 text-lg text-white">${Math.round(data.wind.speed)} m/s</p>
      </li>
      <li class="rounded-[28px] border border-white/10 bg-slate-950/70 p-5 text-slate-300 shadow-sm shadow-slate-950/20">
        <p class="text-xs uppercase tracking-[0.3em] text-slate-500">Atmosfera</p>
        <p class="mt-2 text-lg text-white">${data.main.pressure} hPa</p>
      </li>
    `;
  } catch (error) {
    showMessage(`Xato: ${error.message}`, "error");
    console.log("Error:", error);
  }
}

weatherForm.addEventListener("submit", getWeather);
