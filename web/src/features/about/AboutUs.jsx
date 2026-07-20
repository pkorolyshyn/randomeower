import Image from "next/image";
import Link from "next/link";
import { ContactEmailLink } from "@/shared/components/seo";
import { DecorativeSurface, PrimaryButton } from "@/shared/components/ui";
import { infoRoutes } from "@/config/routes";

export default function AboutUs() {
  return (
    <main className="bg-slate-50">
      <section className="px-4 py-8 md:px-6 lg:px-52 lg:py-14">
        <DecorativeSurface className="px-5 py-8 md:px-10 md:py-12">
          <div className="relative grid items-center gap-8 lg:grid-cols-[300px_1fr]">
            <div className="mx-auto w-full max-w-[240px] lg:max-w-[300px]">
              <div className="relative aspect-square">
                <Image
                  src="/logo.png"
                  fill
                  sizes="(max-width: 1024px) 240px, 300px"
                  className="object-contain"
                  alt="Randomeower cat logo"
                  priority
                />
              </div>
            </div>

            <div className="text-center lg:text-left">
              <h1 className="text-4xl font-bold tracking-tight text-black md:text-5xl">
                About Randomeower
              </h1>

              <div className="mt-6 space-y-5 text-base font-medium leading-8 text-slate-600 md:text-lg">
                <p>
                  Meow there, fellow adventurer. Welcome to{" "}
                  <strong className="font-bold text-black">Randomeower</strong>,
                  where randomness is our catnip and surprises are just a click
                  away.
                </p>

                <p>
                  Randomeower was built to make small decisions easier and more
                  fun. Whether you need a random movie, game, restaurant,
                  website, country, color, name, password, UUID, IP address, or
                  drawing idea, the goal is simple: give you a quick starting
                  point without overthinking it.
                </p>

                <p>
                  Some generators are playful, some are practical, and some are
                  useful for testing, examples, or mock data. Either way, you
                  click, Randomeower picks, and you move forward.
                </p>
              </div>

              <p className="mt-6 rounded-2xl border border-slate-200 bg-slate-50 px-4 py-3 text-sm font-medium leading-6 text-slate-500">
                This product uses the TMDB API but is not endorsed or certified
                by TMDB.
              </p>

              <div className="mt-7 flex flex-col justify-center gap-3 sm:flex-row lg:justify-start">
                <PrimaryButton as={Link} href={infoRoutes.generators}>
                  Explore generators
                </PrimaryButton>

                <PrimaryButton
                  as={Link}
                  href={infoRoutes.contact}
                  className="!bg-none !bg-white !text-slate-800 !shadow-none ring-1 ring-slate-200 hover:!bg-orange-50 hover:!text-orange-600 hover:ring-orange-300"
                >
                  Contact us
                </PrimaryButton>
              </div>
            </div>
          </div>
        </DecorativeSurface>
      </section>

      <section className="px-4 pb-8 md:px-6 lg:px-52">
        <div className="rounded-[32px] border border-slate-200 bg-white px-5 py-7 text-center shadow-[0_18px_45px_rgba(15,23,42,0.07)] md:px-10 md:py-9">
          <p className="text-xl font-bold tracking-tight text-black md:text-2xl">
            Why do cats always win video games?
          </p>

          <p className="mt-3 text-base font-semibold leading-7 text-slate-500 md:text-lg">
            Because they have nine lives.
          </p>
        </div>
      </section>

      <section className="px-4 pb-14 md:px-6 lg:px-52 lg:pb-20">
        <div className="relative overflow-hidden rounded-[32px] border border-slate-200 bg-black px-5 py-8 text-center text-white shadow-[0_24px_70px_rgba(15,23,42,0.12)] md:px-10 md:py-10">
          <div
            className="pointer-events-none absolute -right-24 -top-24 h-64 w-64 rounded-full bg-orange-300/20 blur-3xl"
            aria-hidden="true"
          />

          <div className="relative mx-auto max-w-2xl">
            <h2 className="text-2xl font-bold tracking-tight md:text-3xl">
              Got a question or idea?
            </h2>

            <p className="mt-3 text-sm font-medium leading-7 text-white/65 md:text-base">
              Need to send feedback, suggest a new generator, report something,
              or just send us a cat video? Reach out by email.
            </p>

            <div className="mt-6 inline-flex rounded-2xl border border-white/10 bg-white/5 px-5 py-4">
              <ContactEmailLink className="text-lg font-bold text-white no-underline transition hover:text-orange-300" />
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}
