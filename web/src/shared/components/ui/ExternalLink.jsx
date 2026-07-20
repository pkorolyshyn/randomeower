const linkClassName =
  "font-semibold text-orange-500 underline decoration-orange-300 underline-offset-4 transition duration-200 hover:text-orange-600";

export function InlineLink({ href, children, className }) {
  return (
    <a
      className={className || linkClassName}
      href={href}
      rel="noopener noreferrer"
    >
      {children}
    </a>
  );
}

export default function ExternalLink({ href, children, className }) {
  return (
    <a
      className={className || linkClassName}
      href={href}
      target="_blank"
      rel="noopener noreferrer"
    >
      {children}
    </a>
  );
}
