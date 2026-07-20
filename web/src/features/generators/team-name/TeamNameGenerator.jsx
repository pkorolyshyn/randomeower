"use client";

import { SingleValueGenerator } from "@/features/generators/components";
import { generateRandomTeamName } from "./teamName.utils";

export default function TeamNameGenerator({ generator, initialName }) {
  return (
    <SingleValueGenerator
      initialValue={initialName}
      generateValue={generateRandomTeamName}
      title={generator.title}
      description={generator.description}
      panelTitle="Generate a team name"
      panelDescription="Click once to get a new team name."
      buttonLabel="Get a random team name"
      resultClassName="text-center"
      generatorId={generator.id}
    />
  );
}
