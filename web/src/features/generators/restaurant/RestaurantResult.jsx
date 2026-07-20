import Image from "next/image";
import { Image as AntdImage } from "antd";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import {
  faLocationDot,
  faPhone,
  faLaptop,
} from "@fortawesome/free-solid-svg-icons";
import clsx from "clsx";
import styles from "./restaurantResult.module.css";
import { createGoogleMapsSearchUrl } from "@/shared/utils/externalUrls";
import {
  RestaurantRating,
  RestaurantSubratings,
} from "./result/RestaurantRatings";
import RestaurantHours from "./result/RestaurantHours";
import RestaurantDetails from "./result/RestaurantDetails";
import RestaurantMobileContactActions from "./result/RestaurantMobileContactActions";
import { getCuisines } from "./result/restaurantResult.utils";

function RestaurantRanking({ rankingSummary }) {
  const firstSpaceIndex = rankingSummary?.indexOf(" ");
  const currentRestaurantPlace = rankingSummary?.substring(0, firstSpaceIndex);
  const totalCityRestaurants = rankingSummary?.substring(firstSpaceIndex + 1);

  if (!rankingSummary) {
    return null;
  }

  return (
    <>
      <b>{currentRestaurantPlace}</b>&nbsp;{totalCityRestaurants}
    </>
  );
}

function RestaurantPhotos({ restaurantPhotos }) {
  if (restaurantPhotos?.length) {
    return (
      <AntdImage.PreviewGroup>
        {restaurantPhotos.map((photo, index) => (
          <div
            key={photo.id || photo?.images?.original?.url || index}
            className={clsx({
              "col-[span_2] row-[span_2]": index < 2,
            })}
          >
            <AntdImage
              src={photo?.images?.original?.url || photo?.images?.large?.url}
              alt="Restaurant photo"
            />
          </div>
        ))}
      </AntdImage.PreviewGroup>
    );
  }

  return (
    <>
      <div className="col-[span_2] row-[span_2]">
        <AntdImage
          src="/restaurant-image-placeholder.jpg"
          alt="No restaurant image found"
        />
      </div>
      <div className="col-[span_2] row-[span_2]">
        <AntdImage
          src="/restaurant-image-placeholder.jpg"
          alt="No restaurant image found"
        />
      </div>
      <div>
        <AntdImage
          src="/restaurant-image-placeholder.jpg"
          alt="No restaurant image found"
        />
      </div>
      <div>
        <AntdImage
          src="/restaurant-image-placeholder.jpg"
          alt="No restaurant image found"
        />
      </div>
    </>
  );
}

