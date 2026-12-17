import { Box, Heading, Text, Image } from "@chakra-ui/react";
import { useAuth } from "@/components/AuthContext";
import { useDocumentTitle } from "@/lib/use-document-title";

export default function Profile() {
  const { user } = useAuth();
  useDocumentTitle("Profile — Podcasts");

  return (
    <Box minH="80vh">
      <Box maxW="md" mx="auto" mt={8} p={4}>
        <Heading mb={4}>Profile</Heading>
        {user ? (
          <>
            <Image
              borderRadius="full"
              boxSize="150px"
              src={`https://api.dicebear.com/6.x/fun-emoji/svg?seed=${user.uid}`}
              alt={user.email ?? undefined}
            ></Image>
            <Text>
              <strong>Email :</strong> {user.email}
            </Text>
            <Text>
              <strong>UUID :</strong> {user.uid}
            </Text>
          </>
        ) : (
          <Text>
            Please Wait while we try to sign you in or try signing in to view
            your profile.
          </Text>
        )}
      </Box>
    </Box>
  );
}
