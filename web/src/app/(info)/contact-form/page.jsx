import ContactForm from "@/features/contact/ContactForm";
import { infoRoutes } from "@/config/routes";
import { createInfoPageMetadata } from "@/shared/seo/metadata";

export const metadata = createInfoPageMetadata({
  title: "Contact Form",
  description:
    "Have a question or feedback? Contact Randomeower for any inquiries regarding our random generators or services. We're here to help you!",
  keywords:
    "Randomeower contact, contact form, customer support, get in touch, inquiries, feedback",
  path: infoRoutes.contact,
  robots: { index: false, follow: false },
});

export default function Page() {
  return <ContactForm />;
}
