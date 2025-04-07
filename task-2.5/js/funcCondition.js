function getLocalIcon(condition) {
  const icons = {
    Clear: ["sunny.svg"],
    Clouds: "cloudy.svg",
    Rain: "light-rain.svg",
    Snow: "strong-snow.svg",
    Thunderstorm: "storm.svg",
    CloudsRain: "clouds-rain.svg",
  };
  return `./img/${icons[condition] || "cloudy.svg"}`;
}

export default getLocalIcon;
