import {
  GeneratorResultsSection,
  GeneratorCopyButton,
} from "@/features/generators/components";

export default function PhoneNumberResults({
  numbers,
  countryName,
  copiedIndexes,
  onCopy,
}) {
  if (!numbers?.length) {
    return null;
  }

  return (
    <GeneratorResultsSection title="Phone Numbers">
      <div
        data-testid="phone-number-result-values"
        className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4"
      >
        {numbers.map((number, index) => (
          <div
            key={`${number}-${index}`}
            className="relative rounded-2xl border border-slate-200 bg-white p-5 text-center shadow-custom md:rounded-40"
          >
            <div className="absolute right-5 top-5">
              <GeneratorCopyButton
                isCopied={copiedIndexes.includes(index)}
                onClick={() => onCopy(number, index)}
              />
            </div>

            <div className="flex min-h-[135px] flex-col items-center justify-center px-8">
              <div className="max-w-full truncate text-lg font-bold text-black">
                {number}
              </div>

              <div className="mx-auto my-4 h-px w-full max-w-[160px] bg-gradient-to-r from-transparent via-slate-300 to-transparent" />

              <div className="text-sm font-medium text-slate-600">
                {countryName}
              </div>
            </div>
          </div>
        ))}
      </div>
    </GeneratorResultsSection>
  );
}
