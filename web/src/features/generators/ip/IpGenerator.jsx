"use client";

import { SingleValueGenerator } from "@/features/generators/components";
import { generateRandomIpv4Address } from "./ip.utils";

export default function IpGenerator({ generator, initialIp }) {
  return (
    <SingleValueGenerator
      initialValue={initialIp}
      generateValue={generateRandomIpv4Address}
      title={generator.title}
      description={generator.description}
      panelTitle="Generate an IPv4 address"
      panelDescription="Click once to create a new random IP address."
      buttonLabel="Get a random IP"
      copyable
      generatorId={generator.id}
    />
  );
}
