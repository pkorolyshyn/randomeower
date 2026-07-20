import { faCircleInfo, faClock } from "@fortawesome/free-solid-svg-icons";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { Tooltip } from "antd";
import { convertWeeklyHours } from "./restaurantResult.utils";

function RestaurantHoursContent({ restaurantData }) {
  const schedule = convertWeeklyHours(restaurantData);

  if (!schedule.length) {
    return <div>No hours specified by owner</div>;
  }

  return (
    <div>
      <div className="text-base font-semibold">Hours</div>
      <div className="my-2 rounded-40 border-b border-gray-300" />

      {schedule.map(({ days, time }) => (
        <div key={days} className="mb-2.5">
          <div className="mr-12 inline">{days}</div>
          <div className="float-right inline">{time}</div>
        </div>
      ))}
    </div>
  );
}

export default function RestaurantHours({ restaurantData }) {
  return (
    <Tooltip
      title={<RestaurantHoursContent restaurantData={restaurantData} />}
      styles={{
        root: {
          fontSize: "15px",
          maxWidth: "600px",
        },
        body: {
          padding: "10px 20px",
        },
      }}
    >
      <button
        type="button"
        className="ml-2 inline-flex items-baseline py-0.5 pr-2 outline-none focus-visible:ring-2 focus-visible:ring-orange-300/60"
        aria-label="View all opening hours"
      >
        <FontAwesomeIcon
          className="relative top-0.5 mr-1 text-sm"
          icon={faClock}
        />
        <span className="cursor-pointer">See all hours</span>
        <FontAwesomeIcon
          className="relative top-0.5 ml-1 mr-1 text-sm"
          icon={faCircleInfo}
        />
      </button>
    </Tooltip>
  );
}
