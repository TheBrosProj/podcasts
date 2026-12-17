import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faMagnifyingGlass } from "@fortawesome/free-solid-svg-icons";
import {
  Box,
  InputGroup,
  Input,
  InputRightElement,
  IconButton,
  Center,
  Heading,
  Text,
} from "@chakra-ui/react";
import { useSearch } from "./SearchContext";
import CardShowcase from "./cards";
import { useNavigate } from "react-router";

const SearchBar = ({ autoFocus = true }) => {
  const { searchTerm, setSearchTerm, searchResults, loading } = useSearch();
  const navigate = useNavigate();

  const handleSearch = (value) => {
    setSearchTerm(value);
    if (value != "") {
      navigate("/search/" + value);
    } else {
      navigate("/");
    }
  };

  return (
    <>
      <Center ml={"8"}>
        <Box position="relative" width="lg">
          <form>
            <InputGroup>
              <Input
                type="text"
                placeholder="Search for podcasts"
                value={searchTerm}
                autoFocus={autoFocus}
                onChange={(event) => handleSearch(event.target.value)}
              />
              <InputRightElement width="4.5rem">
                <IconButton
                  type="submit"
                  h="1.75rem"
                  size="sm"
                  aria-label="Search"
                  background={"transparent"}
                  icon={<FontAwesomeIcon icon={faMagnifyingGlass} />}
                />
              </InputRightElement>
            </InputGroup>
          </form>
        </Box>
      </Center>
      {searchTerm != "" && (
        <Box>
          <Heading textAlign="center" as="h1" size="xl" mt={"4"}>
            Search Results
          </Heading>
          {loading ? (
            <Center h={"md"}>
              <Text fontSize={"lg"}>Loading...</Text>
            </Center>
          ) : searchResults.length !== 0 ? (
            <CardShowcase items={searchResults} col={3} />
          ) : (
            <Center h={"md"}>
              <Text fontSize={"lg"}>No Results Found</Text>
            </Center>
          )}
        </Box>
      )}
    </>
  );
};

export default SearchBar;
