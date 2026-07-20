import MovieTvGenerator from "@/features/generators/movie-tv/MovieTvGenerator";
import MovieTvSeo, {
  createMovieTvFaqItems,
} from "@/features/generators/movie-tv/MovieTvSeo";
import { getGenerator } from "@/features/generators/catalog/generatorCatalog";
import GeneratorPage from "@/features/generators/components/GeneratorPage";
import { createGeneratorMetadata } from "@/shared/seo/metadata";

const generator = getGenerator("tv-show");
const faqItems = createMovieTvFaqItems("tv");

export const metadata = createGeneratorMetadata(generator);

export default function Page() {
  return (
    <GeneratorPage
      generator={generator}
      seo={<MovieTvSeo type="tv" faqItems={faqItems} />}
      faqItems={faqItems}
    >
      <MovieTvGenerator generator={generator} type="tv" />
    </GeneratorPage>
  );
}
