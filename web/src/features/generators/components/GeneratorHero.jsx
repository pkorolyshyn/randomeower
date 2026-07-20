import clsx from "clsx";

export default function GeneratorHero({
  intro,
  children,
  backgroundImage,
  backgroundPosition = "center",
  className,
  contentClassName,
  overlayClassName = "bg-gradient-to-r from-black via-black/80 to-black/55",
}) {
  return (
    <section
      className={clsx(
        "relative overflow-hidden bg-black bg-cover bg-no-repeat px-5 py-12 md:px-10 md:py-16 lg:px-20 lg:py-20 xl:px-28",
        className,
      )}
      style={
        backgroundImage
          ? {
              backgroundImage: `url("${backgroundImage}")`,
              backgroundPosition,
            }
          : undefined
      }
    >
      <div className={clsx("absolute inset-0", overlayClassName)} />
      <div className="absolute inset-0 bg-black/25" />

      <div
        className={clsx(
          "relative mx-auto grid min-h-[580px] max-w-7xl items-center gap-8 lg:grid-cols-[0.42fr_1.58fr] lg:gap-10",
          contentClassName,
        )}
      >
        <div className="max-w-sm text-white">{intro}</div>

        <div className="w-full max-w-[920px] justify-self-end">{children}</div>
      </div>
    </section>
  );
}
