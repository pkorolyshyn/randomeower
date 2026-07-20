import { PrimaryButton } from "@/shared/components/ui";

export default function GeneratorButton({
  children,
  onClick,
  type = "button",
  disabled = false,
  className,
  generatorId,
}) {
  return (
    <PrimaryButton
      type={type}
      onClick={onClick}
      disabled={disabled}
      data-testid={generatorId ? `generate-${generatorId}-btn` : undefined}
      wide
      className={className}
    >
      {children}
    </PrimaryButton>
  );
}
