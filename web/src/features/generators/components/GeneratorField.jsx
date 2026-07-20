import clsx from "clsx";

export default function GeneratorField({
  label,
  htmlFor,
  children,
  labelAddon,
  className,
}) {
  return (
    <div className={clsx("w-full min-w-0", className)}>
      <div className="mb-3 flex items-center">
        <label htmlFor={htmlFor} className="block text-sm font-bold text-black">
          {label}
        </label>

        {labelAddon}
      </div>

      {children}
    </div>
  );
}
