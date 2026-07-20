import Image from "next/image";

export default function GeneratorEmptyState() {
  return (
    <div className="my-8 flex h-80 flex-col items-center justify-center p-5 text-center text-stone-400 md:my-0 md:h-96 lg:flex-row">
      <Image
        src="/empty-state-cat.png"
        width={175}
        height={175}
        alt="Image for nothing was found page"
        className="mr-4 ml-12 md:ml-0"
      />

      <div className="w-full text-base font-medium md:text-2xl lg:w-1/4">
        Our team of expert kitties couldn&apos;t find anything with those
        filters. Maybe they were too busy chasing laser pointers? Try adjusting
        your filters.
      </div>
    </div>
  );
}
