import React from "react";
import {
  Box,
  Container,
  HStack,
  VStack,
  Text,
  Link,
  IconButton,
  Stack,
  useColorModeValue,
} from "@chakra-ui/react";
import { FaTwitter, FaGithub, FaLinkedin } from "react-icons/fa";

/**
 * Footer component
 * Props:
 *  - companyName (string) : nom de la société (par défaut "MonEntreprise")
 *  - links (array) : [{ label, href }]
 */
const Footer = ({ companyName = "Mesmin Vision Digital Services", links = [] }) => {
  const year = new Date().getFullYear();
  const bg = useColorModeValue("gray.50", "gray.900");
  const color = useColorModeValue("gray.700", "gray.300");
  const linkColor = useColorModeValue("blue.600", "blue.400");

  return (
    <Box as="footer" role="contentinfo" bg={bg} color={color} py={6}>
      <Container maxW="container.xl">
        <Stack
          direction={{ base: "column", md: "row" }}
          align="center"
          justify="space-between"
          spacing={4}
        >
          <VStack spacing={0} align="start">
            <Text fontWeight="semibold">
              © {year} {companyName}
            </Text>
            <Text fontSize="sm" color={useColorModeValue("gray.600", "gray.400")}>
              Alle Rechte vorbehalten.
            </Text>
          </VStack>

          <HStack spacing={4}>
            {links.map((l) => (
              <Link
                key={l.href}
                href={l.href}
                fontSize="sm"
                color={linkColor}
                _hover={{ textDecoration: "underline" }}
                aria-label={l.label}
              >
                {l.label}
              </Link>
            ))}
          </HStack>

          <HStack spacing={2}>
            <IconButton
              as="a"
              href="https://twitter.com"
              aria-label="Twitter"
              icon={<FaTwitter />}
              variant="ghost"
              size="sm"
            />
            <IconButton
              as="a"
              href="https://github.com"
              aria-label="GitHub"
              icon={<FaGithub />}
              variant="ghost"
              size="sm"
            />
            <IconButton
              as="a"
              href="https://linkedin.com"
              aria-label="LinkedIn"
              icon={<FaLinkedin />}
              variant="ghost"
              size="sm"
            />
          </HStack>
        </Stack>
      </Container>
    </Box>
  );
};

export default Footer;