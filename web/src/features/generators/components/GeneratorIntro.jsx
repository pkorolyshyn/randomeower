export default function GeneratorIntro({ title, description, provider }) {
  const hasIntro = Boolean(title) || Boolean(description);

  return (
    <>
      {provider}

      {title ? (
        <h1 className="text-[30px] font-bold leading-tight tracking-tight md:text-4xl lg:text-[38px]">
          {title}
        </h1>
      ) : null}

      {hasIntro ? (
        <div className="mt-4 h-px w-full max-w-[380px] bg-gradient-to-r from-orange-300 via-orange-400 to-orange-500/10" />
      ) : null}

      {description ? (
        <p className="mt-5 text-sm font-medium leading-7 text-slate-100 md:text-base md:leading-8">
          {description}
        </p>
      ) : null}
    </>
  );
}
