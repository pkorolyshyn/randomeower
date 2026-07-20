import {
  faBellConcierge,
  faCircle,
  faCouch,
  faUtensils,
  faWallet,
} from "@fortawesome/free-solid-svg-icons";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { Rate } from "antd";
import { formatNumber } from "@/shared/utils/displayFormatters";

const SUBRATING_ICONS = Object.freeze({
  rate_food: faUtensils,
  rate_service: faBellConcierge,
  rate_value: faWallet,
  rate_atmosphere: faCouch,
});

function RatingIcon() {
  return <FontAwesomeIcon icon={faCircle} />;
}

export function RestaurantRating({ restaurantData, className }) {
  const reviewLabel = `${formatNumber(restaurantData.reviewCount)} reviews`;

  return (
    <>
      <Rate
        allowHalf
        disabled
        value={Number.parseFloat(restaurantData.rating)}
        character={RatingIcon}
        className={className}
        style={{ color: "#00aa6c" }}
      />
      <div>
        {restaurantData.reviewsUrl ? (
          <a
            href={`${restaurantData.reviewsUrl}#REVIEWS`}
            target="_blank"
            rel="noopener noreferrer"
            className="border-b border-gray-300 font-bold no-underline duration-300 hover:border-gray-500"
          >
            {reviewLabel}
          </a>
        ) : (
          <span className="font-bold">{reviewLabel}</span>
        )}
      </div>
    </>
  );
}

export function RestaurantSubratings({ subratings }) {
  return subratings.map((rating) => {
    const icon = SUBRATING_ICONS[rating.name];

    return (
      <div key={rating.name} className="mb-2.5">
        {icon ? (
          <FontAwesomeIcon
            className="relative -top-0.5 mr-1 inline-block w-6 align-middle text-sm"
            icon={icon}
          />
        ) : null}

        <div className="inline">{rating.localized_name}</div>

        <Rate
          disabled
          value={Number.parseFloat(rating.value)}
          allowHalf
          character={RatingIcon}
          className="float-right text-sm lg:text-base"
          style={{ color: "#00aa6c" }}
        />
      </div>
    );
  });
}
