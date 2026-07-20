import GeneratorHero from "./GeneratorHero";
import GeneratorIntro from "./GeneratorIntro";
import GeneratorPanel from "./GeneratorPanel";

export default function GeneratorWorkspace({
  title,
  description,
  provider,
  hero,
  panel,
  children,
}) {
  return (
    <GeneratorHero
      {...hero}
      intro={
        <GeneratorIntro
          title={title}
          description={description}
          provider={provider}
        />
      }
    >
      <GeneratorPanel {...panel}>{children}</GeneratorPanel>
    </GeneratorHero>
  );
}
