"use client";

import { ColorPicker } from "antd";
import { useEffect, useMemo, useState } from "react";
import {
  GeneratorWorkspace,
  GeneratorField,
  GeneratorResultPanel,
  GeneratorValueRow,
  GeneratorAction,
  GeneratorButton,
} from "@/features/generators/components";
import useClipboard from "@/shared/hooks/useClipboard";
import {
  DEFAULT_MAX_COLOR,
  DEFAULT_MIN_COLOR,
  generateRandomColorBetween,
  getColorRgbString,
} from "./color.utils";

function renderScrollableColorPanel(panel) {
  return (
    <div
      style={{
        maxHeight: "80vh",
        overflowY: "auto",
        WebkitOverflowScrolling: "touch",
        overscrollBehavior: "contain",
      }}
    >
      {panel}
    </div>
  );
}

function ColorRangeField({
  label,
  htmlFor,
  color,
  format,
  rgbString,
  onColorChange,
  onFormatChange,
  onOpenChange,
}) {
  return (
    <GeneratorField label={label} htmlFor={htmlFor}>
      <div className="flex flex-wrap items-center gap-4">
        <div className="[touch-action:none]">
          <ColorPicker
            id={htmlFor}
            format={format}
            value={color}
            onChange={onColorChange}
            onFormatChange={onFormatChange}
            onOpenChange={onOpenChange}
            virtual={false}
            getPopupContainer={(triggerNode) => triggerNode.parentElement}
            panelRender={renderScrollableColorPanel}
          />
        </div>

        <span className="text-sm font-medium text-slate-700 md:text-base">
          RGB: {rgbString}
        </span>
      </div>
    </GeneratorField>
  );
}

export default function ColorGenerator({ generator }) {
  const [randomColor, setRandomColor] = useState(DEFAULT_MIN_COLOR);
  const [hexColor, setHexColor] = useState("#000000");

  const [minColorRgb, setMinColorRgb] = useState(DEFAULT_MIN_COLOR);
  const [minFormatRgb, setMinFormatRgb] = useState("rgb");

  const [maxColorRgb, setMaxColorRgb] = useState(DEFAULT_MAX_COLOR);
  const [maxFormatRgb, setMaxFormatRgb] = useState("rgb");

  const [isScrollDisabled, setIsScrollDisabled] = useState(false);
  const { copiedValue, copy } = useClipboard();

  const minRgbString = useMemo(
    () => getColorRgbString(minColorRgb),
    [minColorRgb],
  );

  const maxRgbString = useMemo(
    () => getColorRgbString(maxColorRgb),
    [maxColorRgb],
  );

  useEffect(() => {
    const isMobile = window.matchMedia("(max-width: 768px)").matches;

    if (isScrollDisabled && isMobile) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "";
    }

    return () => {
      document.body.style.overflow = "";
    };
  }, [isScrollDisabled]);

  const handleOpenChange = (open) => {
    setIsScrollDisabled(open);
  };

  const handleGetRandomRgbColorClick = () => {
    const generatedColor = generateRandomColorBetween(
      minRgbString,
      maxRgbString,
    );

    setRandomColor(generatedColor.rgb);
    setHexColor(generatedColor.hex);
  };

  return (
    <GeneratorWorkspace
      title={generator.title}
      description={generator.description}
      panel={{
        title: "Choose a color range",
        description:
          "Pick the start and end colors for the random color range.",
      }}
    >
      <div className="grid gap-8 lg:grid-cols-[0.9fr_1.1fr] lg:items-start">
        <div className="space-y-6">
          <ColorRangeField
            label="Color range start"
            htmlFor="colorRangeStartInput"
            color={minColorRgb}
            format={minFormatRgb}
            rgbString={minRgbString}
            onColorChange={setMinColorRgb}
            onFormatChange={setMinFormatRgb}
            onOpenChange={handleOpenChange}
          />

          <ColorRangeField
            label="Color range end"
            htmlFor="colorRangeEndInput"
            color={maxColorRgb}
            format={maxFormatRgb}
            rgbString={maxRgbString}
            onColorChange={setMaxColorRgb}
            onFormatChange={setMaxFormatRgb}
            onOpenChange={handleOpenChange}
          />

          <GeneratorAction className="justify-start">
            <GeneratorButton
              onClick={handleGetRandomRgbColorClick}
              generatorId={generator.id}
            >
              Get a random color
            </GeneratorButton>
          </GeneratorAction>
        </div>

        <GeneratorResultPanel>
          <div
            className="mx-auto mb-5 aspect-square w-full max-w-[240px] rounded-3xl border border-slate-200 shadow-sm"
            style={{ backgroundColor: randomColor }}
          />

          <div className="space-y-3">
            <GeneratorValueRow
              label="RGB"
              value={randomColor}
              copiedValue={copiedValue}
              onCopy={copy}
            />

            <GeneratorValueRow
              label="HEX"
              value={hexColor}
              copiedValue={copiedValue}
              onCopy={copy}
              generatorId={generator.id}
            />
          </div>
        </GeneratorResultPanel>
      </div>
    </GeneratorWorkspace>
  );
}
