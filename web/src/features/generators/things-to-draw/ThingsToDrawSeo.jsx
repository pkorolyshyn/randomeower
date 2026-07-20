import {
  AnswerSection,
  CustomList,
  FaqAnswerSections,
} from "@/shared/components/seo";
import { defineFaqItemsFromSections } from "@/shared/seo/faqItems";
import SeoLayout from "@/features/generators/components/GeneratorSeoLayout";

const faqContent = (
  <>
    <AnswerSection title="What is the Random Things to Draw Generator?">
      <p>
        The Random Things to Draw Generator gives you a drawing prompt when you
        do not know what to sketch next. It is useful for beginners, hobbyists,
        students, and artists who want a simple prompt instead of staring at a
        blank page.
      </p>

      <p>
        The goal is not to overcomplicate the process. It gives you one idea so
        you can start drawing right away.
      </p>
    </AnswerSection>

    <AnswerSection title="How Does the Generator Work?">
      <p>
        The tool is intentionally simple. Click once and a new prompt appears,
        along with a preview image that can help you start faster.
      </p>

      <CustomList
        items={[
          <>
            <b>Use the prompt as-is:</b> good for quick warmups or daily
            practice.
          </>,
          <>
            <b>Adapt the idea:</b> change the style, angle, colors, or mood and
            turn it into your own version.
          </>,
        ]}
      />
    </AnswerSection>

    <AnswerSection title="When Should You Use a Random Drawing Prompt?">
      <CustomList
        items={[
          <>
            <b>Creative block:</b> when you want to draw but do not know what to
            start with.
          </>,
          <>
            <b>Daily practice:</b> when you want one prompt per day to keep the
            habit going.
          </>,
          <>
            <b>Warmups and classroom exercises:</b> when you need a quick idea
            that gets people sketching immediately.
          </>,
        ]}
      />
    </AnswerSection>
  </>
);

export const thingsToDrawFaqItems = defineFaqItemsFromSections(faqContent);

export default function ThingsToDrawSeo() {
  return (
    <SeoLayout>
      <FaqAnswerSections items={thingsToDrawFaqItems} />
    </SeoLayout>
  );
}
