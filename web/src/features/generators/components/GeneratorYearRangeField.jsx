import { DatePicker } from "antd";
import GeneratorField from "./GeneratorField";

const { RangePicker } = DatePicker;

export default function GeneratorYearRangeField({
  id,
  label = "Release Date",
  className,
  ...pickerProps
}) {
  return (
    <GeneratorField label={label} htmlFor={id} className={className}>
      <RangePicker
        className="!w-full"
        placeholder={["from", "to"]}
        picker="year"
        allowEmpty={[true, true]}
        inputReadOnly
        id={id}
        {...pickerProps}
      />
    </GeneratorField>
  );
}
