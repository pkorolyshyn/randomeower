import clsx from "clsx";
import GeneratorCopyButton from "./GeneratorCopyButton";

export default function GeneratorOutputBox({
  children,
  copyValue,
  copiedValue,
  onCopy,
  className,
  contentClassName,
  generatorId,
}) {
  const hasCopyValue = copyValue !== null && copyValue !== undefined;

  return (
    <div
      className={clsx(
        "flex min-h-[70px] items-center rounded-2xl border border-slate-200 bg-white px-5 py-4 shadow-sm md:rounded-3xl md:px-6",
        className,
      )}
    >
      <div
        data-testid={generatorId ? `${generatorId}-result-value` : undefined}
        className={clsx(
          "min-w-0 flex-1 truncate text-center text-xl font-bold tracking-tight text-black md:text-2xl",
          contentClassName,
        )}
        title={typeof children === "string" ? children : undefined}
      >
        {children || <span className="invisible">Generated value</span>}
      </div>

      {hasCopyValue ? (
        <GeneratorCopyButton
          isCopied={copiedValue === copyValue}
          onClick={() => onCopy(copyValue)}
        />
      ) : null}
    </div>
  );
}
