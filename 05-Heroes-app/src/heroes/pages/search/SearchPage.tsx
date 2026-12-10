import { CustomJumbotron } from "@/components/custom/CustomJumbotron";
import HeroStats from "@/heroes/components/HeroStats";
import { SearchControls } from "./ui/SearchControls";

export const SearchPage = () => {
  return (
    <>
      <CustomJumbotron
        title="Busqueda de Superherues"
        descripcion="busca a los super herues y villanos del mundo DC y Marvel."
      />
      <HeroStats />

      {/* filters and search */}
      <SearchControls></SearchControls>
    </>
  );
};

export default SearchPage;
