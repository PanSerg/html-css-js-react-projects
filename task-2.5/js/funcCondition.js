function getLocalIcon(condition) {
  const icons = {
    Clear: "sunny.png",
    Clouds: "cloudy.svg",
    Rain: "light-rain.svg",
    Snow: "strong-snow.svg",
    Thunderstorm: "storm.svg",
    CloudsRain: "clouds-rain.svg",
  };
  return `./img/${icons[condition] || "cloudy.svg"}`;
}

export default getLocalIcon;

export function getLocalIcons(condition) {
  const icons = [];

  if (condition.includes("cloud")) {
    icons.push("img/cloudy.svg");
  }
  if (condition.includes("clear")) {
    icons.push("img/sunny.png");
  }
  if (condition.includes("rain")) {
    icons.push("img/clouds-rain.svg");
  }
  if (condition.includes("snow")) {
    icons.push("img/strong-snow.svg");
  }
  if (condition.includes("storm")) {
    icons.push("img/storm.svg");
  }

  return icons;
}
