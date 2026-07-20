import Image from "next/image";
import { AnswerSection, ContactEmailLink } from "@/shared/components/seo";
import { generators } from "@/features/generators/catalog/generatorCatalog";
import { infoRoutes } from "@/config/routes";
import { Divider, InlineLink } from "@/shared/components/ui";
import { siteConfig } from "@/config/site";
import { defineFaqItems } from "@/shared/seo/faqItems";

const generatorLinks = generators.map(({ path, name }) => ({
  href: path,
  label: name,
}));

const answerList = (children) => (
  <ul className="ml-5 list-disc">
    <li>{children}</li>
  </ul>
);

export const faqItems = defineFaqItems([
  {
    key: "what-is-randomeower",
    question: "What is Randomeower?",
    children: answerList(
      "Randomeower is a collection of random generators for movies, games, websites, restaurants, colors, passwords, names, UUIDs, IP addresses, and more. The goal is to help with discovery, testing data, and quick decisions.",
    ),
  },
  {
    key: "random-results",
    question: "Does Randomeower generate truly random results?",
    children: answerList(
      "Randomeower uses random selection logic to generate results from available lists, settings, or third-party data sources. Some tools are fully generated in the browser, while others use external APIs and filters before choosing a result.",
    ),
  },
  {
    key: "suggest-generator",
    question: "Can I suggest a new random generator for Randomeower?",
    answer: `Yes. Send generator ideas, feature suggestions, or feedback to ${siteConfig.contactEmail}.`,
    children: answerList(
      <>
        Yes. Send generator ideas, feature suggestions, or feedback to{" "}
        <ContactEmailLink />.
      </>,
    ),
  },
  {
    key: "data-protection",
    question: "How is my data protected when using Randomeower?",
    children: answerList(
      <>
        Randomeower does not require an account to use the generators. The site
        may use analytics and advertising tools to understand usage and support
        the website. For details, read the{" "}
        <InlineLink href={infoRoutes.privacy}>Privacy Policy</InlineLink>.
      </>,
    ),
  },
  {
    key: "mobile-apps",
    question: "Are there any mobile apps available for Randomeower?",
    children: answerList(
      "Randomeower currently does not have a dedicated mobile app, but the website is designed to work in mobile browsers.",
    ),
  },
  {
    key: "data-updates",
    question:
      "How often is the content or data used in the generators updated?",
    children: answerList(
      "It depends on the generator. Movie and TV show data comes from TMDb, game data comes from IGDB, restaurant data is connected to Tripadvisor, and website results use Google Programmable Search Engine. Other tools, such as colors, passwords, UUIDs, IP addresses, names, and team names, use built-in logic or internal lists.",
    ),
  },
  {
    key: "free-to-use",
    question: "Is Randomeower free to use?",
    children: answerList(
      "Yes. Randomeower's website generators are free to use.",
    ),
  },
  {
    key: "generator-count",
    question: "How many generators does Randomeower have?",
    children: (
      <>
        <p className="mb-6">
          Randomeower currently includes these random generators:
        </p>

        <ul className="ml-10 grid list-disc grid-cols-1 gap-4 sm:grid-cols-2">
          {generatorLinks.map(({ href, label }) => (
            <li key={href}>
              <InlineLink href={href}>{label}</InlineLink>
            </li>
          ))}
        </ul>
      </>
    ),
  },
  {
    key: "content-use",
    question:
      "Am I allowed to use content, screenshots, or data from Randomeower?",
    children: answerList(
      "You may use Randomeower screenshots or generated results for personal projects, examples, or references. If you use them publicly, a link back to Randomeower is appreciated. For third-party data shown by some generators, the original data provider's terms may also apply.",
    ),
  },
  {
    key: "contact",
    question: "Didn't find the answer?",
    answer: `Send your question, feedback, or suggestion to ${siteConfig.contactEmail}.`,
    children: answerList(
      <>
        Send your question, feedback, or suggestion to <ContactEmailLink />.
      </>,
    ),
  },
]);

export default function Faq() {
  return (
    <main className="bg-slate-50">
      <section className="px-4 py-8 md:px-6 lg:px-52 lg:py-14">
        <div className="relative overflow-hidden rounded-[32px] border border-slate-200 bg-white px-5 py-8 text-center shadow-[0_24px_70px_rgba(15,23,42,0.08)] md:px-10 md:py-12">
          <div
            className="pointer-events-none absolute -right-24 -top-24 h-64 w-64 rounded-full bg-orange-300/20 blur-3xl"
            aria-hidden="true"
          />
          <div
            className="pointer-events-none absolute -bottom-28 -left-20 h-64 w-64 rounded-full bg-orange-200/35 blur-3xl"
            aria-hidden="true"
          />

          <div className="relative mx-auto max-w-4xl">
            <h1 className="text-4xl font-bold leading-tight tracking-tight text-black md:text-5xl">
              Answers to questions
              <br /> you didn&apos;t know you had
            </h1>

            <p className="mx-auto mt-5 max-w-3xl text-sm font-medium leading-7 text-slate-600 md:text-base">
              Whether you&apos;re a curious cat or just exploring, we&apos;ve
              gathered common questions about Randomeower here. Still scratching
              your head? Reach out and we&apos;ll help.
            </p>

            <div className="relative mx-auto mt-8 max-w-4xl">
              <Image
                src="/faq-cat-illustration.webp"
                width={250}
                height={192}
                priority
                className="relative z-10 mx-auto -mb-px w-[190px] md:w-[250px]"
                style={{ height: "auto" }}
                alt="Cat illustration for Randomeower frequently asked questions"
              />

              <Divider variant="line" className="!my-0" />
            </div>
          </div>
        </div>
      </section>

      <section className="px-4 pb-14 md:px-6 lg:px-52 lg:pb-20">
        <div className="mx-auto max-w-5xl space-y-3">
          {faqItems.map((item) => (
            <AnswerSection key={item.key} title={item.question}>
              {item.children}
            </AnswerSection>
          ))}
        </div>
      </section>
    </main>
  );
}
