"use client";

import { SingleValueGenerator } from "@/features/generators/components";
import { generateRandomJobTitle } from "./jobTitle.utils";

export default function JobTitleGenerator({ generator, initialJobTitle }) {
  return (
    <SingleValueGenerator
      initialValue={initialJobTitle}
      generateValue={generateRandomJobTitle}
      title={generator.title}
      description={generator.description}
      panelTitle="Generate a job title"
      panelDescription="Click once to get a new job title."
      buttonLabel="Get a random job title"
      resultClassName="mb-8 text-center"
      generatorId={generator.id}
    />
  );
}
