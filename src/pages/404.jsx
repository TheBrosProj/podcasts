import { Center, Heading } from "@chakra-ui/react";
import { useDocumentTitle } from "@/lib/use-document-title";

export default function FourOhFour() {
  useDocumentTitle("404 - Page Not Found — Podcasts");

  return (
    <Center display={"grid"} my={"256"}>
      <Heading>404 - Page Not Found</Heading>
    </Center>
  );
}
