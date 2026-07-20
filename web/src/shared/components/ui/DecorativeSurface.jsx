import clsx from "clsx";

export default function DecorativeSurface({ children, className }) {
  return (
    <div
      className={clsx(
        "relative overflow-hidden rounded-[32px] border border-slate-200 bg-white shadow-[0_24px_70px_rgba(15,23,42,0.08)]",
        className,
      )}
    >
      <div
        className="pointer-events-none absolute -right-24 -top-24 h-64 w-64 rounded-full bg-orange-300/20 blur-3xl"
        aria-hidden="true"
      />
      <div
        className="pointer-events-none absolute -bottom-28 -left-20 h-64 w-64 rounded-full bg-orange-200/35 blur-3xl"
        aria-hidden="true"
      />
      {children}
    </div>
  );
}
