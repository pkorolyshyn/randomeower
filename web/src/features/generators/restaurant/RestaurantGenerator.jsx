"use client";

import { Select } from "antd";
import { useRef, useState } from "react";
import {
  findRandomRestaurant,
  searchPhotos,
  getRestaurantDetails,
} from "./restaurant.api";
import countryCities from "./data/country-cities.json";
import {
  GeneratorWorkspace,
  ProviderBadge,
  GeneratorControlsGrid,
  GeneratorField,
  GeneratorAction,
  GeneratorButton,
  GeneratorAsyncState,
} from "@/features/generators/components";
import { filterSelectByLabel } from "@/shared/utils/selectOptionHelpers";
import RestaurantResult from "./RestaurantResult";
import { mapRestaurantResponse } from "./restaurant.mapper";
import useGeneratorRequest from "@/features/generators/hooks/useGeneratorRequest";

const DEFAULT_COUNTRY = "United States";
const DEFAULT_CITY = "New York";

const restaurantCountries = Object.keys(countryCities);

export default function RestaurantGenerator({ generator }) {
  const requestIdRef = useRef(0);
  const [country, setCountry] = useState(DEFAULT_COUNTRY);
  const [selectedCity, setSelectedCity] = useState(DEFAULT_CITY);
  const cities = countryCities[country] || [];

  const [restaurantData, setRestaurantData] = useState(null);
  const [restaurantPhotos, setRestaurantPhotos] = useState(null);

  const { isLoading, isEmpty, isError, markEmpty, run } = useGeneratorRequest();

  const handleCountryChange = (value) => {
    setCountry(value);
    setSelectedCity(countryCities[value][0]);
  };

  const handleGetRestaurantClick = async () => {
    const requestId = requestIdRef.current + 1;
    requestIdRef.current = requestId;

    await run(
      async () => {
        const restaurantInfo = await findRandomRestaurant(
          selectedCity,
          country,
        );

        if (restaurantInfo?.error || !restaurantInfo?.locationId) {
          if (requestId === requestIdRef.current) {
            setRestaurantData(null);
            setRestaurantPhotos(null);
            markEmpty();
          }
          return;
        }

        const restaurantResponse = await getRestaurantDetails(
          restaurantInfo.locationId,
        );

        if (requestId !== requestIdRef.current) {
          return;
        }

        setRestaurantData(mapRestaurantResponse(restaurantResponse));
        setRestaurantPhotos(false);

        searchPhotos(restaurantInfo.locationId)
          .then((response) => {
            if (
              requestId === requestIdRef.current &&
              response?.data?.length > 3
            ) {
              setRestaurantPhotos(response.data.slice(0, 4));
            }
          })
          .catch((error) => {
            console.error("Error fetching restaurant photos:", error);
          });
      },
      {
        onError: (error) => {
          console.error("Error fetching restaurant:", error);
          if (requestId === requestIdRef.current) {
            setRestaurantData(null);
            setRestaurantPhotos(null);
          }
        },
      },
    );
  };

  return (
    <>
      <GeneratorWorkspace
        title={generator.title}
        description={generator.description}
        provider={
          <ProviderBadge
            href="https://www.tripadvisor.com/"
            image="/tripadvisor-logo.png"
            width={150}
            height={32}
            alt="Restaurant data provided by Tripadvisor"
            className="bg-[#005035]/55 hover:bg-[#005035]/75"
          />
        }
        hero={{
          backgroundImage: "/restaurant-generator-background.webp",
          overlayClassName:
            "bg-gradient-to-r from-black via-black/80 to-black/50",
        }}
        panel={{
          title: "Choose a location",
          description: "Select a country and city to find a restaurant nearby.",
        }}
      >
        <GeneratorControlsGrid>
          <GeneratorField label="Country" htmlFor="countryInput">
            <Select
              showSearch
              className="!w-full"
              placeholder="Search to select a country..."
              optionFilterProp="children"
              filterOption={filterSelectByLabel}
              onChange={handleCountryChange}
              options={restaurantCountries.map((countryName) => ({
                label: countryName,
                value: countryName,
              }))}
              id="countryInput"
              value={country}
            />
          </GeneratorField>

          <GeneratorField label="City" htmlFor="cityInput">
            <Select
              showSearch
              className="!w-full"
              placeholder="Search to select a city..."
              optionFilterProp="children"
              value={selectedCity}
              disabled={!cities.length}
              filterOption={filterSelectByLabel}
              onChange={setSelectedCity}
              options={cities.map((city) => ({
                label: city,
                value: city,
              }))}
              id="cityInput"
              virtual={false}
              notFoundContent="No cities found"
            />
          </GeneratorField>
        </GeneratorControlsGrid>

        <GeneratorAction>
          <GeneratorButton
            onClick={handleGetRestaurantClick}
            generatorId={generator.id}
          >
            Get a random restaurant
          </GeneratorButton>
        </GeneratorAction>
      </GeneratorWorkspace>

      <GeneratorAsyncState
        isLoading={isLoading}
        isEmpty={isEmpty}
        isError={isError}
        loadingText="Searching for the best location..."
        errorMessage="We couldn't load a restaurant right now. Please try again."
      >
        {restaurantData ? (
          <RestaurantResult
            restaurantData={restaurantData}
            restaurantPhotos={restaurantPhotos}
          />
        ) : null}
      </GeneratorAsyncState>
    </>
  );
}
