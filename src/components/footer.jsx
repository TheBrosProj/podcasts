import { Center, Text } from "@chakra-ui/react";

function Footer() {
  return (
    <footer>
      <Center h={"xs"} display={"block"} textAlign={"center"}>
        <Text mt={8}>© 2023 by TheBrosProj Team. All rights reserved.</Text>
        <Text>
          Contact us:{" "}
          <a href="mailto:nandanvarma@icloud.com" style={{ color: "grey" }}>
            nandanvarma@icloud.com
          </a>
        </Text>
      </Center>
    </footer>
  );
}

export default Footer;
