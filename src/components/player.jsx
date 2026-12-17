import { useState, useEffect } from "react";
import { useAudioPlayer } from "./AudioPlayerContext";
import AudioPlayer from "react-h5-audio-player";
import { Box, Center } from "@chakra-ui/react";

const Player = () => {
  const { activeId } = useAudioPlayer();
  const [currentUrl, setCurrentUrl] = useState(null);

  useEffect(() => {
    if (activeId != "") {
      console.log("active id changed");
      setCurrentUrl("/Hello.m4a");
    }
  }, [activeId]);

  return (
    <Center>
      <Box pos="fixed" bottom="0">
        <AudioPlayer
          src={currentUrl}
          showSkipControls
          showJumpControls={false}
        />
      </Box>
    </Center>
  );
};

export default Player;
