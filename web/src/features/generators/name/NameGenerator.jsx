"use client";

import { Select, Checkbox } from "antd";
import { useState } from "react";
import {
  GeneratorWorkspace,
  GeneratorControlsGrid,
  GeneratorField,
  GeneratorResultPanel,
  GeneratorAction,
  GeneratorButton,
} from "@/features/generators/components";
import {
  DEFAULT_HAS_SURNAME,
  DEFAULT_NAME_COUNTRY,
  DEFAULT_NAME_GENDER,
  generateRandomName,
  nameCountries,
  nameGenders,
} from "./name.utils";

export default function NameGenerator({ generator, initialName }) {
  const [country, setCountry] = useState(DEFAULT_NAME_COUNTRY);
  const [gender, setGender] = useState(DEFAULT_NAME_GENDER);
  const [hasSurname, setHasSurname] = useState(DEFAULT_HAS_SURNAME);
  const [name, setName] = useState(initialName);

  const updateName = ({
    nextCountry = country,
    nextGender = gender,
    nextHasSurname = hasSurname,
  } = {}) => {
    setName(
      generateRandomName({
        country: nextCountry,
        gender: nextGender,
        hasSurname: nextHasSurname,
      }),
    );
  };

  const handleCountrySelection = (option) => {
    const nextCountry = option.value;

    setCountry(nextCountry);
    updateName({ nextCountry });
  };

  const handleGenderSelection = (option) => {
    const nextGender = option.value;

    setGender(nextGender);
    updateName({ nextGender });
  };

  const handleHasSurnameCheck = (event) => {
    const nextHasSurname = event.target.checked;

    setHasSurname(nextHasSurname);
    updateName({ nextHasSurname });
  };

  const handleGenerateRandomNameClick = () => {
    updateName();
  };

  return (
    <GeneratorWorkspace
      title={generator.title}
      description={generator.description}
      panel={{
        title: "Choose name filters",
        description:
          "Select country, gender, and whether to include a surname.",
      }}
    >
      <>
        <GeneratorControlsGrid>
          <GeneratorField label="Country" htmlFor="countryInput">
            <Select
              labelInValue
              className="!w-full"
              options={nameCountries}
              onChange={handleCountrySelection}
              defaultValue={nameCountries[0]}
              id="countryInput"
            />
          </GeneratorField>

          <GeneratorField label="Gender" htmlFor="genderInput">
            <Select
              labelInValue
              className="!w-full"
              optionFilterProp="children"
              options={nameGenders}
              onChange={handleGenderSelection}
              defaultValue={nameGenders[0]}
              id="genderInput"
            />
          </GeneratorField>
        </GeneratorControlsGrid>

        <div className="mt-7 flex justify-center">
          <Checkbox checked={hasSurname} onChange={handleHasSurnameCheck}>
            <span className="font-semibold">Include surname</span>
          </Checkbox>
        </div>
      </>

      <GeneratorResultPanel className="mt-8 text-center">
        <div
          data-testid={`${generator.id}-result-value`}
          className="min-h-10 text-3xl font-bold tracking-tight text-black"
        >
          {name}
        </div>
      </GeneratorResultPanel>

      <GeneratorAction>
        <GeneratorButton
          onClick={handleGenerateRandomNameClick}
          generatorId={generator.id}
        >
          Get a random name
        </GeneratorButton>
      </GeneratorAction>
    </GeneratorWorkspace>
  );
}
