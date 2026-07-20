"use client";

import { InputNumber, Select } from "antd";
import { UserOutlined } from "@ant-design/icons";
import { useState } from "react";
import countries from "./data/countries.json";
import {
  GeneratorWorkspace,
  GeneratorControlsGrid,
  GeneratorField,
  GeneratorAction,
  GeneratorButton,
  GeneratorEmptyState,
} from "@/features/generators/components";
import { filterSelectByLabel } from "@/shared/utils/selectOptionHelpers";
import { getRandomArrayItem } from "@/shared/utils/randomSelection";
import CountryResult from "./CountryResult";

const continentOptions = [
  { value: "Africa", label: "Africa" },
  { value: "Asia", label: "Asia" },
  { value: "Europe", label: "Europe" },
  { value: "North America", label: "North America" },
  { value: "Oceania", label: "Oceania" },
  { value: "South America", label: "South America" },
];

export default function CountryGenerator({ generator }) {
  const [country, setCountry] = useState(null);
  const [selectedContinents, setSelectedContinents] = useState(null);
  const [minimumPopulation, setMinimumPopulation] = useState(0);
  const [isNothingFound, setIsNothingFound] = useState(false);

  const handleContinentSelection = (selectedOptions) => {
    const continentValues =
      selectedOptions.length > 0
        ? selectedOptions.map((continent) => continent.value)
        : null;

    setSelectedContinents(continentValues);
  };

  const handlePopulationEnter = (value) => {
    setMinimumPopulation(value || 0);
  };

  const handleGenerateRandomCountryClick = () => {
    setIsNothingFound(false);

    const filteredCountries = countries.filter((countryItem) => {
      const matchesContinent =
        !selectedContinents ||
        selectedContinents.some((continent) =>
          countryItem.continents.includes(continent),
        );

      const matchesPopulation =
        !minimumPopulation || countryItem.population >= minimumPopulation;

      return matchesContinent && matchesPopulation;
    });

    const randomCountry = getRandomArrayItem(filteredCountries);

    if (randomCountry) {
      setCountry(randomCountry);
    } else {
      setCountry(null);
      setIsNothingFound(true);
    }
  };

  return (
    <>
      <GeneratorWorkspace
        title={generator.title}
        description={generator.description}
        hero={{ backgroundImage: "/country-generator-background.webp" }}
        panel={{
          title: "Choose country filters",
          description:
            "Choose a continent or minimum population to narrow the country results.",
        }}
      >
        <GeneratorControlsGrid>
          <GeneratorField label="Continents" htmlFor="continentInput">
            <Select
              mode="multiple"
              labelInValue
              popupMatchSelectWidth={false}
              allowClear
              className="!w-full"
              maxTagCount={2}
              maxTagTextLength={6}
              placeholder="Select continents..."
              optionFilterProp="children"
              filterOption={filterSelectByLabel}
              options={continentOptions}
              onChange={handleContinentSelection}
              id="continentInput"
            />
          </GeneratorField>

          <GeneratorField label="Minimum population" htmlFor="numberInput">
            <InputNumber
              prefix={<UserOutlined />}
              min={0}
              max={1500000000}
              defaultValue={0}
              onChange={handlePopulationEnter}
              className="!w-full"
              id="numberInput"
              controls={false}
              formatter={(value) =>
                `${value}`.replace(/\B(?=(\d{3})+(?!\d))/g, ",")
              }
            />
          </GeneratorField>
        </GeneratorControlsGrid>

        <GeneratorAction>
          <GeneratorButton
            onClick={handleGenerateRandomCountryClick}
            generatorId={generator.id}
          >
            Get a random country
          </GeneratorButton>
        </GeneratorAction>
      </GeneratorWorkspace>

      {isNothingFound ? <GeneratorEmptyState /> : null}
      {country ? <CountryResult country={country} /> : null}
    </>
  );
}
