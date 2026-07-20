import clsx from "clsx";

export default function Divider({
  className,
  variant = "gradient",
  spacing = "default",
}) {
  return (
    <div
      className={clsx(
        variant === "gradient"
          ? "h-px w-full bg-gradient-to-r from-transparent via-slate-300 to-transparent"
          : "rounded-full border-b border-[#d7d7d7]",
        spacing === "default" && "my-8 md:my-10",
        spacing === "top" && "mb-0 mt-8 md:mt-10",
        spacing === "bottom" && "mb-8 mt-0 md:mb-10",
        className,
      )}
    />
  );
}
