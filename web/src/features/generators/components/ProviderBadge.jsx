import Image from "next/image";
import clsx from "clsx";

export default function ProviderBadge({
  href,
  image,
  alt,
  width = 150,
  height = 32,
  className,
}) {
  return (
    <a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      className={clsx(
        "mb-6 inline-flex w-fit items-center rounded-full border border-white/10 bg-white/[0.08] px-4 py-2 shadow-lg backdrop-blur-md transition duration-300 hover:bg-white/[0.12]",
        className,
      )}
      aria-label={alt}
    >
      <span
        className="relative block shrink-0"
        style={{
          width: `${width}px`,
          height: `${height}px`,
        }}
      >
        <Image
          src={image}
          alt=""
          fill
          sizes={`${width}px`}
          className="object-contain"
        />
      </span>
    </a>
  );
}
