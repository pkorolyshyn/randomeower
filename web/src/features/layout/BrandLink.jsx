import Image from "next/image";
import Link from "next/link";
import clsx from "clsx";
import { brandFont } from "@/config/fonts";
import { infoRoutes } from "@/config/routes";
import { siteConfig } from "@/config/site";

export default function BrandLink({
  className,
  imageClassName,
  titleClassName,
  showTagline = false,
  priority = false,
  onClick,
}) {
  return (
    <Link
      href={infoRoutes.home}
      className={clsx("flex items-center no-underline", className)}
      aria-label={`${siteConfig.name} home`}
      onClick={onClick}
    >
      <Image
        src={siteConfig.logoPath}
        width={200}
        height={200}
        className={imageClassName}
        alt={`${siteConfig.name} cat logo`}
        priority={priority}
      />

      <div className="min-w-0">
        <div
          className={clsx(
            "logo-title font-bold",
            brandFont.className,
            titleClassName,
          )}
        >
          {siteConfig.name}
        </div>
        {showTagline ? (
          <p className="mt-0.5 text-xs font-bold text-white/50">
            Random tools, ideas, and picks
          </p>
        ) : null}
      </div>
    </Link>
  );
}
