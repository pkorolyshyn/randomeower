"use client";

import { Slider, Checkbox } from "antd";
import { useState } from "react";
import {
  GeneratorWorkspace,
  GeneratorField,
  GeneratorSliderFrame,
  GeneratorOutputBox,
  GeneratorAction,
  GeneratorButton,
} from "@/features/generators/components";
import useClipboard from "@/shared/hooks/useClipboard";
import {
  DEFAULT_PASSWORD_CONFIG,
  PASSWORD_LENGTH_MARKS,
  countEnabledCharacterTypes,
  generateRandomPassword,
} from "./password.utils";

const CHARACTER_OPTIONS = [
  { key: "upper", label: "ABC" },
  { key: "lower", label: "abc" },
  { key: "numbers", label: "123" },
  { key: "special", label: "#$&" },
];

export default function PasswordGenerator({ generator, initialPassword }) {
  const [config, setConfig] = useState(DEFAULT_PASSWORD_CONFIG);
  const [password, setPassword] = useState(initialPassword);
  const { copiedValue, copy } = useClipboard();

  const updatePassword = (nextConfig = config) => {
    setPassword(generateRandomPassword(nextConfig));
  };

  const handleLengthSelect = (length) => {
    const nextConfig = {
      ...config,
      length,
    };

    setConfig(nextConfig);
    updatePassword(nextConfig);
  };

  const handleCharacterTypeChange = (key, checked) => {
    const nextConfig = {
      ...config,
      [key]: checked,
    };

    if (!checked && countEnabledCharacterTypes(config) <= 1) {
      return;
    }

    setConfig(nextConfig);
    updatePassword(nextConfig);
  };

  const handleGeneratePassword = () => {
    updatePassword();
  };

  return (
    <GeneratorWorkspace
      title={generator.title}
      description={generator.description}
      panel={{
        title: "Choose password rules",
        description: "Set the password length and character types.",
      }}
    >
      <div className="mx-auto max-w-2xl space-y-8">
        <GeneratorField label="Password length">
          <GeneratorSliderFrame>
            <Slider
              marks={PASSWORD_LENGTH_MARKS}
              max={50}
              min={1}
              value={config.length}
              onChange={handleLengthSelect}
              ariaLabelForHandle="Password length"
              className="!mx-0"
            />
          </GeneratorSliderFrame>
        </GeneratorField>

        <div>
          <div className="mb-5 text-sm font-bold text-black">
            Characters used
          </div>

          <div className="grid grid-cols-2 gap-x-10 gap-y-5 md:grid-cols-4">
            {CHARACTER_OPTIONS.map(({ key, label }) => (
              <Checkbox
                key={key}
                checked={config[key]}
                onChange={(event) =>
                  handleCharacterTypeChange(key, event.target.checked)
                }
              >
                <b className="md:text-lg">{label}</b>
              </Checkbox>
            ))}
          </div>
        </div>
      </div>

      <div className="mx-auto mt-8 max-w-xl">
        <GeneratorOutputBox
          copyValue={password}
          copiedValue={copiedValue}
          onCopy={copy}
          contentClassName="text-left font-medium"
          generatorId={generator.id}
        >
          {password}
        </GeneratorOutputBox>
      </div>

      <GeneratorAction>
        <GeneratorButton
          onClick={handleGeneratePassword}
          generatorId={generator.id}
        >
          Get a random password
        </GeneratorButton>
      </GeneratorAction>
    </GeneratorWorkspace>
  );
}