export default function RestaurantResult({ restaurantData, restaurantPhotos }) {
  const hasLongAddress = restaurantData.address.length > 100;
  const mapUrl = createGoogleMapsSearchUrl(
    restaurantData.name,
    restaurantData.address,
  );

  return (
    <div className="px-0 pb-0 pt-2.5 lg:px-32 lg:py-8">
      <div className="grid gap-y-0 pb-1.5 pt-0 lg:gap-y-1.5 lg:p-0">
        <div className="inline-flex flex-col items-baseline lg:flex-row">
          <div
            data-testid="restaurant-result-title"
            className="mt-0.5 inline-flex items-baseline py-0.5 pl-2 pr-3 text-2xl font-semibold lg:pl-0 lg:text-4xl"
          >
            {restaurantData.name}
          </div>
        </div>

        <div className="inline-flex flex-col items-baseline lg:flex-row">
          <div className="mt-0.5 inline-flex items-baseline border-r-0 border-gray-300 py-0.5 pl-2 pr-2 lg:border-r lg:pl-0">
            <RestaurantRating
              restaurantData={restaurantData}
              className="mr-1 text-sm lg:text-base"
            />
          </div>

          <div
            className={clsx(
              "mt-0.5 inline-flex items-baseline border-r-0 border-gray-300 py-0.5 pl-2 pr-2 lg:border-r",
              { "!hidden": !restaurantData?.rankingSummary },
            )}
          >
            <RestaurantRanking rankingSummary={restaurantData.rankingSummary} />
          </div>

          <div className="mt-0.5 inline-flex items-baseline py-0.5 pl-2 pr-2">
            {restaurantData.priceLevel}{" "}
            {restaurantData.cuisine.length
              ? `, ${getCuisines(restaurantData.cuisine, 3)}`
              : ""}
          </div>
        </div>

        <div className="inline-flex flex-col items-baseline lg:flex-row">
          <div className="mt-0.5 hidden items-baseline border-r border-gray-300 py-0.5 pr-2 lg:inline-flex">
            <FontAwesomeIcon
              className="relative top-0.5 mr-1 text-[15px]"
              icon={faLocationDot}
            />

            <div>
              <a
                href={mapUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="border-b border-gray-300 no-underline duration-300 hover:border-gray-500"
              >
                {restaurantData.address}
              </a>
            </div>
          </div>

          <div className="mt-0.5 hidden items-baseline border-r border-gray-300 py-0.5 pl-2 pr-2 lg:inline-flex">
            <FontAwesomeIcon
              className="relative top-0.5 mr-1 text-sm"
              icon={faPhone}
            />

            <div>
              <a
                href={`tel:${restaurantData.phone}`}
                className="border-b border-gray-300 no-underline duration-300 hover:border-gray-500"
              >
                {restaurantData.phone}
              </a>
            </div>
          </div>

          <div
            className={clsx(
              "mt-0.5 hidden items-baseline border-r border-gray-300 py-0.5 pr-2 lg:inline-flex",
              { "pl-2": !hasLongAddress },
            )}
          >
            <FontAwesomeIcon
              className="relative top-0.5 mr-1 text-sm"
              icon={faLaptop}
            />

            <div>
              <a
                href={restaurantData.websiteUrl}
                className="border-b border-gray-300 no-underline duration-300 hover:border-gray-500"
                target="_blank"
                rel="noopener noreferrer"
              >
                Website
              </a>
            </div>
          </div>

          {!hasLongAddress ? (
            <RestaurantHours restaurantData={restaurantData} />
          ) : null}
        </div>

        {hasLongAddress ? (
          <div className="mt-0.5 inline-flex items-baseline py-0.5 pr-2">
            <RestaurantHours restaurantData={restaurantData} />
          </div>
        ) : null}
      </div>

      <div
        className={clsx(
          styles.restaurantPhotos,
          "m-0 grid w-full grid-cols-[1fr_1fr_1fr_1fr_1fr] gap-[3px] lg:mx-auto lg:my-5",
        )}
      >
        <RestaurantPhotos restaurantPhotos={restaurantPhotos} />
      </div>

      <RestaurantMobileContactActions restaurantData={restaurantData} />

      <div className="m-0 flex flex-col items-center justify-center gap-5 lg:mx-4 lg:mb-4 lg:mt-0 lg:flex-row lg:items-stretch lg:gap-0">
        <div className="mx-2.5 my-0 box-border w-full flex-none border border-gray-300 bg-white p-6 lg:w-2/6">
          <div className="mb-3.5 text-base font-bold lg:text-lg">
            Ratings and reviews
          </div>

          <div className="mb-3 inline-flex items-baseline">
            <div className="mr-2 text-xl font-bold md:text-2xl">
              {restaurantData.rating}
            </div>

            <RestaurantRating
              restaurantData={restaurantData}
              className="mr-2 text-[17px] lg:text-xl"
            />
          </div>

          <div>
            <RestaurantRanking rankingSummary={restaurantData.rankingSummary} />
          </div>

          <div className="my-10 rounded-40 border-b border-gray-300" />

          <div>
            <div className="mb-3 text-base font-bold">RATINGS</div>

            {restaurantData.subratings.length ? (
              <RestaurantSubratings subratings={restaurantData.subratings} />
            ) : (
              <div className="text-base">
                {`There aren't enough food, service, value or atmosphere ratings for ${restaurantData.name} to display detailed ratings.`}
              </div>
            )}
          </div>
        </div>

        <div className="mx-2.5 my-0 box-border w-full flex-none border border-gray-300 bg-white p-6 lg:w-2/6">
          <div className="mb-3.5 text-base font-bold lg:text-lg">Details</div>
          <RestaurantDetails restaurantData={restaurantData} />
        </div>

        <div className="mx-2.5 my-0 box-border w-full flex-none border border-gray-300 bg-white p-6 lg:w-2/6">
          <div className="mb-3.5 text-base font-bold lg:text-lg">
            Location and contact
          </div>

          <a
            className="relative mb-3.5 inline-block"
            target="_blank"
            rel="noopener noreferrer"
            href={mapUrl}
          >
            <Image
              src="/restaurant-map-preview.jpg"
              width={490}
              height={245}
              alt="Google Maps preview"
            />

            <div className="absolute bottom-0 left-0 right-0 top-0 duration-500 hover:bg-stone-800 hover:bg-opacity-50" />
          </a>

          <div className="mb-3.5">
            <FontAwesomeIcon
              className="relative -top-0.5 mr-1 inline-block w-6 align-middle text-[15px]"
              icon={faLocationDot}
            />

            <a
              href={mapUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="border-b border-gray-300 no-underline duration-300 hover:border-gray-500"
            >
              {restaurantData.address}
            </a>
          </div>

          <div className="mb-3.5">
            <FontAwesomeIcon
              className="relative -top-0.5 mr-1 inline-block w-6 align-middle text-sm"
              icon={faLaptop}
            />

            <a
              href={restaurantData.websiteUrl}
              className="border-b border-gray-300 no-underline duration-300 hover:border-gray-500"
              target="_blank"
              rel="noopener noreferrer"
            >
              Website
            </a>
          </div>

          <div>
            <FontAwesomeIcon
              className="relative -top-0.5 mr-1 inline-block w-6 align-middle text-sm"
              icon={faPhone}
            />

            <a
              href={`tel:${restaurantData.phone}`}
              className="border-b border-gray-300 no-underline duration-300 hover:border-gray-500"
            >
              {restaurantData.phone}
            </a>
          </div>
        </div>
      </div>
    </div>
  );
}
