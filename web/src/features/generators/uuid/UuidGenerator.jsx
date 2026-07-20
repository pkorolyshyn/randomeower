"use client";

import { SingleValueGenerator } from "@/features/generators/components";
import { generateRandomUuid } from "./uuid.utils";

export default function UuidGenerator({ generator, initialUuid }) {
  return (
    <SingleValueGenerator
      initialValue={initialUuid}
      generateValue={generateRandomUuid}
      title={generator.title}
      description={generator.description}
      panelTitle="Generate a UUID v4"
      panelDescription="Click once to create a new UUID."
      buttonLabel="Get a random UUID"
      outputClassName="max-w-full !whitespace-normal break-all text-sm leading-6 md:break-normal md:text-xl md:leading-normal"
      copyable
      generatorId={generator.id}
    />
  );
}
