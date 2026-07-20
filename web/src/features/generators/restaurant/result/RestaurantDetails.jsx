import clsx from "clsx";
import { getCuisines } from "./restaurantResult.utils";

export default function RestaurantDetails({ restaurantData }) {
  return (
    <div>
      <div
        className={clsx("mb-2 mt-5 text-base font-bold", {
          "!hidden": !restaurantData.cuisine.length,
        })}
      >
        CUISINES
      </div>
      <div className="text-sm md:text-base">
        {getCuisines(restaurantData.cuisine, 3)}
      </div>

      <div className="mb-2 mt-5 text-base font-bold">CATEGORY</div>
      <div className="text-sm md:text-base">{restaurantData.category}</div>

      <div className="mb-2 mt-5 text-base font-bold">PERFECT FOR</div>
      <div className="text-sm md:text-base">
        {restaurantData.tripTypes.map((type) => type.localized_name).join(", ")}
      </div>
    </div>
  );
}
