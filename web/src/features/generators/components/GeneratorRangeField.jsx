import { Slider } from "antd";
import clsx from "clsx";
import GeneratorField from "./GeneratorField";

export default function GeneratorRangeField({
  label,
  marks,
  defaultValue,
  onChange,
  min = 0,
  max = 100,
  controlClassName,
}) {
  return (
    <GeneratorField label={label}>
      <div className={clsx("px-2", controlClassName)}>
        <Slider
          range
          min={min}
          max={max}
          marks={marks}
          defaultValue={defaultValue}
          onChange={onChange}
          className="w-full"
        />
      </div>
    </GeneratorField>
  );
}
