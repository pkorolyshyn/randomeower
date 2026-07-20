import PhoneNumberGenerator from "@/features/generators/phone-number/PhoneNumberGenerator";
import PhoneNumberSeo, {
  phoneNumberFaqItems,
} from "@/features/generators/phone-number/PhoneNumberSeo";
import {
  DEFAULT_PHONE_COUNTRY,
  DEFAULT_PHONE_COUNTRY_NAME,
  DEFAULT_PHONE_NUMBER_COUNT,
  generateRandomPhoneNumbers,
} from "@/features/generators/phone-number/phoneNumber.utils";
import { getGenerator } from "@/features/generators/catalog/generatorCatalog";
import GeneratorPage from "@/features/generators/components/GeneratorPage";
import { createGeneratorMetadata } from "@/shared/seo/metadata";

export const dynamic = "force-dynamic";

const generator = getGenerator("phone-number");

export const metadata = createGeneratorMetadata(generator);

export default function Page() {
  const initialNumbers = generateRandomPhoneNumbers({
    country: DEFAULT_PHONE_COUNTRY,
    count: DEFAULT_PHONE_NUMBER_COUNT,
  });

  return (
    <GeneratorPage
      generator={generator}
      seo={<PhoneNumberSeo />}
      faqItems={phoneNumberFaqItems}
    >
      <PhoneNumberGenerator
        generator={generator}
        initialNumbers={initialNumbers}
        initialCountryName={DEFAULT_PHONE_COUNTRY_NAME}
      />
    </GeneratorPage>
  );
}
