import clsx from "clsx";

export default function GeneratorResultPanel({ children, className }) {
  return (
    <div
      className={clsx(
        "rounded-2xl border border-slate-200 bg-white p-5 shadow-sm md:rounded-3xl md:p-6",
        className,
      )}
    >
      {children}
    </div>
  );
}
