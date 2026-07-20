import clsx from "clsx";
import GeneratorCopyButton from "./GeneratorCopyButton";

export default function GeneratorValueRow({
  label,
  value,
  copiedValue,
  onCopy,
  className,
  generatorId,
}) {
  return (
    <div
      className={clsx(
        "flex items-center justify-between gap-4 rounded-2xl border border-slate-200 bg-white px-4 py-3 text-sm font-medium text-slate-700 md:text-base",
        className,
      )}
    >
      <span
        data-testid={generatorId ? `${generatorId}-result-value` : undefined}
        className="min-w-0 truncate"
      >
        <b className="text-black">{label}: </b>
        {value}
      </span>

      <GeneratorCopyButton
        isCopied={copiedValue === value}
        onClick={() => onCopy(value)}
      />
    </div>
  );
}
