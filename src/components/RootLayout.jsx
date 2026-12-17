import { ChakraProvider, extendTheme, withDefaultColorScheme } from "@chakra-ui/react";
import { mode } from "@chakra-ui/theme-tools";
import { Outlet } from "react-router";
import { AuthProvider } from "@/components/AuthContext";
import { AudioPlayerProvider } from "@/components/AudioPlayerContext";
import { SearchProvider } from "@/components/SearchContext";
import NavBar from "@/components/navbar";
import Player from "@/components/player";
import Footer from "@/components/footer";

const theme = extendTheme(
  {
    styles: {
      global: (props) => ({
        body: {
          fontFamily: "body",
          color: mode("white", "white")(props),
          bg: mode("black", "black")(props),
          lineHeight: "base",
        },
      }),
    },
  },
  withDefaultColorScheme({
    colorScheme: "dark",
    components: ["Button"],
    light: {
      bg: "black",
      color: "white",
    },
    dark: {
      bg: "black",
      color: "white",
    },
  })
);

export default function RootLayout() {
  return (
    <ChakraProvider theme={theme}>
      <AuthProvider>
        <AudioPlayerProvider>
          <SearchProvider>
            <NavBar />
            <Outlet />
            <Footer />
          </SearchProvider>
          <Player />
        </AudioPlayerProvider>
      </AuthProvider>
    </ChakraProvider>
  );
}
