import clsx from "clsx";

export default function GeneratorPanel({
  children,
  title,
  description,
  className,
  contentClassName,
}) {
  const hasHeader = Boolean(title) || Boolean(description);

  return (
    <div
      className={clsx(
        "rounded-[28px] border border-white/45 bg-white/[0.98] p-6 shadow-[0_28px_90px_rgba(0,0,0,0.30),inset_0_1px_0_rgba(255,255,255,0.72)] backdrop-blur-2xl md:rounded-40 md:p-8 lg:p-10",
        className,
      )}
    >
      <div className={clsx("mx-auto max-w-[820px]", contentClassName)}>
        {hasHeader ? (
          <div className="mb-8">
            {title ? (
              <h2 className="text-xl font-bold tracking-tight text-black md:text-2xl">
                {title}
              </h2>
            ) : null}

            {description ? (
              <p
                className={clsx(
                  "text-sm font-medium leading-6 text-slate-600",
                  title ? "mt-2" : null,
                )}
              >
                {description}
              </p>
            ) : null}
          </div>
        ) : null}

        {children}
      </div>
    </div>
  );
}
