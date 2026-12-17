import SearchBar from "@/components/search";
import { Recommended, TopPicks } from "@/components/customcards";
import { Box, Text } from "@chakra-ui/react";
import { Link } from "react-router";
import { useDocumentTitle } from "@/lib/use-document-title";

export default function Home() {
  useDocumentTitle("Podcasts");

  return (
    <main>
      <Box>
        <SearchBar autoFocus={false} />
        <TopPicks></TopPicks>
        <Text align={"center"}>
          <Link to={"/upload"}>Temporary Upload Link</Link>
        </Text>
        <Recommended userId={"UID"}></Recommended>
      </Box>
    </main>
  );
}
