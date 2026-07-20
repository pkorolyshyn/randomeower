import clsx from "clsx";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faCopy, faCheck } from "@fortawesome/free-solid-svg-icons";

export default function GeneratorCopyButton({ isCopied, onClick, className }) {
  return (
    <button
      type="button"
      onClick={onClick}
      className={clsx(
        "ml-3 inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-full border border-slate-200 bg-white text-slate-700 transition duration-200 hover:border-orange-300 hover:text-orange-500",
        className,
      )}
      aria-label={isCopied ? "Copied" : "Copy"}
    >
      <FontAwesomeIcon
        icon={isCopied ? faCheck : faCopy}
        className="text-sm"
        style={{ width: "1em", height: "1em" }}
      />
    </button>
  );
}
