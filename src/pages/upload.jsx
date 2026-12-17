import { useState } from "react";
import {
  Box,
  Heading,
  Input,
  FormControl,
  FormLabel,
  Button,
  Progress,
  Center,
  useToast,
} from "@chakra-ui/react";
import { useDocumentTitle } from "@/lib/use-document-title";

export default function UploadForm() {
  const [file, setFile] = useState(null);
  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");
  const [imageUrl, setImageUrl] = useState("");
  const [artist, setArtist] = useState("");
  const [progress] = useState(0);
  const toast = useToast();
  useDocumentTitle("Upload — Podcasts");

  const handleFileChange = (event) => {
    setFile(event.target.files[0]);
  };

  const handleUpload = async () => {
    if (file != null) {
      const formData = new FormData();
      formData.append("file", file);
      formData.append("title", title);
      formData.append("artist", artist);
      formData.append("image", imageUrl);
      formData.append("description", description);
      const data = {
        method: "POST",
        body: formData,
      };
      const response = await fetch("/api/addPodcast", data);
      console.log(response);
      if (response.status == 200) {
        toast({
          title: "Success",
          status: "success",
          duration: 9000,
          isClosable: true,
        });
      } else {
        toast({
          title: "Error",
          status: "error",
          duration: 9000,
          isClosable: true,
        });
      }
    } else {
      console.log("File Empty");
    }
  };

  return (
    <Center minHeight="100vh">
      <Box width="400px" p={4} borderWidth="1px" borderRadius="lg">
        <Heading as="h1" mb={4}>
          Upload Podcast
        </Heading>
        <FormControl mb={4}>
          <FormLabel>Title</FormLabel>
          <Input
            type="text"
            placeholder="Title"
            onChange={(event) => setTitle(event.target.value)}
          />
        </FormControl>
        <FormControl mb={4}>
          <FormLabel>Description</FormLabel>
          <Input
            type="text"
            placeholder="Description"
            onChange={(event) => setDescription(event.target.value)}
          />
        </FormControl>
        <FormControl mb={4}>
          <FormLabel>Artist</FormLabel>
          <Input
            type="text"
            placeholder="Artist"
            onChange={(event) => setArtist(event.target.value)}
          />
        </FormControl>
        <FormControl mb={4}>
          <FormLabel>ImageUrl</FormLabel>
          <Input
            type="text"
            placeholder="ImageUrl"
            onChange={(event) => setImageUrl(event.target.value)}
          />
        </FormControl>
        <FormControl mb={4}>
          <FormLabel>Audio File</FormLabel>
          <Input type="file" accept="audio/mp3" onChange={handleFileChange} />
        </FormControl>
        <Button colorScheme="blue" onClick={handleUpload} mb={4}>
          Upload
        </Button>
        <Progress value={progress} max={100} mb={4} />
      </Box>
    </Center>
  );
}
