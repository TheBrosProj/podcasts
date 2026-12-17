import { useNavigate } from "react-router";
import {
  Box,
  Heading,
  FormControl,
  FormLabel,
  Input,
  Button,
  useToast,
  Center,
} from "@chakra-ui/react";
import { createUserWithEmailAndPassword } from "firebase/auth";
import { auth } from "@/lib/firebase";
import { useDocumentTitle } from "@/lib/use-document-title";
import { useState } from "react";

const Signup: React.FC = () => {
  const navigate = useNavigate();
  const [email, setEmail] = useState<string>("");
  const [password, setPassword] = useState("");
  const [isLoading, setIsLoading] = useState(false);
  const toast = useToast();
  useDocumentTitle("Signup — Podcasts");

  const handleSignup = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsLoading(true);
    try {
      const res = await createUserWithEmailAndPassword(auth, email, password);

      if (res.user?.email) {
        setEmail(res.user.email);
      }

      if (res.user?.uid) {
        navigate("/");
      }
    } catch (error) {
      console.log("Signup error:", error);
      toast({
        title: `${(error as Error).message}`,
        status: "error",
        isClosable: true,
      });
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <Box maxW="sm" mx="auto" mt={8} p={4}>
      <Heading mb={4}>Signup</Heading>
      <form onSubmit={handleSignup}>
        <FormControl id="email" mb={4}>
          <FormLabel>Email</FormLabel>
          <Input
            type="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
          />
        </FormControl>
        <FormControl id="password" mb={4}>
          <FormLabel>Password</FormLabel>
          <Input
            type="password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
          />
        </FormControl>
        <Center>
          <Button
            isLoading={isLoading}
            aria-label="sign up"
            type="submit"
            colorScheme="gray"
            m={4}
            p={6}
            borderRadius={"xl"}
          >
            Sign Up
          </Button>
        </Center>
      </form>
    </Box>
  );
};

export default Signup;
