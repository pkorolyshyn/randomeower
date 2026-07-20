import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faCat } from "@fortawesome/free-solid-svg-icons";

export default function LegalDocumentLayout({ title, intro, children }) {
  return (
    <article className="bg-white px-4 py-4 text-justify lg:px-80 lg:py-20">
      <h1 className="mb-6 text-2xl font-bold md:text-4xl">{title}</h1>
      <div className="font-medium">{intro}</div>
      <div className="relative mb-8 mt-8 lg:mb-10 lg:mt-10">
        <div className="w-full border-b border-gray-400" />
        <div className="absolute -top-1.5 right-12 flex h-6 w-6 -translate-y-full translate-x-1/2 items-center justify-center text-3xl">
          <FontAwesomeIcon icon={faCat} className="fa-bounce" />
        </div>
      </div>
      {children}
    </article>
  );
}
