export function filterSelectByLabel(input, option) {
  return (option?.label?.toLowerCase() ?? "").includes(input.toLowerCase());
}

export function sortSelectByLabel(optionA, optionB) {
  return (optionA?.label ?? "")
    .toLowerCase()
    .localeCompare((optionB?.label ?? "").toLowerCase());
}
