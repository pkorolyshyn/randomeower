import clsx from "clsx";
import { Divider } from "@/shared/components/ui";
import RecommendedGenerators from "./RecommendedGenerators";

export default function GeneratorSeoLayout({
  children,
  className,
  innerClassName,
  contentClassName,
  showRecommended = true,
}) {
  return (
    <section className={clsx("bg-[#f3f3f3] px-4 md:px-8 xl:px-56", className)}>
      <div className={clsx("mx-auto max-w-7xl", innerClassName)}>
        <Divider className="mt-10 md:mt-14" />

        {showRecommended ? (
          <>
            <RecommendedGenerators />
            <Divider />
          </>
        ) : null}

        <div className={clsx("text-left md:text-justify", contentClassName)}>
          {children}
        </div>

        <Divider spacing="top" />
      </div>
    </section>
  );
}
