export function getCuisines(cuisines = [], count) {
  return [...cuisines]
    .sort((first, second) => first.key - second.key)
    .slice(0, count)
    .map((cuisine) => cuisine.localized_name)
    .join(", ");
}

export function convertWeeklyHours(restaurantData) {
  if (!restaurantData?.weeklyHours?.length) {
    return [];
  }

  if (!restaurantData.timezone?.includes("America")) {
    return restaurantData.weeklyHours.map((item) => {
      const [days, time] = item.split(": ");
      return { days, time };
    });
  }

  return restaurantData.weeklyHours.map((item) => {
    const [days, times] = item.split(": ");

    if (times === "Closed") {
      return { days, time: "Closed" };
    }

    const time = times
      .split(", ")
      .map((timeRange) =>
        timeRange
          .split(" - ")
          .map((value) => {
            let [hour, minute] = value
              .split(":")
              .map((part) => Number.parseInt(part, 10));
            const period = hour >= 12 ? "PM" : "AM";
            hour = hour % 12 || 12;
            minute = Number.isNaN(minute) ? 0 : minute;
            return `${hour}:${String(minute).padStart(2, "0")} ${period}`;
          })
          .join(" - "),
      )
      .join(", ");

    return { days, time };
  });
}
