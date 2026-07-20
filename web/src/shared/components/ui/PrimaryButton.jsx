import clsx from "clsx";

const primaryButtonClassName = [
  "inline-flex h-[52px] min-w-0 items-center justify-center rounded-full px-9 text-center",
  "bg-gradient-to-r from-brand-start via-brand-middle to-brand-end",
  "text-[16px] font-semibold leading-none tracking-[0.01em] text-white",
  "shadow-[inset_0_1px_0_rgba(255,255,255,0.24),0_8px_18px_rgba(255,127,88,0.14)]",
  "transition-[transform,box-shadow,filter] duration-200 ease-out",
  "hover:-translate-y-[1px] hover:brightness-[1.03] hover:shadow-[inset_0_1px_0_rgba(255,255,255,0.28),0_10px_22px_rgba(255,127,88,0.18)]",
  "active:translate-y-[1px] active:scale-[0.985] active:brightness-[0.98] active:shadow-[inset_0_1px_2px_rgba(120,45,20,0.12),0_5px_12px_rgba(255,127,88,0.14)]",
  "focus:outline-none focus-visible:ring-4 focus-visible:ring-orange-300/25",
  "disabled:pointer-events-none disabled:cursor-not-allowed disabled:opacity-55",
  "motion-reduce:transition-none motion-reduce:hover:translate-y-0 motion-reduce:active:scale-100",
].join(" ");

export default function PrimaryButton({
  as: Component = "button",
  className,
  wide = false,
  type,
  ...props
}) {
  return (
    <Component
      type={Component === "button" ? type || "button" : undefined}
      className={clsx(
        primaryButtonClassName,
        "w-full",
        wide && "md:w-auto md:min-w-[320px]",
        className,
      )}
      {...props}
    />
  );
}
