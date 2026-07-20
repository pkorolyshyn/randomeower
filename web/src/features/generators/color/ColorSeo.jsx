import {
  AnswerSection,
  CustomList,
  FaqAnswerSections,
} from "@/shared/components/seo";
import { defineFaqItemsFromSections } from "@/shared/seo/faqItems";
import SeoLayout from "@/features/generators/components/GeneratorSeoLayout";

const faqContent = (
  <>
    <AnswerSection title="What is a Random Color Generator?">
      <p>
        A Random Color Generator gives you a color instantly when you want a new
        starting point for design, art, UI work, or experiments. It is useful
        when you want a quick idea instead of manually browsing swatches,
        palettes, or color wheels.
      </p>

      <p>
        The tool can be used for broad random inspiration or for more controlled
        exploration inside a chosen color range.
      </p>
    </AnswerSection>

    <AnswerSection title="How Does the Generator Work?">
      <p>
        You can use the generator in two main ways depending on how much control
        you want over the result.
      </p>

      <CustomList
        items={[
          <>
            <b>Fully random:</b> generate any color without setting a range.
          </>,
          <>
            <b>Range-based:</b> choose a start and end RGB range so the result
            stays inside selected color boundaries.
          </>,
        ]}
      />
    </AnswerSection>

    <AnswerSection title="Reading the Result">
      <p>
        Each result is shown in formats that are useful for design and
        development work.
      </p>

      <CustomList
        items={[
          <>
            <b>RGB:</b> useful when you want to understand the red, green, and
            blue channel values directly.
          </>,
          <>
            <b>HEX:</b> useful when you want to copy the color into CSS, design
            tools, or other digital workflows.
          </>,
        ]}
      />
    </AnswerSection>

    <AnswerSection title="When Should You Use a Random Color Picker?">
      <CustomList
        items={[
          <>
            <b>Design exploration:</b> when you want a fast starting point for a
            palette or interface.
          </>,
          <>
            <b>Creative blocks:</b> when you want a shade you would not normally
            choose yourself.
          </>,
          <>
            <b>Testing and mockups:</b> when you need quick placeholder or UI
            colors during development.
          </>,
        ]}
      />
    </AnswerSection>
  </>
);

export const colorFaqItems = defineFaqItemsFromSections(faqContent);

export default function ColorSeo() {
  return (
    <SeoLayout>
      <FaqAnswerSections items={colorFaqItems} />
    </SeoLayout>
  );
}
