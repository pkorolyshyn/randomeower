import clsx from "clsx";

export default function GeneratorResultsSection({
  title,
  children,
  className,
}) {
  return (
    <section className={clsx("bg-[#f3f3f3] px-4 py-10 md:px-8", className)}>
      <div className="mx-auto max-w-7xl">
        <div className="mb-8 h-px w-full bg-gradient-to-r from-transparent via-slate-300 to-transparent" />

        <h2 className="mb-8 text-center text-2xl font-bold tracking-tight text-black md:text-3xl">
          {title}
        </h2>

        {children}
      </div>
    </section>
  );
}
