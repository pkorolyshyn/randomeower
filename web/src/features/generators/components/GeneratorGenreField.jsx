import { Select, Tooltip } from "antd";
import { QuestionCircleOutlined } from "@ant-design/icons";
import {
  filterSelectByLabel,
  sortSelectByLabel,
} from "@/shared/utils/selectOptionHelpers";
import GeneratorField from "./GeneratorField";

export default function GeneratorGenreField({ options, onChange, helpText }) {
  return (
    <GeneratorField
      label="Genres"
      htmlFor="genresInput"
      labelAddon={
        <Tooltip
          title={helpText}
          styles={{
            root: {
              fontSize: "15px",
              maxWidth: "340px",
            },
            body: {
              padding: "10px 25px",
              textAlign: "center",
            },
          }}
        >
          <button
            type="button"
            className="ml-2 inline-flex cursor-help text-sm text-slate-500 outline-none focus-visible:ring-2 focus-visible:ring-orange-300/60"
            aria-label="How genre matching works"
          >
            <QuestionCircleOutlined aria-hidden="true" />
          </button>
        </Tooltip>
      }
    >
      <Select
        showSearch
        popupMatchSelectWidth={false}
        maxTagCount={2}
        maxTagTextLength={6}
        mode="multiple"
        allowClear
        className="!w-full"
        placeholder="Select genres..."
        optionFilterProp="children"
        filterOption={filterSelectByLabel}
        filterSort={sortSelectByLabel}
        options={options}
        onChange={onChange}
        id="genresInput"
      />
    </GeneratorField>
  );
}
