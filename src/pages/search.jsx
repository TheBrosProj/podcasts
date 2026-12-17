import { useEffect } from "react";
import { useSearchParams } from "react-router";
import { useSearch } from "@/components/SearchContext";
import { Center, Heading } from "@chakra-ui/react";
import SearchBar from "@/components/search";
import { useDocumentTitle } from "@/lib/use-document-title";

const SearchResultsPage = () => {
  const [searchParams] = useSearchParams();
  const slug = searchParams.get("slug") ?? undefined;
  const { setSearchTerm } = useSearch();
  useDocumentTitle("Search — Podcasts");

  useEffect(() => {
    if (slug !== null) {
      setSearchTerm(slug);
    }
  }, [slug, setSearchTerm]);

  return (
    <>
      <SearchBar></SearchBar>
      <Center h={"lg"}>
        <Heading>Try searching something</Heading>
      </Center>
    </>
  );
};

export default SearchResultsPage;
