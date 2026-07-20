export default function AnswerSection({ title, children }) {
  return (
    <section className="mb-4 md:mb-5">
      <details className="group overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-custom transition duration-300 open:shadow-xl md:rounded-40">
        <summary className="flex cursor-pointer list-none items-center justify-between gap-5 px-6 py-5 md:px-10 md:py-7 [&::-webkit-details-marker]:hidden">
          <h2 className="text-xl font-bold tracking-tight text-black md:text-2xl">
            {title}
          </h2>

          <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full border border-slate-200 bg-slate-50 transition duration-300 group-open:rotate-180 group-hover:border-orange-300">
            <svg
              width="18"
              height="18"
              viewBox="0 0 20 20"
              fill="none"
              aria-hidden="true"
            >
              <path
                d="M5 7.5L10 12.5L15 7.5"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
            </svg>
          </span>
        </summary>

        <div className="border-t border-slate-200 px-6 py-6 text-left text-base font-medium leading-8 text-slate-700 md:px-10 md:py-7 md:text-lg [&_p:not(:last-child)]:mb-4">
          {children}
        </div>
      </details>
    </section>
  );
}
