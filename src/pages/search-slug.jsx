import { useEffect } from "react";
import { useParams } from "react-router";
import { useSearch } from "@/components/SearchContext";
import SearchBar from "@/components/search";
import { useDocumentTitle } from "@/lib/use-document-title";

const SearchResultsPage = () => {
  const { slug } = useParams();
  const { setSearchTerm } = useSearch();
  useDocumentTitle("Search — Podcasts");

  useEffect(() => {
    if (slug != null) {
      setSearchTerm(slug);
    }
  }, [slug, setSearchTerm]);

  return (
    <>
      <SearchBar></SearchBar>
    </>
  );
};

export default SearchResultsPage;
