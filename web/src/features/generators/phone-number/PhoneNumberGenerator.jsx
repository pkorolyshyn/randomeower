"use client";

import { InputNumber, Select } from "antd";
import { useState } from "react";
import isoCountries from "./data/isoCountries.json";
import {
  GeneratorWorkspace,
  GeneratorControlsGrid,
  GeneratorField,
  GeneratorAction,
  GeneratorButton,
} from "@/features/generators/components";
import { filterSelectByLabel } from "@/shared/utils/selectOptionHelpers";
import {
  DEFAULT_PHONE_COUNTRY,
  DEFAULT_PHONE_COUNTRY_NAME,
  DEFAULT_PHONE_NUMBER_COUNT,
  generateRandomPhoneNumbers,
} from "./phoneNumber.utils";
import PhoneNumberResults from "./PhoneNumberResults";
import useClipboard from "@/shared/hooks/useClipboard";

export default function PhoneNumberGenerator({
  generator,
  initialNumbers,
  initialCountryName = DEFAULT_PHONE_COUNTRY_NAME,
}) {
  const [generatedNumbers, setGeneratedNumbers] = useState(initialNumbers);
  const [country, setCountry] = useState(DEFAULT_PHONE_COUNTRY);
  const [selectedCountryName, setSelectedCountryName] = useState(
    DEFAULT_PHONE_COUNTRY_NAME,
  );
  const [countryName, setCountryName] = useState(initialCountryName);
  const {
    copiedValues: copiedIndexes,
    clear: clearCopiedNumbers,
    copy,
  } = useClipboard({ multiple: true });
  const [phoneNumbersToGenerate, setPhoneNumbersToGenerate] = useState(
    DEFAULT_PHONE_NUMBER_COUNT,
  );

  const updatePhoneNumbers = ({
    nextCountry = country,
    nextCountryName = selectedCountryName,
    nextCount = phoneNumbersToGenerate,
  } = {}) => {
    clearCopiedNumbers();
    setGeneratedNumbers(
      generateRandomPhoneNumbers({
        country: nextCountry,
        count: nextCount,
      }),
    );
    setCountryName(nextCountryName);
  };

  const handleCountrySelection = ({ value, label }) => {
    setCountry(value);
    setSelectedCountryName(label);
    updatePhoneNumbers({
      nextCountry: value,
      nextCountryName: label,
    });
  };

  const handlePhoneNumbersToGenerateSelection = (value) => {
    const nextCount = value || DEFAULT_PHONE_NUMBER_COUNT;

    setPhoneNumbersToGenerate(nextCount);
    updatePhoneNumbers({
      nextCount,
    });
  };

  const handleGenerateRandomPhoneNumbersClick = () => {
    updatePhoneNumbers();
  };

  const handleCopyClick = (number, index) => {
    copy(number, index);
  };

  return (
    <>
      <GeneratorWorkspace
        title={generator.title}
        description={generator.description}
        panel={{
          title: "Choose phone number filters",
          description:
            "Select a country and how many phone numbers to generate.",
        }}
      >
        <GeneratorControlsGrid>
          <GeneratorField label="Country" htmlFor="countryInput">
            <Select
              defaultValue={DEFAULT_PHONE_COUNTRY}
              labelInValue
              showSearch
              className="!w-full"
              optionFilterProp="children"
              filterOption={filterSelectByLabel}
              options={isoCountries}
              onChange={handleCountrySelection}
              id="countryInput"
            />
          </GeneratorField>

          <GeneratorField
            label="Phone numbers to generate"
            htmlFor="numberInput"
          >
            <InputNumber
              min={1}
              max={50}
              defaultValue={DEFAULT_PHONE_NUMBER_COUNT}
              onChange={handlePhoneNumbersToGenerateSelection}
              className="!w-full"
              id="numberInput"
            />
          </GeneratorField>
        </GeneratorControlsGrid>

        <GeneratorAction>
          <GeneratorButton
            onClick={handleGenerateRandomPhoneNumbersClick}
            generatorId={generator.id}
          >
            Get random phone numbers
          </GeneratorButton>
        </GeneratorAction>
      </GeneratorWorkspace>

      <PhoneNumberResults
        numbers={generatedNumbers}
        countryName={countryName}
        copiedIndexes={copiedIndexes}
        onCopy={handleCopyClick}
      />
    </>
  );
}
