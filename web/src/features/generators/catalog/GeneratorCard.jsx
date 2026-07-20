import Image from "next/image";
import Link from "next/link";

export default function GeneratorCard({ generator, showDescription = false }) {
  return (
    <Link
      href={generator.path}
      className="group overflow-hidden rounded-2xl border border-slate-200 bg-white p-4 no-underline shadow-custom transition duration-300 hover:-translate-y-1 hover:shadow-2xl focus:outline-none focus-visible:ring-4 focus-visible:ring-orange-300/25 md:rounded-40 md:p-5"
    >
      <div className="relative aspect-[16/9] overflow-hidden rounded-xl bg-slate-100 md:rounded-[28px]">
        <div className="absolute inset-1 flex items-center justify-center md:inset-2">
          <Image
            src={generator.thumbnail}
            alt={generator.imageAlt}
            fill
            sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
            className="object-contain"
          />
        </div>
      </div>

      <div className="mt-5 flex items-center justify-between gap-4">
        <h3 className="text-base font-bold tracking-tight text-black md:text-lg">
          {generator.name}
        </h3>

        <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-gradient-to-r from-orange-300 via-orange-400 to-orange-500 text-white transition duration-300 group-hover:translate-x-1">
          <svg
            width="17"
            height="17"
            viewBox="0 0 20 20"
            fill="none"
            aria-hidden="true"
          >
            <path
              d="M7.5 4L13.5 10L7.5 16"
              stroke="currentColor"
              strokeWidth="2.2"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
          </svg>
        </span>
      </div>

      {showDescription ? (
        <p className="mt-3 text-sm font-medium leading-6 text-slate-600">
          {generator.description}
        </p>
      ) : null}
    </Link>
  );
}
