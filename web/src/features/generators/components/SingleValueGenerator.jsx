"use client";

import { useState } from "react";
import useClipboard from "@/shared/hooks/useClipboard";
import GeneratorAction from "./GeneratorAction";
import GeneratorButton from "./GeneratorButton";
import GeneratorWorkspace from "./GeneratorWorkspace";
import GeneratorOutputBox from "./GeneratorOutputBox";
import GeneratorResultPanel from "./GeneratorResultPanel";

export default function SingleValueGenerator({
  initialValue,
  generateValue,
  title,
  description,
  panelTitle,
  panelDescription,
  buttonLabel,
  backgroundImage,
  copyable = false,
  resultClassName,
  outputClassName,
  generatorId,
}) {
  const [value, setValue] = useState(initialValue);
  const { copiedValue, copy } = useClipboard();

  const handleGenerate = () => {
    setValue(generateValue());
  };

  return (
    <GeneratorWorkspace
      title={title}
      description={description}
      hero={{ backgroundImage }}
      panel={{ title: panelTitle, description: panelDescription }}
    >
      <GeneratorResultPanel className={resultClassName}>
        {copyable ? (
          <GeneratorOutputBox
            copyValue={value}
            copiedValue={copiedValue}
            onCopy={copy}
            contentClassName={outputClassName}
            generatorId={generatorId}
          >
            {value}
          </GeneratorOutputBox>
        ) : (
          <div
            data-testid={
              generatorId ? `${generatorId}-result-value` : undefined
            }
            className="min-h-10 text-3xl font-bold tracking-tight text-black"
          >
            {value}
          </div>
        )}
      </GeneratorResultPanel>

      <GeneratorAction>
        <GeneratorButton onClick={handleGenerate} generatorId={generatorId}>
          {buttonLabel}
        </GeneratorButton>
      </GeneratorAction>
    </GeneratorWorkspace>
  );
}
