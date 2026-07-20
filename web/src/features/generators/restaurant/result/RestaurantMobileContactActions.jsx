import {
  faLaptop,
  faLocationDot,
  faPencil,
  faPhone,
} from "@fortawesome/free-solid-svg-icons";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { createGoogleMapsSearchUrl } from "@/shared/utils/externalUrls";

export default function RestaurantMobileContactActions({ restaurantData }) {
  const contactItems = [
    {
      icon: faPhone,
      text: "Call",
      href: restaurantData.phone ? `tel:${restaurantData.phone}` : "",
      external: false,
    },
    {
      icon: faLocationDot,
      text: "Map",
      href: createGoogleMapsSearchUrl(
        restaurantData.name,
        restaurantData.address,
      ),
      external: true,
    },
    {
      icon: faLaptop,
      text: "Website",
      href: restaurantData.websiteUrl,
      external: true,
    },
    {
      icon: faPencil,
      text: "Reviews",
      href: restaurantData.reviewsUrl
        ? `${restaurantData.reviewsUrl}#REVIEWS`
        : "",
      external: true,
    },
  ].filter((item) => item.href);

  return (
    <div className="mb-5 flex justify-around border border-solid border-gray-300 bg-white px-0 py-4 lg:hidden">
      {contactItems.map((item) => (
        <a
          key={item.text}
          className="text-center"
          href={item.href}
          target={item.external ? "_blank" : undefined}
          rel={item.external ? "noopener noreferrer" : undefined}
        >
          <FontAwesomeIcon className="mb-1.5 text-base" icon={item.icon} />
          <div className="font-bold">{item.text}</div>
        </a>
      ))}
    </div>
  );
}
