"use client";

import { ConfigProvider, Image, Spin } from "antd";
import { getCldImageUrl } from "next-cloudinary";
import { useState } from "react";
import {
  GeneratorWorkspace,
  GeneratorResultPanel,
  GeneratorAction,
  GeneratorButton,
} from "@/features/generators/components";
import { getRandomDrawingImageNumber } from "./thingsToDraw.utils";

const getDrawingImageSrc = (imageNumber) =>
  getCldImageUrl({
    src: `drawings/drawing_${imageNumber}`,
    width: 900,
    height: 1200,
  });

export default function ThingsToDrawGenerator({
  generator,
  initialImageNumber,
}) {
  const [imageNumber, setImageNumber] = useState(initialImageNumber);
  const imageSrc = getDrawingImageSrc(imageNumber);

  const handleGetDrawingIdeas = () => {
    setImageNumber(getRandomDrawingImageNumber());
  };

  return (
    <GeneratorWorkspace
      title={generator.title}
      description={generator.description}
      panel={{
        title: "Generate a drawing idea",
        description: "Click once to get a fresh drawing prompt.",
        contentClassName: "max-w-[760px]",
      }}
    >
      <GeneratorResultPanel className="flex flex-col items-center">
        <Image.PreviewGroup>
          <Image
            data-testid="things-to-draw-result-image"
            data-result-src={imageSrc}
            className="rounded-xl !h-[400px] lg:!h-[500px]"
            src={imageSrc}
            alt="Random drawing prompt"
            style={{ objectFit: "contain" }}
            placeholder={
              <ConfigProvider theme={{ token: { colorPrimary: "#313131" } }}>
                <div className="flex h-full w-full items-center justify-center">
                  <Spin size="large" />
                </div>
              </ConfigProvider>
            }
          />
        </Image.PreviewGroup>

        <div className="mt-4 text-center text-sm text-gray-500">
          Images provided by{" "}
          <a
            href="https://shihoriobata.com"
            target="_blank"
            rel="noopener noreferrer"
            className="font-medium text-gray-600 transition-colors hover:text-gray-700 hover:underline"
          >
            shihoriobata.com
          </a>
        </div>
      </GeneratorResultPanel>

      <GeneratorAction>
        <GeneratorButton
          onClick={handleGetDrawingIdeas}
          generatorId={generator.id}
        >
          Get drawing ideas
        </GeneratorButton>
      </GeneratorAction>
    </GeneratorWorkspace>
  );
}
