import clsx from "clsx";

export default function GeneratorControlsGrid({
  children,
  columns = 2,
  className,
}) {
  return (
    <div
      className={clsx(
        "grid gap-y-8",
        columns === 2
          ? "gap-x-20 md:grid-cols-[minmax(0,1fr)_minmax(0,1fr)]"
          : "grid-cols-1",
        className,
      )}
    >
      {children}
    </div>
  );
}
