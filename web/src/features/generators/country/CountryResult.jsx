"use client";

import clsx from "clsx";
import { CldImage } from "next-cloudinary";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faLocationDot } from "@fortawesome/free-solid-svg-icons";
import { formatNumber } from "@/shared/utils/displayFormatters";

function CountryInfoList({ country }) {
  return (
    <ol className="m-0 flex w-full list-inside list-none p-0">
      <li className="mb-3.5 mr-0 box-border w-3/12 pr-5 text-left">
        <div className="mb-1 text-sm font-medium md:text-lg">Capital</div>
        <div className="text-xs md:text-base">{country.capital}</div>
      </li>

      <li className="mb-3.5 mr-0 box-border w-3/12 pr-5 text-left">
        <div className="mb-1 text-sm font-medium md:text-lg">Population</div>
        <div className="text-xs md:text-base">
          {formatNumber(country.population)}
        </div>
      </li>

      <li className="mb-3.5 mr-0 box-border w-3/12 pr-5 text-left">
        <div className="mb-1 text-sm font-medium md:text-lg">Languages</div>
        <div className="text-xs md:text-base">
          {Object.values(country.languages).join(", ")}
        </div>
      </li>

      <li className="mb-3.5 mr-0 box-border w-3/12 pr-5 text-left">
        <div className="mb-1 text-sm font-medium md:text-lg">Currency</div>

        <div className="text-xs md:text-base">
          {country?.currencies?.none?.name === "No official currency"
            ? "No official currency"
            : Object.keys(country.currencies).map((currencyCode, index) => (
                <span key={currencyCode}>
                  {country.currencies[currencyCode].name} (
                  {country.currencies[currencyCode].symbol})
                  {index < Object.keys(country.currencies).length - 1 ? (
                    <br />
                  ) : null}
                </span>
              ))}
        </div>
      </li>
    </ol>
  );
}

export default function CountryResult({ country }) {
  return (
    <div
      className="border-b border-solid border-b-[#200b4a] bg-cover bg-no-repeat text-white"
      style={{
        backgroundImage: `url("/country-generator-background.webp")`,
      }}
    >
      <div
        className="flex flex-col p-4 md:py-16 lg:px-28"
        style={{
          backgroundImage:
            "linear-gradient(to right, rgb(22 21 21) calc((50vw - 170px) - 340px), rgb(31 24 46 / 84%) 50%, rgb(42 34 58 / 84%) 100%)",
        }}
      >
        <div className="flex">
          <div className="relative h-[120px] w-[120px] shrink-0 sm:h-[180px] sm:w-[180px] md:h-[300px] md:w-[300px]">
            <CldImage
              data-testid="country-result-flag"
              src={`Flag_of_${country.name.replace(/ /g, "-")}`}
              width="300"
              height="300"
              alt={`Flag of ${country.name}`}
              className="rounded-xl object-cover"
              priority
              style={{ width: "100%", height: "100%" }}
            />
          </div>

          <div className="mx-3 my-0 flex min-w-[70%] flex-col flex-wrap items-start justify-center lg:mx-11">
            <div
              data-testid="country-result-name"
              className="text-3xl font-bold md:text-6xl"
            >
              {country.name}
            </div>

            <div
              className={clsx(
                "mx-0 mb-2 mt-2 text-xs font-normal italic opacity-70 md:mt-2 md:text-[17px]",
                {
                  hidden: country.name === country.fullName,
                },
              )}
            >
              {country.fullName}
            </div>

            <div className="mb-2 flex flex-wrap md:mb-0">
              <div className='after:mx-2 after:my-0 after:text-lg after:leading-none after:content-["•"]'>
                {country.continents.join(", ")}
              </div>

              <div className="after:mx-2 after:my-0 after:text-lg after:leading-none">
                {`${formatNumber(country.area)} km²`}
              </div>
            </div>

            <a
              href={country.maps}
              className="my-0 hidden items-center justify-start text-xs font-semibold text-inherit no-underline duration-300 hover:opacity-60 md:my-3 md:flex lg:my-5 lg:text-[17px]"
              target="_blank"
              rel="noopener noreferrer"
            >
              <FontAwesomeIcon icon={faLocationDot} className="mr-1.5" />
              Google Maps
            </a>

            <div className="hidden w-full lg:block">
              <CountryInfoList country={country} />
            </div>
          </div>
        </div>

        <div className="mt-6 block w-full lg:hidden">
          <CountryInfoList country={country} />
        </div>

        <div className="mt-6 flex items-center justify-center md:mt-16">
          <iframe
            data-testid="country-result-map"
            src={country.mapEmbedUrl}
            height="550"
            allowFullScreen
            loading="lazy"
            frameBorder="0"
            title={`Map of ${country.name}`}
            style={{
              border: "none",
              borderRadius: "15px",
              width: "100%",
              opacity: "95%",
            }}
          />
        </div>
      </div>
    </div>
  );
}
