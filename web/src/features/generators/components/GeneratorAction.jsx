import clsx from "clsx";

export default function GeneratorAction({ children, className }) {
  return (
    <div className={clsx("mt-7 flex justify-center pb-2 md:mt-8", className)}>
      {children}
    </div>
  );
}
