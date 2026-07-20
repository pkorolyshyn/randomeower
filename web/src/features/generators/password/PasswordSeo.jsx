import {
  AnswerSection,
  CustomList,
  FaqAnswerSections,
} from "@/shared/components/seo";
import { defineFaqItemsFromSections } from "@/shared/seo/faqItems";
import SeoLayout from "@/features/generators/components/GeneratorSeoLayout";

const faqContent = (
  <>
    <AnswerSection title="What is a Random Password Generator?">
      <p>
        A Random Password Generator creates passwords for you instead of making
        you invent them manually. That is useful because manually created
        passwords often repeat patterns, words, or dates that are easier to
        guess than people expect.
      </p>

      <p>
        The tool is most useful when you need a quick password that is longer,
        less predictable, and easier to make unique for each account.
      </p>
    </AnswerSection>

    <AnswerSection title="How Does the Generator Work?">
      <p>You control the password rules before generating the result.</p>

      <CustomList
        items={[
          <>
            <b>Password length:</b> choose how short or long the password should
            be.
          </>,
          <>
            <b>Uppercase letters:</b> include A-Z characters.
          </>,
          <>
            <b>Lowercase letters:</b> include a-z characters.
          </>,
          <>
            <b>Numbers:</b> include 0-9 characters.
          </>,
          <>
            <b>Symbols:</b> include special characters when you want a broader
            character set.
          </>,
        ]}
      />
    </AnswerSection>

    <AnswerSection title="When Should You Use a Password Generator?">
      <CustomList
        items={[
          <>
            <b>New accounts:</b> when you want a fresh password instead of
            reusing an old one.
          </>,
          <>
            <b>Password resets:</b> when an account needs to be secured again.
          </>,
          <>
            <b>Work or test environments:</b> when you need passwords that meet
            specific length or character requirements.
          </>,
        ]}
      />
    </AnswerSection>

    <AnswerSection title="Using Generated Passwords Well">
      <p>
        The biggest benefit comes from using a different password for each
        important account. If you generate one strong password and reuse it
        everywhere, you lose most of that advantage.
      </p>

      <p>
        For everyday use, generated passwords are easiest to manage with a
        password manager. If an account supports extra protection such as MFA or
        passkeys, use that too.
      </p>
    </AnswerSection>
  </>
);

export const passwordFaqItems = defineFaqItemsFromSections(faqContent);

export default function PasswordSeo() {
  return (
    <SeoLayout>
      <FaqAnswerSections items={passwordFaqItems} />
    </SeoLayout>
  );
}
